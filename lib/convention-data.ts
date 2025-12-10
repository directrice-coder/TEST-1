// Données de la Convention Collective Nationale 3239
// Convention collective nationale des particuliers employeurs et de l'emploi à domicile

export interface Question {
  id: string;
  question: string;
  answer: string;
  category: string;
  keywords: string[];
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  description: string;
}

export const categories: Category[] = [
  {
    id: "general",
    name: "Informations générales",
    icon: "info",
    description: "Présentation générale de la convention collective 3239"
  },
  {
    id: "contrat",
    name: "Contrat de travail",
    icon: "document",
    description: "Embauche, période d'essai, types de contrats"
  },
  {
    id: "remuneration",
    name: "Rémunération",
    icon: "money",
    description: "Salaire, primes, indemnités"
  },
  {
    id: "temps-travail",
    name: "Temps de travail",
    icon: "clock",
    description: "Durée du travail, heures supplémentaires, repos"
  },
  {
    id: "conges",
    name: "Congés",
    icon: "calendar",
    description: "Congés payés, jours fériés, absences"
  },
  {
    id: "rupture",
    name: "Rupture du contrat",
    icon: "exit",
    description: "Démission, licenciement, préavis"
  },
  {
    id: "formation",
    name: "Formation",
    icon: "book",
    description: "Formation professionnelle, droits à la formation"
  },
  {
    id: "protection",
    name: "Protection sociale",
    icon: "shield",
    description: "Maladie, maternité, prévoyance"
  }
];

export const questions: Question[] = [
  // Informations générales
  {
    id: "gen-1",
    question: "Qu'est-ce que la convention collective 3239 ?",
    answer: "La convention collective nationale 3239, également appelée \"Convention collective nationale des particuliers employeurs et de l'emploi à domicile\", régit les relations de travail entre les particuliers employeurs et leurs salariés à domicile. Elle est entrée en vigueur le 1er janvier 2022 et remplace les anciennes conventions des salariés du particulier employeur et des assistants maternels. Elle couvre les emplois tels que : garde d'enfants à domicile, assistant(e) maternel(le), aide à domicile, employé(e) familial(e), etc.",
    category: "general",
    keywords: ["convention", "3239", "définition", "particulier employeur", "domicile"]
  },
  {
    id: "gen-2",
    question: "Qui est concerné par la convention collective 3239 ?",
    answer: "La convention collective 3239 concerne deux types de personnes :\n\n**Les particuliers employeurs** : toute personne physique qui emploie un ou plusieurs salariés à son domicile privé ou à proximité pour des activités liées à ses besoins personnels ou familiaux.\n\n**Les salariés** : les personnes travaillant au domicile du particulier employeur, notamment :\n- Les assistant(e)s maternel(le)s\n- Les gardes d'enfants à domicile\n- Les employé(e)s familiaux/familiales\n- Les aides à domicile\n- Les auxiliaires de vie",
    category: "general",
    keywords: ["concerné", "employeur", "salarié", "assistant maternel", "garde enfant"]
  },
  {
    id: "gen-3",
    question: "Où trouver le texte officiel de la convention collective 3239 ?",
    answer: "Le texte officiel de la convention collective 3239 est disponible sur plusieurs sources :\n\n1. **Légifrance** : Le site officiel du gouvernement pour les textes législatifs\n2. **Le site de la FEPEM** (Fédération des Particuliers Employeurs de France)\n3. **Le Journal Officiel** : où la convention a été publiée\n\nL'IDCC (Identifiant Des Conventions Collectives) est le 3239. Vous pouvez rechercher ce numéro pour accéder au texte complet.",
    category: "general",
    keywords: ["texte", "officiel", "légifrance", "FEPEM", "IDCC"]
  },

  // Contrat de travail
  {
    id: "contrat-1",
    question: "Quels sont les éléments obligatoires du contrat de travail ?",
    answer: "Le contrat de travail doit obligatoirement mentionner :\n\n- **Identité des parties** : nom et adresse du particulier employeur et du salarié\n- **Date d'embauche** et date de début du contrat\n- **Emploi occupé** et classification\n- **Lieu de travail**\n- **Durée du travail** : temps complet ou partiel, répartition des heures\n- **Rémunération** : salaire horaire brut, éventuelles primes\n- **Congés payés** : modalités de prise\n- **Période d'essai** : durée et conditions\n- **Prévoyance** : organisme et garanties\n- **Convention collective applicable** : CCN 3239\n\nLe contrat doit être établi en deux exemplaires, signés par les deux parties.",
    category: "contrat",
    keywords: ["contrat", "obligatoire", "éléments", "mentions", "embauche"]
  },
  {
    id: "contrat-2",
    question: "Quelle est la durée de la période d'essai ?",
    answer: "La durée de la période d'essai varie selon le type de contrat :\n\n**Pour un CDI :**\n- **1 mois** pour les employés de maison\n- **3 mois** pour les assistants maternels (correspondant à une période d'adaptation de l'enfant)\n\n**Pour un CDD :**\n- 1 jour par semaine de contrat prévu, dans la limite de 2 semaines si le CDD est inférieur ou égal à 6 mois\n- 1 mois maximum si le CDD est supérieur à 6 mois\n\nLa période d'essai peut être renouvelée une fois, si cela est prévu au contrat et avec accord écrit des deux parties.",
    category: "contrat",
    keywords: ["période", "essai", "durée", "CDI", "CDD", "renouvellement"]
  },
  {
    id: "contrat-3",
    question: "Peut-on avoir un CDD chez un particulier employeur ?",
    answer: "Oui, un CDD est possible chez un particulier employeur dans les cas suivants :\n\n- **Remplacement** d'un salarié absent (maladie, congés, etc.)\n- **Accroissement temporaire d'activité** (ex: période de convalescence d'un proche)\n- **Emploi saisonnier**\n- **Contrat aidé**\n\nLe CDD doit être écrit et mentionner le motif précis du recours. À la fin du CDD, le salarié a droit à une **indemnité de fin de contrat** égale à 10% de la rémunération brute totale, sauf si le CDD se transforme en CDI.",
    category: "contrat",
    keywords: ["CDD", "contrat déterminé", "remplacement", "indemnité"]
  },

  // Rémunération
  {
    id: "remun-1",
    question: "Quel est le salaire minimum pour un salarié du particulier employeur ?",
    answer: "Le salaire minimum est fixé par la convention collective et ne peut être inférieur au SMIC horaire.\n\n**Grille des salaires minima (2024) :**\n- Les salaires minima sont définis selon le niveau de classification (de 1 à 4)\n- Le salaire minimum conventionnel est généralement légèrement supérieur au SMIC\n\n**Pour les assistants maternels :**\n- Le salaire minimum est de **0,281 fois le SMIC horaire** par heure d'accueil et par enfant (soit environ 3,27€ brut/heure en 2024)\n- Ce minimum peut être majoré selon l'expérience et les qualifications\n\nLes majorations s'appliquent pour les heures supplémentaires, le travail de nuit, les jours fériés, etc.",
    category: "remuneration",
    keywords: ["salaire", "minimum", "SMIC", "grille", "assistant maternel"]
  },
  {
    id: "remun-2",
    question: "Quelles sont les indemnités obligatoires ?",
    answer: "Plusieurs indemnités sont prévues par la convention collective :\n\n**Pour tous les salariés :**\n- **Indemnité de transport** : remboursement des frais de transport si utilisation du véhicule personnel pour le travail\n- **Indemnité de nourriture** : si le salarié est présent au moment des repas et ne déjeune pas avec l'employeur (environ 5€ par repas)\n\n**Pour les assistants maternels :**\n- **Indemnité d'entretien** : minimum 3,61€ par jour pour une journée de 9h (couvre les frais d'accueil : eau, électricité, jouets, etc.)\n- **Indemnité de repas** : si les repas ne sont pas fournis par les parents (environ 5€ par repas)\n\n**Pour les gardes à domicile :**\n- **Indemnité de logement** : si le salarié est logé par nécessité de service",
    category: "remuneration",
    keywords: ["indemnité", "transport", "nourriture", "entretien", "repas"]
  },
  {
    id: "remun-3",
    question: "Comment calculer le salaire mensualisé ?",
    answer: "La mensualisation permet de lisser le salaire sur l'année :\n\n**Formule de calcul :**\nSalaire mensuel = (Salaire horaire × Nb heures hebdo × 52 semaines) ÷ 12 mois\n\n**Exemple pour 40h/semaine à 12€/heure :**\n(12€ × 40h × 52) ÷ 12 = 2 080€ brut/mois\n\n**Pour les assistants maternels (accueil sur année complète) :**\nSalaire mensuel = Salaire horaire × Nb heures d'accueil par semaine × 52 ÷ 12\n\n**Pour un accueil en année incomplète :**\nSalaire mensuel = Salaire horaire × Nb heures d'accueil par semaine × Nb semaines d'accueil ÷ 12\n\nLe salaire mensualisé reste le même chaque mois, indépendamment du nombre réel d'heures travaillées.",
    category: "remuneration",
    keywords: ["mensualisation", "calcul", "salaire", "horaire", "formule"]
  },

  // Temps de travail
  {
    id: "temps-1",
    question: "Quelle est la durée maximale de travail ?",
    answer: "La convention collective prévoit les durées suivantes :\n\n**Durée légale :** 40 heures par semaine pour un temps plein\n\n**Durées maximales :**\n- **10 heures** par jour maximum\n- **48 heures** par semaine maximum\n- **44 heures** en moyenne sur 12 semaines consécutives\n\n**Pour les assistants maternels :**\n- **48 heures** par semaine maximum par contrat\n- Possibilité de cumuler plusieurs contrats dans la limite des capacités d'accueil (4 enfants maximum généralement)\n\n**Repos obligatoire :**\n- 11 heures consécutives de repos quotidien\n- 24 heures consécutives de repos hebdomadaire (35h avec le repos quotidien)",
    category: "temps-travail",
    keywords: ["durée", "travail", "maximum", "heures", "repos"]
  },
  {
    id: "temps-2",
    question: "Comment sont payées les heures supplémentaires ?",
    answer: "Les heures supplémentaires sont majorées comme suit :\n\n**Pour les employés à domicile :**\n- De la 41e à la 44e heure : **majoration de 25%**\n- À partir de la 45e heure : **majoration de 50%**\n\n**Possibilité de repos compensateur :**\n- Les heures supplémentaires peuvent être remplacées par un repos compensateur équivalent\n- 1 heure majorée à 25% = 1h15 de repos\n- 1 heure majorée à 50% = 1h30 de repos\n\n**Contingent annuel :**\n- 200 heures supplémentaires maximum par an\n- Au-delà, repos compensateur obligatoire de 100%\n\nLes heures supplémentaires doivent être demandées ou autorisées par l'employeur.",
    category: "temps-travail",
    keywords: ["heures supplémentaires", "majoration", "repos compensateur", "contingent"]
  },
  {
    id: "temps-3",
    question: "Qu'est-ce que la présence responsable ?",
    answer: "La présence responsable (ou heures de présence responsable) est spécifique à certains emplois à domicile :\n\n**Définition :**\nPériode pendant laquelle le salarié reste présent au domicile mais peut vaquer à des occupations personnelles tout en étant disponible pour intervenir si nécessaire.\n\n**Rémunération :**\n- Les heures de présence responsable sont rémunérées à **2/3 du salaire horaire normal**\n- Elles ne peuvent dépasser 1/3 du temps de travail effectif total\n\n**Exemples de situations :**\n- Surveillance d'une personne autonome pendant la nuit\n- Garde d'un enfant pendant la sieste\n- Présence auprès d'une personne âgée autonome\n\nAttention : la présence responsable ne doit pas être confondue avec le travail effectif.",
    category: "temps-travail",
    keywords: ["présence responsable", "surveillance", "garde", "rémunération", "2/3"]
  },

  // Congés
  {
    id: "conges-1",
    question: "Combien de jours de congés payés par an ?",
    answer: "Les congés payés sont calculés ainsi :\n\n**Droit aux congés :**\n- **2,5 jours ouvrables** par mois de travail effectif\n- Soit **30 jours ouvrables** (5 semaines) pour une année complète\n\n**Période de référence :**\n- Du 1er juin de l'année N-1 au 31 mai de l'année N\n\n**Prise des congés :**\n- Au moins 12 jours consécutifs (2 semaines) entre le 1er mai et le 31 octobre\n- Le reste peut être fractionné avec accord des parties\n\n**Pour les assistants maternels :**\n- Mêmes droits que les autres salariés\n- Les dates de congés sont fixées par l'employeur\n- En cas de multi-employeurs, privilégier les dates communes",
    category: "conges",
    keywords: ["congés payés", "jours", "vacances", "ouvrables", "semaines"]
  },
  {
    id: "conges-2",
    question: "Quels sont les jours fériés travaillés ?",
    answer: "La convention collective prévoit 11 jours fériés :\n\n**Liste des jours fériés :**\n1er janvier, Lundi de Pâques, 1er mai, 8 mai, Ascension, Lundi de Pentecôte, 14 juillet, 15 août, 1er novembre, 11 novembre, 25 décembre\n\n**Règles de rémunération :**\n- **1er mai** : chômé et payé. Si travaillé, rémunération doublée\n- **Autres jours fériés** : \n  - Si le jour est habituellement travaillé et chômé : maintien du salaire\n  - Si travaillé : majoration de 10% (ou récupération équivalente)\n\n**Pour les assistants maternels :**\n- Les jours fériés sont fixés au contrat\n- Un jour férié non travaillé n'entraîne pas de réduction de salaire si le contrat prévoit habituellement un accueil ce jour",
    category: "conges",
    keywords: ["jour férié", "1er mai", "majoration", "chômé", "travaillé"]
  },
  {
    id: "conges-3",
    question: "Quels sont les congés exceptionnels prévus ?",
    answer: "La convention collective prévoit des congés pour événements familiaux :\n\n**Congés exceptionnels payés :**\n- **Mariage/PACS du salarié** : 4 jours\n- **Mariage d'un enfant** : 1 jour\n- **Naissance ou adoption** : 3 jours\n- **Décès du conjoint/partenaire** : 3 jours\n- **Décès d'un enfant** : 5 jours (+ 8 jours si enfant de moins de 25 ans)\n- **Décès père/mère** : 3 jours\n- **Décès beau-père/belle-mère** : 3 jours\n- **Décès frère/soeur** : 3 jours\n- **Annonce handicap enfant** : 2 jours\n\n**Conditions :**\n- Les jours doivent être pris au moment de l'événement\n- Ils ne sont pas déductibles des congés payés\n- Un justificatif peut être demandé",
    category: "conges",
    keywords: ["congé exceptionnel", "mariage", "décès", "naissance", "événement familial"]
  },

  // Rupture du contrat
  {
    id: "rupture-1",
    question: "Quelle est la durée du préavis de démission ou licenciement ?",
    answer: "La durée du préavis dépend de l'ancienneté :\n\n**Préavis de démission :**\n- Moins de 6 mois d'ancienneté : 1 semaine\n- De 6 mois à 2 ans : 2 semaines\n- Plus de 2 ans : 1 mois\n\n**Préavis de licenciement :**\n- Moins de 6 mois : 1 semaine\n- De 6 mois à 2 ans : 1 mois\n- Plus de 2 ans : 2 mois\n\n**Pour les assistants maternels (retrait d'enfant) :**\n- Moins de 3 mois : 15 jours calendaires\n- 3 mois à moins de 1 an : 1 mois\n- 1 an à moins de 2 ans : 1 mois\n- 2 ans et plus : 2 mois\n\n**Dispense de préavis :**\nL'employeur peut dispenser le salarié d'effectuer son préavis, mais doit verser l'indemnité compensatrice correspondante.",
    category: "rupture",
    keywords: ["préavis", "démission", "licenciement", "durée", "ancienneté"]
  },
  {
    id: "rupture-2",
    question: "Comment calculer l'indemnité de licenciement ?",
    answer: "L'indemnité de licenciement est due après 8 mois d'ancienneté :\n\n**Calcul de l'indemnité légale :**\n- **1/4 de mois de salaire** par année d'ancienneté pour les 10 premières années\n- **1/3 de mois de salaire** par année au-delà de 10 ans\n\n**Base de calcul :**\nSalaire de référence = moyenne la plus favorable entre :\n- Les 12 derniers mois de salaire brut\n- Les 3 derniers mois de salaire brut (proratisé sur 12 mois si primes)\n\n**Exemple (8 ans d'ancienneté, salaire 1 500€) :**\n(1 500 × 1/4) × 8 = 3 000€ d'indemnité\n\n**Cas particuliers :**\n- Pas d'indemnité en cas de faute grave ou lourde\n- L'indemnité conventionnelle ne peut être inférieure à l'indemnité légale",
    category: "rupture",
    keywords: ["indemnité", "licenciement", "calcul", "ancienneté", "faute"]
  },
  {
    id: "rupture-3",
    question: "Qu'est-ce que le retrait d'enfant pour un assistant maternel ?",
    answer: "Le retrait d'enfant est la fin du contrat spécifique aux assistants maternels :\n\n**Définition :**\nL'employeur (parent) décide de ne plus confier son enfant à l'assistant maternel, ce qui met fin au contrat.\n\n**Procédure :**\n1. Notification écrite (lettre recommandée ou remise en main propre)\n2. Respect du préavis\n3. Remise des documents de fin de contrat\n\n**Indemnités dues :**\n- **Indemnité de rupture** : 1/120e du total des salaires nets perçus pendant le contrat (après 9 mois d'ancienneté)\n- Indemnité compensatrice de préavis si non effectué\n- Indemnité compensatrice de congés payés non pris\n\n**Cas particuliers sans indemnité de rupture :**\n- Retrait pour faute grave\n- Suspension/retrait d'agrément\n- Moins de 9 mois d'ancienneté",
    category: "rupture",
    keywords: ["retrait", "enfant", "assistant maternel", "indemnité", "1/120"]
  },

  // Formation
  {
    id: "formation-1",
    question: "Quels sont les droits à la formation professionnelle ?",
    answer: "Les salariés du particulier employeur ont accès à la formation professionnelle :\n\n**Compte Personnel de Formation (CPF) :**\n- Alimentation de 500€/an (plafonné à 5 000€)\n- Accessible via moncompteformation.gouv.fr\n- Formations éligibles : certifications, VAE, permis de conduire...\n\n**Plan de développement des compétences :**\n- Formations proposées par l'employeur\n- Maintien du salaire pendant la formation\n- Prise en charge des frais par IPERIA\n\n**IPERIA** est l'organisme de référence pour la formation des salariés du particulier employeur.\n\n**Formations spécifiques :**\n- Pour les assistants maternels : formation obligatoire de 120h avant accueil + 80h dans les 3 ans\n- Formations aux premiers secours, éveil de l'enfant, accompagnement des personnes âgées...",
    category: "formation",
    keywords: ["formation", "CPF", "IPERIA", "plan", "compétences"]
  },
  {
    id: "formation-2",
    question: "Comment financer une formation ?",
    answer: "Plusieurs sources de financement sont disponibles :\n\n**1. Le CPF (Compte Personnel de Formation) :**\n- Droits acquis utilisables directement\n- Inscription sur moncompteformation.gouv.fr\n- Formations certifiantes uniquement\n\n**2. IPERIA / AGEFOS PME :**\n- Organisme collecteur pour le secteur\n- Finance les formations du plan de développement des compétences\n- Demande à faire par l'employeur ou le salarié\n\n**3. Le conseil régional :**\n- Aide pour les demandeurs d'emploi\n- Formations qualifiantes\n\n**4. Pôle emploi :**\n- Pour les personnes en recherche d'emploi\n- CPF + aide individuelle à la formation (AIF)\n\n**Démarche :**\n1. Identifier la formation souhaitée\n2. Vérifier l'éligibilité aux financements\n3. Constituer le dossier de demande\n4. Attendre l'accord avant de s'inscrire",
    category: "formation",
    keywords: ["financement", "CPF", "IPERIA", "AGEFOS", "formation"]
  },

  // Protection sociale
  {
    id: "protection-1",
    question: "Que se passe-t-il en cas de maladie du salarié ?",
    answer: "En cas de maladie, voici les règles applicables :\n\n**Obligations du salarié :**\n- Prévenir l'employeur dans les 48h\n- Envoyer l'arrêt de travail dans les 48h\n\n**Indemnisation Sécurité sociale :**\n- À partir du 4e jour d'arrêt (3 jours de carence)\n- 50% du salaire journalier de base\n- Après 3 mois d'ancienneté minimum\n\n**Complément employeur (après 1 an d'ancienneté) :**\n- Du 11e au 40e jour : maintien à 90% du salaire brut\n- Du 41e au 70e jour : maintien à 66,66% du salaire brut\n- Déduction faite des IJSS perçues\n\n**Prévoyance obligatoire :**\n- Le régime de prévoyance IRCEM complète les indemnités\n- Couverture dès le 1er jour de travail\n\n**Incidence sur le contrat :**\n- Le contrat est suspendu, pas rompu\n- L'ancienneté continue à courir",
    category: "protection",
    keywords: ["maladie", "arrêt", "indemnité", "carence", "IJSS"]
  },
  {
    id: "protection-2",
    question: "Quelles sont les garanties de prévoyance obligatoires ?",
    answer: "La convention collective impose une couverture prévoyance :\n\n**Organisme désigné :** IRCEM Prévoyance\n\n**Garanties obligatoires :**\n\n**1. Incapacité temporaire (maladie, accident) :**\n- Indemnités journalières complémentaires\n- À partir du 8e jour d'arrêt\n\n**2. Invalidité :**\n- Rente en cas d'invalidité permanente\n- Selon le taux d'invalidité reconnu\n\n**3. Décès :**\n- Capital décès versé aux ayants droit\n- Rente éducation pour les enfants\n- Rente de conjoint\n\n**Financement :**\n- Cotisation partagée : 50% employeur, 50% salarié\n- Taux global : environ 0,50% du salaire brut\n\n**Portabilité :**\n- Maintien des garanties pendant 12 mois maximum après fin du contrat\n- Sous condition d'indemnisation chômage",
    category: "protection",
    keywords: ["prévoyance", "IRCEM", "garantie", "invalidité", "décès"]
  },
  {
    id: "protection-3",
    question: "Quels sont les droits en cas de maternité ou paternité ?",
    answer: "La convention collective protège les salariés parents :\n\n**Congé maternité :**\n- Durée légale : 16 semaines (6 avant + 10 après, modulable)\n- Indemnités journalières de la Sécurité sociale\n- Protection contre le licenciement\n- Pas de condition d'ancienneté\n\n**Congé paternité :**\n- 25 jours calendaires (32 pour naissances multiples)\n- À prendre dans les 6 mois suivant la naissance\n- Indemnisé par la Sécurité sociale\n\n**Congé d'adoption :**\n- 16 semaines (ou plus selon situation)\n- Mêmes droits que le congé maternité\n\n**Congé parental d'éducation :**\n- Possible après 1 an d'ancienneté\n- Temps partiel ou suspension totale\n- Durée maximale : jusqu'aux 3 ans de l'enfant\n\n**Absences pour examens médicaux :**\n- Autorisations d'absence pour les examens prénataux obligatoires\n- Maintien de la rémunération",
    category: "protection",
    keywords: ["maternité", "paternité", "congé", "naissance", "parental"]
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
