/**
 * Variantes des paragraphes de la home + sous-domaines (hors trades & FAQ).
 * Format : [partie1Variants, partie2Variants] — chaque tableau a 5 entrées.
 */

type Parts = readonly [readonly string[], readonly string[]];

/* ============================================================
   WHY SIGNUP — 3 cartes "Pourquoi vous inscrire"
   ============================================================ */

export const whySignupVariants: { [k in "qualite" | "visibilite" | "tarifs"]: Parts } = {
  qualite: {
    /* dummy ts-trick : on stocke en 2 tableaux mais TS veut typeof Parts */
  } as unknown as Parts,
  visibilite: {} as unknown as Parts,
  tarifs: {} as unknown as Parts,
};

// On redéfinit proprement après pour ne pas se battre avec TS
export const whySignup: Record<"qualite" | "visibilite" | "tarifs", Parts> = {
  qualite: [
    [
      "Chaque entreprise est évaluée sur sa réputation en ligne, ses certifications professionnelles (RGE, Qualibat, Qualifelec), son assurance décennale, son ancienneté",
      "Chaque artisan référencé{{city}} passe par un contrôle approfondi : avis clients vérifiés, certifications (RGE, Qualibat, Qualifelec), garantie décennale, ancienneté de la société",
      "Notre comité éditorial évalue chaque dossier : qualifications professionnelles (RGE, Qualibat, Qualifelec), avis Google et plateformes tierces, assurance décennale, statut administratif",
      "Avant d'intégrer l'annuaire, chaque entreprise est analysée sur ses certifications (RGE, Qualibat, Qualifelec), son ancienneté légale, la qualité de ses prestations et les retours clients",
      "Nous vérifions individuellement les certifications professionnelles (RGE, Qualibat, Qualifelec), l'assurance décennale, l'historique de la société{{city}} et la satisfaction des clients",
    ],
    [
      "et la satisfaction de ses clients. Seuls les artisans répondant à ces critères stricts intègrent l'annuaire.",
      "et la note moyenne des avis clients. Seuls les professionnels validant l'ensemble des critères apparaissent dans nos pages.",
      "et la transparence tarifaire. Notre annuaire ne référence{{city}} que les professionnels qui remplissent l'ensemble de ces exigences.",
      "ainsi que la qualité de la relation client. Seules les entreprises validant nos critères stricts sont retenues.",
      "et la conformité réglementaire. Notre sélection{{city}} garantit aux particuliers un niveau de service homogène et fiable.",
    ],
  ],
  visibilite: [
    [
      "Apparaissez sur les requêtes Google à fort potentiel commercial de votre zone d'intervention — « plombier à Lyon », « couvreur Bordeaux »",
      "Captez le trafic local qualifié{{city}} sur des requêtes ciblées — « électricien Toulouse », « peintre Marseille » — au cœur de votre périmètre",
      "Soyez visible sur les recherches Google à forte intention d'achat — « serrurier urgence Paris », « maçon devis Nice » — dans votre département",
      "Touchez les particuliers qui tapent dans Google « artisan + métier + ville » et trouvent vos services prioritairement sur votre zone",
      "Positionnez votre entreprise{{city}} sur les requêtes géolocalisées à fort taux de conversion — « plombier + ville », « couvreur + département »",
    ],
    [
      "et captez des prospects qualifiés{{city}} grâce à un référencement local optimisé pour les recherches « près de chez moi ».",
      "et générez des contacts directs grâce à notre optimisation SEO local de longue traîne.",
      "et recevez des appels entrants qualifiés grâce à notre stratégie de référencement local Google Business compatible.",
      "et améliorez votre visibilité{{city}} sur les recherches mobiles « près de chez moi » prioritaires aux artisans locaux.",
      "et bénéficiez du référencement naturel optimisé pour les pages locales et les Google Maps.",
    ],
  ],
  tarifs: [
    [
      "Inscription forfaitaire transparente, sans commission sur les chantiers ni frais cachés",
      "Tarification simple au forfait annuel{{city}}, sans pourcentage sur vos devis ni surcoût",
      "Abonnement annuel à prix fixe, aucune commission prélevée sur les missions obtenues",
      "Inscription à coût maîtrisé{{city}}, sans frais de mise en relation ni commission sur signature",
      "Forfait unique annuel transparent, zéro commission sur les contrats signés via l'annuaire",
    ],
    [
      "Une présence pérenne sur l'annuaire, mise à jour gratuite de votre fiche, et statistiques de consultation incluses pour mesurer votre retour sur investissement.",
      "Votre fiche reste active toute l'année, modifications illimitées, et tableau de bord des consultations inclus pour suivre vos retombées.",
      "Présence garantie sur 12 mois, fiche modifiable en autonomie, statistiques de trafic{{city}} en temps réel pour piloter votre visibilité.",
      "Référencement annuel sans frais cachés, mises à jour gratuites de vos coordonnées, données analytiques pour mesurer la rentabilité.",
      "Inscription valable 12 mois, autonomie complète sur votre fiche, indicateurs de performance{{city}} fournis pour mesurer concrètement votre ROI.",
    ],
  ],
};

/* ============================================================
   CTA INSCRIPTION — bandeau orange "Inscrivez-vous maintenant"
   ============================================================ */

export const ctaInscriptionParagraph: Parts = [
  [
    "Référencez votre activité sur les requêtes locales à fort potentiel commercial — « {{tradeOne}} à {{cityName}} », « meilleur {{tradeOne}} {{cityName}} »",
    "Positionnez votre entreprise{{city}} sur des recherches Google géolocalisées à forte intention — « {{tradeOne}} {{cityName}} », « {{tradeOne}} devis {{cityName}} »",
    "Apparaissez sur les requêtes à fort volume dans votre secteur — « {{tradeOne}} urgence {{cityName}} », « {{tradeOne}} pas cher {{cityName}} »",
    "Captez le trafic local qualifié des requêtes commerciales — « {{tradeOne}} + ville » — dans votre zone d'intervention",
    "Devenez visible{{city}} sur les recherches longue traîne géolocalisées — « {{tradeOne}} devis {{cityName}} », « {{tradeOne}} RGE {{cityName}} »",
  ],
  [
    "et captez des prospects qualifiés via un positionnement SEO optimisé, sans commission ni intermédiaire.",
    "et recevez des contacts directs{{city}} par téléphone ou email, sans intermédiation payante ni pourcentage prélevé.",
    "et générez des appels entrants qualifiés grâce à notre référencement naturel optimisé pour les pages locales.",
    "et accédez à un flux de prospects ciblés, sans frais de mise en relation ni commission sur vos signatures.",
    "et profitez d'un trafic SEO maîtrisé{{city}}, en contact direct avec vos futurs clients sans intermédiaire commercial.",
  ],
];

/* ============================================================
   FOOTER — description du site sous le logo
   ============================================================ */

export const footerDescription: Parts = [
  [
    "Annuaire des meilleures entreprises et artisans en France",
    "Plateforme de référence des artisans qualifiés en France",
    "Annuaire indépendant des professionnels du bâtiment en France",
    "Sélection éditoriale d'artisans et entreprises certifiés en France",
    "Répertoire qualifié des artisans et entreprises du bâtiment en France",
  ],
  [
    "Sélectionnés avec rigueur par nos experts pour la qualité de leurs services.",
    "Évalués individuellement selon des critères stricts de qualité et de fiabilité.",
    "Vérifiés sur leurs certifications, ancienneté et satisfaction client par notre équipe.",
    "Choisis pour leur expertise métier, leur sérieux et leur conformité réglementaire.",
    "Référencés après contrôle des qualifications professionnelles et de l'assurance décennale.",
  ],
];

/* ============================================================
   TITRES (h1) DE LA HOME SOUS-DOMAINE & DES PAGES MÉTIER
   ============================================================ */

/**
 * H1 home sous-domaine ville. Le suffixe ville est ajouté à la fin
 * (paramètre nomA = "à Paris", "au Havre"…).
 */
export const cityHomeH1: Parts = [
  [
    "Les meilleures",
    "Le top des",
    "Sélection des",
    "Notre annuaire des",
    "Les plus fiables",
  ],
  [
    "entreprises et artisans",
    "professionnels du bâtiment",
    "artisans qualifiés",
    "entreprises certifiées",
    "artisans recommandés",
  ],
];

/**
 * H2 section métiers sur la home sous-domaine. Le suffixe ville est ajouté.
 */
export const cityHomeMetiersH2: Parts = [
  [
    "9 métiers d'artisans référencés",
    "Tous les corps de métiers présents",
    "9 spécialités du bâtiment couvertes",
    "Découvrez les 9 métiers disponibles",
    "9 catégories d'artisans sélectionnés",
  ],
  [
    "à votre service",
    "près de chez vous",
    "dans votre commune",
    "pour vos travaux",
    "à proximité",
  ],
];

/**
 * H1 page métier-dans-ville. Suffixe = nomA de la ville.
 */
export const cityTradeH1: Parts = [
  [
    "Les meilleurs",
    "Top 10 des meilleurs",
    "Notre sélection des",
    "Les plus recommandés",
    "Annuaire qualifié des",
  ],
  /* Pas de partie 2 ici, on injecte directement {trade}Plural + city.nomA */
  [""],
];

/**
 * H2 podium des entreprises sur la page trade-in-city.
 */
export const podiumH2: Parts = [
  [
    "Notre podium des",
    "Le top 3 des",
    "Les 3 meilleurs",
    "Sélection des 3 meilleurs",
    "Notre coup de cœur :",
  ],
  [""],
];

/**
 * META DESCRIPTION pages top (« meilleurs X à Ville »).
 * Format : 2 parties × 5 variantes = 25 combinaisons possibles.
 * Placeholders supportés : {{trade}} (plombiers, couvreurs…),
 * {{tradeOne}} (plombier au singulier), {{city}} (à Paris), {{cp}}, {{dept}}.
 *
 * On vise 140-160 caractères assemblés pour rester dans la fenêtre SERP
 * sans troncature « ... ».
 */
export const tradeCityMetaDescription: Parts = [
  [
    "Top des meilleurs {{trade}} {{city}} ({{cp}}) sélectionnés par notre comité éditorial sur leurs certifications, leur ancienneté et leurs avis clients.",
    "Découvrez notre sélection des meilleurs {{trade}} {{city}} ({{cp}}) : entreprises notées, certifiées RGE/Qualibat et vérifiées par nos experts.",
    "Annuaire des meilleurs {{trade}} {{city}} ({{cp}}) — fiches détaillées, avis Google, certifications professionnelles et coordonnées en accès direct.",
    "Trouvez un {{tradeOne}} qualifié {{city}} ({{cp}}) parmi notre top éditorial : artisans certifiés, avis vérifiés et coordonnées disponibles immédiatement.",
    "Notre classement des meilleurs {{trade}} {{city}} ({{cp}}) : ancienneté contrôlée, assurance décennale, certifications et notes Google vérifiées.",
  ],
  [
    "Comparez les fiches, consultez les avis et contactez directement le professionnel adapté à votre projet — sans intermédiaire ni commission.",
    "Devis gratuits, contact direct par téléphone ou email, aucun intermédiaire payant : choisissez l'artisan qui correspond à vos travaux.",
    "Comparez les notes clients, les prestations et le savoir-faire de chaque entreprise pour trouver l'artisan le plus adapté à votre chantier.",
    "Téléphone, adresse, avis et prestations pour chaque artisan : prenez contact en direct, gratuitement et sans frais de mise en relation.",
    "Sélection établie sur des critères stricts pour vous garantir qualité, fiabilité et transparence tarifaire dès le premier contact.",
  ],
];

/**
 * Lead/sous-titre du hero page ville. {city.nomA} + {city.postalCode}
 * sont injectés dans le template via placeholders {{city}} et {{cp}}.
 */
export const cityHeroLead: Parts = [
  [
    "Sélection rigoureuse des professionnels du bâtiment et de l'artisanat {{city}} ({{cp}}).",
    "Notre équipe a sélectionné pour vous les meilleurs artisans qualifiés {{city}} ({{cp}}).",
    "Découvrez les artisans et entreprises du bâtiment référencés {{city}} ({{cp}}) par notre comité éditorial.",
    "Top des entreprises et artisans qualifiés du BTP {{city}} ({{cp}}), évalués selon des critères stricts.",
    "Annuaire local des artisans de confiance {{city}} ({{cp}}), vérifiés et notés par nos experts.",
  ],
  [
    "Plombier, couvreur, électricien, peintre, maçon : trouvez un artisan qualifié pour vos travaux à proximité.",
    "Plomberie, couverture, électricité, peinture, maçonnerie : un professionnel sérieux pour chaque projet.",
    "Trouvez plombier, couvreur, électricien, peintre ou maçon près de chez vous en quelques clics.",
    "Comparez les meilleurs plombiers, couvreurs, électriciens, peintres et maçons de votre ville.",
    "Contactez directement un plombier, couvreur, électricien, peintre ou maçon de confiance.",
  ],
];

/* ============================================================
   LEAD BANNER — banner « Contactez un artisan » sur pages top
   Placeholders : {{tradeOne}} (singulier), {{trade}} (pluriel),
                  {{city}} (« à Paris »).
   2 variantes de titre × 3 variantes de description = 6 combinaisons
   stables par couple (ville, métier) via le seed.
   ============================================================ */
/* Titre du lead banner : NON variable — un libellé fixe par métier
   construit à partir de `trade.domain` (« couverture », « peinture »…)
   directement dans BusinessListing.astro. */

export const leadBannerDescription: readonly string[] = [
  "Nous vous aidons à trouver le meilleur {{tradeOne}} qui correspond à votre projet {{city}} : décrivez-nous votre besoin et notre équipe vous met en relation avec un professionnel adapté.",
  "Notre équipe sélectionne pour vous le {{tradeOne}} {{city}} qui répond le mieux à votre demande — qualifications, disponibilité et budget pris en compte pour vous garantir un devis sur-mesure.",
  "Plutôt que de chercher seul, laissez-nous identifier le {{tradeOne}} {{city}} le plus adapté à vos travaux : un seul formulaire, et nous vous orientons vers le professionnel le mieux placé pour votre projet.",
];
