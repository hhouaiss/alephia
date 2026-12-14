// Contenu de la page /proximite (proposition du 2026-12-09, en local, noindex) :
// Alefia, partenaire IA de proximité en Île-de-France, 60 € HT de l'heure.
// Règles : pas de tiret cadratin, rien de fictif (l'exemple chiffré est présenté comme un exemple).

export const PX_FORM_ANCHOR = '#demande';
/** Prise de rendez-vous directe (appel de 15 min) : en plus du formulaire de rappel sur les pages SEO */
export const CALENDLY_URL = 'https://calendly.com/meet-alefia/15min';

// Tarif et conditions. À VALIDER par Hassan avant mise en ligne (minimum et déplacement).
export const PRICE_HT = 60;
export const PRICE_TTC = 72;
export const CONDITIONS = [
  'Sur place : 2 h minimum. À distance : dès 1 h.',
  'Déplacement inclus à Paris et en Seine-Saint-Denis. Ailleurs en Île-de-France, les frais sont annoncés avant de venir.',
  'Pour un travail plus long, le nombre d’heures est annoncé avant de commencer.',
  'Facturé après l’intervention, à l’heure réelle.',
];

// Diagnostic offert (2026-12-14) : premier échange de 15 min par Calendly, puis travail à 60 € HT/h.
// Calendly propose Google Meet ou téléphone : ne jamais écrire « en visio » seul. Jamais « gratuit » non plus.
export const DIAG_STEPS = [
  'Diagnostic offert (15\u00a0min)',
  'Estimation en heures, avant de commencer',
  `On travaille ensemble à ${PRICE_HT}\u00a0€\u00a0HT/h, facturé après`,
];
/** Question prix identique partout (home, villes, automatisations, FAQPage JSON-LD et llms.txt). */
export const PRICE_FAQ = {
  q: 'Combien coûte l’aide d’Alefia ?',
  a: `Le premier échange est un appel de diagnostic offert de 15 minutes. On vous dit ce que l’IA peut faire pour vous et en combien d’heures. Si vous voulez continuer, c’est ${PRICE_HT} € HT de l’heure (${PRICE_TTC} € TTC), facturé après, sans abonnement, sur place en Île-de-France ou à distance.`,
};
/** Offres schema.org du Service : diagnostic offert + tarif horaire. */
export const serviceOffers = [
  {
    '@type': 'Offer',
    name: 'Diagnostic IA offert (15 min)',
    price: 0,
    priceCurrency: 'EUR',
    url: CALENDLY_URL,
  },
  {
    '@type': 'Offer',
    priceSpecification: { '@type': 'UnitPriceSpecification', price: PRICE_HT, priceCurrency: 'EUR', unitText: 'heure', valueAddedTaxIncluded: false },
  },
];

export const situations = [
  {
    title: 'Vous perdez du temps avec les tâches répétitives.',
    desc: 'Emails, devis, factures, classement, saisie de données : on automatise ce qui vous prend du temps pour rien.',
  },
  {
    title: 'Vous ne savez pas quoi faire de ChatGPT.',
    desc: 'On vous montre comment l’utiliser dans votre métier, avec vos vrais documents et vos vrais besoins.',
  },
  {
    title: 'Vous avez trop de choses à gérer.',
    desc: 'On met en place des assistants IA pour les emails, les demandes clients, les documents et le reste.',
  },
  {
    title: 'Vous avez une idée, mais pas le mode d’emploi.',
    desc: 'On regarde ensemble ce qui est possible et on vous aide à passer de l’idée à quelque chose qui marche.',
  },
];

export const services = [
  {
    title: 'On vous aide à prendre en main l’IA',
    desc: 'ChatGPT, Claude, Gemini, Microsoft Copilot… On configure vos outils, on vous montre comment vous en servir et on vous donne les bonnes habitudes.',
    example: 'Créer un assistant qui connaît vos services et vous aide à répondre à vos clients.',
  },
  {
    title: 'On fait travailler vos outils à votre place',
    desc: 'On connecte vos logiciels entre eux et on automatise les tâches répétitives, pour que vous puissiez vous concentrer sur votre métier.',
    example: 'Une demande client arrive : elle est classée et une réponse est préparée, prête à relire.',
  },
  {
    title: 'On trouve une solution à votre problème',
    desc: 'Une idée, un besoin particulier, un outil qui ne fait pas ce que vous voulez ? On étudie le sujet et on cherche ce qui vous convient.',
    example: 'Mieux vous organiser, créer un petit outil interne ou un assistant spécialisé.',
  },
];

export const steps = [
  { title: 'Vous nous expliquez votre problème.', desc: 'Un appel, un message ou un café. Pas besoin de cahier des charges de 40 pages.' },
  { title: 'On regarde ça ensemble.', desc: 'Votre façon de travailler, vos outils, et ce qui vous fait perdre du temps.' },
  { title: 'On passe à l’action.', desc: 'On configure, on crée ou on automatise avec vous. Et on vous explique ce qu’on fait.' },
  { title: 'Vous repartez avec quelque chose d’utile.', desc: 'Un outil qui tourne, des réflexes en plus, ou simplement une idée claire de ce que l’IA peut faire pour vous.' },
];

export const included = [
  'Aide et conseil sur l’IA',
  'Configuration de vos outils',
  'Formation individuelle',
  'Automatisation de vos tâches',
  'Accompagnement sur vos projets',
  'Sur place ou à distance',
];

// Exemple illustratif (pas un client réel) : à présenter comme tel sur la page.
export const example = {
  who: 'Un avocat indépendant',
  quote: 'Je perds beaucoup de temps à répondre aux emails et à préparer mes documents.',
  rows: [
    { label: 'Première intervention', desc: '2 h pour comprendre son fonctionnement et configurer un assistant.', price: '120 € HT' },
    { label: 'Deuxième intervention', desc: '5 h pour mettre en place une automatisation adaptée.', price: '300 € HT' },
    { label: 'Ensuite, s’il le souhaite', desc: 'Il rappelle quelques semaines plus tard pour faire évoluer son système.', price: 'À l’heure' },
  ],
};

export const mottos = [
  'Non, vous n’avez pas besoin de 15 abonnements IA.',
  'L’IA ne doit pas vous donner plus de travail.',
  'Pas besoin d’être ingénieur pour travailler plus simplement.',
  'On n’automatise pas votre entreprise juste pour dire qu’on fait de l’IA.',
  'Vous faites votre métier. On s’occupe du reste.',
];

// FAQ de la home (audit conversion du 2026-12-12) : lever les doutes juste avant le formulaire.
export const homeFaq = [
  PRICE_FAQ,
  { q: 'Faut-il des connaissances techniques ?', a: 'Non. On part de votre façon de travailler et de vos outils actuels, et on vous explique ce qu’on fait au fur et à mesure.' },
  { q: 'Vous vous déplacez où ?', a: 'Partout en Île-de-France. Le déplacement est inclus à Paris et en Seine-Saint-Denis. Ailleurs, les frais sont annoncés avant de venir. On peut aussi travailler à distance.' },
  { q: 'Est-ce que je m’engage sur quelque chose ?', a: 'Non. Pas d’abonnement, pas de forfait sur plusieurs mois. Vous prenez les heures dont vous avez besoin, quand vous en avez besoin.' },
  { q: 'Et mes données ?', a: 'On fixe dès le début ce qu’on peut donner à une IA, et ce qu’on ne donne jamais. Pour les données sensibles (clients, santé, juridique), on choisit des outils adaptés ou on ne passe pas par l’IA.' },
];
