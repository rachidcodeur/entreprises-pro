export interface Trade {
  slug: string;
  name: string;
  namePlural: string;
  /** Nom du domaine d'activité (féminin/masculin selon le mot).
   *  Utilisé dans les phrases « Demandez un devis {domain} gratuit »
   *  où on parle du métier comme prestation, pas comme personne. */
  domain: string;
  description: string;
  icon: string;
}

/**
 * Les 9 métiers de l'artisanat affichés sur la page d'accueil.
 * Les slugs sont utilisés pour /metiers/{slug} et /metiers/{slug}/{ville}.
 */
export const trades: Trade[] = [
  {
    slug: "couvreur",
    name: "Couvreur",
    namePlural: "Couvreurs",
    domain: "couverture",
    description:
      "Réfection complète de toiture, démoussage, pose de tuiles, ardoises ou zinc, étanchéité, isolation par l'extérieur (ITE) et entretien des chéneaux par des couvreurs-zingueurs certifiés Qualibat et RGE.",
    icon: "roof",
  },
  {
    slug: "plombier",
    name: "Plombier",
    namePlural: "Plombiers",
    domain: "plomberie",
    description:
      "Dépannage urgent fuite d'eau, débouchage canalisation, installation de chauffe-eau, rénovation de salle de bains et raccordement sanitaire assurés par des plombiers-chauffagistes expérimentés et assurés.",
    icon: "plumbing",
  },
  {
    slug: "serrurier",
    name: "Serrurier",
    namePlural: "Serruriers",
    domain: "serrurerie",
    description:
      "Ouverture de porte 24/7, remplacement de cylindre, pose de serrures multipoints A2P, blindage anti-effraction et installation de portes blindées par des serruriers de confiance affiliés aux assurances habitation.",
    icon: "lock",
  },
  {
    slug: "electricien",
    name: "Électricien",
    namePlural: "Électriciens",
    domain: "électricité",
    description:
      "Mise aux normes NF C 15-100, tableau électrique, rénovation complète, domotique, borne de recharge véhicule électrique et dépannage 7j/7 par des électriciens certifiés Qualifelec et habilités B2V.",
    icon: "bolt",
  },
  {
    slug: "peintre",
    name: "Peintre",
    namePlural: "Peintres en bâtiment",
    domain: "peinture",
    description:
      "Peinture intérieure et extérieure, ravalement de façade, pose de papier peint, enduits décoratifs, traitement anti-humidité et préparation des supports par des peintres en bâtiment expérimentés.",
    icon: "brush",
  },
  {
    slug: "elagueur",
    name: "Élagueur",
    namePlural: "Élagueurs",
    domain: "élagage",
    description:
      "Élagage en hauteur, abattage sécurisé, démontage par rétention, dessouchage, taille raisonnée et évacuation des déchets verts par des élagueurs-grimpeurs formés au CS Arboriste Élagueur.",
    icon: "tree",
  },
  {
    slug: "macon",
    name: "Maçon",
    namePlural: "Maçons",
    domain: "maçonnerie",
    description:
      "Construction de maison individuelle, extension, ouverture de mur porteur, dalle béton, ravalement et création de piscine maçonnée par des maçons qualifiés garants de la décennale et du DTU 20.1.",
    icon: "trowel",
  },
  {
    slug: "menuisier",
    name: "Menuisier",
    namePlural: "Menuisiers",
    domain: "menuiserie",
    description:
      "Pose de fenêtres bois, alu ou PVC, escaliers sur mesure, agencement de cuisine, dressing, parquet massif et menuiserie extérieure par des menuisiers ébénistes garants des labels Origine France Garantie.",
    icon: "saw",
  },
  {
    slug: "demenageur",
    name: "Déménageur",
    namePlural: "Déménageurs",
    domain: "déménagement",
    description:
      "Déménagement clé en main, monte-meubles, emballage fragile, garde-meubles sécurisé et déménagement longue distance par des entreprises agréées Chambre Syndicale du Déménagement et assurées tous risques.",
    icon: "truck",
  },
];

export const getTradeBySlug = (slug: string): Trade | undefined =>
  trades.find((t) => t.slug === slug);
