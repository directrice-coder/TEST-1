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
    "label": "Convention collective de la branche du secteur des particuliers employeurs et de l'emploi à domicile du 15 mars 2021 (IDCC 3239), étendue par arrêté du 6 octobre 2021",
    "description": "Texte de base de la branche : socle commun, socle assistant maternel, socle salarié du particulier employeur ; fixe l'essentiel des règles (essai, durée du travail, congés, préavis, indemnités).",
    "url": "https://www.legifrance.gouv.fr/conv_coll/id/KALICONT000044594539?origin=list"
  },
  {
    "label": "Convention IDCC 3239 – annexe 5 (salaires minima des assistants maternels), avenant n° 10 du 5 février 2026",
    "description": "Fixe le salaire horaire minimum des assistants maternels (4,20 € brut depuis le 1er juin 2026).",
    "url": "https://www.legifrance.gouv.fr/conv_coll/article/KALIARTI000054254156"
  },
  {
    "label": "Convention IDCC 3239 – annexe 6 (salaires minima des salariés du particulier employeur), avenant n° 11 du 22 mai 2026, étendu par arrêté du 29 septembre 2026",
    "description": "Fixe la grille de salaires minima par niveau des salariés du particulier employeur (niveau I : 12,68 € brut depuis le 1er novembre 2026)."
  },
  {
    "label": "Accord de classification du 21 mars 2014 (grille des emplois-repères), repris en annexe de la convention",
    "description": "Classe les emplois des salariés du particulier employeur en 21 emplois-repères sur 12 niveaux."
  },
  {
    "label": "Convention IDCC 3239 – régime de prévoyance de la branche (dont avenant n° 9 du 9 septembre 2025 relatif au régime de prévoyance)",
    "description": "Organise la prévoyance obligatoire gérée par l'IRCEM (arrêt de travail, invalidité) et ses cotisations."
  },
  {
    "label": "Convention IDCC 3239 – avenant n° 10 du 9 septembre 2025 relatif à l'inaptitude des salariés (art. 119.5 du socle assistant maternel)",
    "description": "Fixe la procédure de rupture du contrat en cas d'inaptitude constatée par le médecin du travail (applicable depuis le 1er mai 2026 selon la Fepem).",
    "url": "https://www.legifrance.gouv.fr/conv_coll/article/KALIARTI000053049961"
  },
  {
    "label": "Convention IDCC 3239 – dispositions sur l'indemnité conventionnelle de départ volontaire à la retraite",
    "description": "Crée l'indemnité de départ volontaire à la retraite versée par l'IRCEM."
  },
  {
    "label": "Accord-cadre interbranche du 17 novembre 2020 relatif à la mise en œuvre d'une politique de professionnalisation (formation, APNI)",
    "description": "Organise la formation professionnelle du secteur et son financement par l'APNI (58 heures par an).",
    "url": "https://www.legifrance.gouv.fr/conv_coll/id/KALITEXT000043710289/?idConteneur=KALICONT000043827907"
  },
  {
    "label": "Dispositions de la branche sur la santé au travail (SPSTN, mandat donné à l'APNI)",
    "description": "Organisent le suivi de santé au travail des salariés du secteur par le SPSTN depuis 2025."
  },
  {
    "label": "Code du travail, art. L7221-1 et L7221-2 (dispositions applicables aux salariés du particulier employeur)",
    "description": "Définissent le salarié du particulier employeur et listent les parties du Code du travail qui lui sont applicables (1er mai, congés payés, événements familiaux, surveillance médicale).",
    "url": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000033020998"
  },
  {
    "label": "Code du travail, art. L3141-1 à L3141-33 (congés payés)",
    "description": "Règles légales des congés payés (2,5 jours ouvrables par mois, période de prise, indemnité).",
    "url": "https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006072050/LEGISCTA000006178009/"
  },
  {
    "label": "Loi du 22 avril 2024 (acquisition de congés payés pendant un arrêt maladie)",
    "description": "Fait acquérir des congés payés pendant un arrêt maladie (2 jours ouvrables par mois, 24 jours au plus pour la maladie non professionnelle)."
  },
  {
    "label": "Code du travail, art. L3142-1 à L3142-27, dont L3142-4 (congés pour événements familiaux)",
    "description": "Fixent les durées minimales des congés pour mariage, naissance, décès, annonce d'un handicap."
  },
  {
    "label": "Loi n° 2026-492 du 12 juin 2026 (congé pour l'annonce du handicap ou d'une pathologie de l'enfant porté à 10 jours)",
    "description": "Porte de 5 à 10 jours le congé pour l'annonce d'un handicap, d'une pathologie chronique ou d'un cancer de l'enfant."
  },
  {
    "label": "Code du travail, art. L3133-4 à L3133-6 (1er mai)",
    "description": "Prévoient que le 1er mai est chômé et payé, et payé double s'il est travaillé."
  },
  {
    "label": "Code du travail, art. L2251-1 et L2254-1 (dispositions plus favorables de la convention et du contrat)",
    "description": "Permettent à la convention et au contrat de prévoir des règles plus favorables que la loi."
  },
  {
    "label": "Code du travail, art. R1234-1, R1234-2 et R1234-4 (calcul de l'indemnité légale de licenciement)",
    "description": "Formule légale de l'indemnité de licenciement (1/4 puis 1/3 de mois par année), reprise pour le salarié du particulier employeur."
  },
  {
    "label": "Code du travail, art. L8223-1 (indemnité forfaitaire en cas de travail dissimulé)",
    "description": "Accorde 6 mois de salaire au salarié dont l'emploi a été dissimulé, à la fin de la relation de travail.",
    "url": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000029236635"
  },
  {
    "label": "Code de l'action sociale et des familles, art. L421-1 et suivants (agrément) et L423-1 et suivants (assistants maternels employés par des particuliers)",
    "description": "Loi propre aux assistants maternels : agrément, formation, contrat, rémunération, repos, rupture.",
    "url": "https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006074069/LEGISCTA000006142855/"
  },
  {
    "label": "Code de l'action sociale et des familles, art. L423-2 (dispositions du Code du travail applicables aux assistants maternels)",
    "description": "Liste les règles du Code du travail applicables aux assistants maternels (paiement du salaire, congés payés, formation continue, prud'hommes).",
    "url": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000047293307"
  },
  {
    "label": "Code de l'action sociale et des familles, art. L421-4 (nombre d'enfants accueillis)",
    "description": "Plafonne le nombre d'enfants accueillis simultanément par un assistant maternel."
  },
  {
    "label": "Code de l'action sociale et des familles, art. L423-19 et D423-9 (rémunération minimale : 0,281 Smic par heure et par enfant)",
    "description": "Fixent le plancher légal de rémunération de l'assistant maternel (0,281 Smic par heure et par enfant), inférieur au minimum conventionnel.",
    "url": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000018261010"
  },
  {
    "label": "Code de l'action sociale et des familles, art. D423-7 et D423-8 (indemnités d'entretien et de repas)",
    "description": "Fixent le plancher légal de l'indemnité d'entretien (85 % du minimum garanti pour 9 heures) et le principe de l'indemnité de repas.",
    "url": "https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006074069/LEGISCTA000018256011/"
  },
  {
    "label": "Code de l'action sociale et des familles, art. L423-21 et suivants (repos quotidien et hebdomadaire, maximum de 48 heures en moyenne sur 4 mois)",
    "description": "Fixent les repos de l'assistant maternel et la durée maximale de 48 heures par semaine en moyenne sur 4 mois.",
    "url": "https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006074069/LEGISCTA000006174412/"
  },
  {
    "label": "Code de l'action sociale et des familles, art. L423-24 et L423-25 (retrait de l'enfant, notification, préavis, agrément suspendu ou retiré)",
    "description": "Encadrent le retrait de l'enfant : lettre recommandée, préavis légal, cas de l'agrément suspendu ou retiré.",
    "url": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006798052"
  },
  {
    "label": "Code de l'action sociale et des familles, dispositions sur l'agrément et la formation obligatoire ; décret n° 2018-903 du 23 octobre 2018",
    "description": "Fixent les conditions de l'agrément et la formation obligatoire de 120 heures (80 + 40)."
  },
  {
    "label": "Code de la sécurité sociale, dispositions sur les indemnités journalières (maladie, maternité, paternité)",
    "description": "Fixent les indemnités journalières versées par l'Assurance maladie en cas de maladie, maternité ou paternité."
  },
  {
    "label": "Code de la sécurité sociale, dispositions sur les accidents du travail et les maladies professionnelles",
    "description": "Organisent la déclaration et l'indemnisation des accidents du travail et de trajet."
  },
  {
    "label": "Code du travail, dispositions sur la maternité, la paternité, l'adoption et le congé supplémentaire de naissance (2026)",
    "description": "Fixent les congés de maternité, de paternité, d'adoption et le congé supplémentaire de naissance créé au 1er juillet 2026."
  },
  {
    "label": "Code du travail, dispositions sur le compte personnel de formation ; décret n° 2026-234 du 30 mars 2026 (participation obligatoire)",
    "description": "Fixent les droits au CPF et la participation obligatoire de 150 € depuis avril 2026."
  },
  {
    "label": "Textes réglementaires fixant le Smic et le minimum garanti (revalorisations de 2026)",
    "description": "Fixent le Smic (12,51 € brut de l'heure) et le minimum garanti (4,39 €) au 1er décembre 2026, bases de plusieurs minimums."
  },
  {
    "label": "Code général des impôts, crédit d'impôt pour l'emploi d'un salarié à domicile",
    "description": "Crédit d'impôt de 50 % pour l'employeur d'un salarié à domicile."
  },
  {
    "label": "Code de la sécurité sociale, dispositions sur le complément de libre choix du mode de garde (CMG)",
    "description": "Aide de la CAF ou de la MSA aux parents employeurs d'un assistant maternel ou d'une garde d'enfants."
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
        "label": "Convention collective de la branche du secteur des particuliers employeurs et de l'emploi à domicile du 15 mars 2021 (IDCC 3239), étendue par arrêté du 6 octobre 2021",
        "url": "https://www.legifrance.gouv.fr/conv_coll/id/KALICONT000044594539?origin=list"
      },
      {
        "label": "Code du travail, art. L7221-1 et L7221-2 (dispositions applicables aux salariés du particulier employeur)",
        "url": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000033020998"
      },
      {
        "label": "Code de l'action sociale et des familles, art. L421-1 et suivants (agrément) et L423-1 et suivants (assistants maternels employés par des particuliers)",
        "url": "https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006074069/LEGISCTA000006142855/"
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
        "label": "Convention collective de la branche du secteur des particuliers employeurs et de l'emploi à domicile du 15 mars 2021 (IDCC 3239), étendue par arrêté du 6 octobre 2021",
        "url": "https://www.legifrance.gouv.fr/conv_coll/id/KALICONT000044594539?origin=list"
      },
      {
        "label": "Code du travail, art. L7221-1 et L7221-2 (dispositions applicables aux salariés du particulier employeur)",
        "url": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000033020998"
      },
      {
        "label": "Code de l'action sociale et des familles, art. L421-1 et suivants (agrément) et L423-1 et suivants (assistants maternels employés par des particuliers)",
        "url": "https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006074069/LEGISCTA000006142855/"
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
        "label": "Convention collective de la branche du secteur des particuliers employeurs et de l'emploi à domicile du 15 mars 2021 (IDCC 3239), étendue par arrêté du 6 octobre 2021",
        "url": "https://www.legifrance.gouv.fr/conv_coll/id/KALICONT000044594539?origin=list"
      }
    ]
  },
  {
    "id": "contrat-1",
    "category": "contrat",
    "question": "Le contrat de travail écrit est-il obligatoire et que doit-il contenir ?",
    "answer": "**Oui, en pratique il faut toujours un contrat écrit**, signé en deux exemplaires, un pour chacun.\n\n- **Assistant maternel** : un contrat écrit **par enfant** accueilli.\n- **Salarié du particulier employeur** : contrat écrit. Seule exception, avec le Cesu : un travail occasionnel qui ne dépasse pas 3 heures par semaine sur 4 semaines consécutives au plus. Même dans ce cas, l'écrit reste conseillé.\n\n**Mentions principales** : identité des deux parties, date d'embauche, emploi occupé, lieu de travail, durée et horaires de travail, salaire, période d'essai éventuelle, congés payés. Pour l'assistant maternel s'ajoutent l'agrément, l'assurance, les indemnités d'entretien et de repas.\n\nToute modification se fait par un **avenant** daté et signé. L'Urssaf (Cesu et Pajemploi) propose des modèles de contrat gratuits.",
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
      }
    ],
    "confidence": "verified",
    "textes": [
      {
        "label": "Convention collective IDCC 3239 – socle commun",
        "url": "https://www.legifrance.gouv.fr/conv_coll/id/KALICONT000044594539?origin=list"
      },
      {
        "label": "Convention collective IDCC 3239 – socle spécifique « assistant maternel »",
        "url": "https://www.legifrance.gouv.fr/conv_coll/id/KALICONT000044594539?origin=list"
      },
      {
        "label": "Convention collective IDCC 3239 – socle spécifique « salarié du particulier employeur »",
        "url": "https://www.legifrance.gouv.fr/conv_coll/id/KALICONT000044594539?origin=list"
      },
      {
        "label": "Code du travail, dispositions sur le chèque emploi-service universel (Cesu)"
      },
      {
        "label": "Code de l'action sociale et des familles, art. L421-1 et suivants (agrément) et L423-1 et suivants (assistants maternels employés par des particuliers)",
        "url": "https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006074069/LEGISCTA000006142855/"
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
      }
    ],
    "confidence": "verified",
    "textes": [
      {
        "label": "Convention collective IDCC 3239 – socle spécifique « assistant maternel »",
        "url": "https://www.legifrance.gouv.fr/conv_coll/id/KALICONT000044594539?origin=list"
      },
      {
        "label": "Convention collective IDCC 3239 – socle spécifique « salarié du particulier employeur »",
        "url": "https://www.legifrance.gouv.fr/conv_coll/id/KALICONT000044594539?origin=list"
      }
    ]
  },
  {
    "id": "contrat-3",
    "category": "contrat",
    "question": "Peut-on avoir un CDD chez un particulier employeur ?",
    "answer": "Oui, mais le **CDI reste la règle**. Le CDD n'est possible que dans les cas prévus par la loi. Chez un particulier employeur, le cas le plus courant est le **remplacement d'un salarié absent** (maladie, congé maternité, congés payés…).\n\n**Ce qu'il faut savoir** :\n- le CDD est **obligatoirement écrit** et indique le motif précis ;\n- il doit vous être remis dans les **2 jours ouvrables** suivant l'embauche ;\n- à la fin, vous touchez en principe une **indemnité de fin de contrat (prime de précarité) de 10 %** de la rémunération brute totale ;\n- cette prime n'est pas due si le contrat se poursuit en CDI, si vous refusez un CDI proposé, si vous rompez le CDD avant son terme, ou en cas de faute grave.\n\nLes autres motifs de CDD sont rares dans ce secteur : faites vérifier le motif avant de signer.",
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
      }
    ],
    "confidence": "partly",
    "textes": [
      {
        "label": "Code du travail, dispositions sur le contrat à durée déterminée"
      },
      {
        "label": "Convention collective IDCC 3239 – socle commun",
        "url": "https://www.legifrance.gouv.fr/conv_coll/id/KALICONT000044594539?origin=list"
      }
    ]
  },
  {
    "id": "remun-1",
    "category": "remuneration",
    "question": "Quel est le salaire minimum en ce moment ?",
    "answer": "Il y a deux grilles différentes.\n\n**Salarié du particulier employeur** : le minimum dépend de votre **niveau de classification** (12 niveaux).\n- Niveau I : **12,68 € brut de l'heure** depuis le **1er novembre 2026** (12,61 € avant).\n- Pour les assistants parentaux (garde d'enfants), l'Urssaf indique un minimum de 12,97 € brut depuis la même date.\n- **+4 %** si vous avez une certification professionnelle de la branche.\n\n**Assistant maternel** : **4,20 € brut** par heure et par enfant (environ 3,28 € net) depuis le **1er juin 2026** ; **4,37 € brut** avec le titre professionnel. Ce minimum n'a pas changé au 1er novembre 2026. La loi (Code de l'action sociale et des familles) fixe un plancher plus bas, 0,281 fois le Smic horaire : c'est le minimum de la convention, plus favorable, qui s'applique.\n\nPour comparaison, le Smic horaire est de **12,51 € brut** depuis le 1er décembre 2026.\n\nCes montants changent souvent : vérifiez sur les sites Urssaf, Cesu ou Pajemploi.",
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
      }
    ],
    "confidence": "verified",
    "textes": [
      {
        "label": "Convention IDCC 3239 – annexe 5 (salaires minima des assistants maternels), avenant n° 10 du 5 février 2026",
        "url": "https://www.legifrance.gouv.fr/conv_coll/article/KALIARTI000054254156"
      },
      {
        "label": "Convention IDCC 3239 – annexe 6 (salaires minima des salariés du particulier employeur), avenant n° 11 du 22 mai 2026, étendu par arrêté du 29 septembre 2026"
      },
      {
        "label": "Code de l'action sociale et des familles, art. L423-19 et D423-9 (rémunération minimale : 0,281 Smic par heure et par enfant)",
        "url": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000018261010"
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
    "answer": "**Assistant maternel** :\n- **Indemnité d'entretien** (obligatoire) : au moins 90 % du minimum garanti pour 9 heures d'accueil, soit **3,96 € par jour et par enfant** depuis le 1er décembre 2026 (3,92 € entre juin et novembre 2026). Elle ne peut jamais être inférieure à 2,65 € par journée d'accueil. Le Code de l'action sociale et des familles prévoit 85 % ; la convention, plus favorable, retient 90 %.\n- **Indemnité de repas** : due si c'est vous qui fournissez le repas. Son montant est **libre**, fixé d'un commun accord dans le contrat.\n- **Indemnité kilométrique** : si vous transportez l'enfant avec votre voiture.\n\n**Salarié du particulier employeur** :\n- indemnité kilométrique si vous utilisez votre véhicule pour le travail ;\n- si l'employeur vous fournit un repas ou un logement, il peut déduire du salaire net une somme fixée par la convention. Derniers montants publiés par l'Urssaf : 4,70 € par repas et 71 € pour le logement (novembre 2024) ; vérifiez les montants actuels.\n\nCes indemnités ne sont pas du salaire et ne comptent pas pour vérifier le salaire minimum.",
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
      }
    ],
    "confidence": "partly",
    "textes": [
      {
        "label": "Convention collective IDCC 3239 – socle spécifique « assistant maternel »",
        "url": "https://www.legifrance.gouv.fr/conv_coll/id/KALICONT000044594539?origin=list"
      },
      {
        "label": "Convention collective IDCC 3239 – socle spécifique « salarié du particulier employeur »",
        "url": "https://www.legifrance.gouv.fr/conv_coll/id/KALICONT000044594539?origin=list"
      },
      {
        "label": "Code de l'action sociale et des familles, art. D423-7 et D423-8 (indemnités d'entretien et de repas)",
        "url": "https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006074069/LEGISCTA000018256011/"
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
      }
    ],
    "confidence": "verified",
    "textes": [
      {
        "label": "Convention collective IDCC 3239 – socle spécifique « assistant maternel »",
        "url": "https://www.legifrance.gouv.fr/conv_coll/id/KALICONT000044594539?origin=list"
      },
      {
        "label": "Convention collective IDCC 3239 – socle spécifique « salarié du particulier employeur »",
        "url": "https://www.legifrance.gouv.fr/conv_coll/id/KALICONT000044594539?origin=list"
      }
    ]
  },
  {
    "id": "temps-1",
    "category": "temps-travail",
    "question": "Quelle est la durée du travail ?",
    "answer": "**Salarié du particulier employeur** :\n- durée conventionnelle : **40 heures par semaine** pour un temps plein (soit 174 heures par mois) ;\n- maximum : **48 heures en moyenne** sur 12 semaines consécutives, sans dépasser **50 heures** sur une même semaine.\n\n**Assistant maternel** :\n- durée conventionnelle d'accueil : **45 heures par semaine** ;\n- maximum : **48 heures par semaine**, calculées en moyenne sur 4 mois ;\n- **repos quotidien de 11 heures** consécutives ; l'amplitude de la journée ne peut donc pas dépasser 13 heures ;\n- **repos hebdomadaire** d'au moins 24 heures, auquel s'ajoute le repos quotidien (35 heures au total).\n\nSi vous avez plusieurs employeurs, ces limites s'apprécient **tous emplois confondus** : c'est à vous de veiller à ne pas les dépasser.\n\nLes règles sur les maximums étant présentées différemment selon les sites, vérifiez le texte de la convention en cas de litige.",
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
      }
    ],
    "confidence": "partly",
    "textes": [
      {
        "label": "Convention collective IDCC 3239 – socle spécifique « salarié du particulier employeur »",
        "url": "https://www.legifrance.gouv.fr/conv_coll/id/KALICONT000044594539?origin=list"
      },
      {
        "label": "Convention collective IDCC 3239 – socle spécifique « assistant maternel »",
        "url": "https://www.legifrance.gouv.fr/conv_coll/id/KALICONT000044594539?origin=list"
      },
      {
        "label": "Code de l'action sociale et des familles, art. L423-21 et suivants (repos quotidien et hebdomadaire, maximum de 48 heures en moyenne sur 4 mois)",
        "url": "https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006074069/LEGISCTA000006174412/"
      }
    ]
  },
  {
    "id": "temps-2",
    "category": "temps-travail",
    "question": "Comment sont payées les heures supplémentaires ?",
    "answer": "**Salarié du particulier employeur** : les heures supplémentaires sont celles travaillées **au-delà de 40 heures** par semaine.\n- **+25 %** pour les 8 premières heures (de la 41e à la 48e) ;\n- **+50 %** au-delà.\n\nElles sont payées ou récupérées en repos, avec la même majoration.\n\n**Assistant maternel** : le vocabulaire est différent.\n- **Heures complémentaires** : heures faites en plus de l'horaire du contrat, jusqu'à 45 heures par semaine. Elles sont payées au taux normal, sauf si le contrat prévoit une majoration.\n- **Heures majorées** : au-delà de **45 heures** par semaine. Le taux de majoration est négocié et écrit dans le contrat ; il ne peut pas être inférieur à **10 %**.\n\nDans tous les cas, ces heures doivent apparaître sur la déclaration Cesu ou Pajemploi et sur votre bulletin de salaire.",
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
      }
    ],
    "confidence": "verified",
    "textes": [
      {
        "label": "Convention collective IDCC 3239 – socle spécifique « salarié du particulier employeur »",
        "url": "https://www.legifrance.gouv.fr/conv_coll/id/KALICONT000044594539?origin=list"
      },
      {
        "label": "Convention collective IDCC 3239 – socle spécifique « assistant maternel »",
        "url": "https://www.legifrance.gouv.fr/conv_coll/id/KALICONT000044594539?origin=list"
      }
    ]
  },
  {
    "id": "temps-3",
    "category": "temps-travail",
    "question": "Qu'est-ce que la présence responsable et la présence de nuit ?",
    "answer": "Ces notions concernent uniquement le **salarié du particulier employeur** (pas l'assistant maternel).\n\n**Présence responsable** (le jour) : vous pouvez utiliser le temps pour vous, tout en restant prêt à intervenir. Exemple : un enfant fait la sieste, une personne âgée se repose.\n- 1 heure de présence responsable = **2/3 d'une heure** de travail effectif.\n\n**Présence de nuit** : vous dormez sur place et pouvez intervenir si besoin.\n- elle se situe entre **20 h et 6 h 30** et ne dépasse pas **12 heures** consécutives ;\n- elle est payée par une **indemnité forfaitaire** d'au moins **1/4 du salaire** prévu pour la même durée de travail effectif ; l'indemnité augmente si vous intervenez plusieurs fois ;\n- si vous intervenez **au moins 4 fois toutes les nuits**, toutes les heures deviennent du travail effectif ;\n- pas plus de **5 nuits consécutives**, sauf exceptions encadrées.",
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
      }
    ],
    "confidence": "verified",
    "textes": [
      {
        "label": "Convention collective IDCC 3239 – socle spécifique « salarié du particulier employeur »",
        "url": "https://www.legifrance.gouv.fr/conv_coll/id/KALICONT000044594539?origin=list"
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
      }
    ],
    "confidence": "verified",
    "textes": [
      {
        "label": "Convention collective IDCC 3239 – socle commun",
        "url": "https://www.legifrance.gouv.fr/conv_coll/id/KALICONT000044594539?origin=list"
      },
      {
        "label": "Code du travail, art. L3141-1 à L3141-33 (congés payés)",
        "url": "https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006072050/LEGISCTA000006178009/"
      },
      {
        "label": "Code du travail, art. L7221-1 et L7221-2 (dispositions applicables aux salariés du particulier employeur)",
        "url": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000033020998"
      },
      {
        "label": "Code de l'action sociale et des familles, art. L423-2 (dispositions du Code du travail applicables aux assistants maternels)",
        "url": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000047293307"
      },
      {
        "label": "Loi du 22 avril 2024 (acquisition de congés payés pendant un arrêt maladie)"
      }
    ]
  },
  {
    "id": "conges-2",
    "category": "conges",
    "question": "Quelles sont les règles pour les jours fériés ?",
    "answer": "Les règles sont les mêmes pour le salarié du particulier employeur et l'assistant maternel.\n\n**Le 1er mai** :\n- c'est le seul jour férié **obligatoirement chômé et payé** s'il tombe un jour où vous travaillez d'habitude ;\n- s'il est travaillé, votre rémunération est **doublée**.\n\n**Les autres jours fériés** (1er janvier, lundi de Pâques, 8 mai, Ascension, lundi de Pentecôte, 14 juillet, 15 août, 1er novembre, 11 novembre, 25 décembre) :\n- l'employeur décide s'ils sont travaillés ou non ; les jours fériés travaillés doivent être **prévus au contrat** ;\n- **non travaillé** : votre salaire est maintenu si ce jour est habituellement travaillé et si vous avez travaillé le dernier jour prévu avant et le premier jour prévu après (sauf absence autorisée) ;\n- **travaillé** : les heures sont majorées de **10 %**.\n\nUn jour férié qui tombe un jour où vous ne travaillez jamais n'est ni payé ni récupéré.",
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
      }
    ],
    "confidence": "verified",
    "textes": [
      {
        "label": "Convention collective IDCC 3239 – socle commun",
        "url": "https://www.legifrance.gouv.fr/conv_coll/id/KALICONT000044594539?origin=list"
      },
      {
        "label": "Code du travail, art. L3133-4 à L3133-6 (1er mai)"
      },
      {
        "label": "Code du travail, art. L7221-1 et L7221-2 (dispositions applicables aux salariés du particulier employeur)",
        "url": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000033020998"
      }
    ]
  },
  {
    "id": "conges-3",
    "category": "conges",
    "question": "Quels congés pour événements familiaux ?",
    "answer": "Ce sont des jours d'absence **payés**, sans condition d'ancienneté, à prendre au moment de l'événement, sur justificatif. Ils ne sont pas retirés des congés payés.\n\n- **Mariage ou Pacs** du salarié : 4 jours\n- **Mariage d'un enfant** : 1 jour\n- **Naissance ou adoption** : 3 jours\n- **Décès d'un enfant** : 12 jours ; 14 jours si l'enfant avait moins de 25 ans ou était lui-même parent. S'ajoute un congé de deuil de 8 jours pour un enfant de moins de 25 ans\n- **Décès du conjoint, partenaire de Pacs ou concubin** : 3 jours\n- **Décès du père, de la mère, d'un beau-parent, d'un frère ou d'une sœur** : 3 jours\n- **Décès d'un grand-parent** : 1 jour (prévu par la convention)\n- **Annonce d'un handicap, d'une maladie chronique ou d'un cancer chez un enfant** : **10 jours** depuis la loi du 12 juin 2026 (5 jours auparavant)",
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
      }
    ],
    "confidence": "verified",
    "textes": [
      {
        "label": "Convention collective IDCC 3239 – socle commun",
        "url": "https://www.legifrance.gouv.fr/conv_coll/id/KALICONT000044594539?origin=list"
      },
      {
        "label": "Code du travail, art. L3142-1 à L3142-27, dont L3142-4 (congés pour événements familiaux)"
      },
      {
        "label": "Loi n° 2026-492 du 12 juin 2026 (congé pour l'annonce du handicap ou d'une pathologie de l'enfant porté à 10 jours)"
      }
    ]
  },
  {
    "id": "rupture-1",
    "category": "rupture",
    "question": "Quelle est la durée du préavis ?",
    "answer": "**Salarié du particulier employeur**\n\nDémission :\n- moins de 6 mois d'ancienneté : 1 semaine\n- de 6 mois à moins de 2 ans : 2 semaines\n- 2 ans et plus : 1 mois\n\nLicenciement (sauf faute grave ou lourde) :\n- moins de 6 mois : 1 semaine\n- de 6 mois à moins de 2 ans : 1 mois\n- 2 ans et plus : 2 mois\n\n**Assistant maternel** — mêmes durées pour la démission et pour le retrait de l'enfant par les parents :\n- enfant accueilli depuis moins de 3 mois : **8 jours calendaires**\n- de 3 mois à moins de 1 an : **15 jours calendaires**\n- 1 an et plus : **1 mois**\n\nLe préavis commence à la **première présentation** de la lettre recommandée (ou à sa remise en main propre). Si l'employeur vous dispense de le faire, il doit quand même vous le payer.\n\nPour l'assistant maternel, la loi (Code de l'action sociale et des familles) prévoit un préavis à partir de 3 mois d'accueil ; la convention ajoute les 8 jours avant 3 mois.",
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
      }
    ],
    "confidence": "verified",
    "textes": [
      {
        "label": "Convention collective IDCC 3239 – socle spécifique « salarié du particulier employeur »",
        "url": "https://www.legifrance.gouv.fr/conv_coll/id/KALICONT000044594539?origin=list"
      },
      {
        "label": "Convention collective IDCC 3239 – socle spécifique « assistant maternel »",
        "url": "https://www.legifrance.gouv.fr/conv_coll/id/KALICONT000044594539?origin=list"
      },
      {
        "label": "Code de l'action sociale et des familles, art. L423-24 et L423-25 (retrait de l'enfant, notification, préavis, agrément suspendu ou retiré)",
        "url": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006798052"
      }
    ]
  },
  {
    "id": "rupture-2",
    "category": "rupture",
    "question": "Comment est calculée l'indemnité de licenciement d'un salarié du particulier employeur ?",
    "answer": "Cette réponse concerne le **salarié du particulier employeur** (pour l'assistant maternel, voir l'indemnité de rupture).\n\n**Condition** : au moins **8 mois d'ancienneté** chez le même employeur. Rien n'est dû en cas de faute grave ou lourde.\n\n**Montant minimum** :\n- **1/4 de mois de salaire brut** par année d'ancienneté, pour les 10 premières années ;\n- **1/3 de mois** par année à partir de la 11e ;\n- les années incomplètes comptent au prorata des mois.\n\n**Salaire de référence** : le plus avantageux entre la moyenne des 12 derniers mois et le tiers des 3 derniers mois.\n\n**Exemple** : 8 ans d'ancienneté, 1 500 € brut par mois → 1 500 × 1/4 × 8 = **3 000 €**.\n\n**Procédure** : convocation à un entretien préalable, puis lettre de licenciement indiquant le motif. Le décès de l'employeur ouvre droit à la même indemnité.",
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
      }
    ],
    "confidence": "verified",
    "textes": [
      {
        "label": "Convention collective IDCC 3239 – socle spécifique « salarié du particulier employeur »",
        "url": "https://www.legifrance.gouv.fr/conv_coll/id/KALICONT000044594539?origin=list"
      },
      {
        "label": "Code du travail, art. R1234-1, R1234-2 et R1234-4 (calcul de l'indemnité légale de licenciement)"
      }
    ]
  },
  {
    "id": "rupture-3",
    "category": "rupture",
    "question": "Qu'est-ce que le retrait d'enfant et l'indemnité de rupture de l'assistant maternel ?",
    "answer": "Pour un **assistant maternel**, on ne parle pas de licenciement : le parent met fin au contrat par un **retrait de l'enfant**. Il n'a pas à donner de motif.\n\n**Procédure** : lettre recommandée avec accusé de réception ou lettre remise en main propre contre décharge, puis préavis.\n\n**Indemnité de rupture** :\n- due si l'enfant est accueilli depuis au moins **9 mois** ;\n- égale à **1/80 du total des salaires bruts** perçus pendant tout le contrat (sans compter les indemnités d'entretien, de repas et kilométriques).\n\nExemple : 24 000 € de salaires bruts perçus → 24 000 ÷ 80 = **300 €**.\n\n**Elle n'est pas due** en cas de démission, de faute grave ou lourde, ni si votre agrément est suspendu, modifié ou retiré.\n\nS'ajoutent, si besoin : l'indemnité de préavis non effectué, l'indemnité de congés payés et la régularisation de salaire en année incomplète.",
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
      }
    ],
    "confidence": "verified",
    "textes": [
      {
        "label": "Convention IDCC 3239 – socle assistant maternel, art. 121.1 (indemnité de rupture)"
      },
      {
        "label": "Code de l'action sociale et des familles, art. L423-24 et L423-25 (retrait de l'enfant, notification, préavis, agrément suspendu ou retiré)",
        "url": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006798052"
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
      }
    ],
    "confidence": "verified",
    "textes": [
      {
        "label": "Accord-cadre interbranche du 17 novembre 2020 relatif à la mise en œuvre d'une politique de professionnalisation (formation, APNI)",
        "url": "https://www.legifrance.gouv.fr/conv_coll/id/KALITEXT000043710289/?idConteneur=KALICONT000043827907"
      },
      {
        "label": "Convention collective IDCC 3239 – socle commun",
        "url": "https://www.legifrance.gouv.fr/conv_coll/id/KALICONT000044594539?origin=list"
      },
      {
        "label": "Code du travail, dispositions sur le compte personnel de formation ; décret n° 2026-234 du 30 mars 2026 (participation obligatoire)"
      },
      {
        "label": "Code de l'action sociale et des familles, dispositions sur l'agrément et la formation obligatoire ; décret n° 2018-903 du 23 octobre 2018"
      }
    ]
  },
  {
    "id": "formation-2",
    "category": "formation",
    "question": "Qui paie ma formation et comment m'inscrire ?",
    "answer": "**Si vous êtes en emploi chez un particulier employeur** :\n1. choisissez une formation dans le catalogue **IPERIA** (iperia.eu) ;\n2. demandez l'accord d'un de vos employeurs (« employeur facilitateur ») ;\n3. inscrivez-vous auprès de l'organisme de formation avec le bulletin d'inscription.\n\nL'**APNI** (Association paritaire nationale interbranches) paie la formation, maintient votre salaire ou verse l'allocation de formation, et rembourse vos frais. Votre employeur n'avance pas le coût de la formation. Le montant horaire de l'allocation change régulièrement : consultez IPERIA.\n\n**Autres financements** :\n- le **CPF**, sur moncompteformation.gouv.fr, pour une formation certifiante ;\n- **France Travail** (nouveau nom de Pôle emploi) si vous êtes demandeur d'emploi ;\n- le **conseil régional** selon les régions.\n\n**À savoir** : l'AGEFOS PME, parfois encore citée, n'existe plus. Attendez toujours l'accord de prise en charge avant de commencer.",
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
        "label": "Accord-cadre interbranche du 17 novembre 2020 relatif à la mise en œuvre d'une politique de professionnalisation (formation, APNI)",
        "url": "https://www.legifrance.gouv.fr/conv_coll/id/KALITEXT000043710289/?idConteneur=KALICONT000043827907"
      },
      {
        "label": "Convention collective IDCC 3239 – socle commun",
        "url": "https://www.legifrance.gouv.fr/conv_coll/id/KALICONT000044594539?origin=list"
      },
      {
        "label": "Code du travail, dispositions sur le compte personnel de formation ; décret n° 2026-234 du 30 mars 2026 (participation obligatoire)"
      }
    ]
  },
  {
    "id": "protection-1",
    "category": "protection",
    "question": "Que se passe-t-il si je suis malade ?",
    "answer": "**Vos démarches** : prévenez vos employeurs rapidement et envoyez l'arrêt de travail dans les **48 heures**, à **chaque** employeur et à la CPAM.\n\n**Sécurité sociale** : indemnités journalières à partir du **4e jour** (3 jours de carence), si vous remplissez les conditions d'heures travaillées ou de cotisations.\n\n**IRCEM Prévoyance** complète ces indemnités. Votre employeur ne vous verse pas de salaire pendant l'arrêt :\n- versement à partir du **8e jour** d'arrêt (7 jours de carence) ;\n- **pas de carence** en cas d'accident du travail ou de maladie professionnelle ;\n- la garantie est exprimée en pourcentage du salaire brut, indemnités de la Sécurité sociale déduites ; l'IRCEM indique 81,80 %, dans la limite du salaire net.\n\nIl faut avoir un contrat en cours le premier jour de l'arrêt. D'autres conditions peuvent s'appliquer (ancienneté notamment) : vérifiez auprès de l'IRCEM.\n\nVotre contrat est **suspendu**, pas rompu.",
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
      }
    ],
    "confidence": "partly",
    "textes": [
      {
        "label": "Code de la sécurité sociale, dispositions sur les indemnités journalières (maladie, maternité, paternité)"
      },
      {
        "label": "Convention IDCC 3239 – régime de prévoyance de la branche (dont avenant n° 9 du 9 septembre 2025 relatif au régime de prévoyance)"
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
      }
    ],
    "confidence": "partly",
    "textes": [
      {
        "label": "Convention IDCC 3239 – régime de prévoyance de la branche (dont avenant n° 9 du 9 septembre 2025 relatif au régime de prévoyance)"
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
    "answer": "Vous avez les mêmes droits que les autres salariés du privé.\n\n- **Congé maternité** : 16 semaines pour un premier ou un deuxième enfant, indemnisé par la Sécurité sociale. L'IRCEM ne verse pas de complément.\n- **Congé de paternité et d'accueil de l'enfant** : 25 jours calendaires (32 en cas de naissances multiples), en plus des 3 jours de congé de naissance.\n- **Congé supplémentaire de naissance** : nouveau depuis le **1er juillet 2026**. Chaque parent peut prendre **1 ou 2 mois**, après son congé maternité, paternité ou d'adoption. Il doit commencer dans les 9 mois suivant la naissance. Indemnisation : 70 % du salaire net le premier mois, 60 % le second, dans la limite d'un plafond. Prévenez l'employeur au moins 1 mois avant.\n- **Congé parental d'éducation** : possible après 1 an d'ancienneté.\n\nPrévenez chacun de vos employeurs par écrit de vos dates de congé.",
    "keywords": [
      "maternité",
      "paternité",
      "congé de naissance",
      "congé parental",
      "naissance"
    ],
    "sources": [
      {
        "label": "ameli.fr – le congé supplémentaire de naissance",
        "url": "https://www.ameli.fr/assure/actualites/qu-est-ce-que-le-conge-supplementaire-de-naissance"
      },
      {
        "label": "info.gouv.fr – congé de naissance : montant, durée et conditions",
        "url": "https://www.info.gouv.fr/actualite/conge-de-naissance-montant-duree-et-conditions"
      },
      {
        "label": "Service-Public – congé supplémentaire de naissance",
        "url": "https://www.service-public.gouv.fr/particuliers/vosdroits/F39685?lang=en"
      },
      {
        "label": "Service-Public – salarié du particulier employeur ou assistant maternel malade",
        "url": "https://www.service-public.gouv.fr/particuliers/vosdroits/F35535?lang=en"
      }
    ],
    "confidence": "partly",
    "textes": [
      {
        "label": "Code du travail, dispositions sur la maternité, la paternité, l'adoption et le congé supplémentaire de naissance (2026)"
      },
      {
        "label": "Code de la sécurité sociale, dispositions sur les indemnités journalières (maladie, maternité, paternité)"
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
      }
    ],
    "confidence": "verified",
    "textes": [
      {
        "label": "Code du travail, dispositions sur le chèque emploi-service universel (Cesu)"
      },
      {
        "label": "Convention collective IDCC 3239 – socle commun",
        "url": "https://www.legifrance.gouv.fr/conv_coll/id/KALICONT000044594539?origin=list"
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
        "label": "Accord de classification du 21 mars 2014 (grille des emplois-repères), repris en annexe de la convention"
      },
      {
        "label": "Convention IDCC 3239 – annexe 6 (salaires minima des salariés du particulier employeur), avenant n° 11 du 22 mai 2026, étendu par arrêté du 29 septembre 2026"
      },
      {
        "label": "Convention collective IDCC 3239 – socle spécifique « salarié du particulier employeur »",
        "url": "https://www.legifrance.gouv.fr/conv_coll/id/KALICONT000044594539?origin=list"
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
        "label": "Code du travail, dispositions sur les durées maximales de travail et le cumul d'emplois"
      },
      {
        "label": "Code de l'action sociale et des familles, art. L421-4 (nombre d'enfants accueillis)"
      },
      {
        "label": "Convention collective IDCC 3239 – socle commun",
        "url": "https://www.legifrance.gouv.fr/conv_coll/id/KALICONT000044594539?origin=list"
      }
    ]
  },
  {
    "id": "contrat-5",
    "category": "contrat",
    "question": "Ai-je droit à un suivi par la médecine du travail ?",
    "answer": "Oui. Depuis le **1er janvier 2025**, le suivi de santé au travail des salariés du secteur est confié à un service national : le **SPSTN** (Service de prévention et de santé au travail national). Il concerne les salariés du particulier employeur **et** les assistants maternels.\n\n**Ce qu'il faut savoir** :\n- le service se met en place **progressivement entre 2025 et 2027** ;\n- en attendant, vous ou votre employeur pouvez **demander une visite** auprès du SPSTN (spstn.org) ;\n- la visite ne coûte rien, ni à vous ni à votre employeur : elle est financée par la branche, via l'**APNI** ;\n- un **défraiement** est prévu pour le salarié qui se rend à une visite.\n\nDemandez une visite après un long arrêt de travail ou si votre santé rend le travail difficile.\n\n**Inaptitude** : seul le médecin du travail peut vous déclarer inapte. Depuis le 1er mai 2026, pour l'assistant maternel, l'inaptitude définitive entraîne la rupture du contrat : l'employeur doit la notifier dans le mois, sinon il reprend le paiement du salaire. Une indemnité de rupture est due.",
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
      }
    ],
    "confidence": "verified",
    "textes": [
      {
        "label": "Dispositions de la branche sur la santé au travail (SPSTN, mandat donné à l'APNI)"
      },
      {
        "label": "Code du travail, art. L7221-1 et L7221-2 (dispositions applicables aux salariés du particulier employeur)",
        "url": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000033020998"
      },
      {
        "label": "Convention IDCC 3239 – avenant n° 10 du 9 septembre 2025 relatif à l'inaptitude des salariés (art. 119.5 du socle assistant maternel)",
        "url": "https://www.legifrance.gouv.fr/conv_coll/article/KALIARTI000053049961"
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
      }
    ],
    "confidence": "verified",
    "textes": [
      {
        "label": "Convention collective IDCC 3239 – socle commun",
        "url": "https://www.legifrance.gouv.fr/conv_coll/id/KALICONT000044594539?origin=list"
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
      }
    ],
    "confidence": "verified",
    "textes": [
      {
        "label": "Convention collective IDCC 3239 – socle spécifique « assistant maternel »",
        "url": "https://www.legifrance.gouv.fr/conv_coll/id/KALICONT000044594539?origin=list"
      },
      {
        "label": "Code de l'action sociale et des familles, dispositions sur les absences de l'enfant"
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
      }
    ],
    "confidence": "partly",
    "textes": [
      {
        "label": "Convention collective IDCC 3239 – socle spécifique « assistant maternel »",
        "url": "https://www.legifrance.gouv.fr/conv_coll/id/KALICONT000044594539?origin=list"
      },
      {
        "label": "Convention collective IDCC 3239 – socle spécifique « salarié du particulier employeur »",
        "url": "https://www.legifrance.gouv.fr/conv_coll/id/KALICONT000044594539?origin=list"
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
        "label": "Convention collective IDCC 3239 – socle spécifique « assistant maternel »",
        "url": "https://www.legifrance.gouv.fr/conv_coll/id/KALICONT000044594539?origin=list"
      },
      {
        "label": "Code de l'action sociale et des familles, art. L423-6 (indemnité de congé payé égale au dixième)"
      }
    ]
  },
  {
    "id": "remun-8",
    "category": "remuneration",
    "question": "Qu'est-ce que la régularisation de salaire en année incomplète ?",
    "answer": "Elle concerne l'**assistant maternel en année incomplète**.\n\n**Pourquoi ?** Votre salaire est lissé sur 12 mois. Selon la période, vous avez pu travailler plus d'heures que celles déjà payées.\n\n**Quand ?**\n- **Chaque année**, à la date anniversaire du contrat : on compare le salaire mensualisé versé sur les 12 derniers mois avec ce qui aurait été dû pour les heures réellement effectuées. Ce calcul est fait par écrit et signé par les deux parties.\n- **À la fin du contrat** : si vous avez travaillé plus que ce qui a été payé, l'employeur vous verse la différence. Cette somme est du salaire, déclarée à Pajemploi.\n\n**Conseils** :\n- notez vos heures et semaines d'accueil réelles tout au long du contrat ;\n- conservez tous vos bulletins de salaire ;\n- vérifiez dans le texte de la convention ce qui se passe si le calcul est en faveur de l'employeur.",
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
      }
    ],
    "confidence": "partly",
    "textes": [
      {
        "label": "Convention IDCC 3239 – socle assistant maternel, art. 109-2 (régularisation en année incomplète)"
      }
    ]
  },
  {
    "id": "temps-4",
    "category": "temps-travail",
    "question": "Assistant maternel : comment est payé l'accueil de nuit ?",
    "answer": "L'accueil de nuit doit être **prévu dans le contrat**, et votre agrément doit le permettre.\n\n**Ce qui est confirmé** :\n- le repos quotidien de **11 heures** consécutives et la durée maximale de 48 heures par semaine en moyenne s'appliquent toujours ;\n- le modèle de contrat Pajemploi prévoit une **indemnité par nuit**, dont le montant est fixé entre vous et l'employeur ;\n- sur la déclaration Pajemploi, les heures faites entre 22 h et 6 h sont signalées comme horaires spécifiques.\n\n**Ce que nous n'avons pas pu confirmer** : le mode de calcul exact ou le montant minimum prévu par la convention pour l'accueil de nuit. Consultez le socle « assistant maternel » de la convention ou interrogez votre relais petite enfance.\n\n**Ne confondez pas** avec la « présence de nuit » du salarié du particulier employeur (indemnité d'au moins 1/4 du salaire) : cette règle ne s'applique pas à l'assistant maternel.",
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
      }
    ],
    "confidence": "unverified",
    "textes": [
      {
        "label": "Convention collective IDCC 3239 – socle spécifique « assistant maternel »",
        "url": "https://www.legifrance.gouv.fr/conv_coll/id/KALICONT000044594539?origin=list"
      },
      {
        "label": "Code de l'action sociale et des familles, art. L423-21 et suivants (repos quotidien et hebdomadaire, maximum de 48 heures en moyenne sur 4 mois)",
        "url": "https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006074069/LEGISCTA000006174412/"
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
      }
    ],
    "confidence": "verified",
    "textes": [
      {
        "label": "Convention collective IDCC 3239 – socle commun",
        "url": "https://www.legifrance.gouv.fr/conv_coll/id/KALICONT000044594539?origin=list"
      },
      {
        "label": "Code du travail, art. L3141-1 à L3141-33 (congés payés)",
        "url": "https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006072050/LEGISCTA000006178009/"
      },
      {
        "label": "Code de l'action sociale et des familles, art. L423-6 (indemnité de congé payé égale au dixième)"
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
        "label": "Convention collective IDCC 3239 – socle commun",
        "url": "https://www.legifrance.gouv.fr/conv_coll/id/KALICONT000044594539?origin=list"
      },
      {
        "label": "Code du travail, règles générales applicables à défaut de règle particulière"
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
      }
    ],
    "confidence": "verified",
    "textes": [
      {
        "label": "Code du travail, dispositions sur la rupture conventionnelle"
      },
      {
        "label": "Convention collective IDCC 3239 – socle spécifique « assistant maternel »",
        "url": "https://www.legifrance.gouv.fr/conv_coll/id/KALICONT000044594539?origin=list"
      }
    ]
  },
  {
    "id": "rupture-6",
    "category": "rupture",
    "question": "Que se passe-t-il si mon employeur décède ?",
    "answer": "**Salarié du particulier employeur**\n- Le **CDI prend fin automatiquement** à la date du décès. Il ne se poursuit pas avec les héritiers (sauf si le conjoint reprend l'emploi, avec un nouveau contrat).\n- Les héritiers doivent vous informer par écrit et vous verser :\n  - votre dernier salaire ;\n  - une **indemnité de préavis** (vous ne l'effectuez pas, mais il est payé) ;\n  - l'**indemnité de licenciement** si vous avez au moins 8 mois d'ancienneté ;\n  - l'indemnité de congés payés.\n- Ils vous remettent les documents de fin de contrat dans les **30 jours** suivant le décès.\n- Un CDD, lui, n'est pas rompu automatiquement.\n\n**Assistant maternel**\n- En cas de **décès de l'enfant accueilli**, le contrat prend fin le jour du décès. Vous recevez une indemnité égale au préavis et une indemnité calculée comme l'indemnité de rupture.\n- En cas de décès du parent employeur, vérifiez la règle dans la convention ou auprès de Pajemploi.",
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
      }
    ],
    "confidence": "partly",
    "textes": [
      {
        "label": "Convention collective IDCC 3239 – socle spécifique « salarié du particulier employeur »",
        "url": "https://www.legifrance.gouv.fr/conv_coll/id/KALICONT000044594539?origin=list"
      },
      {
        "label": "Convention collective IDCC 3239 – socle spécifique « assistant maternel »",
        "url": "https://www.legifrance.gouv.fr/conv_coll/id/KALICONT000044594539?origin=list"
      }
    ]
  },
  {
    "id": "rupture-7",
    "category": "rupture",
    "question": "Ai-je droit à une indemnité si je pars à la retraite ?",
    "answer": "Oui. La convention a créé une **indemnité conventionnelle de départ volontaire à la retraite**, pour les départs depuis le **1er janvier 2023**. Elle concerne les salariés du particulier employeur **et** les assistants maternels.\n\n**Particularité** : elle est versée par l'**IRCEM Prévoyance**, pas par vos employeurs.\n\n**Condition d'ancienneté dans le secteur** (tous particuliers employeurs confondus) : au moins **10 ans**. Les modalités précises de calcul de cette ancienneté sont à vérifier auprès de l'IRCEM.\n\n**Montant**, en mois de salaire brut de référence :\n- de 10 à moins de 15 ans : **1 mois** ;\n- de 15 à moins de 20 ans : **1,5 mois** ;\n- de 20 à moins de 30 ans : **2 mois** ;\n- 30 ans et plus : **2,5 mois**.\n\n**Démarches** : prévenez chaque employeur par écrit en respectant le préavis, puis faites votre demande à l'IRCEM avec vos justificatifs.",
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
        "label": "Convention IDCC 3239 – régime de prévoyance de la branche (dont avenant n° 9 du 9 septembre 2025 relatif au régime de prévoyance)"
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
      }
    ],
    "confidence": "verified",
    "textes": [
      {
        "label": "Code de l'action sociale et des familles, art. L423-24 et L423-25 (retrait de l'enfant, notification, préavis, agrément suspendu ou retiré)",
        "url": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006798052"
      },
      {
        "label": "Convention IDCC 3239 – socle assistant maternel, art. 121.1 (indemnité de rupture)"
      },
      {
        "label": "Code de l'action sociale et des familles, dispositions sur l'agrément et la formation obligatoire ; décret n° 2018-903 du 23 octobre 2018"
      }
    ]
  },
  {
    "id": "formation-3",
    "category": "formation",
    "question": "Quelle formation est obligatoire pour devenir assistant maternel ?",
    "answer": "Pour exercer, il faut un **agrément** délivré par le conseil départemental, puis une formation obligatoire et **gratuite**, organisée par le département.\n\n**Durée totale : 120 heures**, en deux parties :\n- **80 heures avant** d'accueillir le premier enfant, à suivre dans les 6 mois après le dépôt du dossier complet de demande d'agrément ;\n- **40 heures après**, dans les **3 ans** qui suivent l'accueil du premier enfant.\n\n(Avant 2019, la répartition était de 60 heures puis 60 heures : certains documents anciens en parlent encore.)\n\n**À savoir** :\n- selon vos diplômes, vous pouvez être dispensé d'une partie des heures ;\n- la formation aux **gestes de premiers secours** reste obligatoire pour tous ;\n\nEnsuite, la formation continue se fait avec le plan de développement des compétences (58 heures par an).",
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
      }
    ],
    "confidence": "partly",
    "textes": [
      {
        "label": "Code de l'action sociale et des familles, dispositions sur l'agrément et la formation obligatoire ; décret n° 2018-903 du 23 octobre 2018"
      }
    ]
  },
  {
    "id": "gen-6",
    "category": "general",
    "question": "Le Code du travail s'applique-t-il à moi, salarié du particulier employeur ?",
    "answer": "**En partie seulement.** Votre employeur n'est pas une entreprise : la loi ne lui applique pas tout le Code du travail.\n\n**Ce qui s'applique** :\n- les parties du Code du travail **listées par son article L7221-2** : notamment le **1er mai**, les **congés payés**, les **congés pour événements familiaux** et la **surveillance médicale** ;\n- la **convention collective** (IDCC 3239), qui fixe la plupart de vos règles : durée du travail (40 heures), période d'essai, préavis, procédure de licenciement, salaires minimums ;\n- votre **contrat de travail**.\n\n**Lequel l'emporte ?** En principe, la règle **la plus favorable au salarié**. Votre contrat peut vous donner plus que la convention, jamais moins. La convention peut donner plus que la loi.\n\n**Exemples** : la durée légale de 35 heures ne s'applique pas à vous ; la procédure de licenciement est celle de la convention, pas celle du Code du travail.\n\nEn cas de litige, le **conseil de prud'hommes** est compétent.",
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
      }
    ],
    "confidence": "verified",
    "textes": [
      {
        "label": "Code du travail, art. L7221-1 et L7221-2 (dispositions applicables aux salariés du particulier employeur)",
        "url": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000033020998"
      },
      {
        "label": "Code du travail, art. L3133-4 à L3133-6 (1er mai)"
      },
      {
        "label": "Code du travail, art. L3141-1 à L3141-33 (congés payés)",
        "url": "https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006072050/LEGISCTA000006178009/"
      },
      {
        "label": "Code du travail, art. L3142-1 à L3142-27, dont L3142-4 (congés pour événements familiaux)"
      },
      {
        "label": "Code du travail, art. L2251-1 et L2254-1 (dispositions plus favorables de la convention et du contrat)"
      },
      {
        "label": "Convention collective IDCC 3239 – socle spécifique « salarié du particulier employeur »",
        "url": "https://www.legifrance.gouv.fr/conv_coll/id/KALICONT000044594539?origin=list"
      },
      {
        "label": "Convention collective IDCC 3239 – socle commun",
        "url": "https://www.legifrance.gouv.fr/conv_coll/id/KALICONT000044594539?origin=list"
      }
    ]
  },
  {
    "id": "gen-7",
    "category": "general",
    "question": "Quels textes s'appliquent à un assistant maternel ?",
    "answer": "Trois niveaux se complètent.\n\n**1. Le Code de l'action sociale et des familles (CASF)** : c'est « votre » loi. Il fixe l'agrément, la formation obligatoire, le nombre d'enfants, et un minimum pour le salaire, l'indemnité d'entretien, les repos, le préavis et le retrait de l'enfant.\n\n**2. Le Code du travail, pour partie** : le CASF (article L423-2) liste les règles du Code du travail qui vous concernent, par exemple le paiement du salaire, les congés payés, l'égalité de rémunération, la formation professionnelle continue et le recours au conseil de prud'hommes.\n\n**3. La convention collective** (socle commun et socle « assistant maternel ») : elle améliore souvent la loi.\n\n**Exemples où la convention est plus favorable** :\n- salaire minimum : 4,20 € brut de l'heure, contre 0,281 Smic dans le CASF ;\n- indemnité d'entretien : 90 % du minimum garanti, contre 85 % ;\n- préavis de 8 jours avant 3 mois d'accueil.\n\nVotre contrat peut encore prévoir mieux.",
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
        "label": "Légifrance – Code de l'action sociale et des familles, article L423-2",
        "url": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000047293307"
      },
      {
        "label": "Légifrance – CASF, assistants maternels employés par des personnes de droit privé (L423-1 à L423-35)",
        "url": "https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006074069/LEGISCTA000006157653/"
      },
      {
        "label": "Légifrance – CASF, article D423-9",
        "url": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000018261010"
      },
      {
        "label": "Urssaf – taux et barèmes, assistant maternel agréé",
        "url": "https://www.urssaf.fr/accueil/outils-documentation/taux-baremes/taux-baremes-assistant-maternel.html"
      }
    ],
    "confidence": "verified",
    "textes": [
      {
        "label": "Code de l'action sociale et des familles, art. L421-1 et suivants (agrément) et L423-1 et suivants (assistants maternels employés par des particuliers)",
        "url": "https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006074069/LEGISCTA000006142855/"
      },
      {
        "label": "Code de l'action sociale et des familles, art. L423-2 (dispositions du Code du travail applicables aux assistants maternels)",
        "url": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000047293307"
      },
      {
        "label": "Code de l'action sociale et des familles, art. L423-19 et D423-9 (rémunération minimale : 0,281 Smic par heure et par enfant)",
        "url": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000018261010"
      },
      {
        "label": "Code de l'action sociale et des familles, art. D423-7 et D423-8 (indemnités d'entretien et de repas)",
        "url": "https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006074069/LEGISCTA000018256011/"
      },
      {
        "label": "Code de l'action sociale et des familles, art. L423-24 et L423-25 (retrait de l'enfant, notification, préavis, agrément suspendu ou retiré)",
        "url": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006798052"
      },
      {
        "label": "Convention collective IDCC 3239 – socle spécifique « assistant maternel »",
        "url": "https://www.legifrance.gouv.fr/conv_coll/id/KALICONT000044594539?origin=list"
      },
      {
        "label": "Convention collective IDCC 3239 – socle commun",
        "url": "https://www.legifrance.gouv.fr/conv_coll/id/KALICONT000044594539?origin=list"
      },
      {
        "label": "Code du travail, art. L2251-1 et L2254-1 (dispositions plus favorables de la convention et du contrat)"
      }
    ]
  },
  {
    "id": "contrat-6",
    "category": "contrat",
    "question": "Assistant maternel : à quoi sert l'agrément et que fixe-t-il ?",
    "answer": "L'**agrément** est l'autorisation d'exercer. Il est délivré par le **président du conseil départemental**, après évaluation par le service de protection maternelle et infantile (PMI). Sans agrément valable, aucun contrat n'est possible.\n\n**Ce que fixe l'agrément** :\n- le **nombre d'enfants** que vous pouvez accueillir en même temps, selon votre logement et votre situation familiale ;\n- la loi fixe un plafond : **6 enfants de moins de 11 ans** sous votre responsabilité, dont **4 de moins de 3 ans** au plus, vos propres enfants compris ;\n- un dépassement exceptionnel et temporaire est possible dans certains cas (vacances scolaires par exemple), dans les limites prévues par la loi.\n\n**Vos obligations** : suivre la formation obligatoire de 120 heures, être assuré, respecter les conditions d'accueil vérifiées par la PMI.\n\n**Pour les parents** : ils doivent vérifier votre agrément avant de signer ; il est mentionné dans le contrat.\n\nDurée de validité et renouvellement : renseignez-vous auprès de votre conseil départemental.",
    "keywords": [
      "agrément",
      "conseil départemental",
      "PMI",
      "nombre d'enfants",
      "capacité d'accueil"
    ],
    "sources": [
      {
        "label": "Pajemploi – tout savoir sur l'agrément",
        "url": "https://www.pajemploi.urssaf.fr/pajewebinfo/cms/sites/pajewebinfo/accueil/nos-dossiers/tout-savoir-sur-lagrement.html"
      },
      {
        "label": "Code du travail numérique – cumul d'emplois (IDCC 3239)",
        "url": "https://code.travail.gouv.fr/contribution/3239-quelles-sont-les-conditions-de-cumul-demplois"
      },
      {
        "label": "Service-Public – agrément suspendu, modifié ou retiré",
        "url": "https://www.service-public.gouv.fr/particuliers/vosdroits/F34868?lang=en"
      }
    ],
    "confidence": "partly",
    "textes": [
      {
        "label": "Code de l'action sociale et des familles, art. L421-1 et suivants (agrément) et L423-1 et suivants (assistants maternels employés par des particuliers)",
        "url": "https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006074069/LEGISCTA000006142855/"
      },
      {
        "label": "Code de l'action sociale et des familles, art. L421-4 (nombre d'enfants accueillis)"
      },
      {
        "label": "Code de l'action sociale et des familles, dispositions sur l'agrément et la formation obligatoire ; décret n° 2018-903 du 23 octobre 2018"
      }
    ]
  },
  {
    "id": "conges-5",
    "category": "conges",
    "question": "Est-ce que j'acquiers des congés payés pendant un arrêt maladie ?",
    "answer": "**Oui.** Depuis la **loi du 22 avril 2024**, un arrêt maladie compte pour les congés payés. Cette règle du Code du travail s'applique aux salariés du particulier employeur et aux assistants maternels.\n\n- **Maladie ou accident non professionnel** : vous acquérez **2 jours ouvrables par mois** d'arrêt, dans la limite de **24 jours ouvrables** (4 semaines) par période de référence.\n- **Travail normal** : 2,5 jours par mois, soit 30 jours par an.\n- **Accident du travail ou maladie professionnelle** : les règles sont plus favorables ; renseignez-vous auprès de l'Urssaf ou de Pajemploi.\n\n**Report** : si l'arrêt vous a empêché de prendre vos congés, vous avez droit à un report. Votre employeur doit vous informer, à votre retour, du nombre de jours qu'il vous reste et de la date limite pour les prendre.\n\nLa loi s'applique aux contrats en cours au 24 avril 2024.\n\n**Conseil** : après un arrêt, vérifiez votre compteur de congés avec l'employeur.",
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
        "label": "Ministère du Travail – les congés payés",
        "url": "https://travail-emploi.gouv.fr/les-conges-payes"
      },
      {
        "label": "Urssaf – gérer les absences de votre salarié",
        "url": "https://www.urssaf.fr/accueil/particulier/particulier-employeur/gerer-les-absences/absences-salaries-domicile.html"
      }
    ],
    "confidence": "partly",
    "textes": [
      {
        "label": "Loi du 22 avril 2024 (acquisition de congés payés pendant un arrêt maladie)"
      },
      {
        "label": "Code du travail, art. L3141-1 à L3141-33 (congés payés)",
        "url": "https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006072050/LEGISCTA000006178009/"
      },
      {
        "label": "Code du travail, art. L7221-1 et L7221-2 (dispositions applicables aux salariés du particulier employeur)",
        "url": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000033020998"
      },
      {
        "label": "Code de l'action sociale et des familles, art. L423-2 (dispositions du Code du travail applicables aux assistants maternels)",
        "url": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000047293307"
      }
    ]
  },
  {
    "id": "protection-4",
    "category": "protection",
    "question": "Que faire en cas de harcèlement ou de discrimination ?",
    "answer": "Le harcèlement moral, le harcèlement sexuel et les discriminations sont **interdits par la loi et punis pénalement**, quel que soit l'employeur. Travailler seul au domicile d'un particulier ne vous prive pas de cette protection.\n\n**Ce que vous pouvez faire** :\n- **noter les faits** : dates, paroles, gestes, messages, témoins ; conserver SMS et courriers ;\n- en parler à un **médecin** (médecin traitant ou médecin du travail du SPSTN) ;\n- saisir le **Défenseur des droits**, gratuitement, en cas de discrimination ou de harcèlement sexuel ;\n- **porter plainte** (police, gendarmerie) ;\n- saisir le **conseil de prud'hommes**.\n\n**À savoir** :\n- vous n'avez pas à tout prouver : il faut présenter des éléments qui laissent supposer le harcèlement ;\n- une rupture du contrat décidée parce que vous avez dénoncé ces faits peut être annulée par le juge.\n\nNous n'avons pas pu vérifier la liste exacte des articles applicables aux salariés du particulier employeur : faites-vous accompagner (syndicat, association, point-justice).",
    "keywords": [
      "harcèlement",
      "discrimination",
      "Défenseur des droits",
      "plainte",
      "prud'hommes"
    ],
    "sources": [
      {
        "label": "Ministère du Travail – le harcèlement sexuel",
        "url": "https://travail-emploi.gouv.fr/le-harcelement-sexuel"
      },
      {
        "label": "Défenseur des droits – dépliant harcèlement sexuel au travail",
        "url": "https://www.defenseurdesdroits.fr/sites/default/files/2023-07/ddd_depliant_harcelement-sexuel-au-travail_20180118.pdf"
      },
      {
        "label": "Légifrance – Code du travail, article L7221-2",
        "url": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000033020998"
      }
    ],
    "confidence": "partly",
    "textes": [
      {
        "label": "Code du travail et Code pénal, dispositions sur le harcèlement moral, le harcèlement sexuel et les discriminations"
      },
      {
        "label": "Code du travail, art. L7221-1 et L7221-2 (dispositions applicables aux salariés du particulier employeur)",
        "url": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000033020998"
      },
      {
        "label": "Convention collective IDCC 3239 – socle commun",
        "url": "https://www.legifrance.gouv.fr/conv_coll/id/KALICONT000044594539?origin=list"
      }
    ]
  },
  {
    "id": "protection-5",
    "category": "protection",
    "question": "Que faire en cas d'accident du travail ?",
    "answer": "Un accident survenu pendant le travail (chute, brûlure, mal de dos en soulevant une personne…) ou sur le trajet est un **accident du travail ou de trajet**, y compris au domicile d'un particulier ou, pour l'assistant maternel, à son propre domicile pendant l'accueil.\n\n**Vos démarches** :\n- prévenez votre employeur dans les **24 heures**, en précisant le lieu, les circonstances et les témoins ;\n- consultez un médecin, qui établit le certificat médical.\n\n**Démarches de l'employeur** :\n- déclarer l'accident à votre CPAM dans les **48 heures** ;\n- vous remettre la **feuille d'accident du travail** : vos soins sont pris en charge à 100 %, sans avance de frais ;\n- remplir l'attestation de salaire.\n\n**Indemnisation** :\n- le jour de l'accident est payé par l'employeur comme une journée travaillée ;\n- ensuite, la CPAM verse des indemnités journalières ;\n- l'**IRCEM Prévoyance** complète **sans délai de carence**.\n\nSi vous avez plusieurs employeurs, prévenez-les tous.",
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
      }
    ],
    "confidence": "verified",
    "textes": [
      {
        "label": "Code de la sécurité sociale, dispositions sur les accidents du travail et les maladies professionnelles"
      },
      {
        "label": "Convention IDCC 3239 – régime de prévoyance de la branche (dont avenant n° 9 du 9 septembre 2025 relatif au régime de prévoyance)"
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
      }
    ],
    "confidence": "verified",
    "textes": [
      {
        "label": "Code du travail, art. L8223-1 (indemnité forfaitaire en cas de travail dissimulé)",
        "url": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000029236635"
      },
      {
        "label": "Code du travail, dispositions sur le chèque emploi-service universel (Cesu)"
      }
    ]
  },
  {
    "id": "remun-9",
    "category": "remuneration",
    "question": "Quelles aides touche mon employeur (crédit d'impôt, CMG) ?",
    "answer": "Ces aides ne changent rien à votre salaire, mais elles expliquent pourquoi vous déclarer est aussi dans l'intérêt de l'employeur.\n\n**Crédit d'impôt pour l'emploi d'un salarié à domicile** (salarié du particulier employeur) :\n- **50 %** des dépenses (salaire net + cotisations) ;\n- dans la limite de **12 000 € de dépenses par an** (soit 6 000 € d'avantage), plafond majoré dans certaines situations ;\n- l'**avance immédiate** permet à l'employeur de ne payer que le reste à charge.\n\n**Complément de libre choix du mode de garde (CMG)** : aide de la CAF ou de la MSA aux parents qui emploient un **assistant maternel** ou une garde d'enfants à domicile. Elle est versée via **Pajemploi** et prend en charge une partie du coût de la garde.\n\n**Ce qu'il faut retenir** :\n- sans déclaration, l'employeur perd ces aides ;\n- le CMG suppose que l'assistant maternel soit agréé ;\n- ces aides ne peuvent pas justifier un salaire inférieur au minimum conventionnel.",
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
