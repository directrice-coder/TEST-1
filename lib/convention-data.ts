// Données de la Convention Collective Nationale 3239
// Convention collective nationale des particuliers employeurs et de l'emploi à domicile
// Fiches recoupées avec les sources officielles le 2026-12-28 (extraits de recherche, à relire avant diffusion).

export interface Reference {
  label: string;
  url?: string;
  description?: string;
}

export interface Question {
  id: string;
  question: string;
  answer: string;
  category: string;
  keywords: string[];
  sources?: Reference[];
  textes?: Reference[];
  confidence?: "verified" | "partly" | "unverified";
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  description: string;
}

export const asOf = "2026-12-28";

export const categories: Category[] = [
  {
    "id": "general",
    "name": "Informations générales",
    "icon": "info",
    "description": "Présentation de la convention collective 3239, personnes concernées, déclaration Cesu et Pajemploi, classification"
  },
  {
    "id": "contrat",
    "name": "Contrat de travail",
    "icon": "document",
    "description": "Embauche, contrat écrit, période d'essai, CDD, plusieurs employeurs, santé au travail"
  },
  {
    "id": "remuneration",
    "name": "Rémunération",
    "icon": "money",
    "description": "Salaire minimum, mensualisation, indemnités, absences de l'enfant ou de l'employeur"
  },
  {
    "id": "temps-travail",
    "name": "Temps de travail",
    "icon": "clock",
    "description": "Durée du travail, heures supplémentaires, présence responsable, nuit, repos"
  },
  {
    "id": "conges",
    "name": "Congés",
    "icon": "calendar",
    "description": "Congés payés, jours fériés, congés pour événements familiaux"
  },
  {
    "id": "rupture",
    "name": "Rupture du contrat",
    "icon": "exit",
    "description": "Démission, licenciement, retrait d'enfant, préavis, indemnités, documents de fin de contrat, retraite"
  },
  {
    "id": "formation",
    "name": "Formation",
    "icon": "book",
    "description": "Formation professionnelle, financement, formation obligatoire des assistants maternels"
  },
  {
    "id": "protection",
    "name": "Protection sociale",
    "icon": "shield",
    "description": "Maladie, prévoyance IRCEM, maternité, paternité, naissance"
  }
];

export const textes: Reference[] = [
  {
    "label": "Convention collective de la branche du secteur des particuliers employeurs et de l'emploi à domicile du 15 mars 2021 (IDCC 3239), en vigueur depuis le 1er janvier 2022",
    "description": "Texte de base de la branche : socle commun, socle assistant maternel, socle salarié du particulier employeur ; fixe l'essentiel des règles (essai, durée du travail, congés, préavis, indemnités).",
    "url": "https://code.travail.gouv.fr/convention-collective/3239-particuliers-employeurs-et-emploi-a-domicile"
  },
  {
    "label": "Convention IDCC 3239 – socle commun, art. 41 et 44 (contrat de travail, période d'essai)",
    "description": "Contrat de travail écrit et période d'essai, règles communes."
  },
  {
    "label": "Convention IDCC 3239 – socle commun, art. 47 (jours fériés) et art. 46 (repos hebdomadaire)",
    "description": "Jours fériés (1er mai, majoration de 10 %) et repos hebdomadaire."
  },
  {
    "label": "Convention IDCC 3239 – socle commun, art. 49 (absences du salarié) et annexe 3 (prévoyance)",
    "description": "Absences pour maladie et régime de prévoyance de la branche (81,8 % à partir du 8e jour)."
  },
  {
    "label": "Convention IDCC 3239 – socle commun, art. 43 (surveillance médicale) et accord du 4 mai 2022 sur la prévention et la santé au travail",
    "description": "Suivi de santé au travail par le service national SPSTN."
  },
  {
    "label": "Convention IDCC 3239 – socle commun, art. 63-2-1 (démission) et art. 64 (préavis)",
    "description": "Démission et préavis, règles communes."
  },
  {
    "label": "Convention IDCC 3239 – socle assistant maternel, art. 90, 91, 93 à 95 (contrat, engagement réciproque, période d'essai)",
    "description": "Contrat par enfant, engagement réciproque et période d'essai de l'assistant maternel."
  },
  {
    "label": "Convention IDCC 3239 – socle assistant maternel, art. 96 à 100 (durée du travail, repos hebdomadaire)",
    "description": "Durée d'accueil de 45 heures, heures majorées, repos de l'assistant maternel."
  },
  {
    "label": "Convention IDCC 3239 – socle assistant maternel, art. 113 (véhicule) et 114-1 et 114-2 (indemnités d'entretien et de repas)",
    "description": "Indemnités d'entretien, de repas et kilométriques de l'assistant maternel."
  },
  {
    "label": "Convention IDCC 3239 – socle assistant maternel, art. 119 (rupture) et art. 120 (préavis)",
    "description": "Retrait de l'enfant, préavis et indemnité de rupture de l'assistant maternel."
  },
  {
    "label": "Convention IDCC 3239 – annexe 5, art. 1 (salaire minimum des assistants maternels)",
    "description": "Salaire horaire minimum de l'assistant maternel (4,20 € brut depuis le 1er juin 2026)."
  },
  {
    "label": "Convention IDCC 3239 – socle salarié du particulier employeur, art. 131 (période d'essai)",
    "description": "Période d'essai du salarié du particulier employeur (1 mois, renouvelable une fois)."
  },
  {
    "label": "Convention IDCC 3239 – socle salarié du particulier employeur, art. 139 (jours fériés), 140 (congés payés), 146 (salaire), 147 (heures supplémentaires), 149 (présence de nuit)",
    "description": "Salaire, heures supplémentaires, présence de nuit, congés payés et jours fériés du salarié du particulier employeur."
  },
  {
    "label": "Convention IDCC 3239 – socle salarié du particulier employeur, art. 162.3, 162.4.1 et 162.6 (licenciement, préavis, démission)",
    "description": "Licenciement, préavis et démission du salarié du particulier employeur."
  },
  {
    "label": "Convention IDCC 3239 – grille des salaires minima des salariés du particulier employeur (montants au 1er novembre 2026)",
    "description": "Grille de salaires minima par niveau des salariés du particulier employeur (niveau I : 12,68 € brut).",
    "url": "https://code.travail.gouv.fr/contribution/3239-quel-est-le-salaire-minimum"
  },
  {
    "label": "Convention IDCC 3239 – classification des emplois-repères (accord de classification du 21 mars 2014)",
    "description": "Classe les emplois des salariés du particulier employeur en emplois-repères sur 12 niveaux."
  },
  {
    "label": "Convention IDCC 3239 – dispositions sur l'inaptitude (avenant de septembre 2025, non consulté en texte intégral)",
    "description": "Rupture du contrat en cas d'inaptitude constatée par le médecin du travail."
  },
  {
    "label": "Convention IDCC 3239 – dispositions sur l'indemnité conventionnelle de départ volontaire à la retraite",
    "description": "Indemnité de départ volontaire à la retraite (1 à 2,5 mois de salaire à partir de 10 ans dans le secteur)."
  },
  {
    "label": "Accords de branche sur la formation professionnelle (plan de développement des compétences, APNI)",
    "description": "Formation continue du secteur et son financement (58 heures par an)."
  },
  {
    "label": "Code du travail, art. L7221-1 et L7221-2 (seules dispositions du code applicables aux salariés du particulier employeur)",
    "description": "Définissent le salarié du particulier employeur et listent les seules parties du Code du travail qui lui sont applicables.",
    "url": "https://code.travail.gouv.fr/code-du-travail/l7221-2"
  },
  {
    "label": "Code du travail, art. L1152-1 et suivants (harcèlement moral), L1153-1 et suivants (harcèlement sexuel), L1154-2 (action des syndicats)",
    "description": "Interdisent le harcèlement moral et sexuel ; applicables aux salariés du particulier employeur.",
    "url": "https://code.travail.gouv.fr/code-du-travail/l1152-1"
  },
  {
    "label": "Code du travail, art. L3133-4 à L3133-6 (1er mai)",
    "description": "1er mai chômé et payé, payé double s'il est travaillé.",
    "url": "https://code.travail.gouv.fr/code-du-travail/l3133-4"
  },
  {
    "label": "Code du travail, art. L3141-1 à L3141-33 (congés payés)",
    "description": "Règles légales des congés payés (2,5 jours ouvrables par mois, prise, indemnité)."
  },
  {
    "label": "Code du travail, art. L3141-5, L3141-5-1 et L3141-19-1 ; loi n° 2024-364 du 22 avril 2024, art. 37 (congés payés et arrêt de travail)",
    "description": "Acquisition de congés pendant un arrêt de travail (2 jours par mois en maladie, 24 jours au plus) et report de 15 mois.",
    "url": "https://code.travail.gouv.fr/code-du-travail/l3141-5-1"
  },
  {
    "label": "Code du travail, art. L3142-1 à L3142-27, dont L3142-4 (congés pour événements familiaux)",
    "description": "Durées minimales des congés pour mariage, naissance, décès, annonce d'un handicap.",
    "url": "https://code.travail.gouv.fr/code-du-travail/l3142-4"
  },
  {
    "label": "Code du travail, art. L2251-1 et L2254-1 (dispositions plus favorables de la convention et du contrat)",
    "description": "Permettent à la convention et au contrat de prévoir des règles plus favorables que la loi.",
    "url": "https://code.travail.gouv.fr/code-du-travail/l2254-1"
  },
  {
    "label": "Code du travail, art. R1234-1, R1234-2 et R1234-4 (formule légale de l'indemnité de licenciement)",
    "description": "Formule légale de l'indemnité de licenciement (1/4 puis 1/3 de mois par année), identique à celle appliquée au salarié du particulier employeur.",
    "url": "https://code.travail.gouv.fr/code-du-travail/r1234-2"
  },
  {
    "label": "Code du travail, art. L8221-5 et L8223-1 (travail dissimulé, indemnité forfaitaire de 6 mois)",
    "description": "Définissent le travail dissimulé et accordent 6 mois de salaire au salarié concerné à la fin de la relation de travail.",
    "url": "https://code.travail.gouv.fr/code-du-travail/l8223-1"
  },
  {
    "label": "Code du travail, art. L1271-1 à L1271-8, dont L1271-5 (chèque emploi-service universel)",
    "description": "Encadrent le Cesu ; dispensent de contrat écrit les emplois de 3 heures par semaine au plus sur 4 semaines.",
    "url": "https://code.travail.gouv.fr/code-du-travail/l1271-5"
  },
  {
    "label": "Code du travail, art. L1242-2 (cas de recours au CDD) et L1242-10 (période d'essai du CDD)",
    "description": "Cas de recours au CDD et période d'essai du CDD.",
    "url": "https://code.travail.gouv.fr/code-du-travail/l1242-2"
  },
  {
    "label": "Code du travail, art. L4625-2 (surveillance médicale des salariés du particulier employeur)",
    "description": "Prévoit la surveillance médicale des salariés du particulier employeur."
  },
  {
    "label": "Code de l'action sociale et des familles, art. L423-1 et L423-2 (assistants maternels employés par des particuliers ; dispositions du Code du travail applicables)",
    "description": "Base légale du statut de l'assistant maternel employé par un particulier."
  },
  {
    "label": "Code de l'action sociale et des familles, art. L421-1 à L421-18 (agrément) et D421-43 à D421-51 (formation) ; décret du 23 octobre 2018",
    "description": "Agrément (nombre d'enfants, durée de 5 ans) et formation obligatoire de 120 heures."
  },
  {
    "label": "Code de l'action sociale et des familles, art. L423-3 et L423-17, D423-5 et D423-14 (contrat et mentions obligatoires)",
    "description": "Contrat écrit de l'assistant maternel et ses mentions obligatoires."
  },
  {
    "label": "Code de l'action sociale et des familles, art. L423-18 à L423-20 (indemnité d'entretien, rémunération, absence de l'enfant), D423-6 à D423-8 (entretien, nourriture)",
    "description": "Rémunération minimale légale, indemnités d'entretien et de repas, salaire en cas d'absence de l'enfant."
  },
  {
    "label": "Code de l'action sociale et des familles, art. L423-21 et L423-22, D423-10 à D423-13 (temps de travail)",
    "description": "Repos et durée maximale de 48 heures par semaine en moyenne."
  },
  {
    "label": "Code de l'action sociale et des familles, art. L423-6 et L423-7 (congés payés)",
    "description": "Congés payés de l'assistant maternel."
  },
  {
    "label": "Code de l'action sociale et des familles, art. L423-23 à L423-27 (retrait de l'enfant, démission – L423-26, agrément retiré – L423-27)",
    "description": "Retrait de l'enfant, démission, préavis légal et conséquences d'un agrément suspendu ou retiré."
  },
  {
    "label": "Code de la sécurité sociale, dispositions sur les indemnités journalières (maladie, maternité, paternité)",
    "description": "Indemnités journalières versées par l'Assurance maladie."
  },
  {
    "label": "Code de la sécurité sociale, dispositions sur les accidents du travail et les maladies professionnelles",
    "description": "Déclaration et indemnisation des accidents du travail et de trajet."
  },
  {
    "label": "Code du travail et Code de la sécurité sociale, dispositions sur la maternité, la paternité et le congé supplémentaire de naissance (2026)",
    "description": "Congés de maternité, de paternité et congé supplémentaire de naissance créé au 1er juillet 2026."
  },
  {
    "label": "Code du travail, dispositions sur la rupture conventionnelle",
    "description": "Rupture conventionnelle, ouverte au salarié du particulier employeur mais pas à l'assistant maternel."
  },
  {
    "label": "Code du travail, dispositions sur le compte personnel de formation",
    "description": "Droits au compte personnel de formation (500 € par an, plafond 5 000 €)."
  },
  {
    "label": "Textes réglementaires fixant le Smic et le minimum garanti (revalorisations de 2026)",
    "description": "Smic et minimum garanti, bases de plusieurs minimums."
  },
  {
    "label": "Code général des impôts, crédit d'impôt pour l'emploi d'un salarié à domicile",
    "description": "Crédit d'impôt de 50 % pour l'employeur d'un salarié à domicile."
  },
  {
    "label": "Code de la sécurité sociale, dispositions sur le complément de libre choix du mode de garde (CMG)",
    "description": "Aide de la CAF ou de la MSA aux parents employeurs."
  },
  {
    "label": "Code pénal, dispositions réprimant le harcèlement et les discriminations",
    "description": "Sanctions pénales du harcèlement et des discriminations."
  }
];

export const questions: Question[] = [
  {
    "id": "gen-1",
    "category": "general",
    "question": "Qu'est-ce que la convention collective 3239 ?",
    "answer": "C'est la **convention collective nationale de la branche du secteur des particuliers employeurs et de l'emploi à domicile** (IDCC 3239). Elle s'applique depuis le **1er janvier 2022** et remplace les deux anciennes conventions : celle des salariés du particulier employeur et celle des assistants maternels.\n\nElle est organisée en trois parties :\n- un **socle commun**, valable pour tous ;\n- un **socle « assistant maternel »** ;\n- un **socle « salarié du particulier employeur »** (assistant de vie, employé familial, garde d'enfants à domicile…).\n\nBeaucoup de règles sont différentes d'un socle à l'autre (période d'essai, durée du travail, préavis, indemnité de fin de contrat). Vérifiez toujours quel socle vous concerne.\n\nÀ noter : depuis le 1er janvier 2026, la garde d'enfants à domicile s'appelle officiellement **« assistant parental »**.",
    "keywords": [
      "convention",
      "3239",
      "IDCC",
      "socle commun",
      "assistant parental",
      "définition"
    ],
    "sources": [
      {
        "label": "Code du travail numérique – convention collective IDCC 3239",
        "url": "https://code.travail.gouv.fr/convention-collective/3239-particuliers-employeurs-et-emploi-a-domicile"
      },
      {
        "label": "Fepem – texte de la convention collective (version janvier 2026, PDF)",
        "url": "https://www.fepem.fr/wp-content/uploads/2026/01/CCN-FR-260126.pdf"
      },
      {
        "label": "Observatoire de l'emploi à domicile – rapport de branche 2026",
        "url": "https://observatoire.fepem.fr/app/uploads/2026/09/Observatoire-fepem_Rapport_2026_VF.pdf"
      }
    ],
    "confidence": "verified",
    "textes": [
      {
        "label": "Convention collective de la branche du secteur des particuliers employeurs et de l'emploi à domicile du 15 mars 2021 (IDCC 3239), en vigueur depuis le 1er janvier 2022",
        "url": "https://code.travail.gouv.fr/convention-collective/3239-particuliers-employeurs-et-emploi-a-domicile"
      },
      {
        "label": "Code du travail, art. L7221-1 et L7221-2 (seules dispositions du code applicables aux salariés du particulier employeur)",
        "url": "https://code.travail.gouv.fr/code-du-travail/l7221-2"
      },
      {
        "label": "Code de l'action sociale et des familles, art. L423-1 et L423-2 (assistants maternels employés par des particuliers ; dispositions du Code du travail applicables)"
      }
    ]
  },
  {
    "id": "gen-2",
    "category": "general",
    "question": "Qui est concerné par la convention collective 3239 ?",
    "answer": "**Les particuliers employeurs** : des personnes privées qui emploient un salarié pour leurs besoins personnels ou familiaux, sans but lucratif.\n\n**Les salariés**, répartis en deux groupes :\n- les **assistants maternels** agréés, qui accueillent les enfants à leur propre domicile (ou en maison d'assistants maternels) ;\n- les **salariés du particulier employeur**, qui travaillent au domicile de l'employeur : assistant parental (garde d'enfants), employé familial, assistant de vie, etc.\n\n**Attention** : si vous êtes salarié d'une association ou d'une entreprise d'aide à domicile (mode prestataire), cette convention ne s'applique pas à vous : votre employeur est la structure, pas le particulier.\n\n**Quelques chiffres** (rapport de branche 2026, données 2024) : environ **3,4 millions de particuliers employeurs** et **1,2 million de salariés**.",
    "keywords": [
      "concerné",
      "particulier employeur",
      "salarié",
      "assistant maternel",
      "chiffres",
      "effectifs"
    ],
    "sources": [
      {
        "label": "Observatoire de l'emploi à domicile – rapport de branche 2026",
        "url": "https://observatoire.fepem.fr/app/uploads/2026/09/Observatoire-fepem_Rapport_2026_VF.pdf"
      },
      {
        "label": "Code du travail numérique – convention collective IDCC 3239",
        "url": "https://code.travail.gouv.fr/convention-collective/3239-particuliers-employeurs-et-emploi-a-domicile"
      },
      {
        "label": "Fepem – texte de la convention collective (version janvier 2026, PDF)",
        "url": "https://www.fepem.fr/wp-content/uploads/2026/01/CCN-FR-260126.pdf"
      }
    ],
    "confidence": "verified",
    "textes": [
      {
        "label": "Convention collective de la branche du secteur des particuliers employeurs et de l'emploi à domicile du 15 mars 2021 (IDCC 3239), en vigueur depuis le 1er janvier 2022",
        "url": "https://code.travail.gouv.fr/convention-collective/3239-particuliers-employeurs-et-emploi-a-domicile"
      },
      {
        "label": "Code du travail, art. L7221-1 et L7221-2 (seules dispositions du code applicables aux salariés du particulier employeur)",
        "url": "https://code.travail.gouv.fr/code-du-travail/l7221-2"
      },
      {
        "label": "Code de l'action sociale et des familles, art. L423-1 et L423-2 (assistants maternels employés par des particuliers ; dispositions du Code du travail applicables)"
      }
    ]
  },
  {
    "id": "gen-3",
    "category": "general",
    "question": "Où trouver le texte officiel et des informations fiables ?",
    "answer": "- **Légifrance** : texte officiel, recherchez « IDCC 3239 ».\n- **Code du travail numérique** (code.travail.gouv.fr) : site du ministère du Travail, avec des réponses par convention collective.\n- **Urssaf, Pajemploi et Cesu** : salaires minimums, déclarations, modèles de contrat.\n- **particulier-employeur.fr** et **fepem.fr** : fiches pratiques et texte de la convention en PDF.\n- **Service-Public** : fiches sur les droits et démarches.\n- **IRCEM** (prévoyance, retraite), **IPERIA** (formation), **APNI** (santé au travail, financement de la formation).\n\n**Conseil** : les montants (salaire minimum, indemnité d'entretien, Smic) changent plusieurs fois par an. En 2026, ils ont changé en janvier, juin, novembre et décembre. Regardez toujours la date de la page consultée.",
    "keywords": [
      "texte",
      "officiel",
      "Légifrance",
      "Urssaf",
      "sources",
      "IDCC"
    ],
    "sources": [
      {
        "label": "Code du travail numérique – convention collective IDCC 3239",
        "url": "https://code.travail.gouv.fr/convention-collective/3239-particuliers-employeurs-et-emploi-a-domicile"
      },
      {
        "label": "Fepem – texte de la convention collective (version janvier 2026, PDF)",
        "url": "https://www.fepem.fr/wp-content/uploads/2026/01/CCN-FR-260126.pdf"
      },
      {
        "label": "Urssaf – rémunérer un salarié à domicile ou un assistant maternel",
        "url": "https://www.urssaf.fr/accueil/particulier/particulier-employeur/embaucher-un-salarie/remunerer-salarie-domicile.html"
      }
    ],
    "confidence": "verified",
    "textes": [
      {
        "label": "Convention collective de la branche du secteur des particuliers employeurs et de l'emploi à domicile du 15 mars 2021 (IDCC 3239), en vigueur depuis le 1er janvier 2022",
        "url": "https://code.travail.gouv.fr/convention-collective/3239-particuliers-employeurs-et-emploi-a-domicile"
      }
    ]
  },
  {
    "id": "contrat-1",
    "category": "contrat",
    "question": "Le contrat de travail écrit est-il obligatoire et que doit-il contenir ?",
    "answer": "**Oui, en pratique il faut toujours un contrat écrit**, signé en deux exemplaires, un pour chacun.\n\n- **Assistant maternel** : un contrat écrit **par enfant** accueilli.\n- **Salarié du particulier employeur** : contrat écrit, établi au plus tard le premier jour de travail. Exception avec le **Cesu** : un contrat oral est admis, notamment pour un emploi qui ne dépasse pas 3 heures par semaine sur une période de 4 semaines. L'écrit reste vivement conseillé.\n\n**Mentions principales** : identité des deux parties, date d'embauche, emploi occupé, lieu de travail, durée et horaires de travail, salaire, période d'essai éventuelle, congés payés. Pour l'assistant maternel s'ajoutent l'agrément, l'assurance, les indemnités d'entretien et de repas.\n\nToute modification se fait par un **avenant** daté et signé. L'Urssaf (Cesu et Pajemploi) propose des modèles de contrat gratuits.",
    "keywords": [
      "contrat",
      "écrit",
      "mentions obligatoires",
      "avenant",
      "embauche",
      "modèle"
    ],
    "sources": [
      {
        "label": "Urssaf – le contrat de travail du salarié du particulier employeur",
        "url": "https://www.urssaf.fr/accueil/salarie/salarie-particulier-employeur/salarie-domicile-contrat-travail/le-contrat-de-travail.html"
      },
      {
        "label": "Cesu Urssaf – la rédaction d'un contrat de travail est-elle obligatoire ?",
        "url": "https://www.cesu.urssaf.fr/info/accueil/gerer-la-relation-de-travail/contrat-de-travail/contrat-travail-obligatoire.html"
      },
      {
        "label": "Urssaf – modèle de CDI assistant maternel agréé (PDF)",
        "url": "https://www.urssaf.fr/files/live/sites/urssaffr/files/outils-documentation/formulaires-modeles/Contrat-CDI-Pajemploi-Ama.pdf"
      },
      {
        "label": "Code du travail numérique – contrat de travail écrit (IDCC 3239), page consultée",
        "url": "https://code.travail.gouv.fr/contribution/3239-est-il-obligatoire-davoir-un-contrat-de-travail-ecrit-et-signe"
      },
      {
        "label": "Service-Public – contrat de travail du salarié à domicile",
        "url": "https://www.service-public.gouv.fr/particuliers/vosdroits/F12202"
      },
      {
        "label": "Service-Public – contrat de travail de l'assistante maternelle",
        "url": "https://www.service-public.gouv.fr/particuliers/vosdroits/F16841"
      }
    ],
    "confidence": "verified",
    "textes": [
      {
        "label": "Convention IDCC 3239 – socle commun, art. 41 et 44 (contrat de travail, période d'essai)"
      },
      {
        "label": "Convention IDCC 3239 – socle assistant maternel, art. 90, 91, 93 à 95 (contrat, engagement réciproque, période d'essai)"
      },
      {
        "label": "Code du travail, art. L1271-1 à L1271-8, dont L1271-5 (chèque emploi-service universel)",
        "url": "https://code.travail.gouv.fr/code-du-travail/l1271-5"
      },
      {
        "label": "Code de l'action sociale et des familles, art. L423-3 et L423-17, D423-5 et D423-14 (contrat et mentions obligatoires)"
      }
    ]
  },
  {
    "id": "contrat-2",
    "category": "contrat",
    "question": "Quelle est la durée de la période d'essai ?",
    "answer": "La période d'essai n'est pas automatique : elle doit être **écrite dans le contrat**.\n\n**Salarié du particulier employeur (CDI)** :\n- **1 mois** maximum ;\n- renouvelable **une fois** pour 1 mois (2 mois au total), avec votre accord écrit donné avant la fin de la première période.\n\n**Assistant maternel (CDI)** — selon le nombre de jours d'accueil par semaine :\n- accueil sur **1, 2 ou 3 jours** par semaine : **3 mois** maximum ;\n- accueil sur **4 jours ou plus** : **2 mois** maximum ;\n- nouvel enfant d'une famille pour laquelle vous travaillez déjà : **30 jours** maximum ;\n- **pas de renouvellement** possible.\n\nUne période d'adaptation de l'enfant (30 jours au plus) peut être prévue ; elle est comprise dans la période d'essai.\n\n**En CDD** : 1 jour par semaine de contrat, sans dépasser 2 semaines, pour un CDD de 6 mois au plus ; 1 mois maximum au-delà. Non renouvelable.",
    "keywords": [
      "période d'essai",
      "durée",
      "renouvellement",
      "adaptation",
      "CDI",
      "CDD"
    ],
    "sources": [
      {
        "label": "Code du travail numérique – durée de la période d'essai (IDCC 3239)",
        "url": "https://code.travail.gouv.fr/contribution/3239-quelle-est-la-duree-maximale-de-la-periode-dessai-sans-et-avec-renouvellement"
      },
      {
        "label": "Code du travail numérique – renouvellement de la période d'essai (IDCC 3239)",
        "url": "https://code.travail.gouv.fr/contribution/3239-la-periode-dessai-peut-elle-etre-renouvelee"
      },
      {
        "label": "Urssaf – période d'essai et période d'adaptation",
        "url": "https://www.urssaf.fr/accueil/actualites/periode-d-essai-et-d-adaptation.html"
      },
      {
        "label": "Service-Public – contrat de travail de l'assistante maternelle",
        "url": "https://www.service-public.gouv.fr/particuliers/vosdroits/F16841"
      }
    ],
    "confidence": "verified",
    "textes": [
      {
        "label": "Convention IDCC 3239 – socle commun, art. 41 et 44 (contrat de travail, période d'essai)"
      },
      {
        "label": "Convention IDCC 3239 – socle assistant maternel, art. 90, 91, 93 à 95 (contrat, engagement réciproque, période d'essai)"
      },
      {
        "label": "Convention IDCC 3239 – socle salarié du particulier employeur, art. 131 (période d'essai)"
      },
      {
        "label": "Code du travail, art. L1242-2 (cas de recours au CDD) et L1242-10 (période d'essai du CDD)",
        "url": "https://code.travail.gouv.fr/code-du-travail/l1242-2"
      }
    ]
  },
  {
    "id": "contrat-3",
    "category": "contrat",
    "question": "Peut-on avoir un CDD chez un particulier employeur ?",
    "answer": "Oui, mais le **CDI reste la règle**. Le CDD est possible dans les mêmes cas que pour tout salarié : il doit rester exceptionnel, pour une tâche précise et temporaire. Chez un particulier employeur, le cas habituel est le **remplacement d'un salarié absent** (maladie, congé maternité, congés payés…).\n\n**Ce qu'il faut savoir** :\n- le CDD est **écrit** et indique son motif, sa date de fin (ou une durée minimale s'il remplace un absent sans date de retour connue) et la période d'essai ;\n- durée maximale : **18 mois** dans le cas général ; pour un remplacement, jusqu'au retour de la personne remplacée ;\n- à la fin, vous touchez une **indemnité de fin de contrat (prime de précarité) de 10 %** de la rémunération brute totale ;\n- cette prime n'est pas due si vous êtes embauché en CDI à la suite, si vous refusez un CDI équivalent, si vous rompez le CDD avant son terme, en cas de faute grave ou de force majeure.",
    "keywords": [
      "CDD",
      "remplacement",
      "prime de précarité",
      "indemnité de fin de contrat",
      "10 %"
    ],
    "sources": [
      {
        "label": "particulier-employeur.fr – le CDD, à utiliser avec précaution",
        "url": "https://particulier-employeur.fr/le-contrat-de-travail-a-duree-determinee-cdd-a-utiliser-avec-precaution/"
      },
      {
        "label": "Pajemploi – les indemnités de fin de contrat (assistant maternel)",
        "url": "https://www.pajemploi.urssaf.fr/portail/accueil/employeur-dassistante-maternelle/je-me-separe-de-mon-assistante-m/les-indemnites-de-fin-de-contrat.html"
      },
      {
        "label": "Urssaf – les démarches dans le cadre d'une fin de contrat",
        "url": "https://www.urssaf.fr/accueil/salarie/salarie-particulier-employeur/salarie-domicile-contrat-travail/salaries-domicile-fin-contrat.html"
      },
      {
        "label": "Service-Public – contrat de travail du salarié à domicile",
        "url": "https://www.service-public.gouv.fr/particuliers/vosdroits/F12202"
      },
      {
        "label": "Code du travail numérique – durée maximale d'un CDD (IDCC 3239), page consultée",
        "url": "https://code.travail.gouv.fr/contribution/3239-quelle-peut-etre-la-duree-maximale-dun-cdd"
      },
      {
        "label": "Code du travail numérique – indemnité de fin de CDD (IDCC 3239), page consultée",
        "url": "https://code.travail.gouv.fr/contribution/3239-dans-le-cadre-dun-cdd-quel-est-le-montant-de-lindemnite-de-fin-de-contrat"
      }
    ],
    "confidence": "verified",
    "textes": [
      {
        "label": "Code du travail, art. L1242-2 (cas de recours au CDD) et L1242-10 (période d'essai du CDD)",
        "url": "https://code.travail.gouv.fr/code-du-travail/l1242-2"
      },
      {
        "label": "Convention IDCC 3239 – socle commun",
        "url": "https://code.travail.gouv.fr/convention-collective/3239-particuliers-employeurs-et-emploi-a-domicile"
      }
    ]
  },
  {
    "id": "remun-1",
    "category": "remuneration",
    "question": "Quel est le salaire minimum en ce moment ?",
    "answer": "Il y a deux grilles différentes.\n\n**Salarié du particulier employeur** : le minimum dépend de votre **niveau de classification** (12 niveaux). Depuis le **1er novembre 2026**, en brut de l'heure :\n- niveau I : **12,68 €** ; niveau II : 12,82 € ; niveau III : 12,97 € ;\n- niveau IV : 13,16 € ; niveau V : 13,36 € ; niveau VI : 13,88 € ;\n- **+4 %** avec une certification professionnelle de la branche (niveau I : 13,19 €).\n\nPour un temps plein (174 heures par mois), le niveau I donne 2 206,32 € brut.\n\n**Assistant maternel** : **4,20 € brut** par heure et par enfant depuis le **1er juin 2026** ; **4,37 € brut** avec le titre « assistant maternel – assistant parental ». La loi fixe aussi un plancher, calculé sur le Smic, mais c'est le minimum conventionnel, plus élevé, qui s'applique.\n\nLe Smic horaire est de 12,51 € brut depuis le 1er décembre 2026 (selon l'Urssaf).\n\nCes montants changent souvent : vérifiez sur le Code du travail numérique, l'Urssaf ou Pajemploi.",
    "keywords": [
      "salaire minimum",
      "SMIC",
      "grille",
      "taux horaire",
      "brut",
      "2026"
    ],
    "sources": [
      {
        "label": "Fepem – 11e revalorisation des salaires minimums au 1er novembre 2026",
        "url": "https://www.fepem.fr/blog/2026/11/02/revalorisation-salaires-emploi-domicile-novembre-2026/"
      },
      {
        "label": "Cesu Urssaf – salaires minimums",
        "url": "https://www.cesu.urssaf.fr/info/accueil/salaires-minimums.html"
      },
      {
        "label": "Urssaf – rémunérer un salarié à domicile ou un assistant maternel",
        "url": "https://www.urssaf.fr/accueil/particulier/particulier-employeur/embaucher-un-salarie/remunerer-salarie-domicile.html"
      },
      {
        "label": "Urssaf – taux et barèmes, assistant maternel agréé",
        "url": "https://www.urssaf.fr/accueil/outils-documentation/taux-baremes/taux-baremes-assistant-maternel.html"
      },
      {
        "label": "Urssaf – le Smic et le minimum garanti augmentent au 1er décembre 2026",
        "url": "https://www.urssaf.fr/accueil/actualites/augmentation-smic.html"
      },
      {
        "label": "Code du travail numérique – salaire minimum (IDCC 3239), mise à jour du 26/11/2026",
        "url": "https://code.travail.gouv.fr/contribution/3239-quel-est-le-salaire-minimum"
      },
      {
        "label": "Service-Public – salaire de l'assistante maternelle (vérifié le 1er décembre 2026)",
        "url": "https://www.service-public.gouv.fr/particuliers/vosdroits/F12812"
      }
    ],
    "confidence": "verified",
    "textes": [
      {
        "label": "Convention IDCC 3239 – annexe 5, art. 1 (salaire minimum des assistants maternels)"
      },
      {
        "label": "Convention IDCC 3239 – grille des salaires minima des salariés du particulier employeur (montants au 1er novembre 2026)",
        "url": "https://code.travail.gouv.fr/contribution/3239-quel-est-le-salaire-minimum"
      },
      {
        "label": "Code de l'action sociale et des familles, art. L423-18 à L423-20 (indemnité d'entretien, rémunération, absence de l'enfant), D423-6 à D423-8 (entretien, nourriture)"
      },
      {
        "label": "Textes réglementaires fixant le Smic et le minimum garanti (revalorisations de 2026)"
      }
    ]
  },
  {
    "id": "remun-2",
    "category": "remuneration",
    "question": "Quelles indemnités s'ajoutent au salaire ?",
    "answer": "**Assistant maternel** :\n- **Indemnité d'entretien** (obligatoire) : au moins **3,96 € par enfant pour une journée de 9 heures** depuis le 1er décembre 2026. Elle varie selon la durée d'accueil, sans pouvoir être inférieure à **2,65 €** par jour. La loi prévoit aussi un minimum ; la convention garantit ces montants.\n- **Indemnité de repas** : due si c'est vous qui fournissez le repas. Son montant est fixé d'un commun accord dans le contrat, selon les repas fournis.\n- **Indemnité kilométrique** : si vous transportez l'enfant avec votre voiture.\n\n**Salarié du particulier employeur** :\n- indemnité kilométrique si vous utilisez votre véhicule pour le travail, en accord avec l'employeur ;\n- si l'employeur vous fournit un repas ou un logement, ce sont des avantages en nature pris en compte dans le salaire : **4,70 € par repas** et **71 € par mois** pour le logement (montants indiqués par Service-Public au 1er décembre 2026).\n\nCes indemnités ne comptent pas pour vérifier le salaire minimum ni pour calculer les congés payés.",
    "keywords": [
      "indemnité d'entretien",
      "repas",
      "minimum garanti",
      "prestations en nature",
      "logement"
    ],
    "sources": [
      {
        "label": "Urssaf – taux et barèmes, assistant maternel agréé",
        "url": "https://www.urssaf.fr/accueil/outils-documentation/taux-baremes/taux-baremes-assistant-maternel.html"
      },
      {
        "label": "Urssaf – le Smic et le minimum garanti augmentent au 1er décembre 2026",
        "url": "https://www.urssaf.fr/accueil/actualites/augmentation-smic.html"
      },
      {
        "label": "Service-Public – salaire de l'assistante maternelle",
        "url": "https://www.service-public.gouv.fr/particuliers/vosdroits/F12812?lang=fr"
      },
      {
        "label": "Pajemploi – déclarer les indemnités",
        "url": "http://www.pajemploi.urssaf.fr/portail/accueil/employeur-dassistante-maternelle/je-remunere-et-je-declare/declarer-les-indemnites.html"
      },
      {
        "label": "Urssaf – le calcul et le versement de votre rémunération",
        "url": "https://www.urssaf.fr/accueil/salarie/salarie-particulier-employeur/salarie-declaration-remuneration/salarie-calcul-remuneration.html"
      },
      {
        "label": "Service-Public – salaire de l'assistante maternelle (vérifié le 1er décembre 2026)",
        "url": "https://www.service-public.gouv.fr/particuliers/vosdroits/F12812"
      },
      {
        "label": "Service-Public – paie du salarié à domicile (vérifié le 1er décembre 2026)",
        "url": "https://www.service-public.gouv.fr/particuliers/vosdroits/F142"
      }
    ],
    "confidence": "verified",
    "textes": [
      {
        "label": "Convention IDCC 3239 – socle assistant maternel, art. 113 (véhicule) et 114-1 et 114-2 (indemnités d'entretien et de repas)"
      },
      {
        "label": "Convention IDCC 3239 – socle salarié du particulier employeur, art. 139 (jours fériés), 140 (congés payés), 146 (salaire), 147 (heures supplémentaires), 149 (présence de nuit)"
      },
      {
        "label": "Code de l'action sociale et des familles, art. L423-18 à L423-20 (indemnité d'entretien, rémunération, absence de l'enfant), D423-6 à D423-8 (entretien, nourriture)"
      },
      {
        "label": "Textes réglementaires fixant le Smic et le minimum garanti (revalorisations de 2026)"
      }
    ]
  },
  {
    "id": "remun-3",
    "category": "remuneration",
    "question": "Comment calculer le salaire mensualisé ?",
    "answer": "La mensualisation donne le **même salaire chaque mois**, quel que soit le nombre de jours du mois.\n\n**Salarié du particulier employeur** :\nsalaire horaire × heures par semaine × 52 ÷ 12.\nExemple : 13 € × 40 h × 52 ÷ 12 = **2 253,33 € brut** par mois.\n\n**Assistant maternel en année complète** (52 semaines, dont vos 5 semaines de congés) :\nsalaire horaire × heures d'accueil par semaine × 52 ÷ 12.\n\n**Assistant maternel en année incomplète** (46 semaines d'accueil ou moins) :\nsalaire horaire × heures d'accueil par semaine × nombre de semaines d'accueil prévues ÷ 12.\n\nEn année incomplète, les congés payés ne sont **pas compris** dans ce salaire : ils sont payés en plus.\n\nLes heures faites en plus du contrat sont payées en supplément le mois concerné. Pajemploi propose un simulateur de salaire mensualisé.",
    "keywords": [
      "mensualisation",
      "calcul",
      "salaire mensuel",
      "année complète",
      "année incomplète",
      "formule"
    ],
    "sources": [
      {
        "label": "Urssaf – rémunérer un salarié à domicile ou un assistant maternel",
        "url": "https://www.urssaf.fr/accueil/particulier/particulier-employeur/embaucher-un-salarie/remunerer-salarie-domicile.html"
      },
      {
        "label": "Pajemploi – déclarer les congés payés",
        "url": "https://www.pajemploi.urssaf.fr/portail/accueil/employeur-dassistante-maternelle/je-remunere-et-je-declare/declarer-les-conges-payes.html"
      },
      {
        "label": "Service-Public – salaire de l'assistante maternelle",
        "url": "https://www.service-public.gouv.fr/particuliers/vosdroits/F12812?lang=fr"
      },
      {
        "label": "Code du travail numérique – salaire minimum (IDCC 3239), mise à jour du 26/11/2026",
        "url": "https://code.travail.gouv.fr/contribution/3239-quel-est-le-salaire-minimum"
      },
      {
        "label": "Service-Public – salaire de l'assistante maternelle (vérifié le 1er décembre 2026)",
        "url": "https://www.service-public.gouv.fr/particuliers/vosdroits/F12812"
      }
    ],
    "confidence": "verified",
    "textes": [
      {
        "label": "Convention IDCC 3239 – annexe 5, art. 1 (salaire minimum des assistants maternels)"
      },
      {
        "label": "Convention IDCC 3239 – socle salarié du particulier employeur, art. 139 (jours fériés), 140 (congés payés), 146 (salaire), 147 (heures supplémentaires), 149 (présence de nuit)"
      }
    ]
  },
  {
    "id": "temps-1",
    "category": "temps-travail",
    "question": "Quelle est la durée du travail ?",
    "answer": "**Salarié du particulier employeur** (les règles du Code du travail sur la durée du travail ne s'appliquent pas ; c'est la convention qui les fixe) :\n- durée conventionnelle : **40 heures par semaine** pour un temps plein ;\n- maximum, pour un horaire régulier : **48 heures en moyenne** sur 12 semaines consécutives, sans dépasser **50 heures** sur une même semaine ;\n- horaire irrégulier : entre 0 et 48 heures par semaine ;\n- **repos hebdomadaire de 35 heures consécutives**, de préférence le dimanche.\n\n**Assistant maternel** :\n- durée conventionnelle d'accueil : **45 heures par semaine** ;\n- maximum : **48 heures par semaine**, en moyenne sur 4 mois ; avec votre accord, cette moyenne peut être calculée sur 12 mois, dans la limite de 2 250 heures par an ;\n- **repos quotidien de 11 heures** consécutives, tous contrats confondus ;\n- **repos hebdomadaire** de 24 heures, plus le repos quotidien (35 heures au total), le même jour pour tous vos employeurs.\n\nLes moins de 18 ans ont des règles plus protectrices.",
    "keywords": [
      "durée du travail",
      "40 heures",
      "45 heures",
      "maximum",
      "repos",
      "amplitude"
    ],
    "sources": [
      {
        "label": "particulier-employeur.fr – la durée du travail d'un salarié à domicile",
        "url": "https://particulier-employeur.fr/la-duree-du-travail/"
      },
      {
        "label": "Pajemploi – définir les heures de garde (assistant maternel)",
        "url": "https://www.pajemploi.urssaf.fr/pajewebinfo/cms/sites/pajewebinfo/accueil/employeur-dassistante-maternelle/je-recrute-et-jemploie/definir-les-heures-de-garde.html"
      },
      {
        "label": "Code du travail numérique – cumul d'emplois (IDCC 3239)",
        "url": "https://code.travail.gouv.fr/contribution/3239-quelles-sont-les-conditions-de-cumul-demplois"
      },
      {
        "label": "Service-Public – durée de travail du salarié à domicile (vérifié le 30 octobre 2026)",
        "url": "https://www.service-public.gouv.fr/particuliers/vosdroits/F104"
      },
      {
        "label": "Service-Public – durée de travail de l'assistante maternelle",
        "url": "https://www.service-public.gouv.fr/particuliers/vosdroits/F838"
      },
      {
        "label": "Code du travail numérique – heures supplémentaires (IDCC 3239), mise à jour du 08/01/2026",
        "url": "https://code.travail.gouv.fr/contribution/3239-heures-supplementaires"
      }
    ],
    "confidence": "verified",
    "textes": [
      {
        "label": "Convention IDCC 3239 – socle spécifique « salarié du particulier employeur »",
        "url": "https://code.travail.gouv.fr/convention-collective/3239-particuliers-employeurs-et-emploi-a-domicile"
      },
      {
        "label": "Convention IDCC 3239 – socle assistant maternel, art. 96 à 100 (durée du travail, repos hebdomadaire)"
      },
      {
        "label": "Code de l'action sociale et des familles, art. L423-21 et L423-22, D423-10 à D423-13 (temps de travail)"
      },
      {
        "label": "Convention IDCC 3239 – socle commun, art. 47 (jours fériés) et art. 46 (repos hebdomadaire)"
      }
    ]
  },
  {
    "id": "temps-2",
    "category": "temps-travail",
    "question": "Comment sont payées les heures supplémentaires ?",
    "answer": "**Salarié du particulier employeur** : les heures supplémentaires sont celles travaillées **au-delà de 40 heures** par semaine.\n- **+25 %** pour les 8 premières heures (de la 41e à la 48e) ;\n- **+50 %** au-delà.\n\nLe contrat précise si elles sont payées ou récupérées en repos majoré de la même façon (1 h 15 ou 1 h 30), à prendre dans les 12 mois. Pour un horaire irrégulier, le calcul se fait en moyenne sur 8 semaines.\n\n**Assistant maternel** : le vocabulaire est différent.\n- **Heures complémentaires** : heures faites en plus de l'horaire du contrat, jusqu'à 45 heures par semaine. Elles sont payées au taux normal, sauf si le contrat prévoit une majoration.\n- **Heures majorées** : au-delà de **45 heures** par semaine. Le taux de majoration est fixé dans le contrat ; il ne peut pas être inférieur à **10 %**. Si le contrat ne dit rien, c'est 10 %.\n\nDans tous les cas, ces heures doivent apparaître sur la déclaration Cesu ou Pajemploi et sur votre bulletin de salaire.",
    "keywords": [
      "heures supplémentaires",
      "heures complémentaires",
      "heures majorées",
      "majoration",
      "25 %",
      "50 %"
    ],
    "sources": [
      {
        "label": "Code du travail numérique – heures supplémentaires (IDCC 3239)",
        "url": "https://code.travail.gouv.fr/contribution/3239-heures-supplementaires"
      },
      {
        "label": "Pajemploi – définir les heures de garde (garde d'enfants à domicile)",
        "url": "https://www.pajemploi.urssaf.fr/pajewebinfo/cms/sites/pajewebinfo/accueil/garde-denfants-a-domicile/jexerce-mon-activite/definir-les-heures-de-garde.html"
      },
      {
        "label": "Pajemploi – définir les heures de garde (assistant maternel)",
        "url": "https://www.pajemploi.urssaf.fr/pajewebinfo/cms/sites/pajewebinfo/accueil/employeur-dassistante-maternelle/je-recrute-et-jemploie/definir-les-heures-de-garde.html"
      },
      {
        "label": "Urssaf – modèle de CDI assistant maternel agréé (PDF)",
        "url": "https://www.urssaf.fr/files/live/sites/urssaffr/files/outils-documentation/formulaires-modeles/Contrat-CDI-Pajemploi-Ama.pdf"
      },
      {
        "label": "Service-Public – durée de travail du salarié à domicile (vérifié le 30 octobre 2026)",
        "url": "https://www.service-public.gouv.fr/particuliers/vosdroits/F104"
      },
      {
        "label": "Service-Public – durée de travail de l'assistante maternelle",
        "url": "https://www.service-public.gouv.fr/particuliers/vosdroits/F838"
      }
    ],
    "confidence": "verified",
    "textes": [
      {
        "label": "Convention IDCC 3239 – socle salarié du particulier employeur, art. 139 (jours fériés), 140 (congés payés), 146 (salaire), 147 (heures supplémentaires), 149 (présence de nuit)"
      },
      {
        "label": "Convention IDCC 3239 – socle assistant maternel, art. 96 à 100 (durée du travail, repos hebdomadaire)"
      },
      {
        "label": "Code de l'action sociale et des familles, art. L423-21 et L423-22, D423-10 à D423-13 (temps de travail)"
      }
    ]
  },
  {
    "id": "temps-3",
    "category": "temps-travail",
    "question": "Qu'est-ce que la présence responsable et la présence de nuit ?",
    "answer": "Ces notions concernent uniquement le **salarié du particulier employeur** (pas l'assistant maternel).\n\n**Présence responsable** (le jour) : vous pouvez utiliser le temps pour vous, tout en restant prêt à intervenir. Exemple : un enfant fait la sieste, une personne âgée se repose.\n- 1 heure de présence responsable = **2/3 d'une heure** de travail effectif.\n\n**Présence de nuit** : vous dormez sur place et pouvez intervenir si besoin.\n- elle se situe entre **20 h et 6 h 30** (plage décalable d'1 h 30 par accord) et ne dépasse pas **12 heures** consécutives ;\n- elle est payée par une **indemnité forfaitaire** d'au moins **1/4 du salaire** prévu pour la même durée de travail effectif ; l'indemnité augmente si vous intervenez plusieurs fois ;\n- si vous intervenez **au moins 4 fois toutes les nuits**, toutes les heures deviennent du travail effectif ;\n- pas plus de **5 nuits consécutives**, sauf exceptions encadrées.",
    "keywords": [
      "présence responsable",
      "présence de nuit",
      "2/3",
      "nuit",
      "indemnité forfaitaire"
    ],
    "sources": [
      {
        "label": "particulier-employeur.fr – la durée du travail d'un salarié à domicile",
        "url": "https://particulier-employeur.fr/la-duree-du-travail/"
      },
      {
        "label": "Cesu Urssaf – les autres types d'heures",
        "url": "https://www.cesu.urssaf.fr/info/accueil/utiliser-le-cesu/la-declaration-de-la-remuneratio/quels-sont-les-autres-types-dheu.html"
      },
      {
        "label": "Pajemploi – définir les heures de garde (garde d'enfants à domicile)",
        "url": "https://www.pajemploi.urssaf.fr/pajewebinfo/cms/sites/pajewebinfo/accueil/garde-denfants-a-domicile/jexerce-mon-activite/definir-les-heures-de-garde.html"
      },
      {
        "label": "Service-Public – durée de travail du salarié à domicile (vérifié le 30 octobre 2026)",
        "url": "https://www.service-public.gouv.fr/particuliers/vosdroits/F104"
      },
      {
        "label": "Service-Public – paie du salarié à domicile (vérifié le 1er décembre 2026)",
        "url": "https://www.service-public.gouv.fr/particuliers/vosdroits/F142"
      }
    ],
    "confidence": "verified",
    "textes": [
      {
        "label": "Convention IDCC 3239 – socle salarié du particulier employeur, art. 139 (jours fériés), 140 (congés payés), 146 (salaire), 147 (heures supplémentaires), 149 (présence de nuit)"
      }
    ]
  },
  {
    "id": "conges-1",
    "category": "conges",
    "question": "Combien de jours de congés payés par an ?",
    "answer": "Les règles sont les mêmes pour tous :\n- **2,5 jours ouvrables par mois** de travail, soit **30 jours ouvrables (5 semaines)** pour une année complète ;\n- période de référence : du **1er juin** au **31 mai** de l'année suivante ;\n- au moins **2 semaines d'affilée** (12 jours ouvrables) entre le 1er mai et le 31 octobre.\n\n**Arrêt maladie** : depuis la loi du 22 avril 2024, vous acquérez aussi des congés pendant un arrêt (voir la fiche dédiée).\n\n**Qui fixe les dates ?** En principe l'employeur, après discussion avec vous.\n\n**Assistant maternel ou assistant parental avec plusieurs familles** : les employeurs doivent se mettre d'accord avec vous au plus tard le **1er mars** de chaque année. Sans accord, c'est **vous** qui fixez 4 semaines en été et 1 semaine en hiver, en prévenant tous vos employeurs avant le 1er mars.",
    "keywords": [
      "congés payés",
      "30 jours",
      "ouvrables",
      "période de référence",
      "1er mars",
      "dates"
    ],
    "sources": [
      {
        "label": "Urssaf – la gestion des congés payés",
        "url": "https://www.urssaf.fr/accueil/particulier/particulier-employeur/gerer-les-absences/gestion-conges-payes.html"
      },
      {
        "label": "Pajemploi – les droits et la prise des congés payés",
        "url": "https://www.pajemploi.urssaf.fr/portail/accueil/employeur-dassistante-maternelle/je-recrute-et-jemploie/les-droits-et-la-prise-des-conge.html"
      },
      {
        "label": "Service-Public – congés payés (vérifié le 30 avril 2026)",
        "url": "https://www.service-public.gouv.fr/particuliers/vosdroits/F2258"
      }
    ],
    "confidence": "verified",
    "textes": [
      {
        "label": "Code du travail, art. L3141-1 à L3141-33 (congés payés)"
      },
      {
        "label": "Code du travail, art. L3141-5, L3141-5-1 et L3141-19-1 ; loi n° 2024-364 du 22 avril 2024, art. 37 (congés payés et arrêt de travail)",
        "url": "https://code.travail.gouv.fr/code-du-travail/l3141-5-1"
      },
      {
        "label": "Code du travail, art. L7221-1 et L7221-2 (seules dispositions du code applicables aux salariés du particulier employeur)",
        "url": "https://code.travail.gouv.fr/code-du-travail/l7221-2"
      },
      {
        "label": "Code de l'action sociale et des familles, art. L423-6 et L423-7 (congés payés)"
      },
      {
        "label": "Convention IDCC 3239 – socle salarié du particulier employeur, art. 139 (jours fériés), 140 (congés payés), 146 (salaire), 147 (heures supplémentaires), 149 (présence de nuit)"
      }
    ]
  },
  {
    "id": "conges-2",
    "category": "conges",
    "question": "Quelles sont les règles pour les jours fériés ?",
    "answer": "Les règles sont les mêmes pour le salarié du particulier employeur et l'assistant maternel.\n\n**Le 1er mai** :\n- c'est le seul jour férié **obligatoirement chômé et payé** s'il tombe un jour où vous travaillez d'habitude ;\n- s'il est travaillé, votre rémunération est **doublée**.\n\n**Les autres jours fériés** (1er janvier, lundi de Pâques, 8 mai, Ascension, lundi de Pentecôte, 14 juillet, 15 août, 1er novembre, 11 novembre, 25 décembre) :\n- ils sont en principe chômés ; ils ne peuvent être travaillés que s'ils sont **prévus au contrat** ou par accord écrit, jamais imposés sans votre accord ;\n- **non travaillé** : votre salaire est maintenu si ce jour est habituellement travaillé et si vous avez travaillé le dernier jour prévu avant et le premier jour prévu après (sauf absence autorisée) ;\n- **travaillé** : les heures sont majorées de **10 %**.\n\nUn jour férié qui tombe un jour où vous ne travaillez jamais n'est ni payé ni récupéré.",
    "keywords": [
      "jour férié",
      "1er mai",
      "majoration",
      "10 %",
      "chômé",
      "travaillé"
    ],
    "sources": [
      {
        "label": "Urssaf – la gestion des jours fériés",
        "url": "https://www.urssaf.fr/accueil/particulier/particulier-employeur/gerer-les-absences/gestion-jours-feries.html"
      },
      {
        "label": "Cesu Urssaf – règles pour les jours fériés",
        "url": "https://www.cesu.urssaf.fr/info/accueil/gerer-la-relation-de-travail/les-absences-et-jours-feries/quelles-regles-sappliquent-po-1.html"
      },
      {
        "label": "Code du travail numérique – jours fériés et ponts (IDCC 3239), page consultée",
        "url": "https://code.travail.gouv.fr/contribution/3239-jours-feries-et-ponts-dans-le-secteur-prive"
      },
      {
        "label": "Service-Public – durée de travail du salarié à domicile (vérifié le 30 octobre 2026)",
        "url": "https://www.service-public.gouv.fr/particuliers/vosdroits/F104"
      }
    ],
    "confidence": "verified",
    "textes": [
      {
        "label": "Convention IDCC 3239 – socle commun, art. 47 (jours fériés) et art. 46 (repos hebdomadaire)"
      },
      {
        "label": "Convention IDCC 3239 – socle salarié du particulier employeur, art. 139 (jours fériés), 140 (congés payés), 146 (salaire), 147 (heures supplémentaires), 149 (présence de nuit)"
      },
      {
        "label": "Code du travail, art. L3133-4 à L3133-6 (1er mai)",
        "url": "https://code.travail.gouv.fr/code-du-travail/l3133-4"
      },
      {
        "label": "Code du travail, art. L7221-1 et L7221-2 (seules dispositions du code applicables aux salariés du particulier employeur)",
        "url": "https://code.travail.gouv.fr/code-du-travail/l7221-2"
      }
    ]
  },
  {
    "id": "conges-3",
    "category": "conges",
    "question": "Quels congés pour événements familiaux ?",
    "answer": "Ce sont des jours d'absence **payés**, sans condition d'ancienneté, à prendre au moment de l'événement, sur justificatif. Ils ne sont pas retirés des congés payés.\n\n- **Mariage ou Pacs** du salarié : 4 jours\n- **Mariage d'un enfant** : 1 jour\n- **Naissance ou adoption** : 3 jours\n- **Décès d'un enfant** : 12 jours ; 14 jours si l'enfant avait moins de 25 ans ou était lui-même parent. S'ajoute un congé de deuil de 8 jours pour un enfant de moins de 25 ans\n- **Décès du conjoint, partenaire de Pacs ou concubin** : 3 jours\n- **Décès du père, de la mère, d'un beau-parent, d'un frère ou d'une sœur** : 3 jours\n- **Décès d'un grand-parent, arrière-grand-parent, petit-enfant ou arrière-petit-enfant** : 1 jour (prévu par la convention)\n- **Annonce d'un handicap, d'une maladie chronique ou d'un cancer chez un enfant** : **10 jours** depuis juin 2026 (5 jours auparavant)",
    "keywords": [
      "événements familiaux",
      "mariage",
      "décès",
      "naissance",
      "handicap",
      "congé de deuil"
    ],
    "sources": [
      {
        "label": "Code du travail numérique – congés pour événements familiaux (IDCC 3239)",
        "url": "https://code.travail.gouv.fr/contribution/les-conges-pour-evenements-familiaux/3239-particuliers-employeurs-et-emploi-a-domicile"
      },
      {
        "label": "Service-Public – congé pour l'annonce du handicap ou d'une pathologie d'un enfant",
        "url": "https://www.service-public.gouv.fr/particuliers/vosdroits/F34158?lang=fr"
      },
      {
        "label": "Code du travail numérique – congés pour événements familiaux (IDCC 3239), mise à jour du 15/06/2026",
        "url": "https://code.travail.gouv.fr/contribution/3239-les-conges-pour-evenements-familiaux"
      }
    ],
    "confidence": "verified",
    "textes": [
      {
        "label": "Code du travail, art. L3142-1 à L3142-27, dont L3142-4 (congés pour événements familiaux)",
        "url": "https://code.travail.gouv.fr/code-du-travail/l3142-4"
      },
      {
        "label": "Convention IDCC 3239 – socle commun",
        "url": "https://code.travail.gouv.fr/convention-collective/3239-particuliers-employeurs-et-emploi-a-domicile"
      },
      {
        "label": "Code du travail, art. L7221-1 et L7221-2 (seules dispositions du code applicables aux salariés du particulier employeur)",
        "url": "https://code.travail.gouv.fr/code-du-travail/l7221-2"
      }
    ]
  },
  {
    "id": "rupture-1",
    "category": "rupture",
    "question": "Quelle est la durée du préavis ?",
    "answer": "**Salarié du particulier employeur**\n\nDémission :\n- moins de 6 mois d'ancienneté : 1 semaine\n- de 6 mois à moins de 2 ans : 2 semaines\n- 2 ans et plus : 1 mois\n\nLicenciement (sauf faute grave ou lourde, ou inaptitude) :\n- moins de 6 mois : 1 semaine\n- de 6 mois à moins de 2 ans : 1 mois\n- 2 ans et plus : 2 mois\n\n**Assistant maternel** — selon la durée d'accueil de l'enfant :\n- moins de 3 mois : **8 jours calendaires** en cas de retrait de l'enfant par les parents. Pour une **démission** avant 3 mois, la convention prévoit aussi 8 jours, mais Service-Public indique « pas de préavis », la loi étant plus favorable ;\n- de 3 mois à moins de 1 an : **15 jours calendaires** ;\n- 1 an et plus : **1 mois**.\n\nLe préavis commence à la **première présentation** de la lettre recommandée, ou à sa remise en main propre. Si l'employeur vous dispense de le faire, il doit vous le payer. Si vous retrouvez un emploi pendant le préavis de licenciement, vous pouvez l'écourter sous conditions.",
    "keywords": [
      "préavis",
      "démission",
      "licenciement",
      "retrait d'enfant",
      "ancienneté",
      "durée"
    ],
    "sources": [
      {
        "label": "Code du travail numérique – préavis de démission (IDCC 3239)",
        "url": "https://code.travail.gouv.fr/contribution/3239-quelle-est-la-duree-du-preavis-en-cas-de-demission"
      },
      {
        "label": "Code du travail numérique – préavis de licenciement (IDCC 3239)",
        "url": "https://code.travail.gouv.fr/contribution/3239-quelle-est-la-duree-de-preavis-en-cas-de-licenciement"
      },
      {
        "label": "Pajemploi – le préavis (assistant maternel)",
        "url": "https://www.pajemploi.urssaf.fr/portail/accueil/assistante-maternelle-agreee/je-cesse-mon-activite/le-preavis.html"
      },
      {
        "label": "Service-Public – démission d'une assistante maternelle (vérifié le 21 juillet 2026)",
        "url": "https://www.service-public.gouv.fr/particuliers/vosdroits/F33164"
      },
      {
        "label": "Service-Public – rupture du contrat de l'assistante maternelle par l'employeur",
        "url": "https://www.service-public.gouv.fr/particuliers/vosdroits/F16842"
      }
    ],
    "confidence": "verified",
    "textes": [
      {
        "label": "Convention IDCC 3239 – socle commun, art. 63-2-1 (démission) et art. 64 (préavis)"
      },
      {
        "label": "Convention IDCC 3239 – socle assistant maternel, art. 119 (rupture) et art. 120 (préavis)"
      },
      {
        "label": "Convention IDCC 3239 – socle salarié du particulier employeur, art. 162.3, 162.4.1 et 162.6 (licenciement, préavis, démission)"
      },
      {
        "label": "Code de l'action sociale et des familles, art. L423-23 à L423-27 (retrait de l'enfant, démission – L423-26, agrément retiré – L423-27)"
      }
    ]
  },
  {
    "id": "rupture-2",
    "category": "rupture",
    "question": "Comment est calculée l'indemnité de licenciement d'un salarié du particulier employeur ?",
    "answer": "Cette réponse concerne le **salarié du particulier employeur** (pour l'assistant maternel, voir l'indemnité de rupture).\n\n**Condition** : au moins **8 mois d'ancienneté** chez le même employeur. Rien n'est dû en cas de faute grave ou lourde.\n\n**Montant minimum** :\n- **1/4 de mois de salaire brut** par année d'ancienneté, pour les 10 premières années ;\n- **1/3 de mois** par année à partir de la 11e ;\n- les années incomplètes comptent au prorata des mois.\n\n**Salaire de référence** : le plus avantageux entre la moyenne des 12 derniers mois et le tiers des 3 derniers mois.\n\n**Exemple** : 8 ans d'ancienneté, 1 500 € brut par mois → 1 500 × 1/4 × 8 = **3 000 €**.\n\n**Procédure** (celle de la convention, pas celle du Code du travail) : convocation à un entretien préalable, entretien au plus tôt 4 jours ouvrables après, puis lettre de licenciement indiquant le motif. Le décès de l'employeur ouvre droit à la même indemnité.",
    "keywords": [
      "indemnité de licenciement",
      "calcul",
      "8 mois",
      "ancienneté",
      "entretien préalable"
    ],
    "sources": [
      {
        "label": "Pajemploi – les indemnités de fin de contrat (garde d'enfants à domicile)",
        "url": "https://www.pajemploi.urssaf.fr/pajewebinfo/cms/sites/pajewebinfo/accueil/employeur-de-garde-denfants-a-do/je-me-separe-de-ma-garde-denfant/les-indemnites-de-fin-de-contrat.html"
      },
      {
        "label": "Cesu Urssaf – que faire en cas de licenciement ?",
        "url": "https://www.cesu.urssaf.fr/info/accueil/gerer-la-relation-de-travail/la-fin-du-contrat-de-travail-et/que-faire-en-cas-de-licenciement.html"
      },
      {
        "label": "Cesu Urssaf – que faire en cas de décès de l'employeur ?",
        "url": "https://www.cesu.urssaf.fr/info/accueil/gerer-la-relation-de-travail/la-fin-du-contrat-de-travail-et/que-faire-en-cas-de-deces-de-lem.html"
      },
      {
        "label": "Service-Public – licenciement du salarié à domicile (vérifié le 11 septembre 2026)",
        "url": "https://www.service-public.gouv.fr/particuliers/vosdroits/F1745"
      },
      {
        "label": "Code du travail numérique – indemnités de départ à la retraite (IDCC 3239), page consultée",
        "url": "https://code.travail.gouv.fr/contribution/3239-a-quelles-indemnites-peut-pretendre-un-salarie-qui-part-a-la-retraite"
      }
    ],
    "confidence": "verified",
    "textes": [
      {
        "label": "Convention IDCC 3239 – socle salarié du particulier employeur, art. 162.3, 162.4.1 et 162.6 (licenciement, préavis, démission)"
      },
      {
        "label": "Code du travail, art. R1234-1, R1234-2 et R1234-4 (formule légale de l'indemnité de licenciement)",
        "url": "https://code.travail.gouv.fr/code-du-travail/r1234-2"
      }
    ]
  },
  {
    "id": "rupture-3",
    "category": "rupture",
    "question": "Qu'est-ce que le retrait d'enfant et l'indemnité de rupture de l'assistant maternel ?",
    "answer": "Pour un **assistant maternel**, on ne parle pas de licenciement : le parent met fin au contrat par un **retrait de l'enfant**. Il n'a pas à donner de motif.\n\n**Procédure** : lettre recommandée avec accusé de réception ou lettre remise en main propre contre décharge, puis préavis.\n\n**Indemnité de rupture** :\n- due si l'enfant est accueilli depuis au moins **9 mois** ;\n- égale à **1/80 du total des salaires bruts** perçus pendant tout le contrat (sans compter les indemnités d'entretien, de repas et kilométriques).\n\nExemple : 24 000 € de salaires bruts perçus → 24 000 ÷ 80 = **300 €**.\n\n**Elle n'est pas due** en cas de démission, de faute grave ou lourde, ni si votre agrément est suspendu, modifié ou retiré.\n\nEn cas de décès de l'enfant, elle est due sans condition d'ancienneté.\n\nS'ajoutent, si besoin : l'indemnité de préavis non effectué, l'indemnité de congés payés et la régularisation de salaire en année incomplète.",
    "keywords": [
      "retrait d'enfant",
      "indemnité de rupture",
      "1/80",
      "assistant maternel",
      "9 mois",
      "agrément"
    ],
    "sources": [
      {
        "label": "Pajemploi – les indemnités de fin de contrat (assistant maternel)",
        "url": "https://www.pajemploi.urssaf.fr/portail/accueil/employeur-dassistante-maternelle/je-me-separe-de-mon-assistante-m/les-indemnites-de-fin-de-contrat.html"
      },
      {
        "label": "particulier-employeur.fr – indemnités de fin de contrat d'un assistant maternel",
        "url": "https://particulier-employeur.fr/les-indemnites-de-fin-de-contrat-2/"
      },
      {
        "label": "Pajemploi – les différents cas de rupture",
        "url": "https://www.pajemploi.urssaf.fr/portail/accueil/employeur-dassistante-maternelle/je-me-separe-de-mon-assistante-m/les-differents-cas-de-rupture.html"
      },
      {
        "label": "Service-Public – rupture du contrat de l'assistante maternelle par l'employeur",
        "url": "https://www.service-public.gouv.fr/particuliers/vosdroits/F16842"
      }
    ],
    "confidence": "verified",
    "textes": [
      {
        "label": "Convention IDCC 3239 – socle assistant maternel, art. 119 (rupture) et art. 120 (préavis)"
      },
      {
        "label": "Code de l'action sociale et des familles, art. L423-23 à L423-27 (retrait de l'enfant, démission – L423-26, agrément retiré – L423-27)"
      }
    ]
  },
  {
    "id": "formation-1",
    "category": "formation",
    "question": "Quels sont mes droits à la formation ?",
    "answer": "**Plan de développement des compétences de la branche** :\n- jusqu'à **58 heures de formation par an** ;\n- il faut l'accord d'**un** de vos employeurs, qui signe le bulletin d'inscription ;\n- le coût de la formation est pris en charge par la branche (via l'**APNI**) ;\n- formation **pendant** votre temps de travail ou d'accueil : salaire maintenu ; **en dehors** : vous recevez une **allocation de formation** ;\n- vos frais (kilomètres, repas) peuvent être remboursés.\n\nLe catalogue se trouve sur **iperia.eu**. Les formations sont assurées par des organismes partenaires, dont l'Université du domicile.\n\n**CPF (compte personnel de formation)** : 500 € par an, plafonné à 5 000 € ; une participation de 150 € vous est demandée depuis avril 2026 pour l'utiliser.\n\n**Assistant maternel** : la formation obligatoire liée à l'agrément dure **120 heures** : **80 heures avant** le premier accueil, puis **40 heures dans les 3 ans** qui suivent.",
    "keywords": [
      "formation",
      "58 heures",
      "IPERIA",
      "APNI",
      "CPF",
      "120 heures",
      "agrément"
    ],
    "sources": [
      {
        "label": "IPERIA – tout savoir sur l'allocation de formation",
        "url": "https://iperia.eu/fr/actualites/tout-savoir-sur-lallocation-de-formation"
      },
      {
        "label": "IPERIA – nouvelles formations 2027",
        "url": "https://iperia.eu/fr/actualites/organisme-formation/nouvelles-formations-2027"
      },
      {
        "label": "APNI – professionnalisation",
        "url": "https://www.apni.fr/service/professionnalisation/"
      },
      {
        "label": "Pajemploi – tout savoir sur l'agrément",
        "url": "https://www.pajemploi.urssaf.fr/pajewebinfo/cms/sites/pajewebinfo/accueil/nos-dossiers/tout-savoir-sur-lagrement.html"
      },
      {
        "label": "Mon Compte Formation – participation financière obligatoire",
        "url": "https://www.moncompteformation.gouv.fr/espace-public/une-participation-financiere-obligatoire-pour-mobiliser-vos-droits-cpf"
      },
      {
        "label": "Service-Public – compte personnel de formation (CPF)",
        "url": "https://www.service-public.gouv.fr/particuliers/vosdroits/F10705?lang=en"
      },
      {
        "label": "Service-Public – compte personnel de formation (vérifié le 27 juin 2026)",
        "url": "https://www.service-public.gouv.fr/particuliers/vosdroits/F10705"
      },
      {
        "label": "Service-Public – devenir assistante maternelle (vérifié le 30 octobre 2026)",
        "url": "https://www.service-public.gouv.fr/particuliers/vosdroits/F798"
      }
    ],
    "confidence": "verified",
    "textes": [
      {
        "label": "Accords de branche sur la formation professionnelle (plan de développement des compétences, APNI)"
      },
      {
        "label": "Code du travail, dispositions sur le compte personnel de formation"
      },
      {
        "label": "Code de l'action sociale et des familles, art. L421-1 à L421-18 (agrément) et D421-43 à D421-51 (formation) ; décret du 23 octobre 2018"
      }
    ]
  },
  {
    "id": "formation-2",
    "category": "formation",
    "question": "Qui paie ma formation et comment m'inscrire ?",
    "answer": "**Si vous êtes en emploi chez un particulier employeur** :\n1. choisissez une formation dans le catalogue **IPERIA** (iperia.eu) ;\n2. demandez l'accord d'un de vos employeurs (« employeur facilitateur ») ;\n3. inscrivez-vous auprès de l'organisme de formation avec le bulletin d'inscription.\n\nL'**APNI** (Association paritaire nationale d'information et d'innovation) paie la formation, maintient votre salaire ou verse l'allocation de formation, et rembourse vos frais. Votre employeur n'avance pas le coût de la formation. Le montant horaire de l'allocation change régulièrement : consultez IPERIA.\n\n**Autres financements** :\n- le **CPF**, sur moncompteformation.gouv.fr, pour une formation certifiante ;\n- **France Travail** (nouveau nom de Pôle emploi) si vous êtes demandeur d'emploi ;\n- le **conseil régional** selon les régions.\n\n**À savoir** : l'AGEFOS PME, parfois encore citée, n'existe plus. Attendez toujours l'accord de prise en charge avant de commencer.",
    "keywords": [
      "financement",
      "inscription",
      "APNI",
      "IPERIA",
      "France Travail",
      "allocation de formation"
    ],
    "sources": [
      {
        "label": "APNI – professionnalisation",
        "url": "https://www.apni.fr/service/professionnalisation/"
      },
      {
        "label": "IPERIA – tout savoir sur l'allocation de formation",
        "url": "https://iperia.eu/fr/actualites/tout-savoir-sur-lallocation-de-formation"
      },
      {
        "label": "Mon Compte Formation – participation financière obligatoire",
        "url": "https://www.moncompteformation.gouv.fr/espace-public/une-participation-financiere-obligatoire-pour-mobiliser-vos-droits-cpf"
      }
    ],
    "confidence": "partly",
    "textes": [
      {
        "label": "Accords de branche sur la formation professionnelle (plan de développement des compétences, APNI)"
      },
      {
        "label": "Code du travail, dispositions sur le compte personnel de formation"
      }
    ]
  },
  {
    "id": "protection-1",
    "category": "protection",
    "question": "Que se passe-t-il si je suis malade ?",
    "answer": "**Vos démarches** : prévenez vos employeurs sans délai et transmettez l'arrêt de travail dans les **48 heures**, à **chaque** employeur et à la CPAM.\n\n**Sécurité sociale** : indemnités journalières après **3 jours de carence**, si vous remplissez ses conditions.\n\n**Régime de prévoyance de la branche (IRCEM)** : il complète ces indemnités. Votre employeur ne maintient pas votre salaire.\n- versement à partir du **8e jour** d'arrêt maladie ; dès le **1er jour** en cas d'accident du travail, de maladie professionnelle ou de rechute sans carence ;\n- montant : **81,8 % du salaire de référence**, indemnités de la Sécurité sociale déduites ;\n- durée : jusqu'à 1 095 jours.\n\n**Conditions** :\n- avoir un contrat avec un particulier employeur le premier jour de l'arrêt ;\n- justifier de salaires réguliers dans la branche : salaires mensuels consécutifs sur les 6 derniers mois, ou cotisations suffisantes sur les 4 derniers trimestres ;\n- accepter une éventuelle contre-visite.\n\nVotre contrat est **suspendu**, pas rompu.",
    "keywords": [
      "maladie",
      "arrêt de travail",
      "carence",
      "IRCEM",
      "indemnités journalières",
      "48 heures"
    ],
    "sources": [
      {
        "label": "Service-Public – salarié du particulier employeur ou assistant maternel malade",
        "url": "https://www.service-public.gouv.fr/particuliers/vosdroits/F35535?lang=en"
      },
      {
        "label": "IRCEM – incapacité de travail",
        "url": "https://www.ircem.com/prevoyance/incapacite-de-travail-assistant-maternel/"
      },
      {
        "label": "IRCEM – délai de carence : 3 ou 7 jours ?",
        "url": "https://www.ircem.com/actualites/documents/delai-de-carence-en-cas-de-maladie-3-ou-7-jours-demelons-le-vrai-du-faux/"
      },
      {
        "label": "Code du travail numérique – arrêt maladie et indemnisation complémentaire (IDCC 3239), page consultée",
        "url": "https://code.travail.gouv.fr/contribution/3239-en-cas-darret-maladie-du-salarie-lemployeur-doit-il-assurer-le-maintien-de-salaire"
      },
      {
        "label": "Service-Public – maladie du salarié du particulier employeur ou de l'assistante maternelle",
        "url": "https://www.service-public.gouv.fr/particuliers/vosdroits/F35535"
      }
    ],
    "confidence": "verified",
    "textes": [
      {
        "label": "Convention IDCC 3239 – socle commun, art. 49 (absences du salarié) et annexe 3 (prévoyance)"
      },
      {
        "label": "Code de la sécurité sociale, dispositions sur les indemnités journalières (maladie, maternité, paternité)"
      }
    ]
  },
  {
    "id": "protection-2",
    "category": "protection",
    "question": "Quelles sont les garanties de prévoyance ?",
    "answer": "La prévoyance de la branche est gérée par **IRCEM Prévoyance**. Elle est obligatoire : vous êtes couvert automatiquement dès que votre employeur vous déclare (Cesu ou Pajemploi).\n\n**Garanties principales** :\n- **incapacité de travail** : complément aux indemnités de la Sécurité sociale en cas d'arrêt ;\n- **invalidité** : versement d'une rente ;\n- d'autres garanties existent (décès notamment) : détail sur ircem.com ;\n- l'**indemnité de départ volontaire à la retraite** est aussi versée par l'IRCEM.\n\n**Cotisations 2026** (taux Urssaf au 1er janvier 2026) :\n- part **salarié** : 1,04 % du salaire brut ;\n- part **employeur** : 2,45 %, dont 1,20 % pour la prévoyance, le reste finançant l'indemnité de départ à la retraite et le fonctionnement de la branche.\n\nCes cotisations sont prélevées par l'Urssaf : vous n'avez rien à faire. Pour toute demande d'indemnisation, adressez-vous directement à l'IRCEM.",
    "keywords": [
      "prévoyance",
      "IRCEM",
      "invalidité",
      "incapacité",
      "cotisations",
      "garanties"
    ],
    "sources": [
      {
        "label": "Urssaf – le paiement des cotisations du particulier employeur",
        "url": "https://www.urssaf.fr/accueil/particulier/particulier-employeur/declarer-votre-salarie/particulier-paiement-cotisations.html"
      },
      {
        "label": "IRCEM – incapacité de travail",
        "url": "https://www.ircem.com/prevoyance/incapacite-de-travail-assistant-maternel/"
      },
      {
        "label": "IRCEM – FAQ indemnité de départ volontaire à la retraite",
        "url": "https://www.ircem.com/faq-rubrique/indemnite-de-depart-volontaire-a-la-retraite-2/"
      },
      {
        "label": "Code du travail numérique – arrêt maladie et indemnisation complémentaire (IDCC 3239), page consultée",
        "url": "https://code.travail.gouv.fr/contribution/3239-en-cas-darret-maladie-du-salarie-lemployeur-doit-il-assurer-le-maintien-de-salaire"
      },
      {
        "label": "Service-Public – maladie du salarié du particulier employeur ou de l'assistante maternelle",
        "url": "https://www.service-public.gouv.fr/particuliers/vosdroits/F35535"
      },
      {
        "label": "Code du travail numérique – indemnités de départ à la retraite (IDCC 3239), page consultée",
        "url": "https://code.travail.gouv.fr/contribution/3239-a-quelles-indemnites-peut-pretendre-un-salarie-qui-part-a-la-retraite"
      }
    ],
    "confidence": "partly",
    "textes": [
      {
        "label": "Convention IDCC 3239 – socle commun, art. 49 (absences du salarié) et annexe 3 (prévoyance)"
      },
      {
        "label": "Convention IDCC 3239 – dispositions sur l'indemnité conventionnelle de départ volontaire à la retraite"
      }
    ]
  },
  {
    "id": "protection-3",
    "category": "protection",
    "question": "Quels sont mes droits en cas de maternité, de paternité ou de naissance ?",
    "answer": "Vous avez les mêmes droits que les autres salariés du privé.\n\n- **Congé maternité** : 16 semaines pour un premier ou un deuxième enfant (6 avant la naissance, 10 après), 26 semaines à partir du troisième. Il est indemnisé par la Sécurité sociale.\n- **Congé de naissance** : 3 jours ouvrables pour le père ou le conjoint de la mère.\n- **Congé de paternité et d'accueil de l'enfant** : 25 jours calendaires, dont 4 jours obligatoires juste après le congé de naissance ; le reste est à prendre dans les 6 mois.\n- **Congé supplémentaire de naissance** : nouveau depuis le **1er juillet 2026**. Chaque parent peut prendre **1 ou 2 mois**, à prendre dans les 9 mois suivant la naissance. Indemnisation : 70 % du salaire net le premier mois, 60 % le second. Prévenez l'employeur par écrit au moins 1 mois avant.\n\nPrévenez chacun de vos employeurs par écrit de vos dates de congé.\n\nPour le congé parental d'éducation, consultez Service-Public.",
    "keywords": [
      "maternité",
      "paternité",
      "congé de naissance",
      "congé parental",
      "naissance"
    ],
    "sources": [
      {
        "label": "Code du travail numérique – durée du congé de maternité (IDCC 3239)",
        "url": "https://code.travail.gouv.fr/contribution/3239-quelle-est-la-duree-du-conge-de-maternite"
      },
      {
        "label": "Service-Public – congé de paternité et d'accueil de l'enfant (vérifié le 1er juin 2026)",
        "url": "https://www.service-public.gouv.fr/particuliers/vosdroits/F3156"
      },
      {
        "label": "Service-Public – congé supplémentaire de naissance (vérifié le 3 juin 2026)",
        "url": "https://www.service-public.gouv.fr/particuliers/vosdroits/F39685"
      },
      {
        "label": "Code du travail numérique – congés pour événements familiaux (IDCC 3239), mise à jour du 15/06/2026",
        "url": "https://code.travail.gouv.fr/contribution/3239-les-conges-pour-evenements-familiaux"
      }
    ],
    "confidence": "verified",
    "textes": [
      {
        "label": "Code du travail et Code de la sécurité sociale, dispositions sur la maternité, la paternité et le congé supplémentaire de naissance (2026)"
      },
      {
        "label": "Code du travail, art. L3142-1 à L3142-27, dont L3142-4 (congés pour événements familiaux)",
        "url": "https://code.travail.gouv.fr/code-du-travail/l3142-4"
      }
    ]
  },
  {
    "id": "gen-4",
    "category": "general",
    "question": "Cesu, Pajemploi : quelle différence et comment suis-je payé ?",
    "answer": "Ce sont deux services de l'**Urssaf** qui permettent à votre employeur de vous **déclarer**. Ils calculent les cotisations et établissent votre **bulletin de salaire**.\n\n- **Pajemploi** : pour l'assistant maternel et la garde d'enfants à domicile. Depuis le 25 janvier 2026, l'assistant maternel a une déclaration et un bulletin **par enfant**.\n- **Cesu déclaratif** : pour les autres emplois à domicile (ménage, aide à une personne âgée, jardinage…).\n\nLa déclaration se fait entre le 25 du mois et le 5 du mois suivant. Votre bulletin est disponible dans votre espace en ligne.\n\n**Paiement du salaire** : virement ou chèque le plus souvent. Avec **Pajemploi+** ou **Cesu+**, c'est l'Urssaf qui prélève l'employeur et vous verse le salaire.\n\n**Titres Cesu préfinancés** : c'est un moyen de paiement (comme des tickets), pas une déclaration. L'employeur peut vous payer avec, mais il doit quand même vous déclarer. Pour les encaisser, vous devez être inscrit au CRCESU.",
    "keywords": [
      "Cesu",
      "Pajemploi",
      "déclaration",
      "bulletin de salaire",
      "Cesu préfinancé",
      "paiement"
    ],
    "sources": [
      {
        "label": "Urssaf – déclarer la rémunération d'un salarié à domicile",
        "url": "https://www.urssaf.fr/accueil/particulier/particulier-employeur/declarer-votre-salarie/declarer-remuneration-salarie.html"
      },
      {
        "label": "Urssaf – le service Pajemploi",
        "url": "https://www.urssaf.fr/accueil/services/services-particuliers/service-pajemploi.html"
      },
      {
        "label": "Urssaf – Pajemploi : une déclaration par enfant à partir de janvier 2026",
        "url": "https://www.urssaf.fr/accueil/actualites/pajemploi-declaration-par-enfant.html"
      },
      {
        "label": "Pajemploi – le salaire et le bulletin de paie",
        "url": "https://www.pajemploi.urssaf.fr/pajewebinfo/cms/sites/pajewebinfo/accueil/assistante-maternelle-agreee/je-suis-remuneree-et-declaree/le-salaire-et-le-bulletin-de-pai.html"
      },
      {
        "label": "Service-Public – Cesu déclaratif ou Cesu préfinancé",
        "url": "https://www.service-public.gouv.fr/particuliers/vosdroits/F13607?lang=en"
      },
      {
        "label": "Code du travail numérique – contrat de travail écrit (IDCC 3239), page consultée",
        "url": "https://code.travail.gouv.fr/contribution/3239-est-il-obligatoire-davoir-un-contrat-de-travail-ecrit-et-signe"
      }
    ],
    "confidence": "verified",
    "textes": [
      {
        "label": "Code du travail, art. L1271-1 à L1271-8, dont L1271-5 (chèque emploi-service universel)",
        "url": "https://code.travail.gouv.fr/code-du-travail/l1271-5"
      },
      {
        "label": "Convention IDCC 3239 – socle commun",
        "url": "https://code.travail.gouv.fr/convention-collective/3239-particuliers-employeurs-et-emploi-a-domicile"
      }
    ]
  },
  {
    "id": "gen-5",
    "category": "general",
    "question": "Comment sont classés les emplois des salariés du particulier employeur ?",
    "answer": "Cette classification concerne le **salarié du particulier employeur**. L'assistant maternel n'y figure pas : il a sa propre grille de salaire.\n\n- Il existe **21 emplois-repères**, rangés sur une échelle de **12 niveaux**.\n- Ils sont regroupés en **5 domaines** : enfant, adulte, espaces de vie, environnement technique, environnement externe.\n- Exemples d'emplois-repères : assistant de vie, employé familial, garde d'enfants (appelée assistant parental depuis 2026).\n- Chaque emploi est classé selon 5 critères : connaissances, technicité, autonomie, résolution de problèmes, relationnel.\n\n**Pourquoi c'est important** : votre niveau détermine votre **salaire minimum**. Il dépend des tâches réellement effectuées, pas de l'intitulé choisi par l'employeur. L'emploi-repère et le niveau doivent figurer dans votre contrat.\n\nUne certification professionnelle de la branche donne droit à une majoration de **4 %** du salaire minimum.",
    "keywords": [
      "classification",
      "emplois-repères",
      "niveau",
      "échelon",
      "grille",
      "assistant de vie"
    ],
    "sources": [
      {
        "label": "Fepem – accord de classification du 21 mars 2014 (PDF)",
        "url": "https://www.fepem.fr/wp-content/uploads/2016/08/ACCORD-DE-CLASSIFICATION-regroup%C3%A9-en-un-document-avec-nom-des-signataires-%C3%A0-la-fin-modif-smic-2017.pdf"
      },
      {
        "label": "Fepem – 11e revalorisation des salaires minimums au 1er novembre 2026",
        "url": "https://www.fepem.fr/blog/2026/11/02/revalorisation-salaires-emploi-domicile-novembre-2026/"
      },
      {
        "label": "Fepem – texte de la convention collective (version janvier 2026, PDF)",
        "url": "https://www.fepem.fr/wp-content/uploads/2026/01/CCN-FR-260126.pdf"
      }
    ],
    "confidence": "verified",
    "textes": [
      {
        "label": "Convention IDCC 3239 – classification des emplois-repères (accord de classification du 21 mars 2014)"
      },
      {
        "label": "Convention IDCC 3239 – grille des salaires minima des salariés du particulier employeur (montants au 1er novembre 2026)",
        "url": "https://code.travail.gouv.fr/contribution/3239-quel-est-le-salaire-minimum"
      }
    ]
  },
  {
    "id": "contrat-4",
    "category": "contrat",
    "question": "Puis-je travailler pour plusieurs employeurs ?",
    "answer": "Oui, c'est très courant dans le secteur.\n\n**Salarié du particulier employeur** : vous pouvez cumuler plusieurs emplois à temps partiel. Les durées maximales de travail s'appliquent **tous employeurs confondus** : c'est à vous de vérifier que le total reste dans les limites et que vos repos sont respectés.\n\n**Assistant maternel** : vous signez un contrat par enfant, donc souvent avec plusieurs familles. La limite est fixée par votre **agrément**, qui indique combien d'enfants vous pouvez accueillir en même temps. La loi fixe aussi un plafond : 6 enfants de moins de 11 ans sous votre responsabilité, dont 4 de moins de 3 ans au maximum, vos propres enfants compris.\n\n**Conseils** :\n- chaque employeur vous déclare séparément et vous remet un bulletin de salaire ;\n- en cas d'arrêt maladie, prévenez **tous** vos employeurs ;\n- pour vos congés, voir la règle du 1er mars.",
    "keywords": [
      "plusieurs employeurs",
      "cumul d'emplois",
      "multi-employeurs",
      "agrément",
      "nombre d'enfants"
    ],
    "sources": [
      {
        "label": "Code du travail numérique – cumul d'emplois (IDCC 3239)",
        "url": "https://code.travail.gouv.fr/contribution/3239-quelles-sont-les-conditions-de-cumul-demplois"
      },
      {
        "label": "Pajemploi – tout savoir sur l'agrément",
        "url": "https://www.pajemploi.urssaf.fr/pajewebinfo/cms/sites/pajewebinfo/accueil/nos-dossiers/tout-savoir-sur-lagrement.html"
      }
    ],
    "confidence": "verified",
    "textes": [
      {
        "label": "Code du travail, dispositions sur le cumul d'emplois"
      },
      {
        "label": "Code de l'action sociale et des familles, art. L421-1 à L421-18 (agrément) et D421-43 à D421-51 (formation) ; décret du 23 octobre 2018"
      },
      {
        "label": "Code de l'action sociale et des familles, art. L423-21 et L423-22, D423-10 à D423-13 (temps de travail)"
      }
    ]
  },
  {
    "id": "contrat-5",
    "category": "contrat",
    "question": "Ai-je droit à un suivi par la médecine du travail ?",
    "answer": "Oui. Depuis le **1er janvier 2025**, le suivi de santé au travail des salariés du secteur est confié à un service national : le **SPSTN** (Service de prévention et de santé au travail national). Il concerne les salariés du particulier employeur **et** les assistants maternels.\n\n**Ce qu'il faut savoir** :\n- le service se met en place **progressivement entre 2025 et 2027** ;\n- en attendant, vous ou votre employeur pouvez **demander une visite** auprès du SPSTN (spstn.org) ;\n- la visite ne coûte rien, ni à vous ni à votre employeur : l'employeur donne mandat à l'**APNI**, qui adhère au SPSTN à sa place ;\n- le temps passé à certaines visites vous est **indemnisé par l'APNI** (forfait).\n\nDemandez une visite après un long arrêt de travail ou si votre santé rend le travail difficile.\n\n**Inaptitude** : seul le médecin du travail peut vous déclarer inapte. Depuis le 1er mai 2026, pour l'assistant maternel, l'inaptitude définitive entraîne la rupture du contrat : l'employeur doit la notifier dans le mois, sinon il reprend le paiement du salaire. Une indemnité de rupture est due.",
    "keywords": [
      "médecine du travail",
      "visite médicale",
      "SPSTN",
      "santé au travail",
      "APNI"
    ],
    "sources": [
      {
        "label": "SPSTN – guide médecine du travail des particuliers employeurs",
        "url": "https://spstn.org/guide-medecine-du-travail-particuliers-employeurs"
      },
      {
        "label": "APNI – santé au travail et défraiement du salarié",
        "url": "https://www.apni.fr/service/sante-au-travail-et-defraiement-du-salarie/"
      },
      {
        "label": "Service-Public – suivi médical du salarié du particulier employeur",
        "url": "https://www.service-public.gouv.fr/particuliers/vosdroits/F13889?lang=en"
      },
      {
        "label": "Fepem – inaptitude au travail : la branche simplifie et sécurise les règles",
        "url": "https://www.fepem.fr/communique-de-presse/inaptitude-au-travail-la-branche-de-lemploi-a-domicile-simplifie-et-securise-les-regles/"
      },
      {
        "label": "Service-Public – suivi médical (vérifié le 12 août 2026)",
        "url": "https://www.service-public.gouv.fr/particuliers/vosdroits/F13889"
      }
    ],
    "confidence": "partly",
    "textes": [
      {
        "label": "Convention IDCC 3239 – socle commun, art. 43 (surveillance médicale) et accord du 4 mai 2022 sur la prévention et la santé au travail"
      },
      {
        "label": "Code du travail, art. L4625-2 (surveillance médicale des salariés du particulier employeur)"
      },
      {
        "label": "Code du travail, art. L7221-1 et L7221-2 (seules dispositions du code applicables aux salariés du particulier employeur)",
        "url": "https://code.travail.gouv.fr/code-du-travail/l7221-2"
      },
      {
        "label": "Convention IDCC 3239 – dispositions sur l'inaptitude (avenant de septembre 2025, non consulté en texte intégral)"
      }
    ]
  },
  {
    "id": "remun-4",
    "category": "remuneration",
    "question": "Ai-je droit à une indemnité si j'utilise ma voiture ?",
    "answer": "Oui, si vous utilisez **votre propre véhicule pour les besoins du travail** : conduire l'enfant à l'école, accompagner une personne âgée, faire les courses de l'employeur. Le trajet entre votre domicile et votre lieu de travail n'est pas concerné.\n\n**Montant** :\n- il est fixé dans le contrat ;\n- il ne peut pas être **inférieur au barème de l'administration** (fonction publique) ni **supérieur au barème fiscal** ;\n- il dépend de la puissance du véhicule et du nombre de kilomètres.\n\n**Assistant maternel avec plusieurs familles** : le coût est partagé entre les employeurs selon le nombre d'enfants transportés.\n\n**À savoir** :\n- cette indemnité n'est pas soumise à cotisations et ne compte pas dans le calcul des congés payés ;\n- pas d'indemnité si vous conduisez le véhicule de l'employeur ;\n- prévenez votre assureur que vous utilisez votre voiture pour le travail.\n\nLes barèmes changent chaque année : consultez le site de l'Urssaf.",
    "keywords": [
      "indemnité kilométrique",
      "voiture",
      "véhicule",
      "barème",
      "transport",
      "frais"
    ],
    "sources": [
      {
        "label": "particulier-employeur.fr – les autres éléments de rémunération d'un assistant maternel",
        "url": "https://particulier-employeur.fr/les-autres-elements-de-remuneration-2/"
      },
      {
        "label": "Urssaf – barème des indemnités kilométriques",
        "url": "https://www.urssaf.fr/accueil/outils-documentation/taux-baremes/indemnites-kilometriques.html"
      },
      {
        "label": "Urssaf – rémunérer un salarié à domicile ou un assistant maternel",
        "url": "https://www.urssaf.fr/accueil/particulier/particulier-employeur/embaucher-un-salarie/remunerer-salarie-domicile.html"
      },
      {
        "label": "Service-Public – salaire de l'assistante maternelle (vérifié le 1er décembre 2026)",
        "url": "https://www.service-public.gouv.fr/particuliers/vosdroits/F12812"
      },
      {
        "label": "Service-Public – paie du salarié à domicile (vérifié le 1er décembre 2026)",
        "url": "https://www.service-public.gouv.fr/particuliers/vosdroits/F142"
      }
    ],
    "confidence": "verified",
    "textes": [
      {
        "label": "Convention IDCC 3239 – socle assistant maternel, art. 113 (véhicule) et 114-1 et 114-2 (indemnités d'entretien et de repas)"
      },
      {
        "label": "Convention IDCC 3239 – socle spécifique « salarié du particulier employeur »",
        "url": "https://code.travail.gouv.fr/convention-collective/3239-particuliers-employeurs-et-emploi-a-domicile"
      }
    ]
  },
  {
    "id": "remun-5",
    "category": "remuneration",
    "question": "Assistant maternel : suis-je payé si l'enfant est malade ou absent ?",
    "answer": "**Principe** : votre salaire est mensualisé. Si l'enfant est absent alors que l'accueil était prévu au contrat, **vous êtes payé normalement**.\n\n**Exception : l'enfant est malade**, avec un certificat médical :\n- **absences courtes** : vous n'êtes pas payé, dans la limite de **5 jours d'absence par an** (comptés sur 12 mois à partir de la date d'embauche). Au-delà de ces 5 jours, le salaire est dû ;\n- **absence de plus de 14 jours calendaires consécutifs, ou hospitalisation** : vous n'êtes pas payé pendant cette période. Ensuite, les parents doivent soit reprendre le paiement du salaire, soit rompre le contrat.\n\nLes parents doivent vous remettre le certificat médical rapidement, au plus tard au retour de l'enfant.\n\n**Si c'est vous qui êtes absent** (maladie, convenance personnelle), le salaire n'est pas dû pour ces jours.\n\nL'indemnité d'entretien n'est versée que pour les jours où l'enfant est réellement présent.",
    "keywords": [
      "absence de l'enfant",
      "enfant malade",
      "certificat médical",
      "salaire maintenu",
      "hospitalisation"
    ],
    "sources": [
      {
        "label": "Pajemploi – tout savoir sur les absences",
        "url": "https://www.pajemploi.urssaf.fr/portail/accueil/nos-dossiers/tout-savoir-sur-les-absences.html"
      },
      {
        "label": "particulier-employeur.fr – les absences de l'enfant",
        "url": "https://particulier-employeur.fr/les-absences-de-lenfant/"
      },
      {
        "label": "Service-Public – salaire de l'assistante maternelle",
        "url": "https://www.service-public.gouv.fr/particuliers/vosdroits/F12812?lang=fr"
      },
      {
        "label": "Service-Public – salaire de l'assistante maternelle (vérifié le 1er décembre 2026)",
        "url": "https://www.service-public.gouv.fr/particuliers/vosdroits/F12812"
      }
    ],
    "confidence": "verified",
    "textes": [
      {
        "label": "Convention IDCC 3239 – socle spécifique « assistant maternel »",
        "url": "https://code.travail.gouv.fr/convention-collective/3239-particuliers-employeurs-et-emploi-a-domicile"
      },
      {
        "label": "Code de l'action sociale et des familles, art. L423-18 à L423-20 (indemnité d'entretien, rémunération, absence de l'enfant), D423-6 à D423-8 (entretien, nourriture)"
      }
    ]
  },
  {
    "id": "remun-6",
    "category": "remuneration",
    "question": "Dois-je être payé quand mon employeur part en vacances ?",
    "answer": "Cela dépend de ce que prévoit votre contrat.\n\n**Assistant maternel**\n- **Année complète** : l'enfant est accueilli 47 semaines et vous prenez vos 5 semaines de congés aux mêmes dates que les parents. Si les parents s'absentent davantage, **le salaire reste dû**.\n- **Année incomplète** : les semaines d'absence de l'enfant sont **prévues dans le contrat** (46 semaines d'accueil ou moins). Elles ne sont pas payées en tant que telles : le salaire est calculé sur les seules semaines d'accueil et lissé sur 12 mois.\n- Toute absence **non prévue** au contrat vous est payée.\n\n**Salarié du particulier employeur**\nSi l'employeur s'absente en dehors de vos congés payés et ne vous donne pas de travail, il doit **maintenir votre salaire**, sauf si ces périodes d'absence sont déjà prévues dans le contrat.\n\nL'employeur ne peut pas vous imposer de prendre un congé sans solde.",
    "keywords": [
      "vacances de l'employeur",
      "absence des parents",
      "année complète",
      "année incomplète",
      "salaire dû"
    ],
    "sources": [
      {
        "label": "Pajemploi – déclarer les congés payés",
        "url": "https://www.pajemploi.urssaf.fr/portail/accueil/employeur-dassistante-maternelle/je-remunere-et-je-declare/declarer-les-conges-payes.html"
      },
      {
        "label": "particulier-employeur.fr – les absences de l'enfant",
        "url": "https://particulier-employeur.fr/les-absences-de-lenfant/"
      },
      {
        "label": "Fepem – texte de la convention collective (version janvier 2026, PDF)",
        "url": "https://www.fepem.fr/wp-content/uploads/2026/01/CCN-FR-260126.pdf"
      },
      {
        "label": "Service-Public – salaire de l'assistante maternelle (vérifié le 1er décembre 2026)",
        "url": "https://www.service-public.gouv.fr/particuliers/vosdroits/F12812"
      }
    ],
    "confidence": "partly",
    "textes": [
      {
        "label": "Convention IDCC 3239 – socle spécifique « assistant maternel »",
        "url": "https://code.travail.gouv.fr/convention-collective/3239-particuliers-employeurs-et-emploi-a-domicile"
      },
      {
        "label": "Code de l'action sociale et des familles, art. L423-18 à L423-20 (indemnité d'entretien, rémunération, absence de l'enfant), D423-6 à D423-8 (entretien, nourriture)"
      },
      {
        "label": "Convention IDCC 3239 – socle spécifique « salarié du particulier employeur »",
        "url": "https://code.travail.gouv.fr/convention-collective/3239-particuliers-employeurs-et-emploi-a-domicile"
      }
    ]
  },
  {
    "id": "remun-7",
    "category": "remuneration",
    "question": "Assistant maternel : année complète ou année incomplète, quelle différence ?",
    "answer": "**Année complète** : l'enfant est accueilli **47 semaines** par an ; les 5 autres semaines sont vos congés payés, pris en même temps que ceux des parents.\n- Salaire mensualisé sur **52 semaines**.\n- Vos congés payés sont compris dans ce salaire : quand vous êtes en congé, vous touchez votre salaire habituel.\n\n**Année incomplète** : l'enfant est accueilli **46 semaines ou moins** (parents enseignants, garde alternée, nombreuses vacances…).\n- Salaire mensualisé sur le **nombre de semaines d'accueil prévues**.\n- Vos congés payés ne sont **pas compris** : ils sont payés **en plus**, selon la modalité écrite au contrat.\n- Une **régularisation** compare chaque année, à la date anniversaire du contrat, les heures payées et les heures réellement faites.\n\nLe nombre de semaines d'accueil doit être écrit dans le contrat. S'il change durablement, il faut signer un avenant.",
    "keywords": [
      "année complète",
      "année incomplète",
      "47 semaines",
      "46 semaines",
      "mensualisation",
      "semaines d'accueil"
    ],
    "sources": [
      {
        "label": "Pajemploi – déclarer les congés payés",
        "url": "https://www.pajemploi.urssaf.fr/portail/accueil/employeur-dassistante-maternelle/je-remunere-et-je-declare/declarer-les-conges-payes.html"
      },
      {
        "label": "Urssaf – rémunérer un salarié à domicile ou un assistant maternel",
        "url": "https://www.urssaf.fr/accueil/particulier/particulier-employeur/embaucher-un-salarie/remunerer-salarie-domicile.html"
      },
      {
        "label": "Urssaf – modèle de CDI assistant maternel agréé (PDF)",
        "url": "https://www.urssaf.fr/files/live/sites/urssaffr/files/outils-documentation/formulaires-modeles/Contrat-CDI-Pajemploi-Ama.pdf"
      }
    ],
    "confidence": "verified",
    "textes": [
      {
        "label": "Convention IDCC 3239 – socle spécifique « assistant maternel »",
        "url": "https://code.travail.gouv.fr/convention-collective/3239-particuliers-employeurs-et-emploi-a-domicile"
      },
      {
        "label": "Convention IDCC 3239 – annexe 5, art. 1 (salaire minimum des assistants maternels)"
      },
      {
        "label": "Code de l'action sociale et des familles, art. L423-6 et L423-7 (congés payés)"
      }
    ]
  },
  {
    "id": "remun-8",
    "category": "remuneration",
    "question": "Qu'est-ce que la régularisation de salaire en année incomplète ?",
    "answer": "Elle concerne l'**assistant maternel en année incomplète** (46 semaines d'accueil ou moins).\n\n**Pourquoi ?** Votre salaire est lissé sur 12 mois. Selon la période, vous avez pu travailler plus d'heures que celles déjà payées.\n\n**Chaque année**, à la date anniversaire du contrat, on fait une **régularisation prévisionnelle** : on compare les salaires mensualisés versés avec ceux qui auraient été dus pour les heures réellement effectuées. Ce calcul est écrit et signé par les deux parties. **Aucune somme n'est versée à ce stade.**\n\n**À la fin du contrat**, les sommes restant dues sont déclarées et payées. Cette régularisation ne peut se faire **qu'à votre avantage** : vous n'avez rien à rembourser si le calcul est en faveur de l'employeur.\n\n**Conseils** :\n- notez vos heures et semaines d'accueil réelles tout au long du contrat ;\n- conservez les calculs annuels signés et tous vos bulletins de salaire.",
    "keywords": [
      "régularisation",
      "année incomplète",
      "fin de contrat",
      "date anniversaire",
      "heures réelles"
    ],
    "sources": [
      {
        "label": "Pajemploi – déclarer les congés payés",
        "url": "https://www.pajemploi.urssaf.fr/portail/accueil/employeur-dassistante-maternelle/je-remunere-et-je-declare/declarer-les-conges-payes.html"
      },
      {
        "label": "Pajemploi – les indemnités de fin de contrat (assistant maternel)",
        "url": "https://www.pajemploi.urssaf.fr/portail/accueil/employeur-dassistante-maternelle/je-me-separe-de-mon-assistante-m/les-indemnites-de-fin-de-contrat.html"
      },
      {
        "label": "Fepem – texte de la convention collective (version janvier 2026, PDF)",
        "url": "https://www.fepem.fr/wp-content/uploads/2026/01/CCN-FR-260126.pdf"
      },
      {
        "label": "Service-Public – salaire de l'assistante maternelle (vérifié le 1er décembre 2026)",
        "url": "https://www.service-public.gouv.fr/particuliers/vosdroits/F12812"
      },
      {
        "label": "Service-Public – rupture du contrat de l'assistante maternelle par l'employeur",
        "url": "https://www.service-public.gouv.fr/particuliers/vosdroits/F16842"
      }
    ],
    "confidence": "verified",
    "textes": [
      {
        "label": "Convention IDCC 3239 – socle spécifique « assistant maternel »",
        "url": "https://code.travail.gouv.fr/convention-collective/3239-particuliers-employeurs-et-emploi-a-domicile"
      }
    ]
  },
  {
    "id": "temps-4",
    "category": "temps-travail",
    "question": "Assistant maternel : comment est payé l'accueil de nuit ?",
    "answer": "L'accueil de nuit doit être **prévu dans le contrat**, et votre agrément doit le permettre.\n\n**Ce qui est confirmé** :\n- le repos quotidien de **11 heures** consécutives et la durée maximale de 48 heures par semaine en moyenne s'appliquent toujours ;\n- le modèle de contrat Pajemploi prévoit une **indemnité par nuit**, dont le montant est fixé entre vous et l'employeur ;\n- sur la déclaration Pajemploi, les heures faites entre 22 h et 6 h sont signalées comme horaires spécifiques.\n\n**Ce que nous n'avons pas pu confirmer** : le mode de calcul exact ou le montant minimum prévu par la convention pour l'accueil de nuit (les pages officielles consultées n'en parlent pas). Consultez le socle « assistant maternel » de la convention ou interrogez votre relais petite enfance.\n\n**Ne confondez pas** avec la « présence de nuit » du salarié du particulier employeur (indemnité d'au moins 1/4 du salaire) : cette règle ne s'applique pas à l'assistant maternel.",
    "keywords": [
      "nuit",
      "accueil de nuit",
      "assistant maternel",
      "indemnité de nuit",
      "horaires atypiques"
    ],
    "sources": [
      {
        "label": "Urssaf – modèle de CDI assistant maternel agréé (PDF)",
        "url": "https://www.urssaf.fr/files/live/sites/urssaffr/files/outils-documentation/formulaires-modeles/Contrat-CDI-Pajemploi-Ama.pdf"
      },
      {
        "label": "Pajemploi – définir les heures de garde (assistant maternel)",
        "url": "https://www.pajemploi.urssaf.fr/pajewebinfo/cms/sites/pajewebinfo/accueil/employeur-dassistante-maternelle/je-recrute-et-jemploie/definir-les-heures-de-garde.html"
      },
      {
        "label": "Fepem – texte de la convention collective (version janvier 2026, PDF)",
        "url": "https://www.fepem.fr/wp-content/uploads/2026/01/CCN-FR-260126.pdf"
      },
      {
        "label": "Service-Public – durée de travail de l'assistante maternelle",
        "url": "https://www.service-public.gouv.fr/particuliers/vosdroits/F838"
      }
    ],
    "confidence": "unverified",
    "textes": [
      {
        "label": "Convention IDCC 3239 – socle assistant maternel, art. 96 à 100 (durée du travail, repos hebdomadaire)"
      },
      {
        "label": "Code de l'action sociale et des familles, art. L423-21 et L423-22, D423-10 à D423-13 (temps de travail)"
      }
    ]
  },
  {
    "id": "conges-4",
    "category": "conges",
    "question": "Comment sont payés mes congés payés : 10 % ou maintien de salaire ?",
    "answer": "**La règle** : on compare deux calculs et on garde **le plus avantageux pour vous** :\n- le **maintien de salaire** : ce que vous auriez gagné en travaillant ;\n- le **dixième** : 10 % de la rémunération brute totale de l'année de référence (1er juin – 31 mai), hors indemnités.\n\n**Salarié déclaré au Cesu** : le plus souvent, le salaire horaire net est **majoré de 10 %** à chaque paie. Vos congés sont alors déjà payés : pas de salaire pendant les vacances.\n\n**Assistant maternel en année complète** : les congés sont payés par le maintien du salaire mensualisé au moment où vous les prenez.\n\n**Assistant maternel en année incomplète** : l'indemnité de congés payés s'ajoute au salaire mensualisé. Le contrat précise quand elle est versée (en une fois, lors de la prise des congés, etc.).\n\n**En fin de contrat** : les congés acquis et non encore payés donnent droit à une indemnité compensatrice.",
    "keywords": [
      "congés payés",
      "10 %",
      "dixième",
      "maintien de salaire",
      "indemnité de congés payés",
      "Cesu"
    ],
    "sources": [
      {
        "label": "Urssaf – la gestion des congés payés",
        "url": "https://www.urssaf.fr/accueil/particulier/particulier-employeur/gerer-les-absences/gestion-conges-payes.html"
      },
      {
        "label": "Pajemploi – déclarer les congés payés",
        "url": "https://www.pajemploi.urssaf.fr/portail/accueil/employeur-dassistante-maternelle/je-remunere-et-je-declare/declarer-les-conges-payes.html"
      },
      {
        "label": "Pajemploi – les indemnités de fin de contrat (assistant maternel)",
        "url": "https://www.pajemploi.urssaf.fr/portail/accueil/employeur-dassistante-maternelle/je-me-separe-de-mon-assistante-m/les-indemnites-de-fin-de-contrat.html"
      },
      {
        "label": "Service-Public – salaire de l'assistante maternelle (vérifié le 1er décembre 2026)",
        "url": "https://www.service-public.gouv.fr/particuliers/vosdroits/F12812"
      }
    ],
    "confidence": "verified",
    "textes": [
      {
        "label": "Code du travail, art. L3141-1 à L3141-33 (congés payés)"
      },
      {
        "label": "Code de l'action sociale et des familles, art. L423-6 et L423-7 (congés payés)"
      },
      {
        "label": "Convention IDCC 3239 – socle salarié du particulier employeur, art. 139 (jours fériés), 140 (congés payés), 146 (salaire), 147 (heures supplémentaires), 149 (présence de nuit)"
      }
    ]
  },
  {
    "id": "rupture-4",
    "category": "rupture",
    "question": "Quels documents mon employeur doit-il me remettre à la fin du contrat ?",
    "answer": "Quel que soit le motif de la fin du contrat (démission, licenciement, retrait d'enfant, fin de CDD, décès de l'employeur), vous devez recevoir **trois documents** :\n\n- le **certificat de travail** : il prouve que vous êtes libre de tout engagement ;\n- l'**attestation France Travail** (ex-attestation Pôle emploi) : indispensable pour vos droits au chômage ;\n- le **reçu pour solde de tout compte** : il liste toutes les sommes versées (dernier salaire, congés payés, indemnités).\n\nVous recevez aussi votre **dernier bulletin de salaire**.\n\n**En pratique** :\n- ces documents sont remis à la fin du contrat, c'est-à-dire au dernier jour du préavis ;\n- l'employeur peut les générer depuis son compte Pajemploi ou Cesu ;\n- vous avez 6 mois pour contester les sommes du reçu pour solde de tout compte si vous l'avez signé.\n\nNe partez jamais sans l'attestation France Travail.",
    "keywords": [
      "documents de fin de contrat",
      "certificat de travail",
      "attestation France Travail",
      "solde de tout compte"
    ],
    "sources": [
      {
        "label": "Urssaf – les documents à remettre à la fin du contrat",
        "url": "https://www.urssaf.fr/accueil/particulier/particulier-employeur/gerer-la-fin-du-contrat-de-trava/documents-fin-contrat.html"
      },
      {
        "label": "Pajemploi – les documents de fin de contrat",
        "url": "https://www.pajemploi.urssaf.fr/portail/accueil/employeur-dassistante-maternelle/je-me-separe-de-mon-assistante-m/les-documents-de-fin-de-contrat.html"
      },
      {
        "label": "Urssaf – les démarches dans le cadre d'une fin de contrat",
        "url": "https://www.urssaf.fr/accueil/salarie/salarie-particulier-employeur/salarie-domicile-contrat-travail/salaries-domicile-fin-contrat.html"
      }
    ],
    "confidence": "verified",
    "textes": [
      {
        "label": "Convention IDCC 3239 – socle commun",
        "url": "https://code.travail.gouv.fr/convention-collective/3239-particuliers-employeurs-et-emploi-a-domicile"
      }
    ]
  },
  {
    "id": "rupture-5",
    "category": "rupture",
    "question": "La rupture conventionnelle est-elle possible ?",
    "answer": "**Salarié du particulier employeur : oui.**\nVous et votre employeur pouvez mettre fin au CDI d'un commun accord. Il faut :\n- un ou plusieurs entretiens ;\n- une convention signée par les deux ;\n- un délai de rétractation, puis une demande d'homologation à l'administration ;\n- une indemnité au moins égale à l'indemnité de licenciement.\n\nElle ouvre droit au chômage si vous remplissez les conditions.\n\n**Assistant maternel : non.**\nLa rupture conventionnelle n'existe pas pour l'assistant maternel. Le contrat ne peut prendre fin que par :\n- le retrait de l'enfant par les parents ;\n- votre démission ;\n- la suspension ou le retrait de votre agrément ;\n- un décès ;\n- votre départ à la retraite ;\n- la fin d'un CDD.\n\nNe signez jamais une « rupture d'un commun accord » ou une démission pour arranger l'employeur : vous pourriez perdre vos droits au chômage et votre indemnité de rupture.",
    "keywords": [
      "rupture conventionnelle",
      "commun accord",
      "homologation",
      "chômage",
      "assistant maternel"
    ],
    "sources": [
      {
        "label": "Code du travail numérique – rupture conventionnelle (IDCC 3239)",
        "url": "https://code.travail.gouv.fr/contribution/3239-quest-ce-quune-rupture-conventionnelle"
      },
      {
        "label": "Pajemploi – les différents cas de rupture",
        "url": "https://www.pajemploi.urssaf.fr/portail/accueil/employeur-dassistante-maternelle/je-me-separe-de-mon-assistante-m/les-differents-cas-de-rupture.html"
      },
      {
        "label": "Service-Public – rupture du contrat de l'assistante maternelle par l'employeur",
        "url": "https://www.service-public.gouv.fr/particuliers/vosdroits/F16842"
      }
    ],
    "confidence": "verified",
    "textes": [
      {
        "label": "Code du travail, dispositions sur la rupture conventionnelle"
      },
      {
        "label": "Convention IDCC 3239 – socle spécifique « salarié du particulier employeur »",
        "url": "https://code.travail.gouv.fr/convention-collective/3239-particuliers-employeurs-et-emploi-a-domicile"
      },
      {
        "label": "Convention IDCC 3239 – socle assistant maternel, art. 119 (rupture) et art. 120 (préavis)"
      }
    ]
  },
  {
    "id": "rupture-6",
    "category": "rupture",
    "question": "Que se passe-t-il si mon employeur décède ?",
    "answer": "**Salarié du particulier employeur**\n- Le contrat prend fin **le jour du décès**. Il ne se poursuit pas avec les héritiers. Si vous étiez employé par un couple, le contrat peut continuer avec le conjoint survivant s'il le décide.\n- Un ayant droit (ou un tiers) vous informe par écrit dès que possible. Vous recevez :\n  - votre dernier salaire ;\n  - une indemnité égale au **préavis**, que vous n'effectuez pas ;\n  - une indemnité calculée comme l'**indemnité de licenciement** ;\n  - l'indemnité de congés payés.\n- Les documents de fin de contrat vous sont remis dans les **30 jours calendaires**.\n- Vous pouvez demander l'allocation chômage à France Travail.\n\n**Assistant maternel**\n- **Décès de l'enfant accueilli** : le contrat prend fin le jour du décès. Vous recevez le dernier salaire, une indemnité égale au préavis, une indemnité calculée comme l'indemnité de rupture (sans condition d'ancienneté) et l'indemnité de congés payés. Documents remis sous 30 jours.\n- **Décès du parent employeur** : la convention ne prévoit pas ce cas. Renseignez-vous auprès de Pajemploi ou des services du ministère du Travail.",
    "keywords": [
      "décès de l'employeur",
      "héritiers",
      "fin de contrat",
      "indemnités",
      "décès de l'enfant"
    ],
    "sources": [
      {
        "label": "Cesu Urssaf – que faire en cas de décès de l'employeur ?",
        "url": "https://www.cesu.urssaf.fr/info/accueil/gerer-la-relation-de-travail/la-fin-du-contrat-de-travail-et/que-faire-en-cas-de-deces-de-lem.html"
      },
      {
        "label": "Code du travail numérique – décès de l'employeur (IDCC 3239)",
        "url": "https://code.travail.gouv.fr/contribution/3239-quelles-sont-les-consequences-du-deces-de-lemployeur-sur-le-contrat-de-travail"
      },
      {
        "label": "particulier-employeur.fr – le décès de l'employeur et de l'enfant de l'employeur",
        "url": "https://particulier-employeur.fr/le-deces-de-lemployeur/"
      },
      {
        "label": "Urssaf – les différents motifs de fin de contrat",
        "url": "https://www.urssaf.fr/accueil/particulier/particulier-employeur/gerer-la-fin-du-contrat-de-trava/motifs-fin-contrat.html"
      },
      {
        "label": "Service-Public – licenciement du salarié à domicile (vérifié le 11 septembre 2026)",
        "url": "https://www.service-public.gouv.fr/particuliers/vosdroits/F1745"
      },
      {
        "label": "Service-Public – rupture du contrat de l'assistante maternelle par l'employeur",
        "url": "https://www.service-public.gouv.fr/particuliers/vosdroits/F16842"
      }
    ],
    "confidence": "verified",
    "textes": [
      {
        "label": "Convention IDCC 3239 – socle spécifique « salarié du particulier employeur »",
        "url": "https://code.travail.gouv.fr/convention-collective/3239-particuliers-employeurs-et-emploi-a-domicile"
      },
      {
        "label": "Convention IDCC 3239 – socle spécifique « assistant maternel »",
        "url": "https://code.travail.gouv.fr/convention-collective/3239-particuliers-employeurs-et-emploi-a-domicile"
      }
    ]
  },
  {
    "id": "rupture-7",
    "category": "rupture",
    "question": "Ai-je droit à une indemnité si je pars à la retraite ?",
    "answer": "Oui. La convention a créé une **indemnité conventionnelle de départ volontaire à la retraite**, pour les départs depuis le **1er janvier 2023**. Elle concerne les salariés du particulier employeur **et** les assistants maternels.\n\n**Particularité** : elle est versée par l'**IRCEM Prévoyance**, pas par vos employeurs.\n\n**Condition** : au moins **10 ans** d'emploi dans le secteur. Le salaire de référence est la moyenne la plus favorable des 60, 12 ou 3 derniers mois.\n\n**Montant**, en mois de salaire brut de référence :\n- de 10 à moins de 15 ans : **1 mois** ;\n- de 15 à moins de 20 ans : **1,5 mois** ;\n- de 20 à moins de 30 ans : **2 mois** ;\n- 30 ans et plus : **2,5 mois**.\n\n**Démarches** : prévenez chaque employeur par écrit en respectant le préavis, puis faites votre demande à l'IRCEM avec vos justificatifs.",
    "keywords": [
      "retraite",
      "départ volontaire",
      "indemnité de départ",
      "IRCEM",
      "ancienneté"
    ],
    "sources": [
      {
        "label": "Code du travail numérique – indemnités de départ à la retraite (IDCC 3239)",
        "url": "https://code.travail.gouv.fr/contribution/3239-a-quelles-indemnites-peut-pretendre-un-salarie-qui-part-a-la-retraite"
      },
      {
        "label": "IRCEM – FAQ indemnité de départ volontaire à la retraite",
        "url": "https://www.ircem.com/faq-rubrique/indemnite-de-depart-volontaire-a-la-retraite-2/"
      },
      {
        "label": "particulier-employeur.fr – indemnités de fin de contrat d'un assistant maternel",
        "url": "https://particulier-employeur.fr/les-indemnites-de-fin-de-contrat-2/"
      }
    ],
    "confidence": "verified",
    "textes": [
      {
        "label": "Convention IDCC 3239 – dispositions sur l'indemnité conventionnelle de départ volontaire à la retraite"
      },
      {
        "label": "Convention IDCC 3239 – socle commun, art. 49 (absences du salarié) et annexe 3 (prévoyance)"
      }
    ]
  },
  {
    "id": "rupture-8",
    "category": "rupture",
    "question": "Assistant maternel : que se passe-t-il si mon agrément est suspendu ou retiré ?",
    "answer": "Sans agrément valable, vous n'avez plus le droit d'accueillir d'enfants. La décision du conseil départemental s'impose à vous et aux parents.\n\n**Conséquences sur vos contrats** :\n- les parents doivent vous notifier le **retrait de l'enfant** par lettre recommandée avec accusé de réception ;\n- le contrat est rompu **sans préavis** ;\n- l'**indemnité de rupture** (1/80 des salaires bruts) **n'est pas due** ;\n- l'**indemnité de congés payés** reste due, pour les congés acquis et non payés ;\n- vous recevez les documents de fin de contrat.\n\nLes parents ne sont pas responsables de cette rupture.\n\n**Vos recours** : vous pouvez contester la décision de suspension ou de retrait auprès du président du conseil départemental, puis devant le tribunal administratif. Faites-vous accompagner (syndicat, association professionnelle, relais petite enfance).\n\nSi l'agrément est seulement **modifié** (moins d'enfants autorisés), certains contrats peuvent devoir prendre fin dans les mêmes conditions.",
    "keywords": [
      "agrément",
      "suspension",
      "retrait d'agrément",
      "conseil départemental",
      "rupture"
    ],
    "sources": [
      {
        "label": "Pajemploi – les différents cas de rupture",
        "url": "https://www.pajemploi.urssaf.fr/portail/accueil/employeur-dassistante-maternelle/je-me-separe-de-mon-assistante-m/les-differents-cas-de-rupture.html"
      },
      {
        "label": "Pajemploi – les indemnités de fin de contrat (assistant maternel)",
        "url": "https://www.pajemploi.urssaf.fr/portail/accueil/employeur-dassistante-maternelle/je-me-separe-de-mon-assistante-m/les-indemnites-de-fin-de-contrat.html"
      },
      {
        "label": "Service-Public – agrément suspendu, modifié ou retiré",
        "url": "https://www.service-public.gouv.fr/particuliers/vosdroits/F34868?lang=en"
      },
      {
        "label": "Service-Public – rupture du contrat de l'assistante maternelle par l'employeur",
        "url": "https://www.service-public.gouv.fr/particuliers/vosdroits/F16842"
      }
    ],
    "confidence": "verified",
    "textes": [
      {
        "label": "Code de l'action sociale et des familles, art. L423-23 à L423-27 (retrait de l'enfant, démission – L423-26, agrément retiré – L423-27)"
      },
      {
        "label": "Convention IDCC 3239 – socle assistant maternel, art. 119 (rupture) et art. 120 (préavis)"
      },
      {
        "label": "Code de l'action sociale et des familles, art. L421-1 à L421-18 (agrément) et D421-43 à D421-51 (formation) ; décret du 23 octobre 2018"
      }
    ]
  },
  {
    "id": "formation-3",
    "category": "formation",
    "question": "Quelle formation est obligatoire pour devenir assistant maternel ?",
    "answer": "Pour exercer, il faut un **agrément** délivré par le conseil départemental, puis une formation obligatoire et **gratuite**, organisée par le département.\n\n**Durée totale : 120 heures**, en deux parties :\n- **80 heures avant** d'accueillir le premier enfant, à suivre dans les 6 mois après le dépôt du dossier complet de demande d'agrément ;\n- **40 heures après**, dans les **3 ans** qui suivent l'accueil du premier enfant.\n\n(Avant 2019, la répartition était de 60 heures puis 60 heures : certains documents anciens en parlent encore.)\n\n**À savoir** :\n- selon vos diplômes, vous pouvez être dispensé d'une partie des heures ;\n- aucune dispense pour les **gestes de premiers secours** ni pour le module sur le rôle de l'assistant maternel ;\n\nEnsuite, la formation continue se fait avec le plan de développement des compétences (58 heures par an).",
    "keywords": [
      "formation obligatoire",
      "agrément",
      "120 heures",
      "80 heures",
      "40 heures",
      "premiers secours"
    ],
    "sources": [
      {
        "label": "Pajemploi – tout savoir sur l'agrément",
        "url": "https://www.pajemploi.urssaf.fr/pajewebinfo/cms/sites/pajewebinfo/accueil/nos-dossiers/tout-savoir-sur-lagrement.html"
      },
      {
        "label": "monenfant.fr – devenir assistant maternel",
        "url": "https://monenfant.fr/devenir-assistant-maternel"
      },
      {
        "label": "Service-Public – devenir assistant maternel",
        "url": "https://www.service-public.gouv.fr/particuliers/vosdroits/F798?lang=en"
      },
      {
        "label": "Service-Public – devenir assistante maternelle (vérifié le 30 octobre 2026)",
        "url": "https://www.service-public.gouv.fr/particuliers/vosdroits/F798"
      }
    ],
    "confidence": "verified",
    "textes": [
      {
        "label": "Code de l'action sociale et des familles, art. L421-1 à L421-18 (agrément) et D421-43 à D421-51 (formation) ; décret du 23 octobre 2018"
      }
    ]
  },
  {
    "id": "gen-6",
    "category": "general",
    "question": "Le Code du travail s'applique-t-il à moi, salarié du particulier employeur ?",
    "answer": "**En partie seulement.** Votre employeur n'est pas une entreprise : la loi ne lui applique pas tout le Code du travail.\n\n**Ce qui s'applique** :\n- les seules parties du Code du travail **listées par son article L7221-2** : le **harcèlement moral et sexuel**, le **1er mai**, les **congés payés**, les **congés pour événements familiaux** et la **surveillance médicale** ;\n- la **convention collective** (IDCC 3239), qui fixe la plupart de vos règles : durée du travail (40 heures), période d'essai, préavis, procédure de licenciement, salaires minimums ;\n- votre **contrat de travail**.\n\n**Lequel l'emporte ?** La convention peut prévoir mieux que la loi, et votre contrat mieux que la convention : c'est alors la règle la plus favorable qui s'applique. Votre contrat ne peut pas vous donner moins que la convention.\n\n**Exemples** : les règles du Code du travail sur la durée du travail et le temps partiel ne s'appliquent pas à vous ; la procédure de licenciement est celle de la convention.\n\nEn cas de litige, adressez-vous au conseil de prud'hommes.",
    "keywords": [
      "Code du travail",
      "L7221-2",
      "hiérarchie",
      "principe de faveur",
      "contrat",
      "loi"
    ],
    "sources": [
      {
        "label": "Ministère du Travail – les droits et obligations des salariés du particulier employeur",
        "url": "https://travail-emploi.gouv.fr/les-droits-et-obligations-des-salaries-du-particulier-employeur"
      },
      {
        "label": "Code du travail numérique – les droits et obligations des salariés du particulier employeur",
        "url": "https://code.travail.gouv.fr/fiche-ministere-travail/les-droits-et-obligations-des-salaries-du-particulier-employeur"
      },
      {
        "label": "Légifrance – Code du travail, article L7221-2",
        "url": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000033020998"
      },
      {
        "label": "Code du travail numérique – article L7221-2 du Code du travail (texte intégral)",
        "url": "https://code.travail.gouv.fr/code-du-travail/l7221-2"
      },
      {
        "label": "Service-Public – durée de travail du salarié à domicile (vérifié le 30 octobre 2026)",
        "url": "https://www.service-public.gouv.fr/particuliers/vosdroits/F104"
      },
      {
        "label": "Service-Public – licenciement du salarié à domicile (vérifié le 11 septembre 2026)",
        "url": "https://www.service-public.gouv.fr/particuliers/vosdroits/F1745"
      }
    ],
    "confidence": "verified",
    "textes": [
      {
        "label": "Code du travail, art. L7221-1 et L7221-2 (seules dispositions du code applicables aux salariés du particulier employeur)",
        "url": "https://code.travail.gouv.fr/code-du-travail/l7221-2"
      },
      {
        "label": "Code du travail, art. L1152-1 et suivants (harcèlement moral), L1153-1 et suivants (harcèlement sexuel), L1154-2 (action des syndicats)",
        "url": "https://code.travail.gouv.fr/code-du-travail/l1152-1"
      },
      {
        "label": "Code du travail, art. L3133-4 à L3133-6 (1er mai)",
        "url": "https://code.travail.gouv.fr/code-du-travail/l3133-4"
      },
      {
        "label": "Code du travail, art. L3141-1 à L3141-33 (congés payés)"
      },
      {
        "label": "Code du travail, art. L3142-1 à L3142-27, dont L3142-4 (congés pour événements familiaux)",
        "url": "https://code.travail.gouv.fr/code-du-travail/l3142-4"
      },
      {
        "label": "Code du travail, art. L2251-1 et L2254-1 (dispositions plus favorables de la convention et du contrat)",
        "url": "https://code.travail.gouv.fr/code-du-travail/l2254-1"
      },
      {
        "label": "Convention IDCC 3239 – socle spécifique « salarié du particulier employeur »",
        "url": "https://code.travail.gouv.fr/convention-collective/3239-particuliers-employeurs-et-emploi-a-domicile"
      }
    ]
  },
  {
    "id": "gen-7",
    "category": "general",
    "question": "Quels textes s'appliquent à un assistant maternel ?",
    "answer": "Trois niveaux se complètent.\n\n**1. Le Code de l'action sociale et des familles (CASF)** : c'est « votre » loi. Il fixe l'agrément, la formation obligatoire, le nombre d'enfants, les mentions du contrat, et des règles minimales sur la rémunération, l'indemnité d'entretien, les absences de l'enfant, le temps de travail, la démission et le retrait de l'enfant.\n\n**2. Le Code du travail, pour partie** : un article du CASF (L423-2) liste les règles du Code du travail qui vous sont applicables.\n\n**3. La convention collective** (socle commun et socle « assistant maternel ») : elle précise et complète la loi, par exemple le salaire minimum (4,20 € brut de l'heure), la durée de 45 heures par semaine, l'indemnité de rupture de 1/80.\n\n**Laquelle l'emporte ?** La règle la plus favorable au salarié. Exemple : pour une démission avant 3 mois d'accueil, la convention prévoit 8 jours de préavis, mais Service-Public indique « pas de préavis », car la loi est ici plus favorable.\n\nVotre contrat peut encore prévoir mieux.",
    "keywords": [
      "CASF",
      "Code de l'action sociale et des familles",
      "textes applicables",
      "assistant maternel",
      "L423-2",
      "convention"
    ],
    "sources": [
      {
        "label": "Service-Public – durée de travail de l'assistante maternelle",
        "url": "https://www.service-public.gouv.fr/particuliers/vosdroits/F838"
      },
      {
        "label": "Service-Public – salaire de l'assistante maternelle (vérifié le 1er décembre 2026)",
        "url": "https://www.service-public.gouv.fr/particuliers/vosdroits/F12812"
      },
      {
        "label": "Service-Public – contrat de travail de l'assistante maternelle",
        "url": "https://www.service-public.gouv.fr/particuliers/vosdroits/F16841"
      },
      {
        "label": "Service-Public – démission d'une assistante maternelle (vérifié le 21 juillet 2026)",
        "url": "https://www.service-public.gouv.fr/particuliers/vosdroits/F33164"
      },
      {
        "label": "Code du travail numérique – préavis de démission (IDCC 3239), mise à jour du 18/11/2026",
        "url": "https://code.travail.gouv.fr/contribution/3239-quelle-est-la-duree-du-preavis-en-cas-de-demission"
      },
      {
        "label": "Code du travail numérique – salaire minimum (IDCC 3239), mise à jour du 26/11/2026",
        "url": "https://code.travail.gouv.fr/contribution/3239-quel-est-le-salaire-minimum"
      }
    ],
    "confidence": "verified",
    "textes": [
      {
        "label": "Code de l'action sociale et des familles, art. L423-1 et L423-2 (assistants maternels employés par des particuliers ; dispositions du Code du travail applicables)"
      },
      {
        "label": "Code de l'action sociale et des familles, art. L421-1 à L421-18 (agrément) et D421-43 à D421-51 (formation) ; décret du 23 octobre 2018"
      },
      {
        "label": "Code de l'action sociale et des familles, art. L423-3 et L423-17, D423-5 et D423-14 (contrat et mentions obligatoires)"
      },
      {
        "label": "Code de l'action sociale et des familles, art. L423-18 à L423-20 (indemnité d'entretien, rémunération, absence de l'enfant), D423-6 à D423-8 (entretien, nourriture)"
      },
      {
        "label": "Code de l'action sociale et des familles, art. L423-21 et L423-22, D423-10 à D423-13 (temps de travail)"
      },
      {
        "label": "Code de l'action sociale et des familles, art. L423-23 à L423-27 (retrait de l'enfant, démission – L423-26, agrément retiré – L423-27)"
      },
      {
        "label": "Convention IDCC 3239 – socle spécifique « assistant maternel »",
        "url": "https://code.travail.gouv.fr/convention-collective/3239-particuliers-employeurs-et-emploi-a-domicile"
      },
      {
        "label": "Code du travail, art. L2251-1 et L2254-1 (dispositions plus favorables de la convention et du contrat)",
        "url": "https://code.travail.gouv.fr/code-du-travail/l2254-1"
      }
    ]
  },
  {
    "id": "contrat-6",
    "category": "contrat",
    "question": "Assistant maternel : à quoi sert l'agrément et que fixe-t-il ?",
    "answer": "L'**agrément** est l'autorisation d'exercer, délivrée par les services du **département**. Sans agrément valable, aucun contrat n'est possible.\n\n**Ce que fixe l'agrément** :\n- le **nombre d'enfants** que vous pouvez accueillir en même temps : **4 au maximum** ;\n- en plus, pendant l'accueil, vous ne pouvez pas avoir sous votre responsabilité exclusive plus de **6 mineurs de moins de 11 ans**, dont **4 de moins de 3 ans** au plus (vos propres enfants et petits-enfants présents comptent) ;\n- un dépassement exceptionnel et limité dans le temps est possible (vacances scolaires par exemple).\n\n**Durée** : le premier agrément est accordé pour **5 ans**. Il peut être renouvelé pour **10 ans** si vous avez réussi les épreuves qui évaluent vos compétences en matière d'accueil de l'enfant.\n\n**Vos obligations** : suivre la formation obligatoire de 120 heures (80 heures avant le premier accueil, 40 heures ensuite) et respecter les conditions d'accueil.\n\nLes parents doivent vérifier votre agrément : il est mentionné dans le contrat.",
    "keywords": [
      "agrément",
      "conseil départemental",
      "PMI",
      "nombre d'enfants",
      "capacité d'accueil"
    ],
    "sources": [
      {
        "label": "Service-Public – devenir assistante maternelle (vérifié le 30 octobre 2026)",
        "url": "https://www.service-public.gouv.fr/particuliers/vosdroits/F798"
      },
      {
        "label": "Service-Public – contrat de travail de l'assistante maternelle",
        "url": "https://www.service-public.gouv.fr/particuliers/vosdroits/F16841"
      },
      {
        "label": "Code du travail numérique – cumul d'emplois (IDCC 3239), page consultée",
        "url": "https://code.travail.gouv.fr/contribution/3239-quelles-sont-les-conditions-de-cumul-demplois"
      }
    ],
    "confidence": "verified",
    "textes": [
      {
        "label": "Code de l'action sociale et des familles, art. L421-1 à L421-18 (agrément) et D421-43 à D421-51 (formation) ; décret du 23 octobre 2018"
      }
    ]
  },
  {
    "id": "conges-5",
    "category": "conges",
    "question": "Est-ce que j'acquiers des congés payés pendant un arrêt maladie ?",
    "answer": "**Oui.** Depuis la **loi du 22 avril 2024**, un arrêt de travail compte pour les congés payés. Les règles légales sur les congés payés s'appliquent aux salariés du particulier employeur comme aux assistants maternels.\n\n- **Maladie ou accident non professionnel** : vous acquérez **2 jours ouvrables par mois** d'arrêt, dans la limite de **24 jours ouvrables** par période de référence (1er juin – 31 mai).\n- **Accident du travail ou maladie professionnelle** : la période d'arrêt est assimilée à du travail ; vous continuez d'acquérir **2,5 jours par mois**.\n\n**Report** : si la maladie ou l'accident vous a empêché de prendre vos congés pendant la période prévue, vous disposez d'un délai de **15 mois** pour les prendre. L'employeur doit vous informer de vos droits après votre reprise.\n\n**Indemnité de congés payés** : pour le calcul du dixième, un arrêt maladie ordinaire est compté à 80 % du salaire que vous auriez perçu ; un accident du travail à 100 %.\n\nAprès un arrêt, vérifiez votre compteur de congés avec l'employeur.",
    "keywords": [
      "congés payés",
      "arrêt maladie",
      "acquisition",
      "2 jours par mois",
      "report",
      "loi 2024"
    ],
    "sources": [
      {
        "label": "Code du travail numérique – acquisition de congés payés pendant un arrêt maladie",
        "url": "https://code.travail.gouv.fr/information/acquisition-de-conges-payes-pendant-un-arret-maladie-les-nouvelles-regles"
      },
      {
        "label": "Service-Public – congés payés (vérifié le 30 avril 2026)",
        "url": "https://www.service-public.gouv.fr/particuliers/vosdroits/F2258"
      },
      {
        "label": "Code du travail numérique – article L3141-19-1 du Code du travail (texte intégral)",
        "url": "https://code.travail.gouv.fr/code-du-travail/l3141-19-1"
      },
      {
        "label": "Service-Public – salaire de l'assistante maternelle (vérifié le 1er décembre 2026)",
        "url": "https://www.service-public.gouv.fr/particuliers/vosdroits/F12812"
      },
      {
        "label": "Code du travail numérique – articles L3141-5 et L3141-5-1 du Code du travail (texte intégral)",
        "url": "https://code.travail.gouv.fr/code-du-travail/l3141-5-1"
      }
    ],
    "confidence": "verified",
    "textes": [
      {
        "label": "Code du travail, art. L3141-5, L3141-5-1 et L3141-19-1 ; loi n° 2024-364 du 22 avril 2024, art. 37 (congés payés et arrêt de travail)",
        "url": "https://code.travail.gouv.fr/code-du-travail/l3141-5-1"
      },
      {
        "label": "Code du travail, art. L3141-1 à L3141-33 (congés payés)"
      },
      {
        "label": "Code du travail, art. L7221-1 et L7221-2 (seules dispositions du code applicables aux salariés du particulier employeur)",
        "url": "https://code.travail.gouv.fr/code-du-travail/l7221-2"
      },
      {
        "label": "Code de l'action sociale et des familles, art. L423-6 et L423-7 (congés payés)"
      }
    ]
  },
  {
    "id": "protection-4",
    "category": "protection",
    "question": "Que faire en cas de harcèlement ou de discrimination ?",
    "answer": "Le harcèlement moral, le harcèlement sexuel et les discriminations sont **interdits par la loi et punis pénalement**. Travailler seul au domicile d'un particulier ne vous prive pas de cette protection.\n\n**Salarié du particulier employeur** : les règles du Code du travail sur le harcèlement moral et sexuel font expressément partie de celles qui vous sont applicables (article L7221-2). Un syndicat peut aussi agir en justice pour vous, avec votre accord.\n\n**Ce que vous pouvez faire**, quel que soit votre métier :\n- **noter les faits** : dates, paroles, gestes, messages, témoins ; conserver SMS et courriers ;\n- en parler à un **médecin** (médecin traitant ou médecin du travail du SPSTN) ;\n- saisir le **Défenseur des droits**, gratuitement ;\n- **porter plainte** (police, gendarmerie) ;\n- saisir le **conseil de prud'hommes**.\n\n**Assistant maternel** : nous n'avons pas pu lire la liste exacte des articles du Code du travail qui vous sont applicables ; les interdictions pénales et les recours ci-dessus valent pour tous.\n\nNe restez pas seul : syndicat, association d'aide aux victimes, relais petite enfance.",
    "keywords": [
      "harcèlement",
      "discrimination",
      "Défenseur des droits",
      "plainte",
      "prud'hommes"
    ],
    "sources": [
      {
        "label": "Code du travail numérique – article L7221-2 du Code du travail (texte intégral)",
        "url": "https://code.travail.gouv.fr/code-du-travail/l7221-2"
      },
      {
        "label": "Code du travail numérique – article L1152-1 du Code du travail (harcèlement moral)",
        "url": "https://code.travail.gouv.fr/code-du-travail/l1152-1"
      },
      {
        "label": "Ministère du Travail – le harcèlement sexuel",
        "url": "https://travail-emploi.gouv.fr/le-harcelement-sexuel"
      },
      {
        "label": "Service-Public – suivi médical (vérifié le 12 août 2026)",
        "url": "https://www.service-public.gouv.fr/particuliers/vosdroits/F13889"
      }
    ],
    "confidence": "verified",
    "textes": [
      {
        "label": "Code du travail, art. L7221-1 et L7221-2 (seules dispositions du code applicables aux salariés du particulier employeur)",
        "url": "https://code.travail.gouv.fr/code-du-travail/l7221-2"
      },
      {
        "label": "Code du travail, art. L1152-1 et suivants (harcèlement moral), L1153-1 et suivants (harcèlement sexuel), L1154-2 (action des syndicats)",
        "url": "https://code.travail.gouv.fr/code-du-travail/l1152-1"
      },
      {
        "label": "Code pénal, dispositions réprimant le harcèlement et les discriminations"
      }
    ]
  },
  {
    "id": "protection-5",
    "category": "protection",
    "question": "Que faire en cas d'accident du travail ?",
    "answer": "Un accident survenu pendant le travail (chute, brûlure, mal de dos en soulevant une personne…) ou sur le trajet est un **accident du travail ou de trajet**, y compris au domicile d'un particulier ou, pour l'assistant maternel, à son propre domicile pendant l'accueil.\n\n**Vos démarches** :\n- prévenez votre employeur dans les **24 heures**, en précisant le lieu, les circonstances et les témoins ;\n- consultez un médecin, qui établit le certificat médical.\n\n**Démarches de l'employeur** :\n- déclarer l'accident à votre CPAM dans les **48 heures** (dimanches et jours fériés non compris) ;\n- vous remettre la **feuille d'accident du travail** : vos soins sont pris en charge à 100 %, sans avance de frais ;\n- remplir l'attestation de salaire.\n\n**Indemnisation** :\n- le jour de l'accident est payé par l'employeur comme une journée travaillée ;\n- ensuite, la CPAM verse des indemnités journalières ;\n- l'**IRCEM Prévoyance** complète **sans délai de carence**.\n\nSi vous avez plusieurs employeurs, prévenez-les tous.",
    "keywords": [
      "accident du travail",
      "accident de trajet",
      "CPAM",
      "déclaration",
      "48 heures",
      "feuille d'accident"
    ],
    "sources": [
      {
        "label": "Cesu Urssaf – que faut-il faire en cas d'accident du travail ?",
        "url": "https://www.cesu.urssaf.fr/info/accueil/gerer-la-relation-de-travail/les-absences-et-jours-feries/que-faut-il-faire-en-cas-daccide.html"
      },
      {
        "label": "ameli.fr – accident du travail ou de trajet : les démarches",
        "url": "https://www.ameli.fr/entreprise/vos-salaries/accident-travail-trajet/demarches"
      },
      {
        "label": "Urssaf – gérer les absences de votre salarié",
        "url": "https://www.urssaf.fr/accueil/particulier/particulier-employeur/gerer-les-absences/absences-salaries-domicile.html"
      },
      {
        "label": "Pajemploi – les arrêts de travail",
        "url": "https://www.pajemploi.urssaf.fr/pajewebinfo/cms/sites/pajewebinfo/accueil/assistante-maternelle-agreee/jexerce-mon-activite/les-arrets-de-travail.html"
      },
      {
        "label": "IRCEM – délai de carence : 3 ou 7 jours ?",
        "url": "https://www.ircem.com/actualites/documents/delai-de-carence-en-cas-de-maladie-3-ou-7-jours-demelons-le-vrai-du-faux/"
      },
      {
        "label": "Service-Public – accident du travail : démarches",
        "url": "https://www.service-public.gouv.fr/particuliers/vosdroits/F171"
      },
      {
        "label": "Code du travail numérique – arrêt maladie et indemnisation complémentaire (IDCC 3239), page consultée",
        "url": "https://code.travail.gouv.fr/contribution/3239-en-cas-darret-maladie-du-salarie-lemployeur-doit-il-assurer-le-maintien-de-salaire"
      }
    ],
    "confidence": "verified",
    "textes": [
      {
        "label": "Code de la sécurité sociale, dispositions sur les accidents du travail et les maladies professionnelles"
      },
      {
        "label": "Convention IDCC 3239 – socle commun, art. 49 (absences du salarié) et annexe 3 (prévoyance)"
      }
    ]
  },
  {
    "id": "contrat-7",
    "category": "contrat",
    "question": "Pourquoi est-il important d'être déclaré ?",
    "answer": "Être déclaré (Cesu ou Pajemploi) est une **obligation de l'employeur**. Ne pas déclarer un salarié, ou déclarer moins d'heures que celles réellement faites, s'appelle du **travail dissimulé**.\n\n**Ce que la déclaration vous apporte** :\n- un bulletin de salaire et la preuve de votre emploi ;\n- vos droits à l'assurance maladie, maternité, **accident du travail** ;\n- vos droits au **chômage** et à la **retraite** ;\n- la prévoyance IRCEM, la formation, la médecine du travail ;\n- l'application de la convention collective (salaire minimum, congés, préavis, indemnités).\n\n**Si vous n'êtes pas déclaré** : vous restez un salarié et vous gardez vos droits, mais il faut prouver le travail (messages, virements, témoins).\n\n**La loi prévoit aussi** qu'à la fin de la relation de travail, le salarié dont l'emploi a été dissimulé a droit à une **indemnité forfaitaire de 6 mois de salaire** (Code du travail, article L8223-1), en plus des autres indemnités. Il faut saisir le conseil de prud'hommes.\n\nVérifiez dans votre espace Cesu ou Pajemploi que toutes vos heures sont déclarées.",
    "keywords": [
      "travail dissimulé",
      "travail au noir",
      "déclaration",
      "non déclaré",
      "droits",
      "6 mois"
    ],
    "sources": [
      {
        "label": "Légifrance – Code du travail, article L8223-1",
        "url": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000029236635"
      },
      {
        "label": "Ministère du Travail – les droits du salarié victime de travail illégal",
        "url": "https://travail-emploi.gouv.fr/les-droits-du-salarie-victime-de-travail-illegal"
      },
      {
        "label": "Urssaf – déclarer la rémunération d'un salarié à domicile",
        "url": "https://www.urssaf.fr/accueil/particulier/particulier-employeur/declarer-votre-salarie/declarer-remuneration-salarie.html"
      },
      {
        "label": "Code du travail numérique – article L8223-1 du Code du travail (texte intégral)",
        "url": "https://code.travail.gouv.fr/code-du-travail/l8223-1"
      },
      {
        "label": "Code du travail numérique – article L8221-5 du Code du travail (texte intégral)",
        "url": "https://code.travail.gouv.fr/code-du-travail/l8221-5"
      }
    ],
    "confidence": "verified",
    "textes": [
      {
        "label": "Code du travail, art. L8221-5 et L8223-1 (travail dissimulé, indemnité forfaitaire de 6 mois)",
        "url": "https://code.travail.gouv.fr/code-du-travail/l8223-1"
      },
      {
        "label": "Code du travail, art. L1271-1 à L1271-8, dont L1271-5 (chèque emploi-service universel)",
        "url": "https://code.travail.gouv.fr/code-du-travail/l1271-5"
      }
    ]
  },
  {
    "id": "remun-9",
    "category": "remuneration",
    "question": "Quelles aides touche mon employeur (crédit d'impôt, CMG) ?",
    "answer": "Ces aides ne changent rien à votre salaire, mais elles expliquent pourquoi vous déclarer est aussi dans l'intérêt de l'employeur.\n\n**Crédit d'impôt pour l'emploi d'un salarié à domicile** (salarié du particulier employeur) :\n- **50 %** des dépenses (salaire net + cotisations) ;\n- dans la limite de **12 000 € de dépenses par an** (soit 6 000 € d'avantage), plafond majoré dans certaines situations (15 000 € la première année d'emploi direct) ;\n- l'**avance immédiate** permet à l'employeur de ne payer que le reste à charge.\n\n**Complément de libre choix du mode de garde (CMG)** : aide de la CAF ou de la MSA aux parents qui emploient un **assistant maternel** ou une garde d'enfants à domicile. Elle est versée via **Pajemploi** et prend en charge une partie du coût de la garde.\n\n**Ce qu'il faut retenir** :\n- sans déclaration, l'employeur perd ces aides ;\n- le CMG suppose que l'assistant maternel soit agréé ;\n- ces aides ne peuvent pas justifier un salaire inférieur au minimum conventionnel.",
    "keywords": [
      "crédit d'impôt",
      "CMG",
      "avance immédiate",
      "aides",
      "employeur",
      "CAF"
    ],
    "sources": [
      {
        "label": "Urssaf – bénéficier d'un avantage fiscal (crédit d'impôt)",
        "url": "https://www.urssaf.fr/accueil/particulier/particulier-employeur/avantage-fiscal-credit-impot.html"
      },
      {
        "label": "impots.gouv.fr – crédit d'impôt pour l'emploi d'un salarié à domicile",
        "url": "https://www.impots.gouv.fr/particulier/questions/comment-beneficier-du-credit-dimpot-pour-lemploi-dun-salarie-domicile"
      },
      {
        "label": "Urssaf – évolution du complément de libre choix du mode de garde (CMG)",
        "url": "https://www.urssaf.fr/accueil/actualites/evolution-cmg-ce-qui-va-changer.html"
      },
      {
        "label": "Service-Public – crédit d'impôt pour l'emploi d'un salarié à domicile (vérifié le 15 avril 2026)",
        "url": "https://www.service-public.gouv.fr/particuliers/vosdroits/F12"
      }
    ],
    "confidence": "partly",
    "textes": [
      {
        "label": "Code général des impôts, crédit d'impôt pour l'emploi d'un salarié à domicile"
      },
      {
        "label": "Code de la sécurité sociale, dispositions sur le complément de libre choix du mode de garde (CMG)"
      }
    ]
  }
];

export function searchQuestions(query: string): Question[] {
  const normalizedQuery = query.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const queryWords = normalizedQuery.split(/\s+/).filter(word => word.length > 2);

  if (queryWords.length === 0) return questions;

  return questions.filter(q => {
    const questionText = q.question.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    const answerText = q.answer.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    const keywordsText = q.keywords.join(" ").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

    return queryWords.some(word =>
      questionText.includes(word) ||
      answerText.includes(word) ||
      keywordsText.includes(word)
    );
  }).sort((a, b) => {
    // Prioritize questions that match in the question text
    const aQuestionMatch = queryWords.filter(word =>
      a.question.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").includes(word)
    ).length;
    const bQuestionMatch = queryWords.filter(word =>
      b.question.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").includes(word)
    ).length;

    return bQuestionMatch - aQuestionMatch;
  });
}

export function getQuestionsByCategory(categoryId: string): Question[] {
  return questions.filter(q => q.category === categoryId);
}

export function getQuestionById(id: string): Question | undefined {
  return questions.find(q => q.id === id);
}
