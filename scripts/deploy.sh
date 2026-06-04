#!/usr/bin/env bash
# ============================================================================
# Deploy incrémental vers le VPS
#
# Stratégie :
#  1. Astro build (output: static, deterministic) → dist/
#  2. rsync --checksum vers le VPS
#     - --checksum  : compare le HASH du contenu (pas la mtime)
#     - --update    : refuse d'écraser un fichier plus récent côté serveur
#     - SANS --delete : les pages existantes ne sont JAMAIS supprimées
#
# Pourquoi ça ne perturbe pas les pages existantes :
#  - Le système de variants utilise un seed déterministe
#    (`${city.slug}-${trade.slug}`) → ajouter une nouvelle ville/métier
#    ne change PAS les variantes choisies pour les couples existants.
#  - Avec --checksum, rsync ne transfère que les fichiers dont le contenu
#    a réellement changé (pas ceux dont la mtime diffère mais le contenu
#    est identique).
#  - Sans --delete, les pages obsolètes en local restent côté serveur
#    (on peut les nettoyer manuellement plus tard si nécessaire).
#
# Ce qui sera bel et bien mis à jour à chaque déploiement :
#  - sitemap-index.xml + sitemap-0.xml (nouvelles URLs incluses)
#  - robots.txt (si modifié)
#  - les NOUVELLES pages (nouveaux couples ville/métier)
#  - les pages dont le contenu a vraiment changé (refonte d'un composant,
#    nouvelle variante ajoutée, fix d'un libellé, etc.)
# ============================================================================

set -euo pipefail

# Config — ajuster si nécessaire
VPS_USER="${VPS_USER:-ubuntu}"
VPS_HOST="${VPS_HOST:-137.74.112.253}"
VPS_PATH="${VPS_PATH:-/var/www/entreprises-pro.fr}"

echo "→ Build Astro…"
npx astro build

echo ""
echo "→ Déploiement rsync vers ${VPS_USER}@${VPS_HOST}:${VPS_PATH}"
echo "  (--checksum : seuls les fichiers dont le CONTENU a changé seront transférés)"
echo "  (sans --delete : aucune page existante ne sera supprimée côté serveur)"
echo ""

rsync \
  --archive \
  --checksum \
  --update \
  --human-readable \
  --progress \
  --itemize-changes \
  --exclude='.DS_Store' \
  dist/ \
  "${VPS_USER}@${VPS_HOST}:${VPS_PATH}/"

echo ""
echo "✓ Deploy terminé. Lignes commençant par '<f' = fichiers transférés ;"
echo "  '.f' = inchangés (ignorés)."
