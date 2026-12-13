// Pages SEO /agent-ia/[slug] : un agent IA grand public par page (Meta Muse, OpenAI dots, Claude Duet, Grok Bot...).
// Objectif : être la page française de référence "comment configurer X pour son entreprise" dès la sortie d'un outil,
// et être cité par les moteurs de réponse IA. Offre vendue : configuration à l'heure (60 € HT/h, src/data/proximite.ts).
//
// Règles :
// - Chaque fait vient d'une source listée dans `sources`, avec la date de dernière vérification (`verifiedAt`).
//   Un fait non confirmé est dit comme tel ("non confirmé à cette date"), jamais affirmé.
// - Aucun client, chiffre ou témoignage inventé. Pas de tiret cadratin.
// - Veille : à chaque nouvel agent, ajouter une entrée ici (elle sort dans le hub, le sitemap, le pied de page et llms.txt à la main).

import type { FaqItem } from './offer';

export type FranceStatus = 'disponible' | 'pas-encore' | 'non-confirme';

export interface AgentPage {
  slug: string;
  /** Nom du produit : "Muse" */
  name: string;
  /** Nom complet pour les titres : "Muse de Meta" */
  fullName: string;
  editor: string;
  /** Date de lancement, en clair */
  launched: string;
  /** Dernière vérification des faits (AAAA-MM-JJ) */
  verifiedAt: string;
  france: FranceStatus;
  /** Une phrase sur la disponibilité en France */
  franceNote: string;
  /** Prix, en clair, tel que publié */
  pricing: string;
  metaTitle: string;
  metaDescription: string;
  /** Définition courte (1 à 2 phrases), reprise en tête de page et dans le comparatif */
  definition: string;
  /** H1 sur mesure (sinon « <fullName> : le configurer pour votre entreprise. ») ; `highlight` est surligné */
  h1?: { text: string; highlight: string };
  /** Ce que fait l'agent, en général (sourcé) : section « À quoi sert » en haut de page */
  whatItDoes?: string[];
  /** Faits vérifiés */
  facts: { label: string; value: string }[];
  /** Usages possibles pour un indépendant ou une TPE (idées, pas des promesses) */
  uses: { who: string; what: string }[];
  /** Ce qu'Alefia configure pendant une séance */
  setup: string[];
  /** Précautions avant de lui confier son entreprise */
  cautions: string[];
  faq: FaqItem[];
  sources: { label: string; url: string }[];
}

export const AGENTS_VERIFIED_AT = '2026-12-11';

export const agents: AgentPage[] = [
  {
    slug: 'meta-muse',
    name: 'Muse',
    fullName: 'Muse de Meta',
    editor: 'Meta',
    launched: 'Septembre 2026 aux États-Unis, 7 décembre 2026 en France',
    verifiedAt: '2026-12-11',
    france: 'disponible',
    franceNote: 'Depuis le 7 décembre 2026, sur iOS, Android, le site muse.ai et WhatsApp, pour les plus de 18 ans.',
    pricing: 'Version gratuite avec un quota hebdomadaire. Abonnements Power (20 $ par mois, environ 21 € selon la presse française) et Max (100 $ par mois). Le prix exact en euros s’affiche avant le paiement.',
    metaTitle: 'Muse de Meta, c’est quoi ? L’application expliquée | Alefia',
    metaDescription: 'Muse, c’est l’agent IA de Meta, gratuit et disponible en France depuis le 7 décembre 2026 (application, muse.ai, WhatsApp). À quoi il sert, ce qu’il coûte, et comment l’utiliser pour son entreprise.',
    definition: 'Muse est l’agent IA personnel de Meta. Contrairement à un chatbot qui répond à une question, il mène des tâches longues à votre place et vous demande votre accord avant les actions sensibles, comme envoyer un email.',
    h1: { text: 'Muse de Meta, c’est quoi ? L’application expliquée.', highlight: 'c’est quoi ?' },
    whatItDoes: [
      'Envoyer des emails, toujours après votre accord',
      'Réserver un voyage, remplir un formulaire, naviguer sur un site à votre place',
      'Acheter pour vous, avec votre accord, via Link ou PayPal, sans voir votre numéro de carte',
      'Préparer un tableau de bord, un comparatif ou un itinéraire',
      'Continuer une tâche après que vous avez fermé l’application',
      'Travailler avec des services connectés : messagerie, agenda, Instagram, et des partenaires français comme Carrefour, Accor, SeLoger, la Fnac ou leboncoin',
    ],
    facts: [
      { label: 'Éditeur', value: 'Meta' },
      { label: 'Lancement', value: '8 septembre 2026 aux États-Unis, 7 décembre 2026 en France' },
      { label: 'Où l’utiliser', value: 'Application iOS et Android, site muse.ai et WhatsApp' },
      { label: 'Modèle', value: 'Muse Spark, le modèle de Meta' },
      { label: 'Prix en France', value: 'Gratuit avec quota, Power environ 21 € par mois, Max environ 100 € par mois' },
      { label: 'Sécurité', value: 'Chaque agent tourne dans sa propre machine virtuelle. Les actions sensibles attendent votre validation.' },
    ],
    uses: [
      { who: 'Un commerçant', what: 'Préparer chaque semaine les publications Instagram et Facebook à partir des nouveautés de la boutique, prêtes à valider.' },
      { who: 'Un indépendant', what: 'Suivre une liste de tâches de fond : relancer un fournisseur, comparer des offres, préparer un déplacement.' },
      { who: 'Un artisan', what: 'Rassembler les informations d’un client et préparer un premier message de réponse, à relire avant l’envoi.' },
    ],
    setup: [
      'Choisir entre la version gratuite et un abonnement selon votre usage',
      'Séparer compte personnel et usage professionnel',
      'Écrire les consignes de l’agent : qui vous êtes, ce que vous vendez, votre façon d’écrire',
      'Définir ce qu’il peut faire seul et ce qui doit toujours passer par vous',
      'Tester sur trois tâches réelles de votre semaine, et garder ce qui marche',
    ],
    cautions: [
      'Muse s’appuie sur l’écosystème Meta. Vérifiez quelles données de vos comptes il peut lire avant de le connecter.',
      'Ne lui confiez pas de données clients sensibles sans avoir vérifié les conditions d’utilisation professionnelles.',
      'Gardez la validation humaine sur tout ce qui part vers un client.',
    ],
    faq: [
      { q: 'C’est quoi l’application Muse ?', a: 'Muse est l’application de l’agent IA personnel de Meta, lancée en France le 7 décembre 2026. Vous lui confiez une tâche (un email, une réservation, une recherche), il la mène à votre place et vous demande votre accord avant les actions importantes.' },
      { q: 'À quoi sert Muse ?', a: 'À déléguer des tâches du quotidien : envoyer un email, réserver, remplir un formulaire, comparer des offres, acheter avec votre accord. Pour une entreprise, il peut préparer des messages, des recherches ou des publications, à relire avant l’envoi.' },
      { q: 'Muse est-il disponible en France ?', a: 'Oui, depuis le 7 décembre 2026, sur iOS, Android, le site muse.ai et WhatsApp, pour les plus de 18 ans.' },
      { q: 'Combien coûte Muse ?', a: 'Une version gratuite existe, avec un quota hebdomadaire. Meta affiche deux abonnements : Power à 20 $ par mois (environ 21 € selon la presse française) et Max à 100 $ par mois. Le prix exact en euros s’affiche avant le paiement.' },
      { q: 'Quelle différence entre Muse et Meta AI ?', a: 'Meta AI est un assistant qui répond à vos questions. Muse est un agent : il mène des tâches sur la durée, avec ses propres outils, et vous demande votre accord avant les actions sensibles.' },
      { q: 'Muse est-il utile pour une petite entreprise ?', a: 'Pour les tâches répétitives de communication et d’organisation, oui. Pour des automatisations entre vos logiciels de gestion, d’autres outils sont souvent plus adaptés. On vous aide à choisir.' },
    ],
    sources: [
      { label: 'Meta : lancement de Muse en France (décembre 2026)', url: 'https://about.fb.com/fr/news/2026/12/lancement-de-muse-en-france-un-assistant-ia-personnalise-que-vous-controlez/' },
      { label: 'iPhoneSoft : Muse arrive en France sur iPhone', url: 'https://iphonesoft.fr/2026/12/07/meta-agent-ia-muse-france-iphone' },
      { label: 'Le Fil IA : version gratuite et abonnements de Muse', url: 'https://www.lefilia.fr/article/6583942-muse-de-meta-en-france-une-version-gratuite-avec-quota-et-des-abonnements-a-21-et-100-euros-par-mois' },
      { label: 'L’Éclaireur Fnac : prix de Muse en France', url: 'https://leclaireur.fnac.com/article/703544-muse-lagent-ia-de-meta-qui-agit-a-votre-place-est-disponible-en-france/' },
      { label: 'TechCrunch : lancement de Muse (septembre 2026)', url: 'https://techcrunch.com/2026/09/08/meta-debuts-its-muse-ai-agent-will-consumers-trust-it/' },
      { label: 'Siècle Digital : quelles tâches confier à Muse', url: 'https://siecledigital.fr/2026/12/08/muse-arrive-en-europe-quelles-taches-peut-on-confier-au-nouvel-agent-ia-de-meta/' },
    ],
  },
  {
    slug: 'openai-dots',
    name: 'dots',
    fullName: 'dots d’OpenAI',
    editor: 'OpenAI',
    launched: '29 septembre 2026 (DevDay)',
    verifiedAt: '2026-12-11',
    france: 'disponible',
    franceNote: 'Depuis le 2 décembre 2026 pour les abonnés ChatGPT Plus, Pro, Business Standard et Business Premium de 18 ans et plus. L’accès sur Plus est progressif.',
    pricing: 'Inclus sans surcoût dans ChatGPT Plus, Pro, Business Standard et Business Premium, et activé par défaut pour Enterprise. Non inclus dans la version gratuite.',
    metaTitle: 'dots d’OpenAI : le configurer pour votre entreprise | Alefia',
    metaDescription: 'Les dots d’OpenAI sont des agents IA qui travaillent en continu dans ChatGPT. Ce qu’ils font, qui y a accès, et comment en configurer un pour votre TPE. Aide en Île-de-France, 60 € HT/h.',
    definition: 'Les dots sont des agents d’OpenAI qui travaillent en continu dans ChatGPT. Chaque dot a son propre ordinateur dans le cloud, apprend de vos retours et peut avancer vers vos objectifs 24 heures sur 24.',
    facts: [
      { label: 'Éditeur', value: 'OpenAI' },
      { label: 'Lancement', value: '29 septembre 2026, au DevDay d’OpenAI' },
      { label: 'Où l’utiliser', value: 'Dans ChatGPT sur ordinateur, web et mobile. Selon plusieurs sources, aussi depuis Slack et Teams.' },
      { label: 'Modèle', value: 'GPT-6 Astra, selon OpenAI' },
      { label: 'Connexions', value: 'Plus de 4 000 applications via l’écosystème de plugins d’OpenAI, selon votre compte' },
      { label: 'API', value: 'Pas d’API annoncée à cette date' },
    ],
    uses: [
      { who: 'Un consultant', what: 'Un dot qui prépare chaque matin un point sur vos emails importants, vos rendez-vous et vos relances à faire.' },
      { who: 'Une petite équipe', what: 'Un dot dans Slack qui répond aux questions internes à partir de vos documents et prépare les comptes rendus.' },
      { who: 'Un commerçant en ligne', what: 'Un dot qui surveille les commandes et les messages clients et prépare les réponses à valider.' },
    ],
    setup: [
      'Vérifier que votre abonnement ChatGPT donne accès aux dots',
      'Définir un objectif clair pour le dot : une mission, pas dix',
      'Connecter seulement les applications utiles, avec les droits minimum',
      'Écrire ses consignes et lui donner vos documents de référence',
      'Prévoir les validations : ce qu’il prépare, ce qu’il envoie seul',
    ],
    cautions: [
      'Un dot travaille en continu : surveillez la consommation et les actions qu’il mène.',
      'Pour une entreprise, préférez un abonnement professionnel (Business) pour la gestion des données.',
      'Certaines fonctions annoncées (adresse email du dot, participation aux réunions) ne sont pas encore disponibles partout.',
      'Les paiements par ChatGPT Wallet ne fonctionnent qu’aux États-Unis : en France, le dot prépare le panier mais ne passe pas commande seul.',
    ],
    faq: [
      { q: 'Les dots sont-ils disponibles en France ?', a: 'Oui, depuis le 2 décembre 2026, pour les abonnés ChatGPT Plus, Pro, Business Standard et Business Premium de 18 ans et plus. Sur Plus, l’accès est progressif : selon votre compte, ils peuvent ne pas encore apparaître.' },
      { q: 'Combien coûte un dot ?', a: 'Il n’y a pas d’abonnement séparé. Les dots sont inclus sans surcoût dans ChatGPT Plus, Pro, Business Standard et Business Premium. La version gratuite n’y donne pas accès.' },
      { q: 'Quelle différence entre un dot et un GPT personnalisé ?', a: 'Un GPT personnalisé répond quand vous lui parlez. Un dot travaille de lui-même, sur la durée, avec son propre ordinateur et vos applications connectées.' },
      { q: 'Peut-on connecter un dot à nos logiciels ?', a: 'Oui pour les applications proposées dans l’écosystème d’OpenAI. Pour un logiciel métier absent de la liste, on regarde les autres solutions ensemble.' },
    ],
    sources: [
      { label: 'OpenAI : Introducing dots', url: 'https://openai.com/index/introducing-dots/' },
      { label: 'Siècle Digital : OpenAI déploie ses dots en France', url: 'https://siecledigital.fr/2026/12/03/openai-deploie-ses-dots-en-france-une-nouvelle-generation-dagents-ia-capables-daccomplir-des-taches-en-toute-autonomie/' },
      { label: 'BetaNews : dots ouverts à Plus et à l’Europe', url: 'https://betanews.com/article/chatgpt-dots-plus-europe-wallet/' },
      { label: 'The Seattle Times : OpenAI ouvre dots à plus d’utilisateurs', url: 'https://www.seattletimes.com/business/openai-rolls-out-its-always-on-agent-dots-to-more-users/' },
      { label: 'DataCamp : OpenAI dots expliqué', url: 'https://www.datacamp.com/blog/openai-dots' },
    ],
  },
  {
    slug: 'google-gemini-agent',
    name: 'Agent Gemini',
    fullName: 'Agent Gemini de Google',
    editor: 'Google',
    launched: 'Octobre 2026, déploiement mondial annoncé le 9 décembre 2026',
    verifiedAt: '2026-12-11',
    france: 'disponible',
    franceNote: 'Déploiement mondial progressif depuis le 9 décembre 2026, France comprise selon le Journal du Net. Les clients Workspace existants le reçoivent dans les semaines qui suivent.',
    pricing: 'Intégré à Google Workspace Business pour les nouveaux clients. Forfaits Team Standard (essai gratuit de 30 jours, jusqu’à 5 postes) et Team Premium sans prix publié à cette date.',
    metaTitle: 'Agent Gemini de Google : le configurer pour votre entreprise | Alefia',
    metaDescription: 'L’agent Gemini de Google arrive dans Workspace pour les entreprises de toute taille. Ce qu’il fait, ce qu’on sait des prix, et comment le configurer pour votre TPE. Aide en Île-de-France, 60 € HT/h.',
    definition: 'L’agent Gemini est l’agent de travail de Google pour les entreprises. Il mène des tâches sur la durée dans Gmail, Docs, Sheets et vos autres outils, et peut s’appuyer sur des « minis », des agents spécialisés que vous pilotez en langage courant.',
    facts: [
      { label: 'Éditeur', value: 'Google (Google Cloud)' },
      { label: 'Lancement', value: 'Présenté en octobre 2026, déploiement mondial progressif à partir du 9 décembre 2026' },
      { label: 'Où l’utiliser', value: 'Web, iOS et Android, dans les applications Workspace et dans Slack. Une application de bureau est annoncée.' },
      { label: 'Modèles', value: 'Gemini 4 Neon par défaut. Les administrateurs peuvent activer Claude Opus 5.5 et Claude Sonnet 5.5, et les modèles d’OpenAI arrivent en préversion.' },
      { label: 'Minis', value: 'Agents spécialisés, personnels ou d’équipe. Un mini d’équipe a sa propre adresse email. En préversion au 9 décembre 2026.' },
      { label: 'Données', value: 'Google indique que les données de l’entreprise ne servent pas à entraîner ses modèles.' },
      { label: 'Prix', value: 'Non publiés à cette date' },
    ],
    uses: [
      { who: 'Un cabinet de conseil', what: 'Préparer chaque semaine un point sur les dossiers en cours à partir de Gmail, Drive et de l’agenda.' },
      { who: 'Une petite équipe commerciale', what: 'Un mini d’équipe qui reçoit les demandes de devis par email et prépare une première réponse à valider.' },
      { who: 'Un indépendant', what: 'Mettre à jour un tableau de suivi dans Sheets à partir des emails clients, puis préparer les relances.' },
    ],
    setup: [
      'Vérifier que votre abonnement Workspace donne accès à l’agent, ou choisir le forfait Team adapté',
      'Régler dans la console d’administration qui y a accès et quels modèles sont autorisés',
      'Ranger vos documents de référence dans Drive pour que l’agent s’en serve',
      'Écrire les consignes de l’agent et créer un premier mini pour une tâche répétitive',
      'Définir ce qu’il prépare et ce qui doit toujours passer par votre validation',
    ],
    cautions: [
      'Les minis sont en préversion à cette date : testez-les sur des tâches sans risque avant de leur confier des clients.',
      'Un mini d’équipe a sa propre adresse email : décidez à l’avance ce qu’il a le droit d’envoyer seul.',
      'Les prix ne sont pas publiés à cette date. Vérifiez le coût dans votre console avant d’étendre l’usage à toute l’équipe.',
    ],
    faq: [
      { q: 'L’agent Gemini est-il disponible en France ?', a: 'Google a annoncé le 9 décembre 2026 un déploiement mondial progressif, France comprise selon le Journal du Net. Les nouveaux clients Workspace y ont accès en premier, les clients existants le reçoivent dans les semaines qui suivent.' },
      { q: 'Combien coûte l’agent Gemini ?', a: 'Au 11 décembre 2026, Google n’a pas publié de prix. L’agent est intégré à Workspace Business pour les nouveaux clients, et le forfait Team Standard propose un essai gratuit de 30 jours, jusqu’à 5 postes.' },
      { q: 'Faut-il utiliser Google Workspace ?', a: 'Pas forcément. Google indique que les forfaits Team Standard et Team Premium sont ouverts aux équipes, quel que soit leur outil de bureautique. L’agent reste plus simple à exploiter si vos emails et documents sont déjà chez Google.' },
      { q: 'Qu’est-ce qu’un mini ?', a: 'Un agent spécialisé dans une seule tâche, que vous pilotez en langage courant. Un mini d’équipe a sa propre identité et sa propre adresse email. Les minis sont en préversion à cette date.' },
    ],
    sources: [
      { label: 'Google Cloud : Scaling the Gemini agent for every business (9 décembre 2026)', url: 'https://cloud.google.com/blog/products/ai-machine-learning/whats-new-gemini-agent' },
      { label: 'Journal du Net : Google dévoile Gemini Agent', url: 'https://www.journaldunet.com/en/1560073-google-unveils-gemini-agent-for-workspace-to-compete-with-claude-and-chatgpt/' },
      { label: 'Futurum : l’agent Gemini passe au mondial', url: 'https://futurumgroup.com/insights/google-gemini-agent-goes-global-can-it-win-outside-workspace/' },
    ],
  },
  {
    slug: 'claude-duet',
    name: 'Claude Duet',
    fullName: 'Claude Duet d’Anthropic',
    editor: 'Anthropic',
    launched: 'Octobre 2026 en préversion aux États-Unis, puis plus de 150 pays',
    verifiedAt: '2026-12-11',
    france: 'pas-encore',
    franceNote: 'Anthropic ne l’a pas encore ouvert dans l’Espace économique européen, au Royaume-Uni ni en Suisse à cette date.',
    pricing: 'Sans surcoût pour les abonnés Claude Pro, Max, Ultra et Team, dans les limites d’usage de Claude.',
    metaTitle: 'Claude Duet en France : disponibilité et configuration | Alefia',
    metaDescription: 'Claude Duet, l’agent proactif d’Anthropic, n’est pas encore ouvert en France. Ce qu’il fait, quand l’attendre, et comment préparer votre entreprise. Accompagnement IA en Île-de-France.',
    definition: 'Claude Duet est l’agent de travail proactif d’Anthropic. Il surveille les services que vous lui connectez, comme vos emails, votre agenda et vos messageries, et commence des tâches de lui-même, avec sa propre machine virtuelle et son propre navigateur.',
    facts: [
      { label: 'Éditeur', value: 'Anthropic' },
      { label: 'Lancement', value: 'Octobre 2026 en préversion (États-Unis), sortie de préversion le 10 décembre 2026 dans 153 pays' },
      { label: 'Modèle par défaut', value: 'Claude Opus 5.5' },
      { label: 'Abonnements', value: 'Claude Pro, Max, Ultra et Team, sans surcoût' },
      { label: 'Disponibilité', value: 'Pas encore dans l’Espace économique européen (donc pas en France), au Royaume-Uni ni en Suisse' },
      { label: 'Sécurité', value: 'Duet ne voit pas vos mots de passe quand vous lui donnez accès à un compte' },
    ],
    uses: [
      { who: 'Un avocat ou un consultant', what: 'Repérer dans les emails les demandes qui attendent une réponse et préparer les brouillons.' },
      { who: 'Un dirigeant de TPE', what: 'Préparer chaque rendez-vous de l’agenda avec les derniers échanges et documents liés.' },
      { who: 'Une petite équipe', what: 'Suivre les fils de discussion et signaler ce qui est bloqué.' },
    ],
    setup: [
      'Mettre en place dès maintenant Claude (Pro ou Team) et ses projets, qui servent de base à Duet',
      'Ranger vos documents de référence pour qu’un agent puisse s’en servir',
      'Lister les tâches que vous voudrez lui confier en premier',
      'Activer et régler Duet dès son ouverture en France',
    ],
    cautions: [
      'Un agent proactif lit vos emails et votre agenda : décidez à l’avance ce qu’il a le droit de lire et de faire.',
      'N’utilisez pas de moyen de contournement pour y accéder depuis la France : vous sortiriez du cadre des conditions d’Anthropic.',
    ],
    faq: [
      { q: 'Claude Duet est-il disponible en France ?', a: 'Pas encore. Au 11 décembre 2026, Anthropic ne l’a pas ouvert dans l’Espace économique européen, au Royaume-Uni ni en Suisse. Nous mettons cette page à jour dès que ça change.' },
      { q: 'Combien coûtera Claude Duet ?', a: 'Là où il est ouvert, Duet est inclus sans surcoût dans les abonnements Claude Pro, Max, Ultra et Team, dans les limites d’usage de Claude.' },
      { q: 'Que puis-je faire en attendant ?', a: 'Vous servir de Claude dès maintenant, avec des projets bien configurés et vos documents de référence. Le jour où Duet ouvre en France, votre base est prête.' },
      { q: 'Quelle différence entre Claude Duet et Claude ?', a: 'Claude répond quand vous lui écrivez. Duet prend l’initiative : il surveille vos services connectés et commence des tâches de lui-même.' },
    ],
    sources: [
      { label: 'Anthropic : Claude Duet sort de préversion', url: 'https://claude.com/resources/articles/claude-duet-waitlist-lifted' },
      { label: 'Centre d’aide Claude : bien démarrer avec Claude Duet', url: 'https://support.claude.com/en/articles/17631495-get-started-with-claude-duet' },
      { label: 'MacRumors : Anthropic lance Claude Duet', url: 'https://www.macrumors.com/2026/10/21/anthropic-claude-duet/' },
      { label: 'The Decoder : ouverture dans plus de 150 pays', url: 'https://the-decoder.com/anthropic-officially-launches-claude-duet-in-more-than-150-countries-without-a-waitlist/' },
      { label: 'TestingCatalog : fin de la préversion', url: 'https://www.testingcatalog.com/anthropic-takes-claude-duet-out-of-research-preview/' },
    ],
  },
  {
    slug: 'grok-bot',
    name: 'Grok Bot',
    fullName: 'Grok Bot de xAI',
    editor: 'xAI',
    launched: '11 août 2026, en bêta',
    verifiedAt: '2026-12-11',
    france: 'disponible',
    franceNote: 'Utilisé depuis la France par Alefia en décembre 2026. xAI ne publie pas de liste officielle des pays ouverts.',
    pricing: 'Selon des sources tierces : inclus dans l’abonnement SuperGrok Heavy, ou via certaines offres Cursor. Prix officiels à vérifier sur le site de xAI.',
    metaTitle: 'Grok Bot de xAI : le configurer pour votre entreprise | Alefia',
    metaDescription: 'Grok Bot, l’agent IA de xAI, ajoute des connecteurs pour les petites entreprises (QuickBooks, HubSpot, WhatsApp Business, Shopify). Ce qu’il fait et comment le configurer pour votre TPE. Aide en Île-de-France, 60 € HT/h.',
    definition: 'Grok Bot est l’agent IA de xAI. Il donne accès à des « Bots », des agents qui ont chacun leur ordinateur dans le cloud et peuvent se connecter à vos applications et sites web.',
    facts: [
      { label: 'Éditeur', value: 'xAI' },
      { label: 'Lancement', value: '11 août 2026, en bêta' },
      { label: 'Connecteurs pour petites entreprises', value: 'Douze ajoutés le 2 décembre 2026, dont QuickBooks, Gusto, HubSpot, WhatsApp Business et Shopify' },
      { label: 'Validation', value: 'Un contrôle automatique décide quand l’agent doit vous demander votre accord' },
      { label: 'Disponibilité en France', value: 'Utilisé depuis la France par Alefia (décembre 2026)' },
    ],
    uses: [
      { who: 'Un commerçant en ligne', what: 'Suivre les commandes Shopify et préparer les réponses aux clients sur WhatsApp Business.' },
      { who: 'Un indépendant', what: 'Préparer des factures et relancer les clients en retard, avec votre validation.' },
      { who: 'Une petite équipe commerciale', what: 'Mettre à jour le CRM après chaque échange.' },
    ],
    setup: [
      'Comparer avec les autres agents (Muse, dots, agent Gemini) pour le même besoin',
      'Choisir l’abonnement qui donne accès à Grok Bot',
      'Connecter seulement les applications utiles, avec les droits minimum',
      'Écrire les consignes de chaque Bot et fixer ce qui doit passer par votre validation',
    ],
    cautions: [
      'Produit en bêta : pas de choix du modèle, droits peu détaillés et pas de journal d’audit intégré selon plusieurs tests.',
      'Plusieurs connecteurs (QuickBooks, Gusto) visent surtout le marché américain. Vérifiez qu’ils correspondent à vos logiciels.',
    ],
    faq: [
      { q: 'Grok Bot est-il disponible en France ?', a: 'Oui : nous l’utilisons depuis la France en décembre 2026. xAI ne publie pas de liste officielle des pays ouverts, et certains connecteurs visent surtout le marché américain.' },
      { q: 'À qui s’adresse Grok Bot ?', a: 'Aux indépendants et aux petites équipes qui veulent un agent capable d’agir dans leurs applications : comptabilité, CRM, messagerie, boutique en ligne.' },
      { q: 'Grok Bot ou un autre agent ?', a: 'Grok Bot est intéressant si vous utilisez ses connecteurs (Shopify, HubSpot, WhatsApp Business). Si vous travaillez déjà dans ChatGPT ou Google Workspace, les dots ou l’agent Gemini seront plus simples. Pour des automatisations entre vos logiciels, des outils comme Make ou n8n restent souvent plus fiables.' },
    ],
    sources: [
      { label: 'DataNorth : 12 connecteurs pour petites entreprises', url: 'https://datanorth.ai/news/grok-bot-small-business-connectors' },
      { label: 'Beam AI : Grok Bot en entreprise', url: 'https://beam.ai/agentic-insights/grok-bot-enterprise-ai-agents' },
    ],
  },
];

export const agentBySlug = (slug: string) => agents.find((a) => a.slug === slug);

export const FRANCE_LABEL: Record<FranceStatus, string> = {
  disponible: 'Disponible en France',
  'pas-encore': 'Pas encore en France',
  'non-confirme': 'Non confirmé en France',
};

/** "11 décembre 2026" */
export const frDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Paris' });
