// Landing /adv (depuis le 2026-12-07) : automatisation de la saisie des commandes pour le négoce B2B.
// Page d'atterrissage de la prospection. Règle : rien de fictif (pas de faux cas, pas de faux avis).
// Les chiffres du calculateur sont ceux saisis par le visiteur ; les hypothèses sont affichées.
import type { FaqItem } from './offer';

export const ADV_FORM_ANCHOR = '#diagnostic';

// Formats d'entrée qu'on sait lire
export const INPUTS = ['Email', 'Bon de commande PDF', 'Fichier Excel', 'WhatsApp', 'Photo ou scan', 'Note vocale'];

// Logiciels de gestion courants dans le négoce. Connexion par API quand elle existe, sinon par fichier d'import.
// Logos officiels (public/images/erp) : Wikimedia Commons et sites des éditeurs. h = hauteur d'affichage en px, ajustée à l'œil.
export const ERPS: { name: string; alt?: string; src: string; h: number }[] = [
  { name: 'Sage 100', src: '/images/erp/sage.svg', h: 30 },
  { name: 'Cegid', src: '/images/erp/cegid.svg', h: 30 },
  { name: 'EBP', src: '/images/erp/ebp.svg', h: 40 },
  { name: 'Divalto', src: '/images/erp/divalto.png', h: 24 },
  { name: 'Odoo', src: '/images/erp/odoo.svg', h: 52 },
  { name: 'Business Central', alt: 'Microsoft Dynamics 365 Business Central', src: '/images/erp/dynamics.svg', h: 38 },
  { name: 'SAP Business One', src: '/images/erp/sap.svg', h: 30 },
];

export const pains = [
  {
    title: 'Du temps perdu à retaper.',
    desc: 'Chaque commande reçue par email est relue, puis saisie ligne par ligne. Votre ADV passe ses journées à recopier au lieu de servir vos clients.',
  },
  {
    title: 'Des erreurs qui coûtent cher.',
    desc: 'Une référence inversée, une quantité mal lue, et c’est une mauvaise livraison, un retour, un avoir et un client mécontent.',
  },
  {
    title: 'Des clients qui attendent.',
    desc: 'Aux heures de pointe, les commandes s’empilent. La confirmation part en retard, et le client compare avec un concurrent plus rapide.',
  },
];

export const steps = [
  {
    title: 'La commande arrive',
    desc: 'Dans la boîte commandes, comme aujourd’hui. Email, PDF, Excel, WhatsApp : rien ne change pour vos clients.',
  },
  {
    title: 'L’IA en extrait les données',
    desc: 'Nous connectons l’IA à votre boîte commandes : client, références, quantités, prix, date et adresse de livraison sont extraits, même quand chaque client a son propre format.',
  },
  {
    title: 'Elle est vérifiée',
    desc: 'Contrôle contre votre catalogue, vos tarifs et vos commandes récentes. Référence inconnue, prix différent, doublon : c’est signalé.',
  },
  {
    title: 'Votre ADV valide',
    desc: 'La commande est prête en brouillon dans votre ERP. Un coup d’œil, un clic. Rien n’est enregistré sans validation humaine.',
  },
];

export const offers = [
  {
    name: 'Diagnostic',
    price: 'Gratuit',
    unit: '45 minutes en visio',
    desc: 'On regarde vos commandes réelles : volumes, formats, temps de saisie, ERP. Vous repartez avec le gain chiffré, que vous travailliez avec nous ou non.',
    cta: 'Réserver mon diagnostic',
    featured: false,
  },
  {
    name: 'Pilote',
    price: 'À partir de 1 200 € HT',
    unit: 'Prix fixe, en service en 48 h',
    desc: 'Un premier flux branché en 48 h : par exemple les commandes PDF reçues par email. Vos vraies commandes, votre ERP, votre équipe qui valide.',
    cta: 'Démarrer par un diagnostic',
    featured: true,
  },
  {
    name: 'Suivi',
    price: 'À partir de 490 € HT / mois',
    unit: 'Sans engagement après 3 mois',
    desc: 'Hébergement, surveillance, alerte si un flux s’arrête, ajout des nouveaux formats clients, rapport mensuel des heures gagnées.',
    cta: 'En parler',
    featured: false,
  },
];

export const scope = {
  yes: [
    'Lire les commandes, quel que soit le format',
    'Vérifier références, prix, quantités et doublons',
    'Préparer la commande dans votre ERP',
    'Vous alerter quand quelque chose cloche',
    'Mesurer chaque mois le temps gagné',
  ],
  no: [
    'Changer votre ERP ou vos habitudes clients',
    'Enregistrer une commande sans validation',
    'Vous imposer un nouvel outil à apprendre',
  ],
};

export const advFaq: FaqItem[] = [
  {
    q: 'Faut-il changer d’ERP ?',
    a: 'Non. Nous intégrons l’automatisation à votre ERP actuel : par son API quand elle existe, sinon par un fichier d’import qu’il sait déjà lire. Vos équipes gardent leurs écrans.',
  },
  {
    q: 'Et si l’IA se trompe ?',
    a: 'Rien n’est enregistré sans validation. Chaque commande arrive en brouillon, avec les points douteux mis en évidence. Votre ADV corrige si besoin, puis valide.',
  },
  {
    q: 'Nos clients envoient tous des formats différents. Ça marche quand même ?',
    a: 'Oui, c’est précisément le cas visé. Nous connectons l’IA à vos flux documentaires : PDF, tableau Excel, corps d’email ou photo, sans modèle à paramétrer pour chaque client. Pendant le pilote, on teste sur vos vraies commandes.',
  },
  {
    q: 'Combien de temps avant de voir un résultat ?',
    a: 'Le pilote est en service 48 h après le lancement, dès qu’on a accès à la boîte commandes et à l’ERP. Les premières commandes passent par le nouveau circuit en parallèle de la saisie habituelle, le temps de comparer.',
  },
  {
    q: 'Et nos données ?',
    a: 'Vos commandes sont traitées sur des serveurs en Europe, dans un espace qui vous est propre. Elles ne servent pas à entraîner des modèles d’IA. Un accord de traitement des données est signé avec vous.',
  },
  {
    q: 'À partir de quel volume est-ce rentable ?',
    a: 'En général à partir d’une dizaine de commandes par jour. En dessous, on vous le dira franchement lors du diagnostic.',
  },
  {
    q: 'Qui est derrière Alefia ?',
    a: 'Alefia est fondée par Hassan Houaiss, consultant en IA et en automatisation, après dix ans de projets pour de grands comptes bancaires (BNP Paribas, Crédit Mutuel). Vous parlez à la personne qui met en place vos automatisations.',
  },
];
