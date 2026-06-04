/**
 * Système de variantes pour générer du contenu unique par sous-domaine.
 *
 * Objectif SEO : éviter le « duplicate content » entre les 100+ pages de
 * villes en variant les paragraphes/titres tout en gardant la même
 * densité de mots-clés.
 *
 * Principe :
 * - Chaque bloc de texte est défini comme N parties, chaque partie ayant
 *   5 variantes synonymiques (mêmes mots-clés, formulation différente).
 * - Un hash djb2 du slug de la ville (+ une clé contextuelle) sélectionne
 *   l'index 0-4 de chaque partie de façon déterministe.
 * - Même ville + même clé → toujours la même variante (stable entre builds).
 * - Villes différentes → presque toujours des variantes différentes.
 */

/** Hash djb2 — rapide, déterministe, distribution correcte. */
export function djb2(s: string): number {
  let hash = 5381;
  for (let i = 0; i < s.length; i++) {
    hash = (hash << 5) + hash + s.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

/** Pioche une variante déterministe en fonction d'un seed. */
export function pickVariant<T>(variants: readonly T[], seed: string): T {
  return variants[djb2(seed) % variants.length];
}

/**
 * Assemble plusieurs blocs variants en une seule chaîne.
 * `parts[i]` est un tableau de variantes pour la position i.
 */
export function assemble(
  parts: readonly (readonly string[])[],
  seedBase: string,
  separator = " ",
): string {
  return parts
    .map((variants, i) => pickVariant(variants, `${seedBase}-p${i}`))
    .join(separator);
}

/**
 * Seed par défaut pour les pages globales (home, /metiers, pages légales).
 * Les pages spécifiques à une ville passent leur propre seed via les props
 * des composants (`seed={city.slug}`), ce qui donne des variantes uniques
 * sans avoir besoin d'un build par ville.
 */
export const MAIN_SEED = "main";

/**
 * Remplace les jetons `{{city}}` dans un texte par le nom de la ville
 * (préfixé d'un espace : « à Paris », « au Havre »…). Sur le site principal
 * (cityName vide), le jeton et l'espace qui le précède sont supprimés
 * pour garder une phrase grammaticalement valide.
 *
 * Exemple :
 *   "et captez des prospects qualifiés{{city}} grâce à un référencement"
 *     → "et captez des prospects qualifiés à Paris grâce à un référencement"
 *     → "et captez des prospects qualifiés grâce à un référencement" (main)
 */
export function injectCity(text: string, cityName: string | null | undefined): string {
  if (!cityName) {
    // Strip " {{city}}" et "{{city}}" pour ne pas laisser de double-espace
    return text.replace(/ ?\{\{city\}\}/g, "");
  }
  return text.replace(/\{\{city\}\}/g, ` ${cityName}`);
}
