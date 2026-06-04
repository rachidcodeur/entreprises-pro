/**
 * Variantes des descriptions de métiers — 9 trades × 2 parties × 5 variantes.
 * Chaque variante conserve les mots-clés SEO essentiels (Qualibat, RGE,
 * décennale, NF, etc.) en variant la formulation.
 */

export type TradeVariants = {
  /** Tableau [partie1Variants, partie2Variants] — chaque tableau a 5 entrées */
  parts: readonly [readonly string[], readonly string[]];
};

export const tradeDescriptionVariants: Record<string, TradeVariants> = {
  couvreur: {
    parts: [
      [
        "Réfection complète de toiture, démoussage, pose de tuiles, ardoises ou zinc, étanchéité et isolation par l'extérieur (ITE)",
        "Travaux de couverture neuve, traitement de charpente, pose de fenêtres de toit Velux, gouttières aluminium et zinguerie",
        "Rénovation et réparation de toiture, isolation des combles, traitement anti-mousse, pose de tuiles canal ou ardoises naturelles",
        "Couverture en zinc, tuiles plates, ardoises ou bac acier, étanchéité toiture-terrasse et installation de chéneaux",
        "Pose et entretien de couverture, démoussage hydrofuge, réparation après tempête, désamiantage et création de lucarnes",
      ],
      [
        "par des couvreurs-zingueurs certifiés Qualibat et RGE.",
        "réalisés par des artisans formés au CAP Couvreur, garants décennale.",
        "assurés par des couvreurs expérimentés disposant des qualifications RGE Qualibat 3111.",
        "confiés à des couvreurs professionnels avec assurance décennale et certifications reconnues.",
        "exécutés par des couvreurs qualifiés respectant les DTU série 40 et les normes en vigueur.",
      ],
    ],
  },
  plombier: {
    parts: [
      [
        "Dépannage urgent fuite d'eau, débouchage canalisation, installation de chauffe-eau, rénovation de salle de bains et raccordement sanitaire",
        "Recherche de fuite, remplacement de chauffe-eau thermodynamique, pose de robinetterie, dépannage WC et installation de douche à l'italienne",
        "Plomberie générale, dépannage 24/7, installation de cumulus, débouchage tuyauterie haute pression, raccordement gaz et chauffage",
        "Intervention urgente fuite et dégât des eaux, pose et raccordement de chauffe-eau, rénovation complète salle de bains et WC suspendus",
        "Détection de fuite par caméra thermique, remplacement de canalisations, installation sanitaire et plomberie chauffage tout corps d'état",
      ],
      [
        "assurés par des plombiers-chauffagistes expérimentés et assurés.",
        "réalisés par des artisans plombiers certifiés et couverts par une assurance décennale.",
        "confiés à des plombiers diplômés CAP/BP Plomberie avec attestation de capacité gaz.",
        "exécutés par des plombiers-chauffagistes RGE QualiPAC et QualiGaz garants décennale.",
        "pris en charge par des plombiers professionnels disposant de la qualification PG Naturalia et RGE.",
      ],
    ],
  },
  serrurier: {
    parts: [
      [
        "Ouverture de porte 24/7, remplacement de cylindre, pose de serrures multipoints A2P, blindage anti-effraction et installation de portes blindées",
        "Dépannage serrurerie d'urgence, ouverture porte claquée ou bloquée, pose de serrure 3 ou 5 points, mise en sécurité après effraction",
        "Installation de serrures certifiées A2P*** Picard, Fichet ou Vachette, blindage de porte, pose de cylindres de haute sécurité et coffres-forts",
        "Ouverture de toutes serrures sans dégâts, remplacement de cylindres européens, installation de portes blindées et serrures connectées",
        "Mise en conformité serrurerie habitation et tertiaire, pose de cylindres bumping-proof, blindage de porte et installation d'organigramme de clés",
      ],
      [
        "par des serruriers de confiance affiliés aux assurances habitation.",
        "par des artisans serruriers certifiés CNPP et agréés par les compagnies d'assurance.",
        "confiés à des serruriers diplômés CAP Serrurerie-Métallerie avec assurance décennale.",
        "réalisés par des serruriers professionnels disposant de l'agrément des grandes marques A2P.",
        "assurés par des serruriers spécialistes Picard, Fichet, Vachette et Mottura, intervention en moins de 30 minutes.",
      ],
    ],
  },
  electricien: {
    parts: [
      [
        "Mise aux normes NF C 15-100, tableau électrique, rénovation complète, domotique, borne de recharge véhicule électrique et dépannage 7j/7",
        "Installation électrique neuve ou rénovation, mise en sécurité tableau, pose de prises et interrupteurs, IRVE et tableaux divisionnaires",
        "Refonte d'installation électrique, diagnostic Consuel, pose de domotique KNX, bornes IRVE et raccordement Linky",
        "Dépannage panne électrique, mise aux normes consuel, installation de chauffage électrique, pompe à chaleur et borne de recharge IRVE",
        "Tirage de câbles, pose de tableau électrique secondaire, mise en conformité, installation domotique et borne véhicule électrique 7-22 kW",
      ],
      [
        "par des électriciens certifiés Qualifelec et habilités B2V.",
        "réalisés par des électriciens disposant de la qualification Qualifelec IRVE niveau 2 et 3.",
        "confiés à des artisans électriciens diplômés Brevet Professionnel et garants décennale.",
        "assurés par des électriciens RGE Qualifelec Mention Énergies Renouvelables et IRVE.",
        "exécutés par des électriciens professionnels formés à la norme NF C 15-100 et certifications Qualifelec.",
      ],
    ],
  },
  peintre: {
    parts: [
      [
        "Peinture intérieure et extérieure, ravalement de façade, pose de papier peint, enduits décoratifs, traitement anti-humidité",
        "Mise en peinture neuf et rénovation, pose de revêtements muraux, enduits à la chaux, badigeon et stucco vénitien",
        "Décoration murale, peinture acrylique ou glycéro, ravalement façade enduit minéral, pose de papier intissé et béton ciré",
        "Travaux de peinture résidentielle et tertiaire, ravalement immeuble, traitement façade hydrofuge et peinture de sol",
        "Application de peintures décoratives, mises en couleur sur mesure, ravalement complet et préparation des supports",
      ],
      [
        "et préparation des supports par des peintres en bâtiment expérimentés.",
        "par des peintres en bâtiment qualifiés CAP Peinture, garants décennale.",
        "confiés à des artisans peintres formés aux techniques traditionnelles et modernes, assurance professionnelle incluse.",
        "réalisés par des peintres décorateurs disposant des qualifications Qualibat 6112 et 6131.",
        "exécutés par des peintres en bâtiment certifiés RGE pour les travaux d'isolation par l'extérieur.",
      ],
    ],
  },
  elagueur: {
    parts: [
      [
        "Élagage en hauteur, abattage sécurisé, démontage par rétention, dessouchage, taille raisonnée et évacuation des déchets verts",
        "Taille douce, élagage en grimpé, abattage par démontage avec nacelle, broyage de souche et entretien d'arbres fruitiers",
        "Élagage haies et arbres, abattage périlleux en zone urbaine, taille de formation et taille architecturée, dessouchage mécanique",
        "Démontage d'arbres dangereux, élagage de mise en sécurité, abattage tronçonné, broyage de branches et création de paillis",
        "Taille en rideau, élagage selon norme NF P98-650, abattage forestier, dessouchage rotor et entretien des espaces verts",
      ],
      [
        "par des élagueurs-grimpeurs formés au CS Arboriste Élagueur.",
        "réalisés par des grimpeurs-élagueurs titulaires du certificat de spécialisation et assurance décennale.",
        "confiés à des élagueurs professionnels disposant du CS Taille et Soins aux Arbres et matériel adapté.",
        "assurés par des arboristes-grimpeurs formés EPI antichute et certifiés en travail en hauteur.",
        "exécutés par des élagueurs diplômés CS Arboriste, équipés en cordes et nacelles élévatrices.",
      ],
    ],
  },
  macon: {
    parts: [
      [
        "Construction de maison individuelle, extension, ouverture de mur porteur, dalle béton, ravalement et création de piscine maçonnée",
        "Maçonnerie générale, fondations, murs en parpaing ou brique, dallage extérieur, terrassement et création de terrasse",
        "Gros œuvre neuf et rénovation, ouverture de baie, pose de linteau, dalle béton armé et création de chape liquide",
        "Construction d'extension de maison, surélévation, abattage de cloison porteuse, dallage et création de cheminée maçonnée",
        "Maçonnerie pierre et béton, ouverture de mur, pose de poutre IPN, fondations renforcées et création de muret de soutènement",
      ],
      [
        "par des maçons qualifiés garants de la décennale et du DTU 20.1.",
        "réalisés par des artisans maçons CAP Maçon disposant de la garantie décennale.",
        "confiés à des maçons diplômés Brevet Professionnel et certifiés Qualibat 2113.",
        "assurés par des maçons expérimentés respectant les DTU 20.1, 21 et 23.1 du bâtiment.",
        "exécutés par des maçons certifiés Qualibat et garants des règles de l'art du bâti ancien et moderne.",
      ],
    ],
  },
  menuisier: {
    parts: [
      [
        "Pose de fenêtres bois, alu ou PVC, escaliers sur mesure, agencement de cuisine, dressing, parquet massif et menuiserie extérieure",
        "Fabrication d'escalier sur mesure, pose de menuiseries extérieures double vitrage, agencement intérieur et création de placard",
        "Menuiserie intérieure et extérieure, pose de portes blindées, fenêtres mixtes bois-alu, parquet contrecollé et création de bibliothèque",
        "Création d'escalier hélicoïdal ou droit, pose de fenêtres triple vitrage, agencement cuisine, dressing et meubles sur mesure",
        "Fabrication de cuisine sur mesure, pose de portes coulissantes, parquet flottant, isolation par menuiseries et création de claustra",
      ],
      [
        "par des menuisiers ébénistes garants des labels Origine France Garantie.",
        "réalisés par des menuisiers diplômés CAP Menuiserie avec qualification Qualibat 4311.",
        "confiés à des artisans menuisiers-ébénistes RGE et assurance décennale du bâtiment.",
        "assurés par des menuisiers professionnels titulaires du certificat Qualibat 4322 et garants décennale.",
        "exécutés par des menuisiers experts disposant des labels Pro France et NF DTU 36.5 menuiserie extérieure.",
      ],
    ],
  },
  demenageur: {
    parts: [
      [
        "Déménagement clé en main, monte-meubles, emballage fragile, garde-meubles sécurisé et déménagement longue distance",
        "Déménagement local et national, location de monte-charge, emballage professionnel, transport piano et œuvres d'art",
        "Service de déménagement complet avec emballage, démontage, monte-meubles et garde-meubles sous vidéo-surveillance",
        "Déménagement entreprise et particulier, transfert de bureaux, monte-charge extérieur, emballage et déballage assurés",
        "Déménagement national et international, formules économique ou clé en main, garde-meubles modulable et transport sécurisé",
      ],
      [
        "par des entreprises agréées Chambre Syndicale du Déménagement et assurées tous risques.",
        "par des déménageurs professionnels membres de la CSD avec assurance dommages aux biens transportés.",
        "confiés à des sociétés de déménagement avec certification NF Service Déménagement et garantie tous risques.",
        "assurés par des déménageurs disposant de l'attestation de capacité de transport et assurance contractuelle.",
        "exécutés par des entreprises de déménagement labellisées CSD et garanties par contrat tous dommages.",
      ],
    ],
  },
};
