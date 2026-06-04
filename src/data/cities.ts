/**
 * Liste des 990 communes françaises les plus peuplées (top 990).
 * Source : fichier `communes-top-1000-v2.json` fourni, tronqué aux 990
 * premiers rangs et nettoyé du mojibake d'encodage UTF-8/Latin-1.
 *
 * 5 slugs en collision dans le top 990 ont été désambiguïsés par suffixe
 * du code département :
 *   - saint-denis-93 / saint-denis-974
 *   - saint-louis-68 / saint-louis-974
 *   - saint-joseph-972 / saint-joseph-974
 *   - sainte-marie-972 / sainte-marie-974
 *   - la-trinite-06 / la-trinite-972
 */

export interface City {
  slug: string;
  name: string;
  postalCode: string;
  department: string;
  region: string;
  population: number;
  /** Préposition complète, ex. "à Paris", "au Havre", "aux Mureaux" */
  nomA: string;
  /** Forme complément, ex. "de Paris", "du Havre", "des Sables-d'Olonne" */
  nomDe: string;
  /** Code INSEE, identifiant stable (non utilisé pour le routage). */
  inseeCode: string;
}

import rawCities from "./cities-data.json";

export const cities: City[] = rawCities as City[];

export const getCityBySlug = (slug: string): City | undefined =>
  cities.find((c) => c.slug === slug);
