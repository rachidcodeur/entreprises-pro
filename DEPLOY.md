# Déploiement & mises à jour incrémentales

## TL;DR

```bash
# Ajouter des villes ou des artisans (modifier src/data/* ou data/*.json)
# Puis :
./scripts/deploy.sh
```

`rsync --checksum` ne transfère **que les fichiers dont le contenu a réellement changé**. Les pages existantes restent intactes côté serveur tant que leur contenu local ne change pas.

## Pourquoi les pages existantes restent stables

Le système de variants (`src/lib/variants.ts`) utilise un **seed déterministe** basé sur le slug de la ville et/ou du métier de la page :

```ts
pickVariant(faqVariants, `${city.slug}-${trade.slug}-banner-title`)
```

Conséquence : **ajouter une nouvelle ville ou un nouveau métier ne change PAS les variantes choisies sur les pages existantes**. Chaque page conserve sa version stable build après build.

Combiné avec `compressHTML: true` + assets aux noms hashés, le HTML généré est **byte-identique** entre deux builds tant que les données sources n'ont pas bougé.

## Workflow d'ajout

### Ajouter de nouvelles villes

1. Compléter `src/data/cities-data.json` (déjà 990 villes — la plupart sont déjà présentes).
2. (Aucune autre étape côté code — `getStaticPaths` génère automatiquement les pages `/villes/[city]` pour les villes ayant du contenu.)

### Ajouter des entreprises

1. **Couvreurs** : ajouter un nouveau fichier `data/couvreurs_batch_NN.json` et l'importer dans `src/data/businesses.ts`, ou enrichir un batch existant.
2. **Autres métiers** : créer `data/[trade]_batch_NN.json` et le wirer dans `businesses.ts` selon le même pattern que les couvreurs.
3. Pour les ajouts ponctuels : enrichir directement le tableau `seedBusinesses` dans `businesses.ts`.

### Effet sur le sitemap

`sitemap-0.xml` est **régénéré à chaque build** par `@astrojs/sitemap` à partir des routes statiques. Les nouvelles pages y apparaissent automatiquement, et `rsync --checksum` détecte le changement → le sitemap est uploadé. Google le re-parse à sa prochaine visite (signalable manuellement via Google Search Console pour accélérer).

## Détails du rsync

```bash
rsync \
  --archive          # permissions + timestamps + récursif
  --checksum         # compare par HASH du contenu (pas par mtime)
  --update           # refuse d'écraser un fichier serveur plus récent
  --itemize-changes  # affiche '<f' pour transferts, '.f' pour ignorés
  --exclude='.DS_Store'
  dist/  user@vps:/var/www/entreprises-pro.fr/
```

**Important : pas de `--delete`** → les pages obsolètes en local ne sont jamais supprimées côté serveur. C'est volontaire pour la stabilité, mais à garder en tête si tu réorganises l'arborescence.

## Si tu veux forcer un re-upload complet

```bash
# Re-transfère tout (utile après refonte d'un composant partagé)
rsync -av --progress dist/ ubuntu@137.74.112.253:/var/www/entreprises-pro.fr/
```

## Variables d'environnement

```bash
VPS_USER=ubuntu \
VPS_HOST=137.74.112.253 \
VPS_PATH=/var/www/entreprises-pro.fr \
./scripts/deploy.sh
```
