/* ==========================================================================
   MES PRÊTS POUR RÉNOVER : LES RÈGLES, LES MONTANTS, LES DATES ET LES LIENS
   ==========================================================================
   C'est le SEUL fichier à corriger quand une règle change.

   1. Un montant ou une date change : le corriger dans « valeurs ».
      Les textes le reprennent tout seuls, grâce à {nom}.
   2. Une page officielle a été relue : changer sa date « verifie ».
      La date affichée à côté du lien change partout.
   3. Une phrase change : la corriger plus bas. **mot** = mot en gras.

   Garder les guillemets et les virgules. Enregistrer, puis rouvrir la page.
   ========================================================================== */

const REGLES = {

  /* Date de la dernière relecture complète de toutes les règles */
  relecture: "20/12/2026",

  /* ---------------------------------------------------- MONTANTS ET DATES */
  valeurs: {
    finPrimes: "30 septembre 2026",
    ouvertureSWCS: "lundi 11 janvier 2027",

    /* Revenus imposables du ménage, par an */
    plafond1: 28900,
    plafond2: 41100,
    plafond3: 67100,
    plafondMax: 122800,
    parPersonne: 5000,

    /* Partie du Rénopack à ne pas rembourser, en % */
    part1: 45,
    part2: 35,
    part3: 10,
    bonusEco: 5,

    pretMin: 1000,
    pretMax: 75000,
    pretMaxAppartement: 60000,
    exemple: 40000,          /* montant emprunté pris comme exemple */

    ageBatiment: 15,
    moisPourHabiter: 24,
    ageFinSWCS: 85,
    ageFinFLW: 75,
    joursDocument: 30,
    ansTravaux: 2,
    toitR: 5,

    tva: 6,
    tvaAge: 10,
    tvaNormale: 21,

    mebar: 2000,
    mebarMenage: "2 402,26",
    mebarCohabitant: "1 185,03",
    mebarIsole: "1 777,54",

    toitImpot: 30,
    toitImpotMax: 4120,
    toitImpotAnnee: "2026",

    /* les autres aides */
    tvaPompeFin: "31 décembre 2030",
    louerMax: 75000,
    petitPatrimoine: 10000,
    epurationMin: 1500,
    epurationMax: 6000,
    epurationRemise: 1000,
    coproLogement: 60000,
    coproPetite: 600000,
    coproGrande: 750000,
    coproFrais: 500,
    calamiteFin: "28 février 2027",

    devisAncien: "13 février 2025",
    finAncien: "30 septembre 2027",
    factureChauffage: "31 décembre 2026"
  },

  /* ------------------------------------------------------ PAGES OFFICIELLES */
  sources: {
    swcsRenover:  { nom: "SWCS, rénover son habitation", url: "https://www.swcs.be/solutions/renover", verifie: "20/12/2026" },
    swcsTravaux:  { nom: "SWCS, travaux finançables", url: "https://www.swcs.be/travaux", verifie: "20/12/2026" },
    swcsReglement:{ nom: "SWCS, règlement des prêts", url: "https://www.swcs.be/conditions", verifie: "20/12/2026" },
    swcsContact:  { nom: "SWCS, contact et guichets", url: "https://www.swcs.be/contact", verifie: "20/12/2026" },
    swcsDemande:  { nom: "SWCS, demande en ligne", url: "https://appicredit.swcs.be", verifie: "20/12/2026" },
    flwPrets:     { nom: "Fonds du Logement, Rénopack et Rénoprêt", url: "https://www.flw.be/travaux/renopack-et-renopret-pour-les-familles-nombreuses/", verifie: "20/12/2026" },
    flwConditions:{ nom: "Fonds du Logement, conditions", url: "https://www.flw.be/travaux/renopack-et-renopret-pour-les-familles-nombreuses/les-conditions-doctroi/", verifie: "20/12/2026" },
    flwTravaux:   { nom: "Fonds du Logement, travaux finançables", url: "https://www.flw.be/travaux/renopack-et-renopret-pour-les-familles-nombreuses/travaux-financables-par-le-renopack/", verifie: "20/12/2026" },
    flwBailleurs: { nom: "Fonds du Logement, propriétaires qui louent", url: "https://www.flw.be/travaux/aides-aux-bailleurs/", verifie: "20/12/2026" },
    flwBureaux:   { nom: "Fonds du Logement, bureaux", url: "https://www.flw.be/bureaux-regionaux/", verifie: "20/12/2026" },
    flwArnaques:  { nom: "Fonds du Logement, appel à la vigilance", url: "https://www.flw.be/appel-a-la-vigilance/", verifie: "20/12/2026" },
    arrete:       { nom: "Moniteur belge, arrêté du 24 septembre 2026", url: "https://www.ejustice.just.fgov.be/eli/arrete/2026/09/24/2026007096/justel", verifie: "20/12/2026" },
    guichets:     { nom: "Guichets Énergie Wallonie, adresses", url: "https://energie.wallonie.be/home/contacts/guichets-energie-wallonie.html", verifie: "20/12/2026" },
    auditeurs:    { nom: "Liste officielle des auditeurs", url: "https://energie.wallonie.be/home/contacts/auditeurs-logement.html", verifie: "20/12/2026" },
    bce:          { nom: "Vérifier une entreprise", url: "https://kbopub.economie.fgov.be/kbopub/zoeknummerform.html?lang=fr", verifie: "20/12/2026" },
    finPrimes:    { nom: "Wallonie, fin des primes Habitation", url: "https://logement.wallonie.be/fr/aide/primes-habitation-2025", verifie: "20/12/2026" },
    anciennes:    { nom: "Wallonie, anciennes primes", url: "https://logement.wallonie.be/fr/aide/primes-travaux-les-nouvelles-mesures-transitoires", verifie: "20/12/2026" },
    tva:          { nom: "SPF Finances, TVA et rénovation", url: "https://fin.belgium.be/fr/particuliers/habitation/construire-renover/renover/renover-taux-de-tva", verifie: "20/12/2026" },
    tvaChauffage: { nom: "SPF Finances, TVA et chauffage", url: "https://fin.belgium.be/fr/particuliers/habitation/construire-renover/renover/modification-taux-tva-installations-combustibles", verifie: "20/12/2026" },
    toitImpot:    { nom: "SPF Finances, isolation du toit", url: "https://fin.belgium.be/fr/particuliers/avantages-fiscaux/isolation-du-toit", verifie: "20/12/2026" },
    mebar:        { nom: "Wallonie, prime MEBAR", url: "https://www.wallonie.be/fr/demarches/demander-une-subvention-energie-en-tant-que-menage-revenu-modeste-prime-mebar", verifie: "20/12/2026" },

    /* les autres aides */
    communes: { nom: "Wallonie, exemples de primes communales (province de Luxembourg, 2025)", url: "https://energie.wallonie.be/files/Soutiens%20financiers/Particuliers/fichiers%20primes/Primes%20communales%202025.pdf", verifie: "20/12/2026" },
    infoConseils: { nom: "Wallonie, Info-Conseils Logement", url: "https://logement.wallonie.be/fr/page/info-conseils-logement", verifie: "20/12/2026" },
    copropriete: { nom: "Fonds du Logement, copropriétés", url: "https://www.flw.be/travaux/association-de-coproprietaires/", verifie: "20/12/2026" },
    tvaPompe: { nom: "Moniteur belge, arrêté royal du 18 décembre 2025 (pages 99235 et suivantes)", url: "https://www.ejustice.just.fgov.be/mopdf/2025/12/31_1.pdf", verifie: "20/12/2026" },
    tvaDemolir: { nom: "SPF Finances, démolir et reconstruire", url: "https://fin.belgium.be/fr/fr/particuliers/habitation/construire-renover/demolir-reconstruire/regime-1er-juillet-2025", verifie: "20/12/2026" },
    plateformes: { nom: "Wallonie, plateformes locales de rénovation", url: "https://energie.wallonie.be/home/contacts/plateformes-locales-de-renovation-energetique.html", verifie: "20/12/2026" },
    aviq: { nom: "Wallonie, aide individuelle à l'intégration", url: "https://www.wallonie.be/fr/demarches/obtenir-une-aide-individuelle-lintegration", verifie: "20/12/2026" },
    aviqAge: { nom: "Ministre Coppieters, annonce du 17 septembre 2026", url: "https://coppieters.wallonie.be/home/communiques-de-presse/presses/handicap-la-wallonie-adapte-son-aide-materielle-a-l-allongement-des-parcours-de-vie-et-fait-passer-la-limite-d-age-de-65-a-67-ans.html", verifie: "20/12/2026" },
    fondsCpas: { nom: "Intégration sociale, fonds gaz et électricité", url: "https://primabook.mi-is.be/fr/energie/fonds-gaz-et-electricite", verifie: "20/12/2026" },
    classe: { nom: "Wallonie, travaux sur un bien classé", url: "https://www.wallonie.be/fr/demarches/demander-une-subvention-pour-realiser-des-etudes-prealables-ou-des-travaux-sur-un-bien-classe-ou-assimile", verifie: "20/12/2026" },
    awap: { nom: "Agence wallonne du Patrimoine, subsides", url: "https://agencewallonnedupatrimoine.be/subsides/", verifie: "20/12/2026" },
    petitPatrimoine: { nom: "Wallonie, petit patrimoine populaire", url: "https://www.wallonie.be/fr/demarches/demander-une-subvention-pour-la-protection-du-petit-patrimoine-populaire-wallon", verifie: "20/12/2026" },
    calamite: { nom: "Wallonie, intempéries des 30 et 31 mai 2026", url: "https://spw.wallonie.be/actualites/reconnaissance-des-intemperies-du-30-et-31-mai-2026-comme-calamites-naturelles-publiques", verifie: "20/12/2026" },
    calamiteAide: { nom: "Wallonie, demander une aide à la réparation", url: "https://interieur.wallonie.be/home/calamites/indemnisations/personne-physique-et-personne-morale/demander-une-aide-a-la-reparation-procedure-d-indemnisation.html", verifie: "20/12/2026" },
    epuration: { nom: "SPGE, primes pour l'épuration individuelle", url: "https://www.gpaa.be/citoyen/aides-financieres/", verifie: "20/12/2026" }
  },

  /* ------------------------------------------------------------ LE BANDEAU */
  bandeau: {
    titre: "Bon à savoir : les primes à la rénovation sont finies depuis le {finPrimes}.",
    texte: "La Wallonie les remplace par des prêts.",
    source: "finPrimes"
  },

  mention: "Page d'information. Ce n'est pas un site officiel, et elle ne remplace pas la SWCS (Société wallonne du crédit social) ni le Fonds du Logement de Wallonie. Eux seuls décident.",
  gratuit: "Gratuit. Vos réponses restent sur votre ordinateur.",

  /* --------------------------------------------------------------- L'ACCUEIL */
  accueil: {
    titre: "Quelles aides pour vos travaux ?",
    lignes: [
      "Vous répondez à quelques questions, une à la fois.",
      "Vous voyez les aides faites pour vous, la plus utile d'abord.",
      "Vous savez quoi faire, dans quel ordre et où aller. Vous pouvez imprimer la liste."
    ],
    bouton: "Commencer",
    duree: "Environ 2 minutes."
  },

  /* ------------------------------------------------------------ LES QUESTIONS
     Une question par écran. Les choix des travaux sont plus bas (« travaux »),
     ceux des cas particuliers viennent des familles d'aides (« bouton »). */
  questions: {
    compteur: "Question {n} sur {total}",
    retour: "← Retour",
    continuer: "Continuer",
    choisir: "Choisissez au moins une réponse.",
    travaux: {
      titre: "Quels travaux voulez-vous faire ?",
      aide: "Choisissez tout ce qui vous concerne. Vous hésitez ? Prenez « Je ne sais pas encore » : l'audit logement (la visite d'un expert) vous le dira. Le Rénopack ne paie pas une nouvelle cuisine, du carrelage ni des portes intérieures."
    },
    habite: {
      titre: "Habitez-vous ce logement ?",
      choix: { oui: "Oui, j'y habite", non: "Non : je le loue, je le prête, ou je vais y habiter" },
      aide: "Ces prêts sont pour les propriétaires, sauf de rares cas. Vous êtes locataire ? Appelez le 1718."
    },
    age: {
      titre: "Votre logement a-t-il plus de {ageBatiment} ans ?",
      choix: { oui: "Oui", non: "Non", inconnu: "Je ne sais pas" },
      aide: "On parle de l'âge du bâtiment. Vous ne savez pas ? Regardez la date du permis d'urbanisme (l'accord de la commune pour construire), ou demandez à votre commune."
    },
    revenus: {
      titre: "Combien gagne votre ménage par an ?",
      prive: "Ce chiffre reste sur votre ordinateur.",
      total: "Total des revenus imposables du ménage, par an",
      charge: "Nombre de personnes à charge",
      chargeNote: "Un enfant reconnu handicapé compte pour 2.",
      moins: "Une personne à charge de moins",
      plus: "Une personne à charge de plus",
      quiCompte: "Qui compte ?",
      quiTitre: "Comptent comme personnes à charge :",
      qui: [
        "Un enfant pour qui des allocations familiales sont versées, ou un enfant que vous avez vraiment à charge (avec une preuve).",
        "Un enfant à naître, avec une attestation du médecin.",
        "Une personne handicapée sans revenus professionnels qui vit chez vous. Cela peut être vous-même ou un proche.",
        "Un parent sans revenus professionnels qui vit chez vous, ou le conjoint ou compagnon de ce parent, si l'un des deux a 60 ans ou plus.",
        "Un enfant à charge reconnu handicapé compte pour 2.",
        "Un doute ? Demandez à la SWCS : 078 15 80 08."
      ],
      aide: "Additionnez les revenus imposables de toutes les personnes du ménage, sauf ceux de vos enfants, de vos parents et de vos frères et sœurs. Le total se lit sur votre avertissement-extrait de rôle (la feuille des impôts). La page retire elle-même {parPersonne} € par personne à charge.",
      inconnu: "Je ne sais pas encore",
      erreur: "Écrivez un nombre, par exemple 42 000.",
      /* la petite carte qui montre le calcul */
      retenus: "Revenus retenus : {retenus} € ({total} € moins {n} × {parPersonne} €).",
      retenusSeul: "Revenus retenus : {retenus} €.",
      categorie1: "C'est la catégorie « jusqu'à {plafond1} € ».",
      categorie2: "C'est la catégorie « jusqu'à {plafond2} € ».",
      categorie3: "C'est la catégorie « jusqu'à {plafond3} € ».",
      categoriePret: "C'est plus de {plafond3} € : seul le Rénoprêt est prévu (pour des revenus jusqu'à {plafondMax} €).",
      trop: "Plus de {plafondMax} € : la page ne retire rien. Le Rénopack et le Rénoprêt ne sont pas prévus.",
      faq: "Selon la FAQ de la SWCS, au-dessus de {plafondMax} € la déduction par personne à charge ne s'applique pas. En cas de doute : SWCS, 078 15 80 08.",
      sourcesFaq: ["swcsRenover"]
    },
    enfants: {
      titre: "Combien d'enfants avez-vous à charge ?",
      choix: { "0-2": "0 à 2", "3+": "3 ou plus" },
      aide: "Un enfant reconnu handicapé compte pour deux. Vous arrivez à 3 de cette façon, ou plusieurs générations vivent ensemble ? Demandez à quel organisme vous adresser."
    },
    cas: {
      titre: "Êtes-vous dans un de ces cas ?",
      aucun: "Aucun de ces cas",
      aide: "Chaque cas peut ouvrir une aide en plus. Rien ne vous concerne ? Choisissez « Aucun de ces cas ».",
      bouton: "Voir mes aides"
    }
  },

  /* ------------------------------------------------------------ LE RÉSULTAT */
  resultat: {
    titre: "Voici ce qui vous concerne",
    reponses: "Vos réponses :",
    modifier: "Modifier mes réponses",
    imprimer: "Imprimer",
    autres: "Les autres aides pour vous",
    detail: "Voir le détail",
    voirAutres: "Voir les autres aides possibles ({n})",
    savoir: "À savoir pour vos travaux",
    savoirNombre: "À savoir pour vos travaux ({n})",
    ordreAide: "Cliquez sur une ligne pour voir comment faire.",
    documents: "Documents à préparer",
    imprimerListe: "Imprimer ma liste",
    imprimerNote: "La liste reprend tout ce qui est utile pour vous, avec les liens.",
    nonIncluses: "Aides non incluses dans cette liste : ",
    recommencer: "Recommencer"
  },

  /* ------------------------------------------------------------ LES TRAVAUX */
  travaux: {
    toiture: {
      bouton: "Toiture", phrase: "une toiture",
      savoir: "**Toiture.** Le toit des pièces de vie doit être bien isolé à la fin (valeur R de {toitR} ou plus). Sinon, ajoutez ce travail à votre demande. Il existe aussi une réduction d'impôt de {toitImpot} % pour isoler le toit : regardez « Les autres aides ».",
      sources: ["swcsRenover", "toitImpot"]
    },
    murs: {
      bouton: "Murs et sols", phrase: "des murs et des sols",
      savoir: "**Murs et sols.** Leur isolation est finançable. Avec un Rénopack, la partie à ne pas rembourser augmente de {bonusEco} points si toute l'isolation, hors châssis, est en matériaux écologiques.",
      sources: ["swcsTravaux", "arrete"]
    },
    chassis: {
      bouton: "Châssis", phrase: "des châssis",
      savoir: "**Châssis.** Les châssis et les portes extérieures des pièces chauffées sont finançables. Demandez à l'auditeur quel vitrage choisir.",
      sources: ["swcsTravaux"]
    },
    chauffage: {
      bouton: "Chauffage et eau chaude", phrase: "le chauffage et l'eau chaude",
      savoir: "**Chauffage et eau chaude.** Une pompe à chaleur, un chauffage au bois ou un chauffe-eau solaire peuvent être financés. Pour une chaudière au gaz ou au mazout, les pages officielles ne disent pas toutes la même chose : posez la question avant de demander un devis. Sur cette chaudière et sa pose, la TVA est de {tvaNormale} %.",
      sources: ["swcsTravaux", "flwTravaux", "tvaChauffage"]
    },
    ventilation: {
      bouton: "Ventilation", phrase: "une ventilation",
      savoir: "**Ventilation.** Elle est finançable si le système est complet.",
      sources: ["swcsReglement"]
    },
    securite: {
      bouton: "Électricité, gaz, humidité", phrase: "l'électricité, le gaz ou l'humidité",
      savoir: "**Électricité, gaz, humidité.** La mise en ordre est finançable. L'attestation de conformité de l'électricité ou du gaz peut vous être demandée.",
      sources: ["swcsRenover"]
    },
    inconnu: {
      bouton: "Je ne sais pas encore", phrase: "",
      savoir: "**Vous ne savez pas encore quels travaux faire ?** C'est normal. Un Guichet Énergie Wallonie vous aide gratuitement. Ensuite, l'audit logement dit quels travaux faire en premier.",
      sources: ["guichets", "auditeurs"]
    }
  },
  travauxHors: "Une nouvelle cuisine, du carrelage ou des portes intérieures ne sont pas financés par le Rénopack.",

  /* ---------------------------------------------------------- LES QUATRE AIDES */
  aides: {
    renopack: {
      titre: "Rénopack", gros: "prêt à 0 %",
      montant: "De {pretMin} à {pretMax} €.",
      partInconnue: "Selon vos revenus, {part3}, {part2} ou {part1} % du prêt n'est pas à rembourser.",
      partConnue: "{part} % du prêt n'est pas à rembourser, si toutes les conditions sont respectées.",
      exemple: "Exemple : vous empruntez {exemple} €, et {exempleReduction} € ne sont pas à rembourser.",
      proprio: "Vous devez être propriétaire, ne pas avoir d'autre logement et ne pas toucher de loyers.",
      label: "Votre logement doit avoir un label PEB (sa note d'énergie) E, F ou G. Vous ne le connaissez pas ? Le Guichet Énergie vous aide.",
      dateSWCS: "À la SWCS, vous pouvez introduire votre demande à partir du {ouvertureSWCS}.",
      dateFLW: "Au Fonds du Logement de Wallonie, demandez à partir de quand vous pouvez introduire votre demande.",
      nonAge: "Il faut un bâtiment de plus de {ageBatiment} ans.",
      nonRevenus: "Vos revenus doivent être de {plafond3} € au maximum.",
      siHabiter: "Seulement si vous allez y habiter, au plus tard {moisPourHabiter} mois après l'accord du prêt.",
      conditions: [
        "Avoir 18 ans ou plus.",
        "Le logement est en Wallonie, dans une commune de langue française.",
        "Une maison qui a déjà un label de A à D n'est pas acceptée.",
        "Pouvoir rembourser : le prêt peut être refusé.",
        "Label PEB à atteindre après les travaux : au moins D si vous partez de F ou G, au moins C si vous partez de E.",
        "Appartement : {pretMaxAppartement} € au maximum. Demandez si la règle du label PEB s'applique à vous.",
        "Avoir tout remboursé à {ageFinSWCS} ans à la SWCS, à {ageFinFLW} ans au Fonds du Logement de Wallonie.",
        "La partie à ne pas rembourser ne se cumule pas avec une autre aide de la Région pour le même travail.",
        "{bonusEco} points en plus si toute l'isolation, hors châssis, est en matériaux écologiques.",
        "Le budget de chaque année est limité."
      ],
      sourcesSWCS: ["swcsRenover", "swcsReglement"], sourcesFLW: ["flwConditions"], sources2: ["arrete"]
    },
    renopret: {
      titre: "Rénoprêt", gros: "taux fixe selon vos revenus",
      texte: "Pour les revenus plus hauts et pour ceux qui louent leur logement. Le taux vous est donné au moment de la demande.",
      texteRevenus: "Pour des revenus de {plafondMax} € au maximum. Tout est à rembourser. Le taux vous est donné au moment de la demande.",
      texteSecond: "Possible aussi avec vos revenus, mais tout est à rembourser. Regardez d'abord le Rénopack.",
      texteLoue: "Possible si vous louez avec un bail enregistré, si vous confiez le logement à un organisme de logement social, ou si vous le prêtez gratuitement à un proche.",
      proprio: "Vous devez être propriétaire.",
      date: "Demandez à partir de quand vous pouvez introduire votre demande.",
      plafondLoue: "Revenus de {plafondMax} € au maximum. Tout est à rembourser.",
      label: "Votre logement doit avoir un label PEB (sa note d'énergie) E, F ou G. Vous ne le connaissez pas ? Le Guichet Énergie vous aide.",
      nonRevenus: "Vos revenus doivent être de {plafondMax} € au maximum.",
      nonAge: "Il faut un bâtiment de plus de {ageBatiment} ans. Exceptions : des travaux pour un handicap, après une calamité reconnue, ou un poêle à pellets pour un locataire avec un bail enregistré.",
      conditions: [
        "Avoir 18 ans ou plus.",
        "Le logement est en Wallonie, dans une commune de langue française.",
        "Une maison qui a déjà un label de A à D n'est pas acceptée.",
        "De {pretMin} à {pretMax} € ; {pretMaxAppartement} € au maximum pour un appartement.",
        "Pouvoir rembourser : le prêt peut être refusé.",
        "Même audit et mêmes labels PEB à atteindre que pour le Rénopack.",
        "Appartement : demandez si la règle du label PEB s'applique à vous.",
        "Si vous louez : bail enregistré de 5 ans au moins, avec un loyer qui respecte la grille indicative des loyers.",
        "Si vous confiez le logement à un organisme de logement social : 9 ans au moins.",
        "Si vous le prêtez gratuitement à un proche : 1 an au moins.",
        "Le taux est de 0 % dans certains cas : travaux pour un handicap, après une calamité reconnue, ou poêle à pellets pour un locataire avec un bail enregistré."
      ],
      sourcesSWCS: ["swcsRenover", "swcsReglement"], sourcesFLW: ["flwConditions"], sourcesFLWLoue: ["flwBailleurs"]
    },
    tva: {
      titre: "TVA à {tva} %", gros: "{tva} % au lieu de {tvaNormale} %",
      texte: "Sur les travaux faits par un entrepreneur, si la maison a plus de {tvaAge} ans.",
      conditions: [
        "Le logement doit servir surtout d'habitation privée.",
        "L'entrepreneur facture les travaux et les matériaux.",
        "Les matériaux que vous achetez vous-même restent à {tvaNormale} %, comme l'architecte.",
        "Une chaudière au gaz ou au mazout et sa pose sont à {tvaNormale} %."
      ],
      sources: ["tva"]
    },
    mebar: {
      titre: "Aide MEBAR",
      texte: "Pour les petits revenus, auprès du CPAS : jusqu'à {mebar} €, parfois le double.",
      petits: "Avec vos revenus, posez la question au CPAS de votre commune.",
      habitant: "Elle est pour le ménage dont c'est le logement principal. Si vous n'y habitez pas, elle n'est pas pour vous.",
      autres: "Vos revenus semblent trop hauts pour cette aide. En cas de doute, demandez au CPAS.",
      conditions: [
        "Revenus par mois, au maximum : ménage {mebarMenage} €, personne isolée {mebarIsole} €, cohabitant {mebarCohabitant} €.",
        "Pour des châssis, des portes extérieures, l'isolation, un poêle, une chaudière ou un chauffe-eau.",
        "Un locataire peut la demander. Il lui faut l'accord du propriétaire si les travaux l'exigent.",
        "Pour votre logement principal seulement.",
        "Demandez-la avant d'acheter ou de commencer.",
        "Pour le même travail, elle ne se cumule pas avec la partie du Rénopack à ne pas rembourser."
      ],
      sources: ["mebar", "arrete"]
    }
  },

  /* ------------------------------------------------------- LES AUTRES AIDES
     Pour ajouter une aide : copier un bloc { ... }, entre deux virgules.
     Pour en enlever une : effacer son bloc. « gros » est facultatif.
     Une famille vide ne s'affiche pas. */
  autres: {
    titre: "Les autres aides",
    intro: "Cliquez sur une aide pour la lire. Celles que vous ouvrez s'ajoutent à votre liste imprimée.",
    cumul: "**Attention :** pour le même travail, la partie du Rénopack à ne pas rembourser ne se cumule pas avec une autre aide de la Région. Demandez avant de choisir.",
    sourcesCumul: ["arrete"],
    /* « id » : un petit nom unique pour chaque aide (sans espace).
       « cas » et « bouton » : le choix de la question « Êtes-vous dans un de ces cas ? ».
       « siPasHabite » : ce choix n'est proposé qu'à qui n'habite pas le logement. */
    familles: [
      { titre: "À regarder pour tous", court: "pour tous", aides: [
        { id: "toit", titre: "Réduction d'impôt pour isoler le toit", gros: "{toitImpot} % des dépenses",
          qui: "Propriétaire ou locataire, domicilié en Wallonie au 1er janvier de l'année de la déclaration. Le logement est occupé depuis 5 ans au moins.",
          combien: "{toitImpotMax} € au maximum par logement, pour les dépenses payées en {toitImpotAnnee}. Pas plus que l'impôt que vous devez payer. Pour les années suivantes, vérifiez si elle existe encore.",
          ou: "Dans votre déclaration d'impôt. C'était le code 3317 en 2026 : vérifiez-le pour 2027.",
          comment: "Un entrepreneur pose l'isolant, avec une valeur R de 2,5 au moins. Seuls l'isolant et sa pose comptent, pas les tuiles ni la charpente. Gardez les factures et les preuves de paiement. Vous prenez aussi un prêt ? Demandez si les deux vont ensemble.",
          sources: ["toitImpot"] },
        { id: "commune", titre: "Primes de votre commune",
          qui: "Cela dépend de la commune. Certaines de ces primes suivaient l'ancienne prime de la Région, qui est finie.",
          combien: "Chaque commune décide.",
          ou: "À votre commune, service logement ou énergie.",
          comment: "Posez la question avant de signer un devis. Demandez si la prime existe encore et jusqu'à quand.",
          sources: ["communes"] },
        { id: "tvaPompe", titre: "TVA à {tva} % pour une pompe à chaleur", gros: "{tva} % au lieu de {tvaNormale} %",
          qui: "Pour un logement de moins de {tvaAge} ans, qui sert surtout d'habitation privée. S'il est plus vieux, regardez la carte « TVA à {tva} % » plus haut.",
          combien: "TVA de {tva} % sur l'appareil et sa pose, jusqu'au {tvaPompeFin}.",
          ou: "À l'entrepreneur qui pose la pompe à chaleur.",
          comment: "Elle doit servir à chauffer le logement et avoir l'étiquette énergie demandée. Elle n'est pas acceptée si elle est reliée au même circuit d'eau qu'un chauffage au gaz, au mazout ou au bois. Demandez à l'entrepreneur. Une mention est obligatoire sur la facture.",
          sources: ["tvaPompe"] },
        { id: "conseils", titre: "Des conseils", gros: "gratuit au Guichet",
          qui: "Guichet Énergie Wallonie : propriétaire ou locataire. Plateforme locale de rénovation : propriétaire, dans une commune partenaire.",
          combien: "Les conseils des Guichets Énergie Wallonie sont gratuits. Pour une plateforme locale, demandez le prix.",
          ou: "Dans un Guichet Énergie Wallonie, dans votre plateforme locale, ou à Info-Conseils Logement, 081 33 23 10.",
          comment: "La plateforme peut vous suivre de l'audit à la fin des travaux : devis, financement, chantier.",
          sources: ["guichets", "plateformes", "infoConseils"] }
      ] },
      { titre: "Vous avez de petits revenus ?", court: "petits revenus", aides: [
        { id: "cpas", titre: "Aide du CPAS pour l'énergie",
          qui: "Ménage en difficulté. Regardez aussi l'aide MEBAR, plus haut.",
          combien: "Le CPAS décide. Ce n'est pas un droit automatique.",
          ou: "Au CPAS de votre commune.",
          comment: "Demandez si le fonds gaz et électricité peut aider pour l'isolation, les châssis, le chauffage ou un audit.",
          sources: ["fondsCpas"] }
      ] },
      { titre: "Vous louez votre logement à quelqu'un ?", court: "logement loué",
        cas: "loue", bouton: "Je loue mon logement à quelqu'un", siPasHabite: true, aides: [
        { id: "ais", titre: "Confier le logement à une agence immobilière sociale", gros: "prêt à 0 % + subside",
          qui: "Propriétaire qui va confier son logement à une agence immobilière sociale ou à une association de promotion du logement.",
          combien: "Le prêt et le subside peuvent couvrir jusqu'à 100 % des travaux. Le prêt est à rembourser. Logement déjà confié, ou loué par vous-même : regardez le Rénoprêt, {louerMax} € au maximum.",
          ou: "Au Fonds du Logement de Wallonie, 071 20 77 11.",
          comment: "Téléphonez avant de commencer. Demandez quelle partie est un prêt et quelle partie est un subside.",
          sources: ["flwBailleurs"] }
      ] },
      { titre: "Un handicap ou une perte d'autonomie ?", court: "handicap",
        cas: "handicap", bouton: "Un handicap ou une perte d'autonomie (vous ou une personne à votre charge)", aides: [
        { id: "handicapPret", titre: "Prêt pour adapter le logement", gros: "prêt à 0 % à la SWCS",
          qui: "Propriétaire du logement. Vous, ou une personne à votre charge, avez un handicap ou une perte d'autonomie. Revenus de {plafondMax} € au maximum.",
          combien: "À la SWCS : tout est à rembourser, sans intérêts, et le logement peut avoir moins de {ageBatiment} ans.",
          ou: "À la SWCS, 078 15 80 08. Avec 3 enfants ou plus : au Fonds du Logement de Wallonie, 071 20 77 11. Demandez-lui son taux et ses conditions : ils peuvent être différents.",
          comment: "Montrez une reconnaissance officielle, une attestation médicale détaillée ou un rapport d'ergothérapeute. Ne signez rien avec l'entrepreneur avant le prêt.",
          sources: ["swcsRenover", "swcsReglement", "flwTravaux", "flwConditions"] },
        { id: "aviq", titre: "Aide de l'AVIQ",
          qui: "Handicap avec de grandes limites. Domicile en Wallonie, dans une commune de langue française. Être belge ou assimilé, ou vivre en Belgique depuis 5 ans. Première demande avant 65 ans, sauf si le handicap existait déjà avant cet âge.",
          combien: "Le montant vous est donné par l'AVIQ (Agence pour une Vie de Qualité).",
          ou: "Au bureau régional de l'AVIQ.",
          comment: "Après 65 ans, il faut prouver que le handicap existait avant. Le passage à 67 ans est annoncé : demandez à partir de quand. Par prudence, demandez avant les travaux. Par exemple : adapter une pièce, des barres d'appui, un élévateur d'escalier.",
          sources: ["aviq", "aviqAge"] }
      ] },
      { titre: "Vous êtes en copropriété ?", court: "copropriété",
        cas: "copropriete", bouton: "Mon logement est en copropriété", aides: [
        { id: "copro", titre: "Prêt pour les parties communes", gros: "prêt à 0 %",
          qui: "L'association des copropriétaires d'un bâtiment surtout fait de logements, de {ageBatiment} ans ou plus. La moitié des ménages au moins ont des revenus de {plafondMax} € au maximum.",
          combien: "Jusqu'à {coproLogement} € par logement. Au maximum {coproPetite} € pour moins de 20 lots, et {coproGrande} € à partir de 20 lots. Tout est à rembourser.",
          ou: "Au Fonds du Logement de Wallonie, 071 20 77 11.",
          comment: "Faites d'abord faire un audit logement. Parlez-en au syndic. L'assemblée générale doit voter les travaux et le crédit. Frais de dossier : {coproFrais} €.",
          sources: ["copropriete"] }
      ] },
      { titre: "Votre maison est ancienne ou classée ?", court: "maison ancienne ou classée",
        cas: "ancienne", bouton: "Ma maison est ancienne ou classée", aides: [
        { id: "classe", titre: "Subside pour un bien classé", gros: "50 % en général",
          qui: "Propriétaire d'un monument classé, ou d'un bâtiment dans un ensemble classé.",
          combien: "Études : 80 %. Entretien et restauration : 50 %, parfois plus. Les honoraires de l'architecte ne sont pas couverts.",
          ou: "À l'Agence wallonne du Patrimoine (AWaP).",
          comment: "Ne commencez rien avant l'accord, sauf urgence ou autorisation écrite. Le bien doit être assuré. L'accord n'est pas automatique.",
          sources: ["classe", "awap"] },
        { id: "petitPatrimoine", titre: "Petit patrimoine visible de la rue", gros: "jusqu'à 75 %",
          qui: "Pour un élément ancien de la liste officielle, visible de la rue ou accessible au public. Par exemple, une porte en fer forgé. Pas pour un monument classé.",
          combien: "Jusqu'à 75 % des travaux, {petitPatrimoine} € au maximum, dans la limite du budget.",
          ou: "À l'Agence wallonne du Patrimoine (AWaP).",
          comment: "Demandez avant le permis. Attendez l'accord signé avant de commencer. Consultez au moins trois entrepreneurs. Finissez dans les 2 ans après l'accord. L'accord n'est pas automatique.",
          sources: ["petitPatrimoine"] }
      ] },
      { titre: "Après une inondation ou une tempête ?", court: "inondation ou tempête",
        cas: "calamite", bouton: "Après une inondation ou une tempête", aides: [
        { id: "calamite", titre: "Aide à la réparation",
          qui: "Vous êtes propriétaire des biens abîmés, dans une commune et à une date reconnues comme calamité. C'est le cas pour les 30 et 31 mai 2026, dans certaines communes : la liste est sur la page officielle.",
          combien: "Le montant est fixé après une expertise.",
          ou: "Au Service régional des calamités, 081 32 32 00.",
          comment: "Pour mai 2026, envoyez la demande avant le {calamiteFin}. Pour une autre calamité, le délai est de 3 mois, à partir du mois qui suit la publication au Moniteur belge. Joignez la déclaration faite à votre assurance. Notez tous les dégâts : seuls les dégâts écrits sont examinés. La SWCS a aussi un prêt à 0 % après une calamité reconnue.",
          sources: ["calamite", "calamiteAide", "swcsReglement"] }
      ] },
      { titre: "Votre maison n'a pas d'égout ?", court: "maison sans égout",
        cas: "egout", bouton: "Ma maison n'a pas d'égout", aides: [
        { id: "epuration", titre: "Prime pour une petite station d'épuration", gros: "à partir de {epurationMin} €",
          qui: "Maison en zone d'assainissement autonome, construite avant le plan d'égouttage. Pas pour une maison neuve.",
          combien: "{epurationMin} € au minimum. {epurationMax} € seulement en zone prioritaire, si une étude de zone impose l'installation. Remise en état d'une station agréée de 15 ans ou plus : jusqu'à 70 % des factures, {epurationRemise} € au maximum.",
          ou: "À la SPGE, sur le site gpaa.be ou au 0800 11 250 (gratuit).",
          comment: "Demandez l'estimation avant l'achat. Choisissez un système agréé et déclarez-le à la commune. Envoyez la demande de paiement dans les 6 mois après l'attestation de contrôle. Plus de prime 2 ans après la fin des travaux.",
          sources: ["epuration"] }
      ] },
      { titre: "Vous voulez démolir et reconstruire ?", court: "démolir et reconstruire",
        cas: "demolir", bouton: "Je veux démolir et reconstruire", aides: [
        { id: "tvaDemolir", titre: "TVA à {tva} % pour démolir et reconstruire", gros: "{tva} % au lieu de {tvaNormale} %",
          qui: "Si vous reconstruisez pour y habiter, ou pour louer 15 ans au moins sous conditions.",
          combien: "Pour y habiter : 200 m² habitables au maximum, votre seule habitation, et y rester domicilié 5 ans.",
          ou: "Au SPF Finances, par une déclaration dans MyMinfin.",
          comment: "Lisez les conditions avec l'architecte et l'entrepreneur avant de signer. Une chaudière au gaz ou au mazout reste à {tvaNormale} %.",
          sources: ["tvaDemolir", "tvaChauffage"] }
      ] }
    ]
  },

  /* ------------------------------------- CAS NON COUVERTS ET « JE NE SAIS PAS » */
  avis: {
    ageNon: "**Le logement a {ageBatiment} ans ou moins.** Ces deux prêts ne sont pas prévus pour lui. Exceptions : des travaux pour un handicap, après une calamité reconnue, ou un poêle à pellets pour un locataire avec un bail enregistré.",
    ageInconnu: "**Vous ne connaissez pas l'âge du logement.** Regardez la date du permis d'urbanisme, ou demandez à votre commune. Il faut plus de {ageBatiment} ans pour ces deux prêts.",
    revenusPret: "**Vos revenus retenus dépassent {plafond3} €.** Le Rénopack n'est pas prévu. Le Rénoprêt reste possible pour des revenus jusqu'à {plafondMax} € : tout est à rembourser.",
    revenusTrop: "**Vos revenus dépassent {plafondMax} €.** Le Rénopack et le Rénoprêt ne sont pas prévus. Selon la FAQ de la SWCS, au-dessus de {plafondMax} € la déduction par personne à charge ne s'applique pas. En cas de doute : SWCS, 078 15 80 08.",
    pasHabite: "**Vous n'habitez pas le logement.** Vous le louez ou vous le prêtez ? Regardez le Rénoprêt. Vous allez y habiter ? Regardez aussi le Rénopack.",
    /* seulement si les revenus retenus sont entre {plafond3} et {plafondMax} € */
    pasHabiteRevenusHauts: "**Vous n'habitez pas le logement.** Regardez les conditions du Rénoprêt.",
    aide: "Votre cas est différent, ou vous avez un doute ? Demandez à un Guichet Énergie Wallonie (gratuit) ou appelez le 1718."
  },

  premiere: {
    fort: "Première chose à faire :",
    texte: "prendre rendez-vous avec un Guichet Énergie Wallonie (gratuit), ou appeler le 1718.",
    source: "guichets"
  },

  /* ------------------------------------------------------- L'ORDRE À SUIVRE */
  ordreNote: "Cet ordre vaut pour le Rénopack et le Rénoprêt.",
  ordreNoteNon: "Avec vos réponses, ces prêts ne sont pas prévus : faites seulement l'étape 1, et ne payez pas d'audit avant d'avoir posé la question.",
  etapes: [
    { quoi: "Se renseigner (gratuit)",
      ou: "Un Guichet Énergie Wallonie, ou le 1718",
      comment: "Prenez rendez-vous. Apportez votre dernier avertissement-extrait de rôle (la feuille des impôts avec vos revenus) et votre certificat PEB, si vous en avez un. **Avant de payer un audit,** vérifiez avec eux l'âge et le label du logement.",
      sources: ["guichets"] },
    { quoi: "Faire passer l'audit logement",
      ou: "Un auditeur agréé",
      comment: "Il visite la maison et vous explique son rapport. L'audit doit avoir moins d'un an quand vous demandez le prêt. Demandez le prix avant.",
      commentPetits: "Pour un Rénopack, avec vos revenus, une expertise du prêteur peut remplacer l'audit : demandez-lui d'abord.",
      sources: ["auditeurs"] },
    { quoi: "Demander des devis",
      ou: "Des entrepreneurs inscrits à la Banque-Carrefour des Entreprises et en ordre de TVA",
      comment: "Les devis suivent les travaux de l'audit. **Ne les signez pas.**",
      sources: ["bce"] },
    { quoi: "Demander le prêt",
      ou: "La SWCS (0 à 2 enfants à charge) ou le Fonds du Logement de Wallonie (3 enfants ou plus)",
      ouSWCS: "La SWCS (Société wallonne du crédit social), 078 15 80 08, ou un de ses guichets",
      ouFLW: "Le Fonds du Logement de Wallonie, 071 20 77 11, ou un de ses bureaux",
      commentC1: "Joignez les devis, et l'audit si le prêteur vous l'a demandé. Un document demandé ? Envoyez-le dans les {joursDocument} jours. Pour un Rénoprêt, l'audit est obligatoire.",
      comment: "Joignez l'audit et les devis. Un document demandé ? Envoyez-le dans les {joursDocument} jours.",
      sourcesSWCS: ["swcsDemande", "swcsContact"], sourcesFLW: ["flwBureaux"] },
    { quoi: "Signer le contrat de prêt",
      ou: "Le même organisme",
      comment: "Lisez bien le contrat avant de signer. Rien n'est signé avec l'entrepreneur, payé ni commencé avant ce moment.",
      sourcesSWCS: ["swcsRenover"], sourcesFLW: ["flwPrets"] },
    { quoi: "Seulement après : signer le devis, payer l'acompte, commencer",
      ou: "Votre entrepreneur",
      comment: "Pas avant la signature du prêt.",
      sourcesSWCS: ["swcsRenover"], sourcesFLW: ["flwPrets"] },
    { quoi: "Faire les travaux et garder les factures",
      ou: "Votre entrepreneur",
      comment: "{ansTravaux} ans au maximum après la signature du prêt. L'argent est versé au fur et à mesure, sur factures.",
      sources: ["swcsReglement"] }
  ],

  /* ------------------------------------------------------------- LES PIÈGES */
  pieges: [
    { texte: "Signer un devis ou payer un acompte avant le prêt : ces travaux déjà engagés ne sont pas financés.", sources: ["swcsRenover"] },
    { texte: "Un audit de plus d'un an : il n'est plus accepté.", sources: ["swcsRenover"] },
    { texte: "Faire les travaux soi-même : ils ne sont pas financés.", sources: ["swcsRenover"] },
    { texte: "Ne pas atteindre le label demandé : la partie à ne pas rembourser est annulée, et le prêteur peut arrêter les versements ou demander en justice la fin du prêt.", sources: ["arrete", "swcsReglement"] },
    { texte: "Les arnaques : seuls la SWCS, avec ses guichets, et le Fonds du Logement de Wallonie accordent ces prêts.", sources: ["flwArnaques"] }
  ],

  ancienne: {
    titre: "Vous avez déjà signé un devis au plus tard le {devisAncien} ?",
    texte: "Vous pouvez peut-être encore demander l'ancienne prime, jusqu'au {finAncien}. Pour le chauffage et l'eau chaude, la dernière facture doit dater du {factureChauffage} au plus tard.",
    sources: ["anciennes"]
  },

  /* ------------------------------------------------- DOCUMENTS À PRÉPARER */
  documents: [
    { texte: "Votre carte d'identité." },
    { texte: "Votre dernier avertissement-extrait de rôle (la feuille des impôts avec vos revenus), et celui des autres personnes du ménage qui ont des revenus." },
    { texte: "Votre composition de ménage (à demander à la commune)." },
    { texte: "Votre certificat PEB, si vous en avez un." },
    { texte: "Le rapport d'audit logement, de moins d'un an.",
      texteC1: "Le rapport d'audit logement, de moins d'un an. Pour un Rénopack, demandez si l'expertise du prêteur suffit." },
    { texte: "Les devis des entrepreneurs, complets mais **pas signés**." },
    { texte: "L'attestation de conformité de l'électricité ou du gaz." },
    { texte: "Le permis d'urbanisme, si vos travaux en demandent un." },
    { texte: "Le bail enregistré, ou l'accord avec l'organisme de logement social.", siPasHabite: true }
  ],
  documentsNote: "En général, les documents doivent avoir moins de 6 mois, et l'audit moins d'un an. L'organisme peut vous en demander d'autres.",

  avertissement: "Règles officielles lues le {relecture}. Elles peuvent changer : vérifiez avant de vous lancer."
};

if (typeof module !== "undefined") module.exports = REGLES;
