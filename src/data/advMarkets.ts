// Déclinaisons par pays de la landing /adv (2026-12-09) : /adv (France), /fr-be/adv, /fr-ch/adv, /fr-lu/adv.
// Même offre, même prix (en euros). Ce qui change : titre et description SEO, accroche, logiciels de gestion
// courants dans le pays, coût horaire par défaut du calculateur, autorité de protection des données,
// un encadré "vous êtes en ..." et des questions propres au pays.
// Règles : rien de fictif (pas de client belge ou suisse inventé), pas de tiret cadratin.
import type { FaqItem } from './offer';
import type { MarketId } from '../i18n/markets';
import { ERPS } from './adv';

export interface AdvMarket {
  seoTitle: string;
  seoDescription: string;
  kicker: string;
  /** Adresse affichée dans l'email de l'exemple du hero */
  demoMailbox: string;
  /** Logos du bandeau (fichiers existants dans public/images/erp) */
  erpLogos: typeof ERPS;
  /** Suite du libellé du bandeau : logiciels locaux cités en texte */
  erpNote: string;
  /** Suggestions du champ "ERP" du formulaire */
  erpSuggestions: string[];
  phonePlaceholder: string;
  /** Autorité de protection des données citée sous le formulaire */
  dpa: string;
  calc: { currency: string; cost: number; costMin: number; costMax: number };
  /** Encadré propre au pays, absent en France */
  local?: { title: string; points: string[] };
  /** Questions ajoutées en tête de la FAQ */
  faq: FaqItem[];
}

const logos = (...names: string[]) => ERPS.filter((e) => names.includes(e.name));

const REMOTE_POINT =
  'Tout se fait à distance : diagnostic en visio, pilote et suivi mis en place avec des accès sécurisés à votre boîte commandes et à votre ERP. Aucun déplacement nécessaire.';

export const ADV_MARKETS: Record<MarketId, AdvMarket> = {
  fr: {
    seoTitle: 'Automatisation de la saisie des commandes (ADV) par IA pour le négoce B2B | Alefia',
    seoDescription:
      'Nous automatisons la saisie de vos commandes (email, PDF, Excel, WhatsApp) grâce à l’IA, directement dans votre ERP. Votre ADV valide en un clic. Diagnostic gratuit, pilote en service en 48 h.',
    kicker: 'Automatisation de l’ADV pour le négoce B2B',
    demoMailbox: 'commandes@votre-entreprise.fr',
    erpLogos: ERPS,
    erpNote: 'et les autres par fichier d’import',
    erpSuggestions: ERPS.map((e) => e.name),
    phonePlaceholder: '06 12 34 56 78',
    dpa: 'la CNIL',
    calc: { currency: '€', cost: 30, costMin: 20, costMax: 60 },
    faq: [],
  },

  'fr-be': {
    seoTitle: 'Saisie des commandes automatisée par IA pour le négoce B2B en Belgique | Alefia',
    seoDescription:
      'Distributeurs et grossistes belges : nous automatisons la saisie de vos commandes (email, PDF, Excel) dans Odoo, Exact Online ou votre ERP. Commandes en français, néerlandais ou anglais. Diagnostic gratuit en visio.',
    kicker: 'Automatisation de l’ADV pour le négoce B2B en Belgique',
    demoMailbox: 'commandes@votre-entreprise.be',
    erpLogos: logos('Odoo', 'Business Central', 'SAP Business One', 'Sage 100'),
    erpNote: 'Exact Online, et les autres par fichier d’import',
    erpSuggestions: ['Odoo', 'Exact Online', 'Business Central', 'SAP Business One', 'Sage BOB 50', 'WinBooks'],
    phonePlaceholder: '+32 470 12 34 56',
    dpa: 'l’Autorité de protection des données (APD) ou la CNIL',
    calc: { currency: '€', cost: 40, costMin: 25, costMax: 70 },
    local: {
      title: 'Vous êtes en Belgique ?',
      points: [
        REMOTE_POINT,
        'Bons de commande en français, en néerlandais ou en anglais : l’extraction fonctionne dans les trois langues, y compris quand un même client les mélange.',
        'Branché sur les logiciels courants en Belgique : Odoo, Exact Online, Business Central, SAP Business One. Les autres par fichier d’import.',
        'Facturation en euros, hors TVA. Entre entreprises de l’Union européenne, la TVA est autoliquidée par le client.',
      ],
    },
    faq: [
      {
        q: 'Pouvez-vous accompagner une entreprise basée en Belgique ?',
        a: 'Oui. Le diagnostic se fait en visio, le pilote et le suivi sont mis en place à distance, avec des accès sécurisés à votre boîte commandes et à votre ERP. Aucun déplacement n’est nécessaire.',
      },
      {
        q: 'Une partie de nos commandes arrive en néerlandais. Est-ce un problème ?',
        a: 'Non. L’IA lit les commandes en français, en néerlandais et en anglais, et en extrait les mêmes données : client, références, quantités, prix, date et adresse de livraison. Pendant le pilote, on teste sur vos vraies commandes, dans toutes les langues que vous recevez.',
      },
      {
        q: 'Nous travaillons avec Odoo ou Exact Online. Ça fonctionne ?',
        a: 'Oui. Odoo et Exact Online disposent d’une API : la commande est préparée directement en brouillon dans votre logiciel. Pour un logiciel sans API, on passe par un fichier d’import qu’il sait déjà lire.',
      },
    ],
  },

  'fr-ch': {
    seoTitle: 'Saisie des commandes automatisée par IA pour le négoce B2B en Suisse romande | Alefia',
    seoDescription:
      'Distributeurs et grossistes en Suisse : nous automatisons la saisie de vos commandes (email, PDF, Excel) dans Abacus, bexio ou votre ERP. Commandes en français, allemand, italien ou anglais. Diagnostic gratuit en visio.',
    kicker: 'Automatisation de l’ADV pour le négoce B2B en Suisse romande',
    demoMailbox: 'commandes@votre-entreprise.ch',
    erpLogos: logos('Business Central', 'SAP Business One', 'Odoo'),
    erpNote: 'Abacus, bexio, et les autres par fichier d’import',
    erpSuggestions: ['Abacus', 'bexio', 'Sage 200 Suisse', 'Business Central', 'SAP Business One', 'Odoo', 'ProConcept'],
    phonePlaceholder: '+41 79 123 45 67',
    dpa: 'le Préposé fédéral à la protection des données (PFPDT) ou la CNIL',
    calc: { currency: 'CHF', cost: 50, costMin: 30, costMax: 90 },
    local: {
      title: 'Vous êtes en Suisse ?',
      points: [
        REMOTE_POINT,
        'Bons de commande en français, en allemand, en italien ou en anglais : l’extraction fonctionne dans chacune de ces langues.',
        'Branché sur les logiciels courants en Suisse : Abacus, bexio, Business Central, SAP Business One, Odoo. Les autres par fichier d’import.',
        'Vos commandes sont traitées dans l’Union européenne, que la Suisse reconnaît comme offrant un niveau de protection adéquat au sens de la nLPD.',
      ],
    },
    faq: [
      {
        q: 'Pouvez-vous accompagner une entreprise basée en Suisse ?',
        a: 'Oui. Le diagnostic se fait en visio, le pilote et le suivi sont mis en place à distance, avec des accès sécurisés à votre boîte commandes et à votre ERP. Aucun déplacement n’est nécessaire.',
      },
      {
        q: 'Nos prix sont en francs suisses. Est-ce un problème ?',
        a: 'Non. L’IA lit les montants en CHF comme en euros et les compare à vos propres tarifs. Seule notre facturation se fait en euros, hors taxes.',
      },
      {
        q: 'Et la protection des données (nLPD) ?',
        a: 'Vos commandes sont traitées sur des serveurs situés dans l’Union européenne, que la Suisse reconnaît comme offrant un niveau de protection adéquat. Elles ne servent pas à entraîner des modèles d’IA, et un accord de traitement des données est signé avec vous.',
      },
    ],
  },

  'fr-lu': {
    seoTitle: 'Saisie des commandes automatisée par IA pour le négoce B2B au Luxembourg | Alefia',
    seoDescription:
      'Distributeurs et grossistes au Luxembourg : nous automatisons la saisie de vos commandes (email, PDF, Excel) dans votre ERP. Commandes en français, allemand ou anglais. Diagnostic gratuit en visio, pilote en 48 h.',
    kicker: 'Automatisation de l’ADV pour le négoce B2B au Luxembourg',
    demoMailbox: 'commandes@votre-entreprise.lu',
    erpLogos: logos('Business Central', 'SAP Business One', 'Odoo', 'Sage 100'),
    erpNote: 'Exact Online, et les autres par fichier d’import',
    erpSuggestions: ['Business Central', 'SAP Business One', 'Odoo', 'Exact Online', 'Sage 100'],
    phonePlaceholder: '+352 621 123 456',
    dpa: 'la Commission nationale pour la protection des données (CNPD) ou la CNIL',
    calc: { currency: '€', cost: 45, costMin: 25, costMax: 80 },
    local: {
      title: 'Vous êtes au Luxembourg ?',
      points: [
        REMOTE_POINT,
        'Bons de commande en français, en allemand ou en anglais : l’extraction fonctionne dans les trois langues, y compris pour vos clients frontaliers en France, en Belgique et en Allemagne.',
        'Branché sur Business Central, SAP Business One, Odoo ou Exact Online. Les autres par fichier d’import.',
        'Facturation en euros, hors TVA. Entre entreprises de l’Union européenne, la TVA est autoliquidée par le client.',
      ],
    },
    faq: [
      {
        q: 'Pouvez-vous accompagner une entreprise basée au Luxembourg ?',
        a: 'Oui. Le diagnostic se fait en visio, le pilote et le suivi sont mis en place à distance, avec des accès sécurisés à votre boîte commandes et à votre ERP. Aucun déplacement n’est nécessaire.',
      },
      {
        q: 'Nos clients commandent en français, en allemand et en anglais. Ça marche ?',
        a: 'Oui. L’IA lit les commandes dans ces trois langues et en extrait les mêmes données : client, références, quantités, prix, date et adresse de livraison. Pendant le pilote, on teste sur vos vraies commandes.',
      },
    ],
  },
};
