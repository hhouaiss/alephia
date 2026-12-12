// Guides pas à pas, rattachés à une fiche agent : /agent-ia/<agent>/<guide>.
// Objectif SEO/GEO : prendre les recherches de longue traîne ("meta muse whatsapp", "meta muse prix", "comment utiliser meta muse")
// pendant que le sujet est neuf, et être la page française que les moteurs de réponse IA citent.
//
// Règles (mêmes que src/data/agents.ts) :
// - Chaque fait vient d'une source listée, avec la date de vérification. Ce qui n'est pas publié est dit comme tel.
// - Les réglages décrits d'après une version américaine sont signalés comme pouvant différer en France.
// - Aucun client, chiffre de gain ou témoignage inventé. Pas de tiret cadratin.

import type { FaqItem } from './offer';

export type GuideBlock =
  | { kind: 'p'; text: string }
  | { kind: 'steps'; items: { title: string; desc: string }[] }
  | { kind: 'list'; items: string[] }
  | { kind: 'table'; head: string[]; rows: string[][]; note?: string }
  | { kind: 'note'; text: string };

export interface Guide {
  /** slug de l'agent (src/data/agents.ts) */
  agent: string;
  slug: string;
  /** Libellé court pour les listes et le fil d'Ariane */
  label: string;
  verifiedAt: string;
  metaTitle: string;
  metaDescription: string;
  kicker: string;
  h1: string;
  highlight: string;
  /** Réponse directe en 2 ou 3 phrases, en tête de page (reprise par les moteurs de réponse) */
  answer: string;
  sections: { h2: string; blocks: GuideBlock[] }[];
  faq: FaqItem[];
  sources: { label: string; url: string }[];
}

const META_FR = { label: 'Meta : lancement de Muse en France (7 décembre 2026)', url: 'https://about.fb.com/fr/news/2026/12/lancement-de-muse-en-france-un-assistant-ia-personnalise-que-vous-controlez/' };
const SFEIR = { label: 'SFEIR : prix, quotas et limites de Muse en France', url: 'https://www.sfeir.com/articles/meta-muse-prix/' };
const ECRAN = { label: 'EcranMobile : sur quels appareils Muse est disponible', url: 'https://www.ecranmobile.fr/actu/i/98938638/muse-meta-appareils-environnements-disponible' };
const WA_FAQ = { label: 'WhatsApp : associer son compte WhatsApp à Muse', url: 'https://faq.whatsapp.com/1516007700293140/?locale=fr_FR' };
const META_SUB = { label: 'Meta : s’abonner à Muse', url: 'https://www.meta.com/fr-fr/help/subscriptions/1627861775532967/' };
const FILIA = { label: 'Le Fil IA : version gratuite et abonnements de Muse', url: 'https://www.lefilia.fr/article/6583942-muse-de-meta-en-france-une-version-gratuite-avec-quota-et-des-abonnements-a-21-et-100-euros-par-mois' };
const DATACAMP = { label: 'DataCamp : tutoriel Muse (version américaine, octobre 2026)', url: 'https://www.datacamp.com/tutorial/meta-muse-tutorial' };

export const guides: Guide[] = [
  // ---------------------------------------------------------------- Muse : premiers pas
  {
    agent: 'meta-muse',
    slug: 'premiers-pas',
    label: 'Bien démarrer avec Muse',
    verifiedAt: '2026-12-11',
    metaTitle: 'Comment utiliser Meta Muse : bien démarrer en 6 étapes | Alefia',
    metaDescription: 'Installer Muse, régler les autorisations, couper l’entraînement sur vos données, connecter un premier service et lancer une première tâche. Le guide pas à pas, vérifié le 11 décembre 2026.',
    kicker: 'Guide Muse · Premiers pas',
    h1: 'Comment utiliser Meta Muse : bien démarrer en 6 étapes.',
    highlight: 'bien démarrer en 6 étapes',
    answer: 'Muse s’utilise depuis l’application iOS ou Android, le site muse.ai ou WhatsApp, à partir de 18 ans. Avant de lui confier quoi que ce soit, réglez trois choses : les autorisations (qu’il vous demande toujours avant d’agir), l’utilisation de vos échanges pour entraîner l’IA (activée par défaut), et les services qu’il peut voir. Ensuite, commencez par une tâche simple et sans risque.',
    sections: [
      {
        h2: 'Où utiliser Muse en France',
        blocks: [
          { kind: 'p', text: 'Muse est ouvert en France depuis le 7 décembre 2026, pour les personnes de 18 ans et plus. C’est le même agent partout, avec la même mémoire : vous pouvez commencer une tâche sur votre téléphone et la suivre sur ordinateur.' },
          { kind: 'list', items: [
            'Application iPhone et Android (et sur montre Apple Watch ou Wear OS)',
            'Navigateur, sur le site muse.ai',
            'WhatsApp, sans application à installer en plus',
            'Apple CarPlay en voiture',
          ] },
          { kind: 'note', text: 'Pas encore en France à cette date : Muse sur les lunettes Meta (annoncé « dans les mois à venir »), le boîtier Muse Charm (vendu aux États-Unis) et Muse dans les messages privés Instagram.' },
        ],
      },
      {
        h2: 'Les 6 étapes pour bien démarrer',
        blocks: [
          { kind: 'steps', items: [
            { title: 'Installez Muse ou ouvrez muse.ai', desc: 'Connectez-vous avec votre compte Meta. Si vous comptez l’utiliser pour votre activité, réfléchissez dès maintenant au compte que vous utilisez : personnel ou dédié au travail.' },
            { title: 'Réglez les autorisations sur « toujours demander »', desc: 'Muse demande déjà votre accord avant les actions importantes, comme envoyer un email ou acheter. Au début, choisissez le réglage le plus strict dans les paramètres d’autorisations, puis assouplissez-le quand vous lui faites confiance sur une tâche précise.' },
            { title: 'Décidez si vos échanges servent à entraîner l’IA', desc: 'Le réglage d’amélioration des modèles est activé par défaut. Il se coupe dans les paramètres, rubrique contrôle des données, et la désactivation vaut aussi pour vos échanges passés.' },
            { title: 'Présentez-vous à Muse', desc: 'Donnez-lui le contexte utile : votre métier, vos clients, votre façon d’écrire. Vous pouvez aussi lui donner un nom et une personnalité. Il retient vos préférences, et vous choisissez ce qu’il garde ou oublie.' },
            { title: 'Connectez un seul service pour commencer', desc: 'Votre messagerie ou votre agenda, par exemple. Lisez l’écran d’autorisation avant de valider : selon le service, Muse peut seulement lire, ou aussi modifier et supprimer.' },
            { title: 'Lancez une première tâche sans risque', desc: 'Une recherche, un comparatif, un brouillon de message. Regardez comment il travaille et ce qu’il vous demande, avant de lui confier quelque chose qui touche vos clients ou votre argent.' },
          ] },
          { kind: 'note', text: 'Les noms exacts des menus peuvent varier d’une version à l’autre. Les guides détaillés publiés à ce jour décrivent surtout la version américaine.' },
        ],
      },
      {
        h2: 'Comment marchent les autorisations',
        blocks: [
          { kind: 'p', text: 'Muse n’a pas accès à vos mots de passe ni à vos coordonnées bancaires. Quand une action le demande, il vous présente une demande d’autorisation. Dans la version américaine, vous pouvez accepter une seule fois, pour toute la tâche, pour un site, toujours, ou refuser.' },
          { kind: 'p', text: 'Pour une entreprise, la règle la plus sûre : « une seule fois » pour tout ce qui part vers un client ou qui coûte de l’argent, et « toujours » seulement pour des actions sans conséquence, comme consulter un site.' },
        ],
      },
      {
        h2: 'Vos données : ce qu’il faut savoir',
        blocks: [
          { kind: 'list', items: [
            'Chaque Muse tourne dans sa propre machine virtuelle. Selon Meta, ces données ne sont pas partagées avec ses systèmes publicitaires.',
            'Vos messages privés (emails, messages Instagram) ne servent pas à entraîner l’IA, selon Meta. Le reste des échanges, oui, tant que vous n’avez pas coupé le réglage.',
            'Vous pouvez télécharger vos données Muse, ou tout remettre à zéro. La remise à zéro efface l’historique, les fichiers et les tâches en cours, sans retour possible.',
          ] },
        ],
      },
    ],
    faq: [
      { q: 'Faut-il un compte Facebook pour utiliser Muse ?', a: 'Il faut un compte Meta, notamment pour s’abonner et pour relier Muse à WhatsApp. Meta ne détaille pas les écrans d’inscription dans son annonce française.' },
      { q: 'Muse est-il gratuit ?', a: 'Oui, avec une limite d’usage que Meta ne chiffre pas. Des abonnements payants donnent plus de capacité. Voir notre guide des prix de Muse.' },
      { q: 'Muse peut-il agir sans mon accord ?', a: 'Pour les actions importantes, comme envoyer un email ou acheter, il demande votre accord. Vous pouvez rendre ce réglage plus strict pour qu’il demande avant toute action.' },
      { q: 'Muse fonctionne-t-il sur ordinateur ?', a: 'Oui, dans le navigateur sur muse.ai. Une application Mac et une extension Chrome existent, mais Meta ne précise pas si elles sont ouvertes en France.' },
    ],
    sources: [META_FR, SFEIR, ECRAN, DATACAMP],
  },

  // ---------------------------------------------------------------- Muse : WhatsApp
  {
    agent: 'meta-muse',
    slug: 'whatsapp',
    label: 'Utiliser Muse sur WhatsApp',
    verifiedAt: '2026-12-11',
    metaTitle: 'Muse sur WhatsApp : c’est quoi, et comment l’utiliser ? | Alefia',
    metaDescription: 'Muse sur WhatsApp, c’est l’agent IA de Meta, joignable dans WhatsApp comme un contact. Ce qu’il fait, comment le connecter (aucun numéro à enregistrer) et les pièges à éviter. Vérifié le 11 décembre 2026.',
    kicker: 'Guide Muse · WhatsApp',
    h1: 'Muse sur WhatsApp : c’est quoi, et comment l’utiliser ?',
    highlight: 'c’est quoi',
    answer: 'Muse sur WhatsApp, c’est Muse, l’agent IA de Meta, à qui vous écrivez dans WhatsApp comme à un contact : il mène des tâches pour vous et vous demande votre accord avant les actions importantes. Il n’y a pas de numéro à ajouter à vos contacts : ouvrez l’application Muse, touchez « Connecter à WhatsApp » (ou Paramètres puis WhatsApp), validez, et vous arrivez dans la discussion avec votre agent sur WhatsApp. C’est le même Muse que dans l’application, avec la même mémoire.',
    sections: [
      {
        h2: 'C’est quoi, Muse sur WhatsApp ?',
        blocks: [
          { kind: 'p', text: 'Muse est l’agent IA personnel de Meta, ouvert en France le 7 décembre 2026 pour les plus de 18 ans. Un agent ne se contente pas de répondre à une question : il mène une tâche jusqu’au bout (chercher, comparer, préparer un email, réserver), et vous demande votre accord avant d’envoyer ou de payer.' },
          { kind: 'p', text: 'Sur WhatsApp, vous lui écrivez comme à un contact. C’est le même Muse que dans l’application ou sur muse.ai, avec la même mémoire. Ce n’est pas Meta AI, l’assistant qui répond aux questions dans WhatsApp : Muse, lui, agit à votre place.' },
          { kind: 'note', text: 'Muse est gratuit, avec une limite d’usage hebdomadaire. Des abonnements payants existent pour un usage intensif : voir notre guide des prix de Muse.' },
        ],
      },
      {
        h2: 'Connecter Muse à WhatsApp, pas à pas',
        blocks: [
          { kind: 'steps', items: [
            { title: 'Mettez WhatsApp à jour', desc: 'La dernière version de WhatsApp est nécessaire.' },
            { title: 'Ouvrez l’application Muse', desc: 'Connecté à votre compte Meta, dans un pays où Muse est disponible, comme la France.' },
            { title: 'Touchez « Connecter à WhatsApp »', desc: 'Ou passez par Paramètres, puis WhatsApp. Confirmez avec « Connecter ».' },
            { title: 'Écrivez à Muse dans WhatsApp', desc: 'Vous êtes redirigé vers la discussion avec votre agent. Écrivez-lui comme à un contact.' },
          ] },
          { kind: 'p', text: 'Pour défaire le lien, la même rubrique des paramètres de Muse permet de dissocier votre compte WhatsApp.' },
        ],
      },
      {
        h2: 'Attention aux faux numéros',
        blocks: [
          { kind: 'p', text: 'Meta n’a publié aucun numéro pour joindre Muse. Un site, une publicité ou un message qui vous propose d’enregistrer « le numéro de Muse » n’est pas officiel. Ne lui transmettez ni code, ni document, ni moyen de paiement.' },
          { kind: 'p', text: 'Des services tiers proposent aussi de brancher Muse sur vos propres conversations WhatsApp. Ce n’est pas la même chose que discuter avec Muse dans WhatsApp, et ce n’est pas proposé par Meta.' },
        ],
      },
      {
        h2: 'Ce que Muse sur WhatsApp change pour un indépendant',
        blocks: [
          { kind: 'p', text: 'L’intérêt est pratique : vous confiez une tâche à Muse depuis l’application que vous ouvrez déjà cent fois par jour, entre deux rendez-vous. Il la mène ensuite, et revient vers vous dans WhatsApp quand il a besoin de votre accord.' },
          { kind: 'list', items: [
            'Lui demander, en sortant d’un rendez-vous, de préparer un récapitulatif à envoyer au client (à relire avant envoi)',
            'Lui confier une recherche ou un comparatif pendant que vous êtes sur le terrain',
            'Retrouver dans WhatsApp une tâche lancée le matin depuis votre ordinateur',
          ] },
          { kind: 'note', text: 'Muse dans WhatsApp n’est pas un répondeur pour vos clients : c’est votre agent personnel. Pour répondre plus vite à vos clients sur WhatsApp Business, voir notre page dédiée.' },
        ],
      },
    ],
    faq: [
      { q: 'C’est quoi Muse sur WhatsApp ?', a: 'C’est l’agent IA de Meta, que vous pouvez joindre dans WhatsApp comme un contact. Il mène des tâches pour vous (recherches, emails, réservations) et vous demande votre accord avant les actions importantes.' },
      { q: 'Muse sur WhatsApp est-il payant ?', a: 'Non, Muse est gratuit avec une limite d’usage hebdomadaire. Des abonnements payants (Power, Max) donnent plus de capacité.' },
      { q: 'Quel est le numéro WhatsApp de Muse ?', a: 'Il n’y en a pas à enregistrer. La connexion se fait depuis l’application Muse, qui vous redirige vers la discussion avec votre agent dans WhatsApp.' },
      { q: 'Faut-il installer l’application Muse pour l’utiliser dans WhatsApp ?', a: 'La connexion officielle se fait depuis l’application Muse. Une fois le lien fait, vous pouvez discuter avec Muse dans WhatsApp sans rouvrir l’application.' },
      { q: 'Muse sur WhatsApp garde-t-il la mémoire de l’application ?', a: 'Oui, c’est le même agent, avec la même mémoire, que vous lui écriviez dans l’application, sur muse.ai ou dans WhatsApp.' },
      { q: 'Muse peut-il répondre à mes clients sur WhatsApp Business ?', a: 'Ce n’est pas son rôle : Muse est un agent personnel. Pour gagner du temps sur les messages de vos clients, on configure WhatsApp Business avec des réponses préparées.' },
    ],
    sources: [WA_FAQ, META_FR, ECRAN],
  },

  // ---------------------------------------------------------------- Muse : prix
  {
    agent: 'meta-muse',
    slug: 'prix',
    label: 'Prix de Muse : gratuit ou payant ?',
    verifiedAt: '2026-12-11',
    metaTitle: 'Meta Muse est-il gratuit ? Prix en France, Power et Max | Alefia',
    metaDescription: 'Muse est gratuit avec une limite d’usage. Power (20 $/mois) et Max (100 $/mois) donnent plus de capacité. Ce que contient chaque formule, et comment choisir pour une petite entreprise. Vérifié le 11 décembre 2026.',
    kicker: 'Guide Muse · Prix',
    h1: 'Prix de Meta Muse : gratuit, Power ou Max ?',
    highlight: 'gratuit, Power ou Max',
    answer: 'Muse est gratuit, avec une limite d’usage hebdomadaire que Meta ne chiffre pas. Deux abonnements donnent plus de capacité : Power, à 20 dollars par mois, et Max, à 100 dollars par mois, soit environ 21 € et 100 € selon la presse française. Le prix exact en euros s’affiche avant le paiement.',
    sections: [
      {
        h2: 'Les formules de Muse',
        blocks: [
          { kind: 'table', head: ['Formule', 'Prix', 'Ce qu’elle contient'], rows: [
            ['Gratuit', '0 €', 'Usage limité, renouvelé chaque semaine. Meta ne publie pas le quota.'],
            ['Power', '20 $ par mois (environ 21 € selon la presse)', '500 millions de « Muse tokens » par semaine, 10 appels téléphoniques par jour'],
            ['Max', '100 $ par mois (environ 100 € selon la presse)', '3 milliards de « Muse tokens » par semaine, 20 appels téléphoniques par jour'],
          ], note: 'Meta indique ses prix en dollars et précise que les avantages peuvent varier selon le pays et le compte. L’abonnement est mensuel, sans engagement, et se prend avec un compte Meta, dans l’application ou sur muse.ai.' },
        ],
      },
      {
        h2: 'Que veut dire « Muse tokens » ?',
        blocks: [
          { kind: 'p', text: 'C’est l’unité qui mesure le travail de l’agent : plus une tâche est longue (recherches, pages visitées, documents lus), plus elle consomme. Meta ne donne pas d’équivalence en nombre de tâches. La façon la plus simple de savoir s’il vous faut un abonnement : utiliser la version gratuite une semaine sur vos vraies tâches, et regarder si vous atteignez la limite.' },
        ],
      },
      {
        h2: 'Quelle formule pour une petite entreprise ?',
        blocks: [
          { kind: 'list', items: [
            'Vous découvrez Muse, ou vous lui confiez quelques tâches par semaine : la version gratuite suffit pour tester.',
            'Vous lui confiez chaque jour des recherches, des emails à préparer ou des appels : Power devient utile si vous butez sur la limite gratuite.',
            'Max vise un usage très intensif. Pour une TPE, il se justifie rarement avant d’avoir mesuré son usage réel.',
          ] },
          { kind: 'note', text: 'Avant de payer, vérifiez que les tâches qui vous intéressent marchent bien en France : certains partenaires et appareils ne sont pas encore disponibles.' },
        ],
      },
      {
        h2: 'Les achats faits par Muse',
        blocks: [
          { kind: 'p', text: 'À ne pas confondre avec l’abonnement : Muse peut aussi acheter pour vous, avec votre accord. En France, il paie via Link (la solution de Stripe, sans voir votre numéro de carte) ou PayPal. Ces achats sont facturés par le marchand, pas par Meta.' },
        ],
      },
    ],
    faq: [
      { q: 'Muse est-il payant ?', a: 'Non, pas pour commencer : Muse est gratuit avec une limite d’usage. Les abonnements Power (20 $ par mois) et Max (100 $ par mois) sont facultatifs.' },
      { q: 'Muse est-il vraiment gratuit ?', a: 'Oui, pour la plupart des usages courants, selon Meta. L’usage gratuit est limité et se renouvelle chaque semaine. Meta ne publie pas le montant exact de cette limite.' },
      { q: 'Combien coûte Muse Power en France ?', a: 'Meta affiche 20 dollars par mois. La presse française indique environ 21 € par mois. Le montant exact en euros s’affiche avant le paiement.' },
      { q: 'Peut-on résilier l’abonnement Muse ?', a: 'Oui, c’est un abonnement mensuel, résiliable à tout moment.' },
      { q: 'Faut-il un abonnement pour que Muse fasse des achats ?', a: 'Non. L’abonnement augmente la capacité de l’agent. Les achats, eux, sont payés au marchand via Link ou PayPal, avec votre accord.' },
    ],
    sources: [SFEIR, META_SUB, META_FR, FILIA],
  },
];

export const guidesFor = (agentSlug: string) => guides.filter((g) => g.agent === agentSlug);
