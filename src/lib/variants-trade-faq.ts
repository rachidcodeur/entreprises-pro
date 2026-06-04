/**
 * FAQ par métier affichée sur les pages /metiers/[trade]/[city].
 *
 * Pool de 20 questions génériques (adaptées via placeholders). Le
 * composant TradeFaq pioche 4 questions parmi les 20 (sélection
 * déterministe par seed = `${city.slug}-${trade.slug}`), et pour chaque
 * question pioche aussi les variantes de chaque partie. Résultat : un
 * contenu unique par couple (ville, métier) sans avoir à écrire des
 * centaines de pages à la main.
 *
 * Structure de chaque question :
 *   - question : 2 parties × 5 variantes = 10 formulations possibles
 *   - answer   : 4 parties × 5 variantes = 625 formulations possibles
 *
 * Placeholders supportés :
 *   - {{tradeOne}}    → « couvreur » (Trade.name lowercase)
 *   - {{trade}}       → « couvreurs » (Trade.namePlural lowercase)
 *   - {{tradeDomain}} → « couverture » (Trade.domain)
 *   - {{city}}        → « à Paris » (City.nomA)
 *   - {{cityName}}    → « Paris » (City.name)
 *
 * RÈGLE GRAMMATICALE :
 *   - Question P1 : termine sur le nom métier ou un nom commun pour que
 *     toutes les P2 puissent enchaîner (« {{city}} ? », « pour ses
 *     travaux ? », etc.).
 *   - Question P2 : commence par un complément qui suit P1 logiquement.
 *   - Answer P1 : termine par « : »
 *   - Answer P2 et P3 : terminent par « , »
 *   - Answer P4 : termine par « . »
 */

export type TradeFaqQuestion = {
  question: readonly [readonly string[], readonly string[]];
  answer: readonly [
    readonly string[],
    readonly string[],
    readonly string[],
    readonly string[],
  ];
};

export const tradeFaqPool: readonly TradeFaqQuestion[] = [
  /* Q1 — Comment choisir un bon {tradeOne} */
  {
    question: [
      [
        "Comment choisir un bon {{tradeOne}}",
        "Sur quels critères sélectionner un {{tradeOne}}",
        "Comment trouver un {{tradeOne}} sérieux",
        "Quels critères pour bien choisir un {{tradeOne}}",
        "Comment reconnaître un {{tradeOne}} de confiance",
      ],
      [
        "{{city}} ?",
        "pour ses travaux ?",
        "qualifié près de chez soi ?",
        "fiable {{city}} ?",
        "dans sa commune ?",
      ],
    ],
    answer: [
      [
        "Pour bien choisir un {{tradeOne}} {{city}}, plusieurs critères sont à examiner :",
        "Avant de confier vos travaux à un {{tradeOne}}, vérifiez systématiquement :",
        "Sélectionner un bon professionnel {{city}} demande d'être méthodique :",
        "Trouver un {{tradeOne}} fiable passe par quelques vérifications incontournables :",
        "Pour sécuriser votre projet de {{tradeDomain}}, contrôlez en priorité :",
      ],
      [
        "ses qualifications professionnelles (RGE, Qualibat, Qualifelec selon la spécialité),",
        "ses certifications métier reconnues (RGE pour les économies d'énergie, Qualibat pour le bâtiment),",
        "son numéro SIRET valide ainsi que ses labels professionnels,",
        "ses diplômes (CAP, BP, BTS) et ses qualifications reconnues par la profession,",
        "ses certifications en cours de validité et son inscription à la Chambre des Métiers,",
      ],
      [
        "son attestation d'assurance décennale couvrant l'activité de {{tradeDomain}},",
        "la validité de son assurance décennale et la garantie biennale sur les équipements,",
        "son assurance responsabilité civile professionnelle et sa couverture décennale,",
        "son ancienneté dans le métier et les retours clients sur Google ou Pages Jaunes,",
        "ses avis clients sur plusieurs plateformes pour croiser les retours d'expérience,",
      ],
      [
        "comparez ensuite au moins trois devis détaillés pour avoir une base de comparaison fiable,",
        "demandez à voir des photos de chantiers similaires déjà réalisés par l'artisan,",
        "exigez un devis écrit, daté et signé avant tout commencement des travaux,",
        "rencontrez le professionnel sur le chantier pour évaluer son sérieux et sa communication,",
        "vérifiez sa réactivité au premier contact, indicateur fort de son professionnalisme,",
      ],
      [
        "et privilégiez un artisan local qui pourra intervenir rapidement en cas de besoin après travaux.",
        "et méfiez-vous des prix anormalement bas qui cachent souvent des prestations dégradées.",
        "et préférez un professionnel qui prend le temps de vous expliquer ses choix techniques.",
        "et faites confiance à votre ressenti lors de la visite technique sur place.",
        "et n'acceptez jamais un acompte supérieur à 30 % du devis total avant le démarrage.",
      ],
    ],
  },

  /* Q2 — Quel est le tarif moyen d'un {tradeOne} */
  {
    question: [
      [
        "Quel est le tarif moyen d'un {{tradeOne}}",
        "Combien coûte l'intervention d'un {{tradeOne}}",
        "Quels sont les prix pratiqués par un {{tradeOne}}",
        "Quel budget prévoir pour un {{tradeOne}}",
        "Combien facture en moyenne un {{tradeOne}}",
      ],
      [
        "{{city}} ?",
        "en France ?",
        "pour des travaux de {{tradeDomain}} ?",
        "selon le type de prestation ?",
        "pour une intervention standard ?",
      ],
    ],
    answer: [
      [
        "Les tarifs d'un {{tradeOne}} {{city}} dépendent de plusieurs facteurs :",
        "Le coût d'une intervention en {{tradeDomain}} varie selon plusieurs critères :",
        "Estimer le budget pour des travaux de {{tradeDomain}} demande de prendre en compte :",
        "Les prix pratiqués par les {{trade}} {{city}} sont influencés par :",
        "Plusieurs éléments font varier la facture d'un {{tradeOne}} :",
      ],
      [
        "la nature et la complexité technique du chantier à réaliser,",
        "la surface ou le volume concerné par les travaux,",
        "le type de matériaux utilisés et leur niveau de qualité,",
        "l'ampleur de la prestation (réparation simple, rénovation complète ou installation neuve),",
        "le niveau de finition demandé et les contraintes spécifiques au logement,",
      ],
      [
        "la zone géographique et le coût de la vie local,",
        "l'urgence de l'intervention (un dépannage hors heures ouvrées coûte 40 à 80 % plus cher),",
        "l'accessibilité du chantier et les éventuelles difficultés de mise en œuvre,",
        "la qualification de l'artisan (RGE, Qualibat, etc., qui justifient parfois un tarif plus élevé),",
        "les frais annexes (déplacement, location de matériel, gestion des déchets de chantier),",
      ],
      [
        "le taux horaire qui varie généralement entre 40 € et 80 € HT selon la spécialité,",
        "et les éventuels frais de déplacement ajoutés au tarif horaire de l'artisan,",
        "ainsi que le coût des matériaux qui peut représenter 30 à 60 % du devis total,",
        "et le délai d'intervention souhaité (un chantier rapide peut être majoré),",
        "le mode de tarification choisi par le professionnel (forfait au m² ou à l'heure),",
      ],
      [
        "Pour obtenir une estimation précise, demandez plusieurs devis détaillés à des {{trade}} {{city}}.",
        "Seule une visite technique sur place permet d'établir un devis fiable et personnalisé.",
        "Les ordres de grandeur varient fortement : un devis détaillé reste le seul moyen fiable d'estimer le budget.",
        "Notre annuaire vous permet de comparer les tarifs de plusieurs {{trade}} sélectionnés pour leur transparence.",
        "Comparer 3 devis vous donne une base solide pour identifier le juste prix de votre projet.",
      ],
    ],
  },

  /* Q3 — Combien de temps prend un chantier de {tradeDomain} */
  {
    question: [
      [
        "Combien de temps prend un chantier de {{tradeDomain}}",
        "Quelle est la durée moyenne d'une intervention en {{tradeDomain}}",
        "Combien de temps dure un chantier de {{tradeDomain}}",
        "Quel délai prévoir pour des travaux de {{tradeDomain}}",
        "Quelle est la durée habituelle d'un projet en {{tradeDomain}}",
      ],
      [
        "{{city}} ?",
        "selon l'ampleur du projet ?",
        "en moyenne ?",
        "du devis à la livraison ?",
        "réalisé par un professionnel ?",
      ],
    ],
    answer: [
      [
        "La durée d'un chantier de {{tradeDomain}} {{city}} dépend de plusieurs facteurs :",
        "Estimer le temps nécessaire à un projet en {{tradeDomain}} demande de considérer :",
        "Plusieurs éléments déterminent la durée d'une intervention de {{tradeDomain}} :",
        "Le délai d'un chantier varie selon de nombreux paramètres :",
        "Pour un projet de {{tradeDomain}}, le temps de réalisation dépend de :",
      ],
      [
        "la nature précise des travaux (réparation, rénovation partielle ou neuve),",
        "la surface ou le volume à traiter ainsi que les contraintes techniques,",
        "la complexité du chantier et les éventuelles particularités du logement,",
        "le type de prestation et le niveau de finition exigé,",
        "l'envergure du projet et l'état initial des supports à traiter,",
      ],
      [
        "la disponibilité du {{tradeOne}} et son carnet de commandes au moment de la demande,",
        "les délais d'approvisionnement des matériaux nécessaires au chantier,",
        "les conditions météo (essentiel pour certains métiers comme la {{tradeDomain}}),",
        "le nombre d'intervenants mobilisés et l'organisation de l'équipe,",
        "le temps nécessaire entre les différentes étapes (séchage, prises, vérifications),",
      ],
      [
        "Un dépannage simple peut être traité en moins d'une heure,",
        "Une intervention standard se boucle généralement sur une à trois journées,",
        "Un chantier moyen mobilise l'artisan entre quelques jours et deux semaines,",
        "Les petits chantiers se terminent souvent en quelques heures à quelques jours,",
        "Pour un projet de moyenne envergure, comptez de quelques jours à plusieurs semaines,",
      ],
      [
        "tandis qu'une rénovation complète peut prendre plusieurs semaines à plusieurs mois.",
        "alors qu'un chantier de rénovation lourde demande plusieurs semaines de présence.",
        "tandis qu'un gros projet structurel peut s'étendre sur plusieurs mois selon les phases.",
        "le devis détaillé du professionnel précisera toujours un planning prévisionnel.",
        "votre {{tradeOne}} vous communiquera un délai estimatif après visite technique sur place.",
      ],
    ],
  },

  /* Q4 — Quelles certifications vérifier pour un {tradeOne} */
  {
    question: [
      [
        "Quelles certifications vérifier chez un {{tradeOne}}",
        "Quels labels professionnels rechercher pour un {{tradeOne}}",
        "Quelles qualifications doit avoir un {{tradeOne}}",
        "Quels diplômes ou certifications pour un bon {{tradeOne}}",
        "Quels signes de qualité pour un {{tradeOne}}",
      ],
      [
        "{{city}} ?",
        "sérieux ?",
        "avant de signer un devis ?",
        "professionnel ?",
        "compétent ?",
      ],
    ],
    answer: [
      [
        "Pour évaluer le sérieux d'un {{tradeOne}} {{city}}, plusieurs labels professionnels sont à vérifier :",
        "Les certifications les plus reconnues dans le secteur de la {{tradeDomain}} sont :",
        "Voici les principaux signes de qualité à rechercher chez un {{tradeOne}} :",
        "Plusieurs labels garantissent le sérieux d'un professionnel en {{tradeDomain}} :",
        "Avant de confier vos travaux, vérifiez les certifications suivantes :",
      ],
      [
        "le label RGE (Reconnu Garant de l'Environnement), obligatoire pour bénéficier des aides à la rénovation énergétique,",
        "la certification Qualibat, gage de compétences techniques dans le bâtiment,",
        "le label Qualifelec pour les électriciens, garant du respect des normes NF C 15-100,",
        "la certification Qualipac pour les installateurs de pompes à chaleur,",
        "les diplômes professionnels (CAP, BP, BTS) propres à la spécialité du métier,",
      ],
      [
        "l'attestation d'assurance décennale en cours de validité, obligatoire pour tout artisan du bâtiment,",
        "l'inscription au Registre des Métiers ou au Registre du Commerce avec un SIRET actif,",
        "la responsabilité civile professionnelle qui couvre les dommages causés pendant le chantier,",
        "la garantie biennale (deux ans) sur les équipements et la décennale (dix ans) sur le gros œuvre,",
        "les attestations de formation continue qui prouvent une mise à jour régulière des compétences,",
      ],
      [
        "la présence sur des plateformes professionnelles vérifiées (Pappers, Infogreffe, societe.com),",
        "les avis clients vérifiés sur Google, Pages Jaunes ou des plateformes spécialisées,",
        "des références récentes de chantiers similaires consultables sur demande,",
        "l'ancienneté de l'entreprise (un seuil de 3 à 5 ans rassure sur la pérennité),",
        "les retours d'expérience publics sur des forums ou groupes locaux d'entraide,",
      ],
      [
        "Tous ces éléments doivent vous être communiqués sans difficulté par un {{tradeOne}} sérieux.",
        "Un professionnel honnête remet ces documents spontanément, sans avoir à insister.",
        "Méfiez-vous de tout artisan qui refuse ou tarde à fournir ces justificatifs.",
        "Une entreprise qualifiée affichera ses certifications dès le devis et sur son site web.",
        "L'absence de ces documents doit alerter et faire reconsidérer votre choix.",
      ],
    ],
  },

  /* Q5 — Comment obtenir plusieurs devis */
  {
    question: [
      [
        "Comment obtenir plusieurs devis de {{trade}}",
        "Comment comparer les devis de {{trade}}",
        "Comment recevoir plusieurs propositions de {{trade}}",
        "Comment demander des devis à plusieurs {{trade}}",
        "Comment mettre en concurrence plusieurs {{trade}}",
      ],
      [
        "{{city}} ?",
        "rapidement ?",
        "gratuitement ?",
        "sans démarchage ?",
        "pour son projet ?",
      ],
    ],
    answer: [
      [
        "Pour obtenir plusieurs devis comparables de {{trade}} {{city}}, voici la marche à suivre :",
        "Récolter plusieurs propositions tarifaires demande une démarche structurée :",
        "Comparer efficacement plusieurs devis suppose de bien préparer sa demande :",
        "Voici la méthode pour mettre en concurrence des {{trade}} dans de bonnes conditions :",
        "Avant de demander des devis, quelques étapes facilitent la comparaison :",
      ],
      [
        "préparez un descriptif précis et écrit de votre projet (surface, matériaux souhaités, contraintes),",
        "définissez clairement vos attentes en termes de prestation, de délais et de budget,",
        "rédigez un cahier des charges même succinct pour que tous les artisans chiffrent la même prestation,",
        "rassemblez les informations utiles : plans, photos, mesures, références produits,",
        "documentez votre besoin avec autant de détails que possible pour éviter les ambiguïtés,",
      ],
      [
        "consultez au minimum trois {{trade}} pour avoir une vraie base de comparaison,",
        "sollicitez trois à cinq professionnels en privilégiant les artisans locaux,",
        "demandez systématiquement une visite technique sur place avant établissement du devis,",
        "exigez des devis détaillés avec ligne par ligne le poste main-d'œuvre et le poste fournitures,",
        "imposez le même périmètre à chaque artisan pour une comparaison juste,",
      ],
      [
        "via notre annuaire vous accédez directement à des {{trade}} sélectionnés pour leur sérieux,",
        "passer par un annuaire qualifié évite le démarchage commercial intrusif,",
        "notre service met en relation directe avec l'artisan, sans intermédiaire payant,",
        "vous gagnez du temps en contactant uniquement des professionnels déjà vérifiés,",
        "vous évitez les plateformes de mise en relation qui prélèvent des commissions cachées,",
      ],
      [
        "et vous comparez ensuite à tête reposée prix, prestations incluses et délais d'intervention.",
        "et vous prenez votre décision en connaissance de cause après avoir étudié chaque proposition.",
        "et vous identifiez ainsi le professionnel le mieux adapté à votre projet et à votre budget.",
        "et vous repérez les éventuelles anomalies (oublis, surfacturations, manque de précisions).",
        "et vous arbitrez entre prix, qualité perçue et confiance personnelle après le premier contact.",
      ],
    ],
  },

  /* Q6 — Quels documents demander à un {tradeOne} */
  {
    question: [
      [
        "Quels documents demander à un {{tradeOne}}",
        "Quels justificatifs exiger d'un {{tradeOne}}",
        "Quelles pièces réclamer à un {{tradeOne}}",
        "Quels documents vérifier auprès d'un {{tradeOne}}",
        "Quels papiers demander à un {{tradeOne}}",
      ],
      [
        "avant de signer un devis ?",
        "{{city}} ?",
        "avant le début des travaux ?",
        "pour sécuriser ses travaux ?",
        "lors du premier rendez-vous ?",
      ],
    ],
    answer: [
      [
        "Avant de confier vos travaux à un {{tradeOne}}, plusieurs documents sont à demander :",
        "Un {{tradeOne}} sérieux doit pouvoir vous fournir sans difficulté plusieurs justificatifs :",
        "Sécuriser sa relation contractuelle passe par la vérification de quelques documents clés :",
        "Voici la liste des pièces incontournables à exiger d'un professionnel :",
        "Pour éviter les mauvaises surprises, demandez systématiquement les documents suivants :",
      ],
      [
        "l'attestation d'assurance décennale en cours de validité, mentionnant l'activité de {{tradeDomain}},",
        "l'attestation d'assurance responsabilité civile professionnelle (RC Pro) couvrant les dommages au chantier,",
        "l'extrait Kbis ou l'attestation d'inscription au Registre des Métiers,",
        "le numéro SIRET avec lequel vous pourrez vérifier l'identité juridique de l'entreprise,",
        "l'attestation d'assurance décennale et le SIRET, deux pièces réglementaires obligatoires,",
      ],
      [
        "les certifications professionnelles (RGE, Qualibat, Qualifelec selon la spécialité),",
        "les labels qualité qui justifient la compétence sur des prestations spécifiques,",
        "les diplômes du dirigeant (CAP, BP, BTS) ou les attestations de formation continue,",
        "les justificatifs de qualification RGE indispensables pour bénéficier des aides publiques,",
        "les certifications métier obtenues auprès d'organismes reconnus (Qualibat, Qualifelec, Qualipac),",
      ],
      [
        "un devis écrit, daté, signé, détaillant ligne par ligne main-d'œuvre, fournitures et délais,",
        "le devis détaillé mentionnant clairement les conditions de paiement et la TVA applicable,",
        "le devis signé en deux exemplaires avant tout démarrage du chantier,",
        "les conditions générales de vente précisant les modalités d'annulation et de garantie,",
        "des références récentes de chantiers similaires que vous pouvez aller voir ou contacter,",
      ],
      [
        "Ces documents sont des protections juridiques en cas de litige ultérieur.",
        "Conservez précieusement chaque pièce, elles serviront en cas de désaccord ou de sinistre.",
        "Aucun artisan sérieux ne refusera de transmettre ces justificatifs sur simple demande.",
        "L'absence ou le refus de fournir l'un de ces documents est un signal d'alerte fort.",
        "Vous pouvez vérifier la validité de ces documents auprès des organismes émetteurs en ligne.",
      ],
    ],
  },

  /* Q7 — Faut-il payer un acompte */
  {
    question: [
      [
        "Faut-il payer un acompte à un {{tradeOne}}",
        "Un acompte est-il habituel pour un chantier de {{tradeDomain}}",
        "Quel pourcentage d'acompte verser à un {{tradeOne}}",
        "Doit-on verser un acompte au {{tradeOne}}",
        "Quel montant d'acompte prévoir pour un chantier de {{tradeDomain}}",
      ],
      [
        "{{city}} ?",
        "avant le début du chantier ?",
        "à la signature du devis ?",
        "en France ?",
        "?",
      ],
    ],
    answer: [
      [
        "Le versement d'un acompte à un {{tradeOne}} est une pratique encadrée :",
        "L'acompte demandé par un {{tradeOne}} {{city}} doit respecter certaines règles :",
        "Les usages en matière d'acompte dans le secteur de la {{tradeDomain}} sont précis :",
        "Le paiement anticipé d'un chantier répond à plusieurs règles :",
        "Connaître les pratiques courantes en matière d'acompte vous protège :",
      ],
      [
        "l'acompte permet à l'artisan de commander les matériaux et d'engager le chantier sans avancer de trésorerie,",
        "il sécurise la disponibilité du professionnel et son engagement sur les délais,",
        "il sert essentiellement à couvrir les fournitures et l'achat des matériaux nécessaires,",
        "il est légitime sur les chantiers nécessitant des matériaux spécifiques ou sur mesure,",
        "il est habituel et permet à l'artisan de garantir votre place dans son planning,",
      ],
      [
        "le montant raisonnable se situe entre 20 % et 30 % du total du devis pour un chantier standard,",
        "la pratique courante plafonne l'acompte à 30 % du montant total avant démarrage,",
        "un acompte supérieur à 30 % doit interroger et n'est jamais réclamé par un artisan honnête,",
        "il peut monter jusqu'à 40 % uniquement si les matériaux représentent une part importante du devis,",
        "un acompte de 20 à 30 % est la fourchette habituelle, à ajuster selon la nature du chantier,",
      ],
      [
        "le solde se règle généralement en plusieurs fois selon l'avancement (situations de travaux),",
        "le paiement se fait souvent en trois ou quatre fois : acompte, situation intermédiaire, fin de chantier,",
        "le règlement final ne doit intervenir qu'après vérification complète du chantier et levée des réserves,",
        "un échéancier de paiement clair doit figurer noir sur blanc dans le devis signé,",
        "la dernière échéance reste due uniquement après réception définitive sans réserve,",
      ],
      [
        "Méfiez-vous de tout {{tradeOne}} qui exigerait un acompte supérieur à 30 % ou un règlement intégral à l'avance.",
        "Refusez systématiquement le paiement complet avant le début effectif des travaux.",
        "Si l'artisan vous demande un acompte démesuré, c'est un signal d'alerte à prendre au sérieux.",
        "Tout règlement doit faire l'objet d'une facture précisant la nature exacte du paiement (acompte, situation, solde).",
        "Conservez les preuves de paiement (chèque, virement) pour faire valoir vos droits si nécessaire.",
      ],
    ],
  },

  /* Q8 — Comment éviter les arnaques */
  {
    question: [
      [
        "Comment éviter les arnaques avec un {{tradeOne}}",
        "Comment se prémunir d'un faux {{tradeOne}}",
        "Comment ne pas se faire arnaquer par un {{tradeOne}}",
        "Quels signaux d'alerte chez un {{tradeOne}}",
        "Comment reconnaître un démarcheur se faisant passer pour un {{tradeOne}}",
      ],
      [
        "{{city}} ?",
        "?",
        "malhonnête ?",
        "peu sérieux ?",
        "abusif ?",
      ],
    ],
    answer: [
      [
        "Les arnaques en {{tradeDomain}} restent fréquentes — voici les signaux d'alerte à connaître :",
        "Plusieurs comportements doivent immédiatement vous alerter sur un {{tradeOne}} :",
        "Pour se prémunir des escroqueries, certains réflexes sont indispensables :",
        "Identifier un démarcheur ou un faux artisan est essentiel pour protéger son projet :",
        "Voici les principales tactiques utilisées par les artisans malhonnêtes :",
      ],
      [
        "le démarchage à domicile non sollicité, particulièrement pour des travaux de toiture ou de ravalement,",
        "les appels téléphoniques inopinés proposant un diagnostic gratuit immédiat,",
        "la pression commerciale forte pour signer rapidement avec des « offres exceptionnelles » limitées dans le temps,",
        "les démarcheurs qui invoquent des urgences inventées (« votre toit risque de s'écrouler »),",
        "les artisans qui se présentent sans rendez-vous en prétextant un chantier voisin,",
      ],
      [
        "l'absence ou le refus de fournir devis écrit, attestation d'assurance ou numéro SIRET,",
        "un devis flou, non détaillé, sans chiffrage clair des fournitures et de la main-d'œuvre,",
        "la demande d'un acompte démesuré (au-delà de 30 %) ou du règlement complet avant travaux,",
        "l'exigence d'un paiement en espèces sans facture ni traçabilité comptable,",
        "des prix anormalement bas par rapport à la concurrence ou aucune référence vérifiable,",
      ],
      [
        "des matériaux soi-disant « en surplus de chantier » proposés à prix cassé pour vous faire signer,",
        "un véhicule sans logo ou un artisan qui refuse de laisser ses coordonnées vérifiables,",
        "l'absence de site internet, d'avis clients en ligne ou de présence sur les annuaires officiels,",
        "des qualifications professionnelles invérifiables ou inventées (logos imités, faux labels),",
        "des chantiers commencés sans devis signé ni acompte tracé par virement ou chèque,",
      ],
      [
        "En cas de doute, refusez tout engagement, gardez ses coordonnées et signalez la situation à la DGCCRF.",
        "Privilégiez systématiquement les artisans recommandés par votre entourage ou par notre annuaire vérifié.",
        "Ne signez jamais sous pression : tout devis sérieux peut être étudié au calme pendant plusieurs jours.",
        "Vérifiez l'existence légale de l'entreprise sur Pappers ou Infogreffe avant tout engagement financier.",
        "Un {{tradeOne}} fiable ne refuse jamais que vous preniez le temps de comparer plusieurs devis avant de signer.",
      ],
    ],
  },

  /* Q9 — Quels sont les délais d'intervention */
  {
    question: [
      [
        "Quels sont les délais d'intervention d'un {{tradeOne}}",
        "Sous quel délai intervient un {{tradeOne}}",
        "Combien de temps faut-il attendre un {{tradeOne}}",
        "Quel délai prévoir pour faire venir un {{tradeOne}}",
        "Quels sont les temps de réponse d'un {{tradeOne}}",
      ],
      [
        "{{city}} ?",
        "en cas d'urgence ?",
        "pour un chantier programmé ?",
        "selon la nature des travaux ?",
        "après la prise de contact ?",
      ],
    ],
    answer: [
      [
        "Les délais d'intervention d'un {{tradeOne}} {{city}} dépendent fortement de la situation :",
        "Plusieurs paramètres influencent le délai sous lequel un {{tradeOne}} peut intervenir :",
        "Pour estimer le temps d'attente, plusieurs critères entrent en jeu :",
        "Les délais varient selon le type de demande adressée à l'artisan :",
        "Un {{tradeOne}} adapte ses délais selon la nature et l'urgence de la demande :",
      ],
      [
        "le caractère urgent ou programmé de l'intervention (dépannage vs chantier prévu),",
        "la disponibilité immédiate de l'artisan et son carnet de commandes en cours,",
        "la nature de la prestation (un dépannage est traité plus vite qu'une rénovation),",
        "le degré de priorité (fuite d'eau, panne d'électricité ou simple devis),",
        "la complexité technique de l'intervention demandée,",
      ],
      [
        "la saison (les périodes hautes en {{tradeDomain}} rallongent les délais),",
        "la zone géographique et la densité de {{trade}} disponibles localement,",
        "les éventuels jours fériés, congés ou week-ends qui ralentissent les plannings,",
        "le délai d'approvisionnement des matériaux si la prestation en nécessite des spécifiques,",
        "l'organisation logistique de l'entreprise (équipe seule ou plusieurs intervenants),",
      ],
      [
        "Pour un dépannage urgent, comptez idéalement quelques heures à 24 h selon la gravité,",
        "Un dépannage critique (fuite, panne, sinistre) est en général pris en charge dans la journée,",
        "Pour une intervention non urgente, le délai usuel est de quelques jours à une semaine,",
        "Pour un chantier programmé important, prévoyez deux à six semaines de délai avant démarrage,",
        "Une simple visite de devis se cale habituellement sous une semaine après le premier contact,",
      ],
      [
        "et une rénovation de moyenne ou grande ampleur demande souvent un à trois mois de préparation.",
        "tandis qu'un gros chantier peut nécessiter plusieurs mois entre validation du devis et démarrage.",
        "alors qu'un projet structurel important s'inscrit dans un planning prévisionnel sur plusieurs mois.",
        "le {{tradeOne}} confirme toujours le délai définitif lors de la signature du devis.",
        "votre {{tradeOne}} communique le planning précis après visite technique et validation du devis.",
      ],
    ],
  },

  /* Q10 — L'assurance décennale */
  {
    question: [
      [
        "L'assurance décennale d'un {{tradeOne}}",
        "La garantie décennale d'un {{tradeOne}}",
        "L'assurance décennale pour un {{tradeOne}}",
        "La couverture décennale d'un {{tradeOne}}",
        "La protection décennale d'un {{tradeOne}}",
      ],
      [
        "est-elle obligatoire ?",
        "que couvre-t-elle exactement ?",
        "comment fonctionne-t-elle ?",
        "quels travaux protège-t-elle ?",
        "quelle est sa durée légale ?",
      ],
    ],
    answer: [
      [
        "L'assurance décennale d'un {{tradeOne}} est une garantie capitale pour le client :",
        "La garantie décennale constitue un pilier juridique de la {{tradeDomain}} :",
        "L'assurance décennale est strictement encadrée par la loi française :",
        "Cette garantie protège le client pendant dix ans après réception des travaux :",
        "La décennale est une obligation légale pour tout artisan du bâtiment :",
      ],
      [
        "elle est imposée par la loi Spinetta de 1978 pour tous les professionnels du bâtiment,",
        "elle est obligatoire pour tout artisan intervenant sur le gros œuvre ou les éléments d'équipement indissociables,",
        "elle s'impose à tout professionnel réalisant des travaux affectant la solidité ou la destination de l'ouvrage,",
        "elle est exigée dès lors que les travaux touchent à la structure ou à l'étanchéité du bâtiment,",
        "elle couvre obligatoirement tout artisan dont l'intervention engage la pérennité de la construction,",
      ],
      [
        "elle couvre pendant dix ans à compter de la réception du chantier les défauts compromettant la solidité,",
        "elle prend en charge les désordres qui rendent l'ouvrage impropre à sa destination,",
        "elle garantit la prise en charge des malfaçons graves découvertes durant la première décennie,",
        "elle indemnise les dommages affectant les éléments structurels ou l'étanchéité du logement,",
        "elle protège contre les sinistres affectant la solidité du bâti ou empêchant un usage normal,",
      ],
      [
        "elle inclut aussi les éléments d'équipement indissociables du bâti (chauffage central, escalier, etc.),",
        "elle s'étend aux installations qui ne peuvent être retirées sans détériorer le gros œuvre,",
        "elle couvre les défauts structurels visibles ou cachés au moment de la réception,",
        "elle est complémentaire à la garantie de parfait achèvement (un an) et à la biennale (deux ans),",
        "elle entre en jeu pour les défauts révélés après la réception et durant les dix années suivantes,",
      ],
      [
        "Exigez systématiquement l'attestation décennale du {{tradeOne}} avant la signature du devis.",
        "Sans cette attestation, refusez la signature du devis et passez à un autre professionnel.",
        "Conservez l'attestation décennale pendant toute la durée des dix ans suivant la réception.",
        "Vérifiez que l'attestation mentionne bien l'activité de {{tradeDomain}} et qu'elle est en cours de validité.",
        "Un {{tradeOne}} sérieux vous remet spontanément ce document avec le devis, sans avoir à le demander.",
      ],
    ],
  },

  /* Q11 — Pourquoi vérifier le SIRET */
  {
    question: [
      [
        "Pourquoi vérifier le SIRET d'un {{tradeOne}}",
        "À quoi sert le numéro SIRET d'un {{tradeOne}}",
        "Faut-il vérifier le SIRET d'un {{tradeOne}}",
        "Comment vérifier l'existence légale d'un {{tradeOne}}",
        "Que vérifier dans le SIRET d'un {{tradeOne}}",
      ],
      [
        "{{city}} ?",
        "avant de signer ?",
        "?",
        "avant tout engagement ?",
        "pour sécuriser un chantier ?",
      ],
    ],
    answer: [
      [
        "Vérifier le numéro SIRET d'un {{tradeOne}} permet de s'assurer plusieurs choses essentielles :",
        "Le contrôle du SIRET est un réflexe simple qui sécurise toute la relation contractuelle :",
        "Plusieurs raisons justifient ce contrôle de l'existence légale de l'entreprise :",
        "Le SIRET donne accès à des informations cruciales sur le {{tradeOne}} :",
        "Cette vérification rapide vous protège contre plusieurs risques :",
      ],
      [
        "que l'entreprise existe légalement et est régulièrement immatriculée au Registre du Commerce ou des Métiers,",
        "que l'artisan est bien déclaré et qu'il n'exerce pas en travail dissimulé,",
        "que l'activité déclarée correspond bien à la prestation que vous souhaitez confier,",
        "que la société est juridiquement en règle et n'est pas en cours de radiation,",
        "que le {{tradeOne}} dispose d'un statut juridique vérifiable et d'une activité officielle déclarée,",
      ],
      [
        "elle vous donne accès aux statuts, à l'effectif et à la santé financière de l'entreprise,",
        "elle révèle l'ancienneté réelle de la société et son éventuel passé judiciaire,",
        "elle permet de consulter le bilan comptable et les éventuelles procédures collectives en cours,",
        "elle indique le dirigeant légal et l'adresse exacte du siège social,",
        "elle confirme la cohérence entre l'activité déclarée au Kbis et celle proposée dans le devis,",
      ],
      [
        "la vérification se fait gratuitement en quelques secondes sur Pappers, Infogreffe ou societe.com,",
        "il suffit d'entrer le numéro SIRET sur l'un de ces sites publics pour obtenir une fiche complète,",
        "ces plateformes officielles donnent accès aux statuts, bilans et historiques juridiques de l'entreprise,",
        "le site annuaire-entreprises.data.gouv.fr permet aussi une recherche officielle gratuite,",
        "ces vérifications prennent moins de deux minutes et ne demandent aucune inscription,",
      ],
      [
        "Sans SIRET vérifiable, refusez tout engagement contractuel avec le professionnel.",
        "L'absence ou le refus de communiquer un SIRET est un signe quasi-certain d'arnaque.",
        "Un {{tradeOne}} sérieux affiche son SIRET sur son devis, sa facture et sa carte de visite.",
        "Ce contrôle est gratuit, rapide et peut vous éviter de graves désillusions financières.",
        "Cette vérification est le minimum syndical avant toute signature, ne la négligez jamais.",
      ],
    ],
  },

  /* Q12 — Le devis est-il gratuit */
  {
    question: [
      [
        "Le devis d'un {{tradeOne}} est-il gratuit",
        "Faut-il payer le devis d'un {{tradeOne}}",
        "Un {{tradeOne}} peut-il facturer son devis",
        "Combien coûte un devis de {{tradeOne}}",
        "Le déplacement pour un devis est-il facturé par un {{tradeOne}}",
      ],
      [
        "{{city}} ?",
        "?",
        "à un particulier ?",
        "en pratique ?",
        "avant signature ?",
      ],
    ],
    answer: [
      [
        "La gratuité du devis d'un {{tradeOne}} est une question d'usage et de pratique commerciale :",
        "En principe, le devis fourni par un {{tradeOne}} {{city}} est gratuit :",
        "La règle générale en {{tradeDomain}} concernant les devis est la suivante :",
        "Plusieurs situations encadrent la facturation éventuelle d'un devis :",
        "La gratuité ou la facturation d'un devis dépend du contexte de la demande :",
      ],
      [
        "la majorité des {{trade}} proposent leur devis sans frais à titre commercial,",
        "le devis est traditionnellement offert pour permettre au client de comparer les offres,",
        "la pratique commerciale courante veut que le premier devis soit toujours gratuit,",
        "il existe néanmoins quelques exceptions où un devis peut être légitimement facturé,",
        "le devis fait partie du processus commercial habituel et reste sans engagement,",
      ],
      [
        "un devis peut être payant si une étude technique poussée est nécessaire (relevé, plans, calculs),",
        "certaines prestations complexes (rénovation lourde, expertise) justifient un devis payant et chiffré,",
        "le {{tradeOne}} peut facturer son déplacement si la prestation est très éloignée géographiquement,",
        "dans le cas d'un diagnostic approfondi ou d'une visite d'expert, un coût peut être demandé,",
        "des frais d'étude peuvent s'appliquer si vous demandez un dossier technique chiffré,",
      ],
      [
        "dans tous les cas, le tarif éventuel doit être annoncé clairement avant la visite ou l'étude,",
        "le coût du devis doit toujours être communiqué par écrit avant tout déplacement,",
        "le {{tradeOne}} a l'obligation d'annoncer en amont si son devis est gratuit ou payant,",
        "les conditions de gratuité ou de facturation doivent figurer noir sur blanc sur le site ou en accord préalable,",
        "tout frais éventuel doit être validé par le client avant que le professionnel n'engage son étude,",
      ],
      [
        "Si un {{tradeOne}} vous facture un devis sans vous avoir prévenu à l'avance, vous pouvez contester.",
        "Notre annuaire référence des {{trade}} qui proposent leur devis sans frais ni engagement.",
        "En cas de doute, demandez explicitement avant la visite si le devis sera gratuit ou facturé.",
        "Pour les chantiers standard, la quasi-totalité des {{trade}} proposent leur devis gratuitement.",
        "Un devis non sollicité ou non annoncé comme payant ne peut pas vous être facturé légalement.",
      ],
    ],
  },

  /* Q13 — Comment se passe une intervention d'urgence */
  {
    question: [
      [
        "Comment se passe une intervention d'urgence d'un {{tradeOne}}",
        "Comment fonctionne le dépannage urgent d'un {{tradeOne}}",
        "Comment contacter un {{tradeOne}} en urgence",
        "Comment se déroule un dépannage en {{tradeDomain}}",
        "Que faire en cas d'urgence en {{tradeDomain}}",
      ],
      [
        "{{city}} ?",
        "24h/24 ?",
        "le week-end ?",
        "?",
        "pendant un jour férié ?",
      ],
    ],
    answer: [
      [
        "Une intervention d'urgence d'un {{tradeOne}} se déroule selon un protocole bien rodé :",
        "Le dépannage urgent en {{tradeDomain}} {{city}} suit généralement les étapes suivantes :",
        "Faire appel à un {{tradeOne}} en urgence demande de suivre quelques réflexes :",
        "Les interventions urgentes répondent à une procédure adaptée :",
        "En cas de besoin urgent, voici comment se passe habituellement le processus :",
      ],
      [
        "contactez d'abord le {{tradeOne}} par téléphone (les SMS et emails ne sont pas adaptés à l'urgence),",
        "appelez plusieurs artisans simultanément pour comparer rapidement les disponibilités,",
        "expliquez précisément la nature du problème et les éléments visibles pour faciliter le diagnostic,",
        "décrivez la situation avec un maximum de précision pour permettre une estimation immédiate,",
        "fournissez d'emblée votre adresse, l'étage, l'accès et toute info utile à l'intervention,",
      ],
      [
        "demandez systématiquement les modalités tarifaires des interventions hors heures ouvrées,",
        "informez-vous sur la majoration appliquée pour les nuits, week-ends ou jours fériés,",
        "exigez un ordre de grandeur tarifaire avant l'arrivée du professionnel sur place,",
        "renseignez-vous sur les frais de déplacement, souvent majorés en urgence,",
        "demandez si un devis sera établi sur place ou si un montant forfaitaire est proposé,",
      ],
      [
        "à l'arrivée le {{tradeOne}} établit un diagnostic visuel et propose une solution chiffrée,",
        "l'artisan évalue l'ampleur du problème et propose une intervention immédiate ou différée,",
        "selon la gravité, soit une réparation provisoire est faite, soit l'intervention complète est planifiée,",
        "le diagnostic doit toujours être communiqué clairement avant tout début d'intervention,",
        "l'artisan vous explique ce qu'il va faire et le devise avant toute action irréversible,",
      ],
      [
        "Exigez toujours une facture détaillée à la fin de l'intervention, même en pleine urgence.",
        "Conservez les preuves de paiement et la facture, indispensables pour une déclaration d'assurance.",
        "En cas de sinistre, prévenez aussi votre assurance habitation pour qu'elle prenne en charge le coût.",
        "Ne payez jamais sans facture, même si la situation est tendue et l'artisan pressé.",
        "Photographiez l'avant/après si le sinistre est important : utile pour les recours éventuels.",
      ],
    ],
  },

  /* Q14 — Recours en cas de litige */
  {
    question: [
      [
        "Quels sont les recours en cas de litige avec un {{tradeOne}}",
        "Que faire en cas de désaccord avec un {{tradeOne}}",
        "Comment régler un conflit avec un {{tradeOne}}",
        "Quels recours en cas de malfaçon par un {{tradeOne}}",
        "Comment se défendre face à un {{tradeOne}}",
      ],
      [
        "{{city}} ?",
        "?",
        "après travaux ?",
        "malhonnête ?",
        "en cas de litige ?",
      ],
    ],
    answer: [
      [
        "Plusieurs voies de recours s'offrent au client en cas de litige avec un {{tradeOne}} :",
        "La procédure pour régler un conflit avec un {{tradeOne}} se déroule par étapes :",
        "En cas de désaccord, voici la marche à suivre pour faire valoir vos droits :",
        "Le règlement d'un litige avec un artisan suit un parcours encadré :",
        "Si le dialogue est rompu, plusieurs solutions existent pour obtenir réparation :",
      ],
      [
        "commencez par envoyer une lettre recommandée avec accusé de réception détaillant les griefs,",
        "rassemblez d'abord toutes les pièces : devis signé, factures, photos, échanges écrits,",
        "documentez précisément le différend par écrit avec dates, faits et constats à l'appui,",
        "constituez un dossier solide avec tous les justificatifs (devis, factures, photos avant/après),",
        "formalisez votre réclamation par courrier recommandé en exposant les faits de manière factuelle,",
      ],
      [
        "tentez ensuite une résolution amiable en proposant une rencontre ou une médiation,",
        "sollicitez l'intervention du médiateur de la consommation (gratuit pour les particuliers),",
        "passez par la Chambre des Métiers ou la fédération professionnelle dont l'artisan dépend,",
        "saisissez un conciliateur de justice (gratuit, accessible en mairie ou en ligne),",
        "vous pouvez aussi vous tourner vers une association de consommateurs (UFC-Que Choisir, CLCV),",
      ],
      [
        "si la médiation échoue, vous pouvez activer l'assurance décennale de l'artisan pour les malfaçons graves,",
        "la garantie de parfait achèvement (un an) couvre tous les désordres signalés à la réception,",
        "la garantie biennale (deux ans) prend en charge les éléments d'équipement défectueux,",
        "la garantie décennale (dix ans) couvre les dommages structurels et les défauts compromettant l'usage,",
        "votre assurance habitation peut également intervenir au titre de la protection juridique,",
      ],
      [
        "En dernier recours, saisissez le tribunal judiciaire de votre lieu de résidence pour trancher le litige.",
        "Pour les sommes inférieures à 5 000 €, le tribunal de proximité statue rapidement et à moindre coût.",
        "Une expertise judiciaire peut être ordonnée par le juge pour évaluer techniquement les malfaçons.",
        "Un avocat spécialisé en droit immobilier peut vous accompagner dans les procédures plus complexes.",
        "Conservez précieusement tous les documents pendant au moins dix ans après la réception des travaux.",
      ],
    ],
  },

  /* Q15 — Comment bien lire un devis */
  {
    question: [
      [
        "Comment bien lire un devis de {{tradeOne}}",
        "Que vérifier dans un devis de {{tradeDomain}}",
        "Quels éléments doivent figurer sur un devis de {{tradeOne}}",
        "Comment décrypter le devis d'un {{tradeOne}}",
        "Quelles mentions obligatoires sur un devis de {{tradeOne}}",
      ],
      [
        "{{city}} ?",
        "?",
        "avant de signer ?",
        "pour ses travaux ?",
        "?",
      ],
    ],
    answer: [
      [
        "Lire correctement un devis de {{tradeOne}} est essentiel pour éviter toute mauvaise surprise :",
        "Plusieurs mentions sont obligatoires sur un devis de {{tradeDomain}} :",
        "Un devis bien rédigé doit comporter certains éléments incontournables :",
        "Voici les points clés à vérifier sur tout devis d'artisan avant de signer :",
        "Pour analyser un devis sérieusement, plusieurs critères sont à examiner :",
      ],
      [
        "les coordonnées complètes de l'entreprise (nom, adresse, SIRET, numéro de TVA, RCS ou RM),",
        "l'identification précise du professionnel et de son entreprise avec toutes les mentions légales,",
        "le nom, l'adresse et le numéro SIRET du {{tradeOne}}, ainsi que ses assurances professionnelles,",
        "les informations légales de l'artisan : SIRET, statut juridique, RCS ou RM, capital social,",
        "le détail administratif complet (raison sociale, adresse, SIRET, garantie décennale référencée),",
      ],
      [
        "le détail des prestations ligne par ligne avec quantités, unités et prix unitaire HT,",
        "la description précise de chaque tâche avec les quantités, surfaces et matériaux concernés,",
        "un descriptif technique exhaustif des travaux et des marques ou références de matériaux utilisés,",
        "la nature exacte des prestations chiffrées séparément (main-d'œuvre, fournitures, déplacement),",
        "le détail de chaque poste avec la quantité, le prix unitaire et le total HT correspondant,",
      ],
      [
        "le total HT, le taux et le montant de la TVA applicable, puis le total TTC,",
        "les conditions et délais de paiement (acompte, échéances, solde) doivent être explicites,",
        "le délai d'exécution prévisionnel des travaux et la date prévue de démarrage,",
        "la durée de validité du devis (généralement de 30 à 90 jours selon les cas),",
        "les modalités de règlement, les pénalités de retard éventuelles et les conditions d'annulation,",
      ],
      [
        "et toujours la mention « Devis reçu avant exécution des travaux » suivie de la signature datée du client.",
        "et la mention manuscrite « bon pour accord et exécution des travaux » avec la date et la signature.",
        "et n'oubliez pas la signature des deux parties précédée de la mention obligatoire « lu et approuvé ».",
        "et la signature originale du client doit toujours figurer en bas de la dernière page.",
        "et conservez précieusement une copie signée et datée, en deux exemplaires (un pour chaque partie).",
      ],
    ],
  },

  /* Q16 — Combien de devis comparer */
  {
    question: [
      [
        "Combien de devis comparer avant de choisir un {{tradeOne}}",
        "Combien de {{trade}} faut-il consulter",
        "Combien de devis demander pour un chantier de {{tradeDomain}}",
        "Combien de devis sont nécessaires pour bien choisir un {{tradeOne}}",
        "Combien d'artisans consulter avant de signer un devis de {{tradeDomain}}",
      ],
      [
        "{{city}} ?",
        "pour ses travaux ?",
        "?",
        "avant de se décider ?",
        "selon les recommandations ?",
      ],
    ],
    answer: [
      [
        "Pour bien choisir son {{tradeOne}} {{city}}, il est conseillé de comparer plusieurs devis :",
        "Le nombre idéal de devis à comparer dépend de plusieurs paramètres :",
        "Voici les recommandations habituelles pour bien sélectionner un {{tradeOne}} :",
        "Demander plusieurs devis est la meilleure protection contre les surfacturations :",
        "Plusieurs devis comparés permettent d'identifier le juste prix d'un projet de {{tradeDomain}} :",
      ],
      [
        "le minimum recommandé est de trois devis pour obtenir une base de comparaison fiable,",
        "trois devis sont généralement considérés comme la base solide pour comparer efficacement,",
        "consulter au moins trois {{trade}} permet d'écarter les valeurs extrêmes (trop bas, trop hauts),",
        "trois professionnels représente le seuil minimum pour comparer prix, prestations et délais,",
        "obtenir trois devis distincts permet d'identifier rapidement les fourchettes de prix réalistes,",
      ],
      [
        "cinq devis offrent une vision encore plus précise du marché local pour des projets importants,",
        "pour les chantiers conséquents, monter jusqu'à cinq devis vous donne une meilleure perspective,",
        "sur les rénovations lourdes, comparer cinq devis sécurise le choix final,",
        "pour les projets dépassant 10 000 €, consulter quatre à cinq artisans est une bonne pratique,",
        "demander cinq devis sur les gros chantiers réduit significativement le risque de mauvais choix,",
      ],
      [
        "veillez à demander rigoureusement la même prestation à chaque {{tradeOne}} pour une comparaison juste,",
        "remettez le même cahier des charges à tous les professionnels consultés,",
        "imposez le même périmètre, les mêmes matériaux et les mêmes finitions pour comparer à juste mesure,",
        "fournissez un descriptif identique et harmonisé pour que les devis soient effectivement comparables,",
        "tous les {{trade}} doivent chiffrer exactement le même périmètre pour rendre la comparaison pertinente,",
      ],
      [
        "Méfiez-vous des devis très bas qui cachent souvent des prestations dégradées ou des suppléments cachés.",
        "Le devis intermédiaire est souvent le plus équilibré entre qualité et prix.",
        "Ne choisissez pas systématiquement le moins cher : le sérieux et la qualité du contact comptent autant.",
        "Au-delà du prix, regardez la précision du devis, la clarté du discours et la qualité de la relation.",
        "Comparer les devis sur la base unique du prix conduit souvent à des déconvenues en cours de chantier.",
      ],
    ],
  },

  /* Q17 — Comment se déroule un chantier */
  {
    question: [
      [
        "Comment se déroule un chantier de {{tradeDomain}}",
        "Quelles sont les étapes d'un chantier de {{tradeDomain}}",
        "Comment se passe l'intervention d'un {{tradeOne}}",
        "Quel est le déroulé d'un projet de {{tradeDomain}}",
        "Quelles phases pour un chantier de {{tradeDomain}}",
      ],
      [
        "{{city}} ?",
        "du début à la fin ?",
        "?",
        "type ?",
        "réalisé par un {{tradeOne}} ?",
      ],
    ],
    answer: [
      [
        "Un chantier de {{tradeDomain}} {{city}} suit généralement plusieurs phases bien définies :",
        "Le déroulé d'un projet en {{tradeDomain}} se décompose en plusieurs étapes claires :",
        "Voici les principales phases d'un chantier mené par un {{tradeOne}} :",
        "Un chantier bien organisé respecte une progression logique :",
        "L'intervention d'un {{tradeOne}} s'inscrit habituellement dans le déroulé suivant :",
      ],
      [
        "première étape : la visite technique sur place pour évaluer le projet et chiffrer le devis,",
        "tout commence par la prise de contact et la visite de chantier pour comprendre le besoin précis,",
        "le processus démarre par un rendez-vous d'analyse et de relevé des contraintes du chantier,",
        "la première phase est l'audit technique du chantier suivi de l'établissement d'un devis détaillé,",
        "tout démarre par la visite technique avec l'artisan, indispensable pour un devis personnalisé,",
      ],
      [
        "ensuite vient la signature du devis, le versement de l'acompte et la planification des dates d'intervention,",
        "puis la validation du devis ouvre la phase de commande des matériaux et d'organisation logistique,",
        "après accord, l'artisan commande les fournitures et planifie son équipe selon la disponibilité,",
        "la signature scelle l'engagement et déclenche la commande des matériaux et la mise au planning,",
        "une fois le devis signé, l'organisation pratique s'engage (commandes, livraisons, plannings d'équipe),",
      ],
      [
        "le chantier proprement dit commence avec la préparation du site (protection, dépose, déblaiement),",
        "vient ensuite l'exécution des travaux selon le planning communiqué dans le devis,",
        "le chantier s'ouvre sur la préparation des supports, puis se poursuit avec les phases techniques principales,",
        "l'intervention démarre par la sécurisation des lieux, puis les phases techniques s'enchaînent,",
        "la réalisation se déroule en suivant le séquencement défini avec le client lors de la signature,",
      ],
      [
        "Le chantier se termine par la réception des travaux, moment où le client vérifie la conformité avant le paiement final.",
        "À la réception, vous validez l'absence de réserves ou listez les points à reprendre avant solde.",
        "La réception ouvre la garantie de parfait achèvement et fait courir les délais de garantie décennale.",
        "Le procès-verbal de réception finalise officiellement le chantier et déclenche les garanties légales.",
        "Demandez un PV de réception écrit pour activer formellement les garanties biennale et décennale.",
      ],
    ],
  },

  /* Q18 — Aides et crédits d'impôt */
  {
    question: [
      [
        "Existe-t-il des aides pour les travaux de {{tradeDomain}}",
        "Peut-on bénéficier d'aides pour un chantier de {{tradeDomain}}",
        "Quelles aides financières pour des travaux de {{tradeDomain}}",
        "Quels crédits d'impôt pour la {{tradeDomain}}",
        "Quels dispositifs publics pour financer un chantier de {{tradeDomain}}",
      ],
      [
        "{{city}} ?",
        "?",
        "en 2026 ?",
        "en France ?",
        "réalisé par un professionnel certifié ?",
      ],
    ],
    answer: [
      [
        "Plusieurs dispositifs financiers existent pour les travaux de {{tradeDomain}} {{city}} :",
        "Selon la nature de votre projet, vous pouvez prétendre à différentes aides publiques :",
        "Le financement de travaux en {{tradeDomain}} peut être facilité par plusieurs dispositifs :",
        "Les aides publiques aux travaux de {{tradeDomain}} sont nombreuses :",
        "Plusieurs leviers financiers peuvent alléger le coût d'un chantier de {{tradeDomain}} :",
      ],
      [
        "MaPrimeRénov' aide les ménages à financer les travaux d'amélioration énergétique du logement,",
        "le dispositif MaPrimeRénov' couvre une part importante des travaux à visée énergétique,",
        "MaPrimeRénov' est accessible sous conditions de ressources pour les propriétaires et occupants,",
        "MaPrimeRénov' finance jusqu'à plusieurs milliers d'euros pour les travaux de rénovation énergétique,",
        "MaPrimeRénov' constitue l'aide principale pour les travaux contribuant à la performance énergétique,",
      ],
      [
        "les Certificats d'Économies d'Énergie (CEE) versés par les fournisseurs d'énergie complètent souvent les aides,",
        "le dispositif des CEE permet aux fournisseurs d'énergie de cofinancer certains travaux d'économies,",
        "les CEE constituent une prime versée directement par les fournisseurs d'énergie sur certains chantiers,",
        "l'Éco-PTZ (Éco-prêt à taux zéro) finance jusqu'à 50 000 € de travaux sans intérêts,",
        "les aides locales (région, département, mairie) peuvent compléter ou se cumuler aux aides nationales,",
      ],
      [
        "la TVA réduite à 5,5 % ou 10 % s'applique sur la main-d'œuvre et les fournitures de nombreux chantiers,",
        "la TVA à taux réduit allège significativement la facture finale sur les travaux d'amélioration,",
        "le taux réduit de TVA s'applique automatiquement dès lors que les conditions légales sont remplies,",
        "les travaux d'amélioration et d'entretien bénéficient souvent du taux réduit de 5,5 % ou 10 %,",
        "la TVA à 5,5 % couvre les travaux liés à la transition énergétique sous certaines conditions,",
      ],
      [
        "Pour la plupart de ces aides, faire appel à un {{tradeOne}} certifié RGE est obligatoire.",
        "Le label RGE de l'artisan conditionne l'éligibilité à la majorité des dispositifs d'aide.",
        "Renseignez-vous en amont sur le site france-renov.gouv.fr ou auprès de votre conseiller habitat.",
        "Le simulateur officiel france-renov.gouv.fr permet d'estimer vos droits avant de lancer le chantier.",
        "Notre annuaire référence des {{trade}} certifiés RGE éligibles aux aides publiques en vigueur.",
      ],
    ],
  },

  /* Q19 — Comment bien préparer son projet */
  {
    question: [
      [
        "Comment bien préparer son projet de {{tradeDomain}}",
        "Comment anticiper un chantier de {{tradeDomain}}",
        "Quels préparatifs avant un chantier de {{tradeDomain}}",
        "Comment se préparer à des travaux de {{tradeDomain}}",
        "Quelles démarches en amont d'un chantier de {{tradeDomain}}",
      ],
      [
        "{{city}} ?",
        "?",
        "pour gagner du temps ?",
        "pour éviter les imprévus ?",
        "avant de contacter un {{tradeOne}} ?",
      ],
    ],
    answer: [
      [
        "Bien préparer son projet de {{tradeDomain}} permet d'éviter de nombreux écueils :",
        "Plusieurs préparatifs facilitent grandement le déroulement d'un chantier réussi :",
        "Anticiper son projet en {{tradeDomain}} se fait en plusieurs étapes claires :",
        "Voici les bonnes pratiques pour bien aborder un projet de {{tradeDomain}} :",
        "Préparer correctement un chantier vous fait gagner du temps et de l'argent :",
      ],
      [
        "définissez précisément vos besoins, vos contraintes et le résultat attendu en fin de chantier,",
        "rédigez un cahier des charges même synthétique pour clarifier votre projet vis-à-vis des artisans,",
        "réfléchissez à vos priorités (esthétique, durabilité, performance énergétique, budget),",
        "listez vos exigences et vos contraintes pour structurer la discussion avec le {{tradeOne}},",
        "clarifiez votre vision (style, matériaux, niveau de finition) avant de consulter les artisans,",
      ],
      [
        "fixez-vous un budget réaliste en prévoyant une marge de sécurité de 10 à 15 % pour les imprévus,",
        "déterminez votre enveloppe budgétaire en intégrant une réserve pour les surcoûts éventuels,",
        "prévoyez toujours un budget de précaution en plus du devis pour absorber les ajustements de chantier,",
        "calez votre budget avec une marge tampon : les chantiers révèlent souvent des aléas non chiffrés,",
        "ajoutez une marge de 10 à 20 % au budget initial pour les imprévus toujours possibles,",
      ],
      [
        "renseignez-vous sur les autorisations administratives nécessaires (déclaration préalable, permis de construire),",
        "vérifiez les démarches obligatoires : déclaration en mairie, accord de copropriété, autorisations diverses,",
        "consultez le règlement de copropriété si vous habitez en immeuble collectif,",
        "obtenez les autorisations administratives requises avant le démarrage du chantier,",
        "anticipez les démarches en mairie pour les chantiers visibles depuis l'espace public,",
      ],
      [
        "Plus votre projet est documenté, plus les devis seront précis et comparables entre eux.",
        "Un projet bien préparé est un projet bien chiffré, et donc moins exposé aux mauvaises surprises.",
        "Notre annuaire vous met en relation avec des {{trade}} qui sauront affiner votre cahier des charges.",
        "Un bon {{tradeOne}} vous aidera à structurer votre projet et à clarifier ce que vous n'aviez pas pensé.",
        "L'investissement en préparation amont est toujours rentabilisé sur la qualité finale du chantier.",
      ],
    ],
  },

  /* Q20 — Comment savoir si un artisan est sérieux */
  {
    question: [
      [
        "Comment savoir si un {{tradeOne}} est sérieux",
        "Comment évaluer la fiabilité d'un {{tradeOne}}",
        "Quels signes d'un {{tradeOne}} de confiance",
        "Comment reconnaître un {{tradeOne}} professionnel",
        "Quels indices d'un {{tradeOne}} compétent",
      ],
      [
        "{{city}} ?",
        "?",
        "avant signature ?",
        "lors du premier contact ?",
        "dans son comportement ?",
      ],
    ],
    answer: [
      [
        "Plusieurs indices permettent d'évaluer rapidement le sérieux d'un {{tradeOne}} :",
        "Identifier un {{tradeOne}} digne de confiance passe par l'observation de plusieurs signaux :",
        "Voici les principaux marqueurs d'un artisan {{tradeDomain}} fiable :",
        "Un {{tradeOne}} sérieux se reconnaît à un faisceau de comportements concordants :",
        "Les signes d'un {{tradeOne}} professionnel sont reconnaissables dès les premiers échanges :",
      ],
      [
        "sa réactivité au premier contact (téléphone, email) sans être pour autant pressant ou agressif,",
        "sa ponctualité aux rendez-vous, indice fort de sa rigueur d'organisation,",
        "sa capacité à expliquer clairement ses choix techniques sans noyer le client dans le jargon,",
        "sa transparence sur ses qualifications, ses assurances et ses références sans hésiter à les fournir,",
        "sa disponibilité pour répondre à vos questions sans esquiver les points sensibles,",
      ],
      [
        "la qualité et la précision de son devis : détaillé, daté, signé, comportant toutes les mentions légales,",
        "la clarté de son cahier des charges et son adéquation à votre besoin précis,",
        "l'absence de pression commerciale pour signer rapidement ou verser un acompte démesuré,",
        "le sérieux de son site internet, de sa carte de visite, de ses véhicules siglés à son nom,",
        "la cohérence entre ses propos, son devis et ses qualifications affichées,",
      ],
      [
        "la qualité et la cohérence des avis clients accumulés sur Google, Pages Jaunes et autres plateformes,",
        "la régularité et l'authenticité des retours d'expérience sur plusieurs années d'activité,",
        "la présence d'avis détaillés (pas seulement des étoiles), avec photos ou commentaires nourris,",
        "des recommandations spontanées de proches, voisins ou commerçants locaux,",
        "des photos de chantiers réalisés qu'il peut vous montrer ou consulter en ligne,",
      ],
      [
        "Faites confiance à votre ressenti lors du premier rendez-vous : la relation humaine compte beaucoup.",
        "Un {{tradeOne}} qui prend le temps d'écouter et de comprendre votre projet est souvent un bon choix.",
        "Notre annuaire ne référence que des {{trade}} sélectionnés sur l'ensemble de ces critères de qualité.",
        "Un professionnel transparent, organisé et à l'écoute est presque toujours un partenaire fiable.",
        "L'addition de tous ces signaux constitue le meilleur indicateur d'un {{tradeOne}} digne de confiance.",
      ],
    ],
  },
];
