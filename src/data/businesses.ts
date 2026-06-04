/**
 * Données entreprises — sources :
 * 1. Liste seed historique (plombiers Nantes, exemple inspiration)
 * 2. JSON couvreurs scrapés via Google Places API
 *    (data/couvreurs_batch_*.json — 3 batches mergés au build)
 *
 * Le rang dans le tableau JSON détermine le classement affiché :
 *   - Positions 1-3  → top 3 avec design « podium » mis en avant
 *   - Positions 4-10 → liste classique
 */

import batch01 from "../../data/couvreurs_batch_01.json";
import batch02 from "../../data/couvreurs_batch_02.json";
import batch03 from "../../data/couvreurs_batch_03.json";

export interface Business {
  id: string;
  tradeSlug: string;
  citySlug: string;
  rank: number;
  name: string;
  address: string;
  phone?: string;
  description: string;
  image?: string;
  /** Note Google /5 — affichée sur la fiche */
  rating?: number;
  /** Nombre d'avis Google */
  ratingCount?: number;
}

/* --------------------------------------------------------------
   Liste seed (plombiers Nantes — exemple historique du screenshot)
   -------------------------------------------------------------- */
const seedBusinesses: Business[] = [
  {
    id: "plombier-nantes-1",
    tradeSlug: "plombier",
    citySlug: "nantes",
    rank: 1,
    name: "Ze Plombier",
    address: "25 Rue Petite Biesse, 44000 Nantes",
    phone: "02 85 52 00 00",
    description:
      "Ze Plombier est une entreprise innovante de plomberie et chauffage à Nantes, active depuis 2010. Premier dans l'utilisation du vélo cargo, elle propose une alternative écologique pour ses interventions, alliant expertise technique et respect de l'environnement. Forte d'une équipe qualifiée, elle répond rapidement aux besoins de ses clients tout en minimisant son impact environnemental.",
  },
  {
    id: "plombier-nantes-2",
    tradeSlug: "plombier",
    citySlug: "nantes",
    rank: 2,
    name: "AB Plomberie",
    address: "33 rue du Pressé Tison, 44300 Nantes",
    phone: "06 45 67 88 43",
    description:
      "AB Plomberie, située à Nantes, est votre partenaire de confiance pour tous vos besoins en plomberie et chauffage. Spécialisée dans la rénovation et le remplacement de chauffe-eau, l'entreprise excelle aussi dans la pose de bain, l'installation de salle de bain, le dépannage et la transformation de salle de bain.",
  },
  {
    id: "plombier-nantes-3",
    tradeSlug: "plombier",
    citySlug: "nantes",
    rank: 3,
    name: "Vincent Mattos",
    address: "75 rue des hauts pavés, 44000 Nantes",
    phone: "06 62 03 01 10",
    description:
      "Plombier familial Mattos Vincent est une entreprise nantaise de plomberie et chauffage, spécialisée dans les travaux de plomberie et de dépannage. Forte de plus de 15 ans d'expérience, elle accompagne ses clients dans toutes les situations.",
  },
  {
    id: "plombier-nantes-4",
    tradeSlug: "plombier",
    citySlug: "nantes",
    rank: 4,
    name: "AMS Services",
    address: "1 rue Lafayette, 44000 Nantes",
    phone: "06 10 14 87 56",
    description:
      "AMS Services est une entreprise de plomberie spécialisée dans le dépannage à Nantes et ses environs. Que ce soit pour un évier bouché, un problème de WC ou une fuite de chauffe-eau, AMS Services intervient rapidement.",
  },
  {
    id: "plombier-nantes-5",
    tradeSlug: "plombier",
    citySlug: "nantes",
    rank: 5,
    name: "C'est le Plombier",
    address: "9 rue Kleber, 44000 Nantes",
    phone: "02 40 75 08 61",
    description:
      "C'est le Plombier est une entreprise artisanale spécialisée dans les services de plomberie, vitrerie et serrurerie. Fondée par la famille Durand, l'entreprise met à disposition son expertise et son savoir-faire pour tous travaux d'installation, réparation et dépannage.",
  },
  {
    id: "plombier-nantes-6",
    tradeSlug: "plombier",
    citySlug: "nantes",
    rank: 6,
    name: "Atlant'eco - Plombier & Chauffagiste à Nantes",
    address: "12 Rue Kepler, 44240 La Chapelle-sur-Erdre, France",
    phone: "02 28 24 48 41",
    description:
      "Atlant'Eco - Plombier & Chauffagiste à Nantes est votre partenaire de confiance pour la mise aux normes de votre système de chauffage lors de projets de rénovation.",
  },
  {
    id: "plombier-nantes-7",
    tradeSlug: "plombier",
    citySlug: "nantes",
    rank: 7,
    name: "DU'EAU PLOMBERIE",
    address: "2 Av. des Renouillères, 44300 Nantes, France",
    phone: "06 60 84 55 32",
    description:
      "DU'EAU PLOMBERIE CHAUFFAGE, basée à Nantes, est votre expert en plomberie pour tous vos besoins en plomberie et chauffage.",
  },
  {
    id: "plombier-nantes-8",
    tradeSlug: "plombier",
    citySlug: "nantes",
    rank: 8,
    name: "ADORÉNOV PLOMBERIE",
    address: "2 Rue Sarrazin, 44000 Nantes, France",
    phone: "06 67 51 51 97",
    description:
      "ADORÉNOV PLOMBERIE est une entreprise spécialisée dans les services de plomberie, offrant une gamme complète de prestations pour répondre aux besoins de ses clients.",
  },
  {
    id: "plombier-nantes-9",
    tradeSlug: "plombier",
    citySlug: "nantes",
    rank: 9,
    name: "Vincent gourbiliere",
    address: "10 Av. Jean Baptiste Vigier, 44000 Nantes, France",
    phone: "06 23 71 59 21",
    description:
      "Vincent Gourbilière est un artisan plombier-chauffagiste reconnu pour son expertise de 15 ans dans le domaine.",
  },
  {
    id: "plombier-nantes-10",
    tradeSlug: "plombier",
    citySlug: "nantes",
    rank: 10,
    name: "Franck DERODE Plomberie",
    address: "14 Rue du Sacré Cœur, 44000 Nantes, France",
    phone: "06 63 75 79 90",
    description:
      "Franck DERODE Plomberie, entreprise artisanale plombier-chauffagiste à Nantes, allie expertise et savoir-faire grâce à une formation prestigieuse chez les Compagnons du Tour de France.",
  },
];

/* --------------------------------------------------------------
   Loader couvreurs : merge des 3 batches JSON
   -------------------------------------------------------------- */
interface CouvreurEntry {
  name: string;
  address: string;
  phone: string | null;
  website: string | null;
  rating: number | null;
  rating_count: number | null;
  place_id: string;
  description: string;
}

interface CouvreurCity {
  city: string;
  department: string;
  slug: string;
  url: string;
  couvreurs: CouvreurEntry[];
}

interface CouvreurBatch {
  meta: Record<string, unknown>;
  cities: CouvreurCity[];
}

const couvreurBatches: CouvreurBatch[] = [
  batch01 as CouvreurBatch,
  batch02 as CouvreurBatch,
  batch03 as CouvreurBatch,
];

/** Normalise un numéro téléphone format international vers format français lisible */
function normalizePhone(p: string | null | undefined): string | undefined {
  if (!p) return undefined;
  // "+33 6 50 17 69 91" → "06 50 17 69 91"
  return p.replace(/^\+33\s?/, "0").trim();
}

const couvreursBusinesses: Business[] = [];
for (const batch of couvreurBatches) {
  for (const cityBlock of batch.cities) {
    cityBlock.couvreurs.forEach((c, idx) => {
      couvreursBusinesses.push({
        id: `couvreur-${cityBlock.slug}-${c.place_id}`,
        tradeSlug: "couvreur",
        citySlug: cityBlock.slug,
        rank: idx + 1, // l'ordre dans le JSON = le rang du top
        name: c.name,
        address: c.address,
        phone: normalizePhone(c.phone),
        description: c.description,
        rating: c.rating ?? undefined,
        ratingCount: c.rating_count ?? undefined,
      });
    });
  }
}

/* --------------------------------------------------------------
   Export consolidé
   -------------------------------------------------------------- */
export const businesses: Business[] = [
  ...seedBusinesses,
  ...couvreursBusinesses,
];

export const getBusinessesForCityTrade = (
  tradeSlug: string,
  citySlug: string,
): Business[] =>
  businesses
    .filter((b) => b.tradeSlug === tradeSlug && b.citySlug === citySlug)
    .sort((a, b) => a.rank - b.rank);

/* --------------------------------------------------------------
   Helpers couverture — quels métiers / villes ont du contenu ?
   Utilisés pour la home (filtrer villes vides + afficher "À venir"
   sur les métiers sans data) et les pages d'atterrissage ville.
   -------------------------------------------------------------- */

/** Sets pré-calculés pour des lookups O(1) en SSG. */
const _citiesWithContent = new Set(businesses.map((b) => b.citySlug));
const _tradesWithContent = new Set(businesses.map((b) => b.tradeSlug));
const _cityTradeKeys = new Set(
  businesses.map((b) => `${b.citySlug}::${b.tradeSlug}`),
);

export const hasCityContent = (citySlug: string): boolean =>
  _citiesWithContent.has(citySlug);

export const hasTradeContent = (tradeSlug: string): boolean =>
  _tradesWithContent.has(tradeSlug);

export const hasCityTradeContent = (
  citySlug: string,
  tradeSlug: string,
): boolean => _cityTradeKeys.has(`${citySlug}::${tradeSlug}`);

/** Slugs de villes ayant au moins 1 entreprise, triés par ordre du JSON cities. */
export const citiesWithContentSlugs: readonly string[] = Array.from(
  _citiesWithContent,
);
