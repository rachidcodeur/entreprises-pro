/**
 * Variantes FAQ — 8 items.
 *
 * RÈGLE GRAMMATICALE (pour que les 5×5 combinaisons de question soient
 * toutes valides) :
 *   - Question Part 1 : verbe interrogatif qui prend un complément d'objet
 *     direct (« sélectionne-t-il », « retient-il ») — pas de préposition,
 *     pas de participe passé qui dépendrait du genre.
 *   - Question Part 2 : groupe nominal qui commence par « les » +
 *     un nom au pluriel.
 *
 * Pour les réponses (4 parties × 5 variantes), la structure est :
 *   - Part 1 : phrase d'introduction terminée par « : »
 *   - Part 2 et 3 : segments terminés par « , »
 *   - Part 4 : conclusion terminée par « . »
 */

export type FaqVariant = {
  question: readonly [readonly string[], readonly string[]];
  answer: readonly [
    readonly string[],
    readonly string[],
    readonly string[],
    readonly string[],
  ];
};

export const faqVariants: readonly FaqVariant[] = [
  /* Q1 ------------------------------------------------------ */
  {
    question: [
      [
        "Comment Entreprises Pro sélectionne-t-il",
        "Sur quels critères Entreprises Pro choisit-il",
        "Comment Entreprises Pro retient-il",
        "Selon quelle méthode Entreprises Pro évalue-t-il",
        "Sur quoi Entreprises Pro se base-t-il pour valider",
      ],
      [
        "les meilleures entreprises de son annuaire ?",
        "les artisans présents dans l'annuaire ?",
        "les professionnels référencés sur Entreprises Pro ?",
        "les entreprises listées sur Entreprises Pro ?",
        "les artisans figurant dans cet annuaire ?",
      ],
    ],
    answer: [
      [
        "Notre équipe analyse chaque artisan et entreprise{{city}} selon une grille rigoureuse :",
        "Chaque candidature est étudiée à partir de critères précis et vérifiables :",
        "Le comité éditorial évalue chaque dossier selon une méthodologie standardisée :",
        "Notre processus de sélection s'appuie sur plusieurs vérifications croisées :",
        "Avant chaque inscription, nous procédons à une analyse multi-critères qui inclut :",
      ],
      [
        "avis clients vérifiés et croisés sur plusieurs plateformes, ancienneté et expérience du dirigeant,",
        "réputation en ligne contrôlée sur Google, Pages Jaunes et Trustpilot, ancienneté de la société,",
        "notes et commentaires des clients précédents, durée d'activité de l'entreprise,",
        "feedback clients vérifié sur les principales plateformes d'avis, expérience de l'équipe,",
        "retours utilisateurs validés sur Google et Avis-Vérifiés, années d'exercice dans le métier,",
      ],
      [
        "qualifications professionnelles (RGE, Qualibat, Qualifelec, Qualipac), assurance décennale en cours de validité,",
        "certifications métier (RGE, Qualibat, Qualifelec), assurance professionnelle décennale active,",
        "labels et qualifications professionnels reconnus (RGE, Qualibat, Qualifelec, Qualipac), attestation d'assurance décennale,",
        "diplômes et certifications du dirigeant (CAP, BP, RGE, Qualibat), couverture décennale obligatoire,",
        "qualifications professionnelles{{city}} (Qualibat, Qualifelec, RGE, Qualipac), assurance responsabilité civile et décennale,",
      ],
      [
        "immatriculation au Registre du Commerce ou au Répertoire des Métiers, transparence tarifaire et qualité de la relation client.",
        "enregistrement légal SIRET et KBIS à jour, transparence sur les devis et qualité du contact commercial{{city}}.",
        "présence administrative officielle (SIRET, RCS, RM), clarté des devis et amabilité du service après-vente.",
        "conformité administrative (immatriculation au RCS ou RM), tarification transparente et écoute du besoin client.",
        "statut légal valide (SIRET actif, RCS ou Répertoire des Métiers), transparence tarifaire et qualité du suivi client.",
      ],
    ],
  },

  /* Q2 ------------------------------------------------------ */
  {
    question: [
      [
        "L'annuaire Entreprises Pro est-il gratuit",
        "La consultation de l'annuaire est-elle gratuite",
        "L'accès à Entreprises Pro est-il gratuit",
        "Faut-il payer pour consulter l'annuaire",
        "L'utilisation d'Entreprises Pro est-elle gratuite",
      ],
      [
        "pour les particuliers ?",
        "pour les visiteurs du site ?",
        "pour les utilisateurs ?",
        "pour rechercher un artisan ?",
        "pour les internautes à la recherche d'un professionnel ?",
      ],
    ],
    answer: [
      [
        "Oui, la consultation de notre annuaire est 100 % gratuite et sans inscription.",
        "Absolument, l'accès à l'ensemble des fiches entreprises est totalement gratuit et anonyme.",
        "Effectivement, naviguer dans l'annuaire ne nécessite ni paiement ni création de compte.",
        "Bien sûr, l'utilisation d'Entreprises Pro est entièrement libre et sans frais pour les particuliers.",
        "Tout à fait : la recherche et la consultation des fiches sont gratuites et ne demandent aucune inscription.",
      ],
      [
        "Vous pouvez chercher un plombier, un couvreur, un électricien, un peintre, un maçon",
        "Recherchez librement plombier, couvreur, électricien, peintre, maçon ou tout autre artisan du bâtiment",
        "Explorez les fiches de plombiers, couvreurs, électriciens, peintres, maçons et autres artisans",
        "Consultez les listes de plombiers, couvreurs, électriciens, peintres, maçons et professionnels du BTP",
        "Trouvez plombier, couvreur, électricien, peintre, maçon ou autre artisan",
      ],
      [
        "ou tout autre artisan dans votre ville, comparer les fiches et contacter directement les professionnels",
        "dans votre commune, comparer les profils en détail et joindre les artisans en direct",
        "près de chez vous, étudier leurs offres et entrer en contact avec eux sans intermédiaire",
        "dans votre département, comparer leurs prestations et appeler directement les entreprises{{city}}",
        "à proximité, croiser leurs informations et prendre contact avec eux directement",
      ],
      [
        "par téléphone — sans intermédiaire, sans frais de mise en relation, et sans devoir créer de compte.",
        "via leur numéro ou email — sans commission, sans intermédiaire et sans formulaire d'inscription.",
        "par téléphone ou email — aucune commission n'est prélevée et aucune création de compte n'est exigée.",
        "directement par téléphone{{city}} — pas de frais de mise en relation, pas d'intermédiaire commercial, pas d'inscription.",
        "via les coordonnées affichées — aucune commission ni frais cachés, et la création de compte n'est jamais nécessaire.",
      ],
    ],
  },

  /* Q3 ------------------------------------------------------ */
  {
    question: [
      [
        "Comment vérifier la fiabilité",
        "Comment s'assurer du sérieux",
        "Comment contrôler la qualité",
        "Comment évaluer le sérieux",
        "Comment juger la fiabilité",
      ],
      [
        "d'un artisan trouvé sur Entreprises Pro ?",
        "d'une entreprise listée sur l'annuaire ?",
        "d'un professionnel référencé sur Entreprises Pro ?",
        "d'un artisan présenté dans l'annuaire ?",
        "d'une société inscrite sur Entreprises Pro ?",
      ],
    ],
    answer: [
      [
        "Avant de signer un devis, nous recommandons de vérifier",
        "Pour sécuriser votre projet, il est conseillé de contrôler",
        "Avant d'engager des travaux, il est prudent de vérifier",
        "Pour éviter les mauvaises surprises, vérifiez systématiquement",
        "Quelques étapes simples permettent de s'assurer du sérieux : contrôlez",
      ],
      [
        "le numéro SIRET de l'entreprise sur Pappers ou Infogreffe,",
        "l'identité SIRET via les bases publiques Pappers ou Infogreffe,",
        "le statut administratif SIRET et KBIS sur Pappers ou societe.com,",
        "l'immatriculation SIRET sur Pappers, Infogreffe ou le RNE,",
        "le numéro SIRET et le statut juridique sur Pappers ou societe.com,",
      ],
      [
        "demandez l'attestation d'assurance décennale, comparez au moins trois devis détaillés pour le même projet,",
        "exigez l'attestation décennale en cours de validité, comparez minimum trois devis pour la même prestation,",
        "demandez une copie de l'assurance décennale active, faites chiffrer au moins trois professionnels{{city}} sur le même cahier des charges,",
        "réclamez l'attestation décennale, mettez en concurrence au moins trois artisans sur des devis détaillés,",
        "obtenez une attestation d'assurance décennale, faites établir trois devis comparables pour le même périmètre de travaux,",
      ],
      [
        "et consultez les certifications affichées (RGE pour les travaux énergétiques, Qualibat pour le bâtiment, Qualifelec pour l'électricité). Un professionnel sérieux fournira ces documents sans difficulté.",
        "et vérifiez les labels professionnels (RGE en énergie, Qualibat en bâtiment général, Qualifelec en électricité). Un artisan honnête remet ces justificatifs sur simple demande.",
        "puis examinez les certifications mentionnées (RGE pour la rénovation énergétique, Qualibat pour le second œuvre, Qualifelec pour les installations électriques). Un pro fiable communique ces preuves spontanément.",
        "et validez les qualifications affichées (RGE pour les travaux écologiques, Qualibat pour le BTP, Qualifelec pour l'électrique). Tout artisan sérieux fournira ces documents.",
        "et contrôlez les certifications déclarées (RGE travaux énergétiques, Qualibat second œuvre, Qualifelec électricité). Un professionnel honnête transmet ces attestations sans réticence.",
      ],
    ],
  },

  /* Q4 ------------------------------------------------------ */
  {
    question: [
      [
        "Quels métiers de l'artisanat et du bâtiment",
        "Quels corps de métiers du BTP",
        "Quels professionnels du bâtiment",
        "Quels types d'artisans",
        "Quels secteurs de l'artisanat",
      ],
      [
        "trouve-t-on sur Entreprises Pro ?",
        "peut-on trouver via Entreprises Pro ?",
        "sont présents dans cet annuaire ?",
        "Entreprises Pro référence-t-il ?",
        "sont couverts par cet annuaire ?",
      ],
    ],
    answer: [
      [
        "L'annuaire couvre les principaux corps de métiers du bâtiment et de l'artisanat :",
        "Entreprises Pro répertorie les spécialités les plus demandées dans le BTP{{city}} :",
        "Notre annuaire référence les métiers essentiels du second œuvre et de l'artisanat :",
        "Vous trouverez chez nous tous les corps de métiers majeurs du bâtiment :",
        "Nous couvrons les principales activités artisanales du secteur du bâtiment :",
      ],
      [
        "plombier-chauffagiste, couvreur-zingueur, électricien, serrurier,",
        "plombier, couvreur, électricien, serrurier d'urgence,",
        "plombier-chauffagiste, couvreur, électricien certifié, serrurier 24/7,",
        "plombier, couvreur-zingueur, électricien qualifié, serrurier d'urgence,",
        "plombier-chauffagiste, couvreur, électricien Qualifelec, serrurier dépannage,",
      ],
      [
        "peintre en bâtiment, maçon, menuisier, élagueur-paysagiste et déménageur professionnel.",
        "peintre décorateur, maçon gros œuvre, menuisier ébéniste, élagueur grimpeur et déménageur.",
        "peintre, maçon, menuisier, élagueur et déménageur agréé Chambre Syndicale.",
        "peintre en bâtiment, maçon Qualibat, menuisier-ébéniste, élagueur arboriste et déménageur professionnel.",
        "peintre, maçon, menuisier, élagueur certifié et entreprise de déménagement labellisée.",
      ],
      [
        "D'autres métiers comme le carreleur, le plaquiste, le chauffagiste spécialisé pompe à chaleur ou l'agence web seront ajoutés progressivement{{city}} selon les demandes des utilisateurs.",
        "De nouveaux corps de métiers (carreleur, plaquiste, frigoriste, jardinier-paysagiste) seront ajoutés selon les demandes des particuliers et professionnels.",
        "Nous enrichissons régulièrement le catalogue (carreleur, plaquiste, installateur pompe à chaleur, jardinier) en fonction des besoins remontés par notre audience.",
        "L'annuaire s'étoffe au fil des mois : carreleur, plaquiste, installateur PAC, paysagiste viendront s'ajouter selon les requêtes les plus fréquentes.",
        "D'autres spécialités (carreleur, plaquiste, chauffagiste PAC, jardinier-paysagiste) intégreront progressivement notre catalogue selon les demandes utilisateurs.",
      ],
    ],
  },

  /* Q5 ------------------------------------------------------ */
  {
    question: [
      [
        "Dans combien de villes françaises",
        "Sur combien de communes",
        "Dans combien de communes en France",
        "Sur combien de villes du territoire",
        "Dans quel nombre de communes",
      ],
      [
        "Entreprises Pro est-il présent ?",
        "peut-on trouver un artisan via Entreprises Pro ?",
        "l'annuaire Entreprises Pro est-il actif ?",
        "intervient Entreprises Pro ?",
        "Entreprises Pro référence-t-il des artisans ?",
      ],
    ],
    answer: [
      [
        "Entreprises Pro couvre les 990 communes françaises les plus peuplées,",
        "Notre annuaire est présent dans les 990 villes principales du territoire français,",
        "L'annuaire référence des artisans dans 990 communes françaises majeures,",
        "Nous opérons sur les 990 villes les plus importantes en termes de population,",
        "Le réseau couvre 990 communes françaises sélectionnées par leur démographie,",
      ],
      [
        "en métropole comme dans les départements et régions d'outre-mer",
        "métropole et DOM-TOM compris",
        "France métropolitaine ainsi que les territoires d'outre-mer",
        "y compris les départements ultramarins",
        "sur l'ensemble du territoire métropolitain et ultramarin",
      ],
      [
        "(Guadeloupe, Martinique, Guyane, La Réunion).",
        "(Guadeloupe, Martinique, Guyane, La Réunion, Mayotte).",
        "(Antilles, Guyane, La Réunion).",
        "(Guadeloupe, Martinique, Guyane française, La Réunion).",
        "(les DROM Guadeloupe, Martinique, Guyane et La Réunion).",
      ],
      [
        "Vous pouvez accéder à la sélection des meilleurs artisans de Paris, Lyon, Marseille, Toulouse, Nice, Nantes, Bordeaux, Lille, Strasbourg, Montpellier et de toutes les autres villes via le sous-domaine dédié à chaque commune.",
        "Consultez le top des artisans à Paris, Lyon, Marseille, Toulouse, Nice, Nantes, Bordeaux, Lille, Strasbourg, Montpellier — et dans 980 autres communes — via le sous-domaine dédié.",
        "Accédez aux sélections de Paris, Lyon, Marseille, Toulouse, Nice, Nantes, Bordeaux, Lille, Strasbourg, Montpellier et 980 autres villes depuis la liste des sous-domaines.",
        "Le top 10 par métier est disponible pour Paris, Lyon, Marseille, Toulouse, Nice, Nantes, Bordeaux, Lille, Strasbourg, Montpellier et toutes les autres villes via leur sous-domaine dédié.",
        "Visualisez les meilleurs artisans à Paris, Lyon, Marseille, Toulouse, Nice, Nantes, Bordeaux, Lille, Strasbourg, Montpellier — et dans toutes les communes référencées — via la page locale dédiée.",
      ],
    ],
  },

  /* Q6 ------------------------------------------------------ */
  {
    question: [
      [
        "Comment inscrire mon entreprise",
        "Quelle est la procédure pour inscrire mon entreprise",
        "Comment référencer ma société",
        "Quelle démarche pour ajouter mon entreprise",
        "Comment être référencé",
      ],
      [
        "sur l'annuaire Entreprises Pro ?",
        "dans l'annuaire Entreprises Pro ?",
        "sur Entreprises Pro ?",
        "sur l'annuaire ?",
        "sur le site Entreprises Pro ?",
      ],
    ],
    answer: [
      [
        "Si vous êtes artisan ou dirigeant d'une entreprise du bâtiment,",
        "Pour les artisans et professionnels du secteur du bâtiment,",
        "Vous êtes artisan, dirigeant ou autoentrepreneur dans le bâtiment ?",
        "Que vous soyez artisan ou chef d'entreprise du BTP,",
        "Tout artisan, dirigeant ou indépendant du bâtiment peut",
      ],
      [
        "cliquez sur « Inscrire mon entreprise » et remplissez le formulaire d'inscription",
        "rendez-vous sur la page « Inscrire mon entreprise » et complétez les champs demandés",
        "utilisez le bouton « Inscrire mon entreprise » et renseignez vos coordonnées",
        "accédez à « Inscrire mon entreprise » et soumettez les informations demandées",
        "déposer son dossier via « Inscrire mon entreprise » en complétant le formulaire",
      ],
      [
        "(nom de la société, métier, ville, coordonnées). Notre équipe étudie chaque demande sous 48 heures ouvrées",
        "(raison sociale, spécialité, commune, téléphone). Le comité examine chaque candidature{{city}} sous 48 h ouvrées",
        "(dénomination, secteur, ville d'intervention, contact). Nous traitons les demandes en moins de 48 heures",
        "(nom commercial, métier exercé, commune, coordonnées). L'instruction prend 48 heures ouvrées maximum",
        "(nom de l'entreprise, métier, zone d'intervention, contacts). Le traitement est effectué sous 48 h ouvrées",
      ],
      [
        "et vérifie que les critères de qualité sont remplis. L'inscription vous permet de gagner en visibilité locale auprès de particuliers à la recherche d'un professionnel de confiance.",
        "puis valide les critères de sélection. Une fois acceptée, votre entreprise{{city}} gagne en visibilité auprès des prospects qualifiés de votre zone.",
        "et contrôle l'éligibilité selon notre grille de qualité. Vous bénéficiez ensuite d'une visibilité optimale auprès des particuliers locaux.",
        "et confirme les exigences qualité. Après validation, votre fiche est mise en ligne et vous accédez à un flux régulier de prospects.",
        "et s'assure du respect des critères de référencement. Validation = exposition maximale aux requêtes Google « artisan + métier + ville » dans votre secteur.",
      ],
    ],
  },

  /* Q7 ------------------------------------------------------ */
  {
    question: [
      [
        "Comment contacter directement",
        "Comment joindre",
        "Comment prendre contact avec",
        "Comment entrer en relation avec",
        "Comment appeler directement",
      ],
      [
        "un artisan présent dans l'annuaire ?",
        "un artisan référencé sur Entreprises Pro ?",
        "un professionnel listé sur l'annuaire ?",
        "une entreprise présentée sur Entreprises Pro ?",
        "un artisan inscrit sur le site ?",
      ],
    ],
    answer: [
      [
        "Chaque fiche entreprise affiche le numéro de téléphone du professionnel et son adresse complète.",
        "Sur chaque profil, vous trouverez le téléphone et l'adresse postale de l'artisan.",
        "Toutes les fiches comportent les coordonnées téléphoniques et l'adresse physique du professionnel.",
        "Chaque profil entreprise propose le numéro direct et l'adresse de l'atelier ou du siège.",
        "Les fiches affichent systématiquement le téléphone et l'adresse de l'artisan référencé.",
      ],
      [
        "Un bouton « Appeler » est disponible sur mobile pour lancer l'appel en un clic.",
        "Un bouton dédié permet de lancer l'appel téléphonique directement depuis votre smartphone.",
        "Sur mobile, un bouton « Appeler » déclenche l'appel d'un simple tap.",
        "Le bouton « Appeler » accessible sur mobile compose le numéro automatiquement.",
        "Depuis votre téléphone, un clic sur le bouton « Appeler » suffit pour joindre l'artisan.",
      ],
      [
        "Nous ne sommes ni une plateforme de mise en relation payante ni un intermédiaire commercial :",
        "Entreprises Pro n'est pas un service de courtage payant ni une marketplace commissionnée :",
        "Nous ne facturons aucune mise en relation{{city}} et nous ne sommes pas un intermédiaire :",
        "L'annuaire n'agit ni comme courtier ni comme plateforme de réservation :",
        "Aucune commission, aucun frais de mise en relation :",
      ],
      [
        "vous échangez directement avec l'artisan pour décrire votre projet, obtenir un devis et planifier l'intervention.",
        "vous traitez en direct avec le professionnel pour exposer votre besoin, recevoir un devis et fixer l'intervention.",
        "vous discutez directement avec l'artisan{{city}} pour détailler vos travaux, faire chiffrer et caler la date.",
        "l'échange se fait sans intermédiaire avec l'entreprise pour préciser le projet, obtenir un devis et organiser la visite.",
        "la relation se déroule en direct avec le professionnel : présentation du projet, devis et planification de l'intervention.",
      ],
    ],
  },

  /* Q8 ------------------------------------------------------ */
  {
    question: [
      [
        "Les informations des entreprises",
        "Les fiches des artisans",
        "Les données des professionnels",
        "Les coordonnées des entreprises",
        "Les profils des artisans",
      ],
      [
        "sont-elles mises à jour régulièrement ?",
        "sont-elles actualisées fréquemment ?",
        "font-elles l'objet de mises à jour récurrentes ?",
        "sont-elles tenues à jour ?",
        "sont-elles vérifiées régulièrement ?",
      ],
    ],
    answer: [
      [
        "Nous réalisons des vérifications périodiques pour garantir la fraîcheur des données :",
        "Notre équipe contrôle régulièrement l'exactitude des informations affichées :",
        "Un audit récurrent permet de maintenir les données à jour :",
        "Nous procédons à des contrôles automatiques et manuels pour assurer la fiabilité :",
        "Un système de vérification continue garantit l'actualité de chaque fiche :",
      ],
      [
        "coordonnées, adresse, statut administratif.",
        "numéros de téléphone, adresses postales, statut juridique.",
        "informations de contact, adresses, immatriculation SIRET.",
        "téléphone, adresse, KBIS et activité légale.",
        "données de contact, adresses physiques et statut administratif.",
      ],
      [
        "Si vous constatez une information obsolète ou un classement qui vous semble incorrect, vous pouvez nous le signaler.",
        "Toute donnée inexacte ou tout classement contestable peut être remonté à notre équipe via le formulaire de contact.",
        "Si une information vous paraît erronée ou un ordre de classement discutable, signalez-le nous facilement.",
        "Vous repérez une donnée périmée ou un classement à corriger ? Faites-nous remonter l'information.",
        "En cas d'erreur constatée ou de classement à revoir, contactez-nous via le formulaire dédié.",
      ],
      [
        "Les artisans inscrits peuvent également mettre à jour eux-mêmes leur fiche à tout moment depuis leur espace dédié.",
        "Les professionnels référencés{{city}} disposent d'un espace personnel pour modifier leurs informations en autonomie.",
        "Chaque artisan inscrit accède à un espace privé pour actualiser ses données quand il le souhaite.",
        "Les entreprises référencées peuvent mettre à jour leur fiche à tout moment via leur tableau de bord.",
        "L'espace pro permet aux artisans inscrits de gérer leur fiche en toute autonomie, 24/7.",
      ],
    ],
  },
];
