// Pages SEO locales /consultant-ia/[lieu] : une page par département et par grande ville d'Île-de-France.
// Offre unique : accompagnement IA de proximité, 60 € HT/h (src/data/proximite.ts).
// Règles : rien de fictif (aucun client, chiffre ou avis inventé), pas de tiret cadratin, texte propre à chaque lieu
// (une page qui ne change que le nom de la ville est une "doorway page" pour Google).
// Pour ajouter un lieu : une entrée ici, elle sort automatiquement dans le sitemap, le pied de page et les liens "à côté".

import type { FaqItem } from './offer';

export interface Lieu {
  slug: string;
  /** Nom affiché : "Paris", "Seine-Saint-Denis", "Saint-Denis" */
  name: string;
  kind: 'departement' | 'ville';
  /** Numéro du département */
  dept: string;
  /** "à Paris", "en Seine-Saint-Denis", "dans les Hauts-de-Seine" */
  in: string;
  /** Slug de la page département (pour les villes) */
  parent?: string;
  /** Déplacement inclus dans le tarif (Paris et Seine-Saint-Denis) */
  travelIncluded: boolean;
  metaTitle: string;
  metaDescription: string;
  /** Paragraphe d'introduction propre au lieu */
  intro: string;
  /** Ce qui caractérise le tissu économique local, en 2 ou 3 points factuels */
  local: { title: string; desc: string }[];
  /** Questions propres au lieu (s'ajoutent aux questions communes) */
  faq: FaqItem[];
  /** Lieux proches (slugs) */
  near: string[];
}

export const lieux: Lieu[] = [
  // ---------------------------------------------------------------- Départements
  {
    slug: 'paris',
    name: 'Paris',
    kind: 'departement',
    dept: '75',
    in: 'à Paris',
    travelIncluded: true,
    metaTitle: 'Consultant IA à Paris : on vient vous aider, 60 € HT/h | Alefia',
    metaDescription: 'Un consultant IA à Paris pour les indépendants, commerçants et TPE : prise en main de ChatGPT ou Claude, automatisations, agents IA. Déplacement inclus dans les 20 arrondissements.',
    intro: 'À Paris, la plupart de nos demandes viennent de professions libérales, de commerces et de petites équipes qui n’ont ni service informatique ni temps à perdre. On vient dans votre bureau, votre boutique ou votre atelier, dans les 20 arrondissements, et on repart quand quelque chose tourne.',
    local: [
      { title: 'Professions libérales', desc: 'Avocats, architectes, thérapeutes, consultants : beaucoup d’écrit, des emails à la chaîne, des documents à préparer. C’est là que l’IA fait gagner le plus vite.' },
      { title: 'Commerces et restaurants', desc: 'Réponses aux avis, posts pour les réseaux, fiches produits, planning : des tâches courtes mais quotidiennes, faciles à confier à un assistant.' },
      { title: 'Petites équipes', desc: 'Startups, agences, associations : on met en place des règles communes pour que tout le monde utilise l’IA de la même façon, sans fuite de données.' },
    ],
    faq: [
      { q: 'Vous vous déplacez dans tout Paris ?', a: 'Oui, dans les 20 arrondissements, et le déplacement est inclus dans le tarif de 60 € HT de l’heure. Sur place, l’intervention dure au moins 2 heures.' },
      { q: 'Peut-on se voir ailleurs que dans mes locaux ?', a: 'Oui. Un café calme ou un espace de coworking conviennent très bien, du moment qu’il y a du wifi et que vous avez votre ordinateur.' },
    ],
    near: ['seine-saint-denis', 'hauts-de-seine', 'val-de-marne'],
  },
  {
    slug: 'seine-saint-denis',
    name: 'Seine-Saint-Denis',
    kind: 'departement',
    dept: '93',
    in: 'en Seine-Saint-Denis',
    travelIncluded: true,
    metaTitle: 'Consultant IA en Seine-Saint-Denis (93), 60 € HT/h | Alefia',
    metaDescription: 'Alefia est basée en Seine-Saint-Denis. Un consultant IA qui vient chez vous : prise en main de l’IA, automatisations, agents IA pour indépendants et TPE du 93. Déplacement inclus.',
    intro: 'Alefia est basée en Seine-Saint-Denis. C’est chez nous : on peut passer vite, souvent dans la semaine, et le déplacement est inclus partout dans le département. Artisans, commerçants, indépendants, petites entreprises : on vous aide à vous servir de l’IA sur vos vrais dossiers.',
    local: [
      { title: 'Artisans et entreprises du bâtiment', desc: 'Devis, relances, courriers administratifs : le travail de bureau se fait souvent le soir. On le raccourcit avec des modèles et des assistants simples.' },
      { title: 'Commerces de proximité', desc: 'Messages clients sur WhatsApp, avis Google, publications : on prépare des réponses types et on automatise ce qui revient tous les jours.' },
      { title: 'Entreprises de la Plaine et des zones d’activité', desc: 'Saint-Denis, Aubervilliers, Pantin, Montreuil : de nombreuses PME de services et de logistique, avec beaucoup de saisie et d’emails à traiter.' },
    ],
    faq: [
      { q: 'Où êtes-vous basés exactement ?', a: 'En Seine-Saint-Denis. Nous n’avons pas de boutique : on vient chez vous, ou on travaille à distance.' },
      { q: 'Le déplacement est-il facturé dans le 93 ?', a: 'Non. Le déplacement est inclus partout en Seine-Saint-Denis et à Paris. Sur place, l’intervention dure au moins 2 heures.' },
    ],
    near: ['saint-denis', 'montreuil', 'pantin', 'aubervilliers', 'paris', 'val-d-oise'],
  },
  {
    slug: 'hauts-de-seine',
    name: 'Hauts-de-Seine',
    kind: 'departement',
    dept: '92',
    in: 'dans les Hauts-de-Seine',
    travelIncluded: false,
    metaTitle: 'Consultant IA dans les Hauts-de-Seine (92), 60 € HT/h | Alefia',
    metaDescription: 'Un consultant IA qui vient chez vous dans le 92 : Nanterre, Boulogne-Billancourt, La Défense. Prise en main de l’IA, automatisations et agents IA pour TPE et indépendants.',
    intro: 'Dans les Hauts-de-Seine, on travaille surtout avec des consultants indépendants, des cabinets et des petites sociétés de services, souvent installés à côté des grands sièges sociaux. Ils connaissent déjà ChatGPT. Ce qui leur manque, c’est de l’intégrer proprement dans leur façon de travailler.',
    local: [
      { title: 'Consultants et freelances', desc: 'Propositions commerciales, comptes rendus, veille : on construit des assistants qui reprennent votre style et vos modèles de documents.' },
      { title: 'Cabinets et petites sociétés de services', desc: 'Comptabilité, conseil, immobilier : on automatise le tri des emails et la préparation des documents récurrents.' },
      { title: 'Autour de La Défense', desc: 'Pour les équipes qui travaillent avec de grands comptes, on cadre l’usage de l’IA pour respecter les règles de confidentialité de vos clients.' },
    ],
    faq: [
      { q: 'Venez-vous à La Défense ?', a: 'Oui, comme partout dans les Hauts-de-Seine. Les frais de déplacement hors Paris et Seine-Saint-Denis sont annoncés avant de venir, et la séance sur place dure au moins 2 heures.' },
      { q: 'Mon client m’interdit de mettre ses documents dans ChatGPT. Que faire ?', a: 'On regarde ensemble ce que dit votre contrat, puis on choisit la bonne configuration : comptes professionnels qui n’entraînent pas les modèles, anonymisation des documents, ou outils hébergés en Europe.' },
    ],
    near: ['boulogne-billancourt', 'nanterre', 'paris', 'yvelines', 'val-d-oise'],
  },
  {
    slug: 'val-de-marne',
    name: 'Val-de-Marne',
    kind: 'departement',
    dept: '94',
    in: 'dans le Val-de-Marne',
    travelIncluded: false,
    metaTitle: 'Consultant IA dans le Val-de-Marne (94), 60 € HT/h | Alefia',
    metaDescription: 'Un consultant IA qui vient chez vous dans le 94 : Créteil, Vincennes, Vitry, Ivry. Prise en main de l’IA, automatisations et agents IA pour indépendants, commerçants et TPE.',
    intro: 'Dans le Val-de-Marne, entre Créteil, Vincennes, Vitry et Ivry, on accompagne des commerçants, des professions de santé et des PME qui veulent gagner du temps sur l’administratif, sans changer leurs outils.',
    local: [
      { title: 'Professions de santé et paramédicales', desc: 'Prise de rendez-vous, messages, comptes rendus : on regarde ce qui peut être automatisé sans jamais mettre de données de santé dans un outil non adapté.' },
      { title: 'Commerce et alimentaire', desc: 'Autour de Rungis, beaucoup d’entreprises vivent de commandes, de bons de livraison et de factures. L’IA peut lire ces documents et les ranger à votre place.' },
      { title: 'TPE et PME de services', desc: 'On connecte vos logiciels entre eux pour que les informations ne soient plus saisies deux fois.' },
    ],
    faq: [
      { q: 'Combien coûte le déplacement dans le 94 ?', a: 'Les frais sont annoncés avant de venir, selon la commune. Vous pouvez aussi choisir une séance à distance, dès 1 heure, sans frais de déplacement.' },
      { q: 'Je suis kiné ou infirmier libéral, l’IA est-elle utile pour moi ?', a: 'Oui pour l’administratif : courriers, organisation, messages. Pour tout ce qui touche aux données de santé, on choisit des outils adaptés ou on ne passe pas par l’IA.' },
    ],
    near: ['creteil', 'paris', 'seine-saint-denis', 'essonne', 'seine-et-marne'],
  },
  {
    slug: 'yvelines',
    name: 'Yvelines',
    kind: 'departement',
    dept: '78',
    in: 'dans les Yvelines',
    travelIncluded: false,
    metaTitle: 'Consultant IA dans les Yvelines (78), 60 € HT/h | Alefia',
    metaDescription: 'Un consultant IA pour les indépendants et TPE des Yvelines : Versailles, Saint-Quentin-en-Yvelines. Prise en main de l’IA, automatisations, agents IA. Sur place ou à distance.',
    intro: 'Dans les Yvelines, de Versailles à Saint-Quentin-en-Yvelines, on accompagne des indépendants, des artisans et des PME. Pour une première séance, on vient sur place. Pour la suite, beaucoup de clients préfèrent continuer à distance, par séances d’une heure.',
    local: [
      { title: 'Artisans et métiers du bâtiment', desc: 'Devis, relances et suivi de chantier : on met en place des modèles et des automatisations simples, utilisables depuis le téléphone.' },
      { title: 'Professions libérales', desc: 'Notaires, avocats, experts-comptables, architectes : beaucoup de documents à rédiger et à relire, là où l’IA fait gagner du temps rapidement.' },
      { title: 'PME industrielles et technologiques', desc: 'Autour de Saint-Quentin-en-Yvelines, on aide les petites équipes à cadrer l’usage de l’IA et à automatiser leurs tâches répétitives.' },
    ],
    faq: [
      { q: 'Vous vous déplacez dans tout le 78 ?', a: 'Oui. Les frais de déplacement sont annoncés avant de venir. Comme le département est grand, on propose souvent une première séance sur place puis un suivi à distance.' },
    ],
    near: ['versailles', 'hauts-de-seine', 'val-d-oise', 'essonne'],
  },
  {
    slug: 'essonne',
    name: 'Essonne',
    kind: 'departement',
    dept: '91',
    in: 'en Essonne',
    travelIncluded: false,
    metaTitle: 'Consultant IA en Essonne (91), 60 € HT/h | Alefia',
    metaDescription: 'Un consultant IA pour les indépendants et TPE de l’Essonne : Évry-Courcouronnes, Massy, plateau de Saclay. Prise en main de l’IA, automatisations, agents IA. Sur place ou à distance.',
    intro: 'En Essonne, d’Évry-Courcouronnes à Massy et au plateau de Saclay, on aide les indépendants et les petites entreprises à utiliser l’IA concrètement. Sur place pour démarrer, à distance pour avancer.',
    local: [
      { title: 'Artisans et commerces', desc: 'Réponses aux clients, devis, publications : on prépare des outils simples qui font gagner du temps chaque semaine.' },
      { title: 'Petites entreprises techniques', desc: 'Autour de Saclay et de Massy, les équipes testent déjà l’IA. On les aide à passer du test à un usage cadré et partagé.' },
      { title: 'Services aux particuliers', desc: 'Aide à domicile, formation, immobilier : beaucoup de planning et de messages, faciles à automatiser en partie.' },
    ],
    faq: [
      { q: 'L’Essonne, c’est loin pour vous ?', a: 'On y vient, avec des frais de déplacement annoncés à l’avance. Pour éviter ces frais, une séance à distance d’une heure suffit souvent pour avancer.' },
    ],
    near: ['val-de-marne', 'yvelines', 'seine-et-marne', 'paris'],
  },
  {
    slug: 'val-d-oise',
    name: 'Val-d’Oise',
    kind: 'departement',
    dept: '95',
    in: 'dans le Val-d’Oise',
    travelIncluded: false,
    metaTitle: 'Consultant IA dans le Val-d’Oise (95), 60 € HT/h | Alefia',
    metaDescription: 'Un consultant IA pour les indépendants et TPE du Val-d’Oise : Cergy, Argenteuil, secteur de Roissy. Prise en main de l’IA, automatisations, agents IA. Sur place ou à distance.',
    intro: 'Dans le Val-d’Oise, de Cergy à Argenteuil et jusqu’au secteur de Roissy, on accompagne des artisans, des commerçants et des PME de logistique et de services. Le but est toujours le même : moins de saisie, moins d’emails, plus de temps pour le métier.',
    local: [
      { title: 'Logistique et transport', desc: 'Autour de Roissy, beaucoup d’entreprises traitent des bons, des commandes et des emails en série. L’IA peut lire ces documents et préparer la saisie.' },
      { title: 'Artisans et commerçants', desc: 'Devis, relances, messages clients : on met en place des assistants simples, sans abonnement inutile.' },
      { title: 'Indépendants', desc: 'On configure vos outils IA une bonne fois, avec vos modèles et votre façon d’écrire.' },
    ],
    faq: [
      { q: 'Venez-vous dans le Val-d’Oise ?', a: 'Oui. Les frais de déplacement sont annoncés avant de venir. Les séances à distance commencent dès 1 heure et n’ont pas de frais.' },
    ],
    near: ['argenteuil', 'seine-saint-denis', 'hauts-de-seine', 'yvelines'],
  },
  {
    slug: 'seine-et-marne',
    name: 'Seine-et-Marne',
    kind: 'departement',
    dept: '77',
    in: 'en Seine-et-Marne',
    travelIncluded: false,
    metaTitle: 'Consultant IA en Seine-et-Marne (77), 60 € HT/h | Alefia',
    metaDescription: 'Un consultant IA pour les indépendants et TPE de Seine-et-Marne : Marne-la-Vallée, Meaux, Melun. Prise en main de l’IA, automatisations, agents IA. À distance ou sur place.',
    intro: 'La Seine-et-Marne est le plus grand département d’Île-de-France. Pour Marne-la-Vallée, Meaux ou Melun, on peut venir sur place. Pour les communes plus éloignées, on recommande plutôt des séances à distance : le travail est le même, sans frais de déplacement.',
    local: [
      { title: 'Tourisme et hôtellerie', desc: 'Autour de Marne-la-Vallée, beaucoup de messages clients et d’avis à gérer, parfois en plusieurs langues. L’IA aide à répondre vite et bien.' },
      { title: 'Artisans et entreprises rurales', desc: 'Devis, factures, courriers : on simplifie le bureau pour que vous passiez plus de temps sur le terrain.' },
      { title: 'Commerces et services', desc: 'Publications, newsletters, réponses types : on prépare des outils que vous utilisez seul ensuite.' },
    ],
    faq: [
      { q: 'Je suis loin de Paris, est-ce que ça vaut le coup ?', a: 'Oui, à distance. Une séance d’une heure en visio, avec partage d’écran, permet déjà de configurer un outil ou une automatisation. On vient sur place quand c’est vraiment utile.' },
    ],
    near: ['val-de-marne', 'seine-saint-denis', 'essonne'],
  },

  // ---------------------------------------------------------------- Villes
  {
    slug: 'saint-denis',
    name: 'Saint-Denis',
    kind: 'ville',
    dept: '93',
    parent: 'seine-saint-denis',
    in: 'à Saint-Denis',
    travelIncluded: true,
    metaTitle: 'Consultant IA à Saint-Denis : on vient vous aider, 60 € HT/h | Alefia',
    metaDescription: 'Un consultant IA à Saint-Denis pour les commerçants, artisans et entreprises de la Plaine : prise en main de l’IA, automatisations, agents IA. Déplacement inclus.',
    intro: 'À Saint-Denis, du centre-ville à la Plaine, on aide les commerçants, les artisans et les petites entreprises à se servir de l’IA. On est basés en Seine-Saint-Denis : le déplacement est inclus et on peut passer rapidement.',
    local: [
      { title: 'Entreprises de la Plaine Saint-Denis', desc: 'Bureaux, sociétés de services et de production : beaucoup d’emails, de documents et de saisie, faciles à alléger avec l’IA.' },
      { title: 'Commerces du centre-ville', desc: 'Messages clients, avis Google, publications : on prépare des réponses et des contenus en quelques minutes au lieu d’une soirée.' },
    ],
    faq: [
      { q: 'Pouvez-vous venir à Saint-Denis cette semaine ?', a: 'Souvent oui, on est basés dans le département. Laissez votre numéro, Hassan vous rappelle sous 24 heures ouvrées pour fixer un créneau.' },
    ],
    near: ['aubervilliers', 'pantin', 'seine-saint-denis', 'paris', 'argenteuil'],
  },
  {
    slug: 'montreuil',
    name: 'Montreuil',
    kind: 'ville',
    dept: '93',
    parent: 'seine-saint-denis',
    in: 'à Montreuil',
    travelIncluded: true,
    metaTitle: 'Consultant IA à Montreuil : on vient vous aider, 60 € HT/h | Alefia',
    metaDescription: 'Un consultant IA à Montreuil pour les indépendants, artisans, créatifs et associations : prise en main de l’IA, automatisations, agents IA. Déplacement inclus.',
    intro: 'Montreuil compte beaucoup d’indépendants, d’ateliers, de métiers créatifs et d’associations. On vient vous aider à utiliser l’IA à votre échelle : pour l’administratif, la communication et l’organisation, pas pour remplacer votre savoir-faire.',
    local: [
      { title: 'Créatifs et ateliers', desc: 'Devis, présentations, textes pour les réseaux, dossiers de candidature : l’IA prépare un premier jet, vous gardez la main sur le fond.' },
      { title: 'Associations', desc: 'Comptes rendus, dossiers de subvention, newsletters : on met en place des outils simples que les bénévoles peuvent reprendre.' },
    ],
    faq: [
      { q: 'Je suis artiste ou artisan d’art, l’IA va-t-elle me remplacer ?', a: 'Non. On l’utilise pour ce qui vous fatigue : l’administratif, les dossiers, les messages. Votre travail reste le vôtre.' },
    ],
    near: ['pantin', 'seine-saint-denis', 'paris', 'val-de-marne'],
  },
  {
    slug: 'pantin',
    name: 'Pantin',
    kind: 'ville',
    dept: '93',
    parent: 'seine-saint-denis',
    in: 'à Pantin',
    travelIncluded: true,
    metaTitle: 'Consultant IA à Pantin : on vient vous aider, 60 € HT/h | Alefia',
    metaDescription: 'Un consultant IA à Pantin pour les agences, studios, indépendants et commerces : prise en main de l’IA, automatisations, agents IA. Déplacement inclus.',
    intro: 'À Pantin, on travaille avec des agences, des studios, des indépendants et des commerces. Des équipes souvent déjà à l’aise avec le numérique, qui veulent passer à la vitesse supérieure : des automatisations qui tournent, pas seulement des conversations avec ChatGPT.',
    local: [
      { title: 'Agences et studios', desc: 'Briefs, comptes rendus, propositions : on connecte vos outils pour que l’IA prépare ces documents à partir de vos échanges.' },
      { title: 'Commerces et restauration', desc: 'Réponses aux avis, menus, publications : on vous fait gagner une heure ici, une heure là, chaque semaine.' },
    ],
    faq: [
      { q: 'On utilise déjà ChatGPT, qu’est-ce que vous apportez ?', a: 'On passe de l’usage au cas par cas à des automatisations : un formulaire qui crée un devis, un email qui est trié et préparé, un assistant qui connaît vos documents.' },
    ],
    near: ['montreuil', 'aubervilliers', 'seine-saint-denis', 'paris'],
  },
  {
    slug: 'aubervilliers',
    name: 'Aubervilliers',
    kind: 'ville',
    dept: '93',
    parent: 'seine-saint-denis',
    in: 'à Aubervilliers',
    travelIncluded: true,
    metaTitle: 'Consultant IA à Aubervilliers : on vient vous aider, 60 € HT/h | Alefia',
    metaDescription: 'Un consultant IA à Aubervilliers pour les grossistes, commerçants et TPE : lecture des commandes, factures, messages clients, automatisations. Déplacement inclus.',
    intro: 'Aubervilliers concentre beaucoup de grossistes, d’importateurs et de commerces. Des métiers où les commandes arrivent par WhatsApp, par email ou en photo, et sont ressaisies à la main. C’est exactement le genre de tâche que l’IA peut alléger.',
    local: [
      { title: 'Grossistes et import-export', desc: 'Commandes, bons de livraison, factures fournisseurs : l’IA lit ces documents et prépare la saisie dans votre logiciel. Vous validez.' },
      { title: 'Messages en plusieurs langues', desc: 'Clients et fournisseurs étrangers : l’IA traduit et prépare les réponses, vous gardez le contrôle avant l’envoi.' },
    ],
    faq: [
      { q: 'Je reçois mes commandes sur WhatsApp, on peut automatiser ça ?', a: 'Souvent oui. On regarde vos messages et votre logiciel, puis on vous dit franchement ce qui est faisable. Pour les volumes importants, on a aussi une offre dédiée à la saisie des commandes.' },
    ],
    near: ['saint-denis', 'pantin', 'seine-saint-denis', 'paris'],
  },
  {
    slug: 'boulogne-billancourt',
    name: 'Boulogne-Billancourt',
    kind: 'ville',
    dept: '92',
    parent: 'hauts-de-seine',
    in: 'à Boulogne-Billancourt',
    travelIncluded: false,
    metaTitle: 'Consultant IA à Boulogne-Billancourt, 60 € HT/h | Alefia',
    metaDescription: 'Un consultant IA à Boulogne-Billancourt pour les indépendants, cabinets et sociétés des médias et du conseil : prise en main de l’IA, automatisations, agents IA.',
    intro: 'À Boulogne-Billancourt, on accompagne des indépendants, des cabinets et des petites sociétés, notamment dans les médias, la communication et le conseil. Des métiers d’écrit et de production, où l’IA fait gagner du temps dès la première séance.',
    local: [
      { title: 'Médias, audiovisuel et communication', desc: 'Résumés, scripts, sous-titres, propositions : on construit des assistants qui reprennent votre ton et vos formats.' },
      { title: 'Cabinets et conseil', desc: 'Comptes rendus de réunion, emails, documents types : on automatise ce qui revient chaque semaine.' },
    ],
    faq: [
      { q: 'Venez-vous à Boulogne ?', a: 'Oui. Les frais de déplacement sont annoncés avant de venir. Les séances à distance démarrent dès 1 heure.' },
    ],
    near: ['hauts-de-seine', 'paris', 'nanterre', 'versailles'],
  },
  {
    slug: 'nanterre',
    name: 'Nanterre',
    kind: 'ville',
    dept: '92',
    parent: 'hauts-de-seine',
    in: 'à Nanterre',
    travelIncluded: false,
    metaTitle: 'Consultant IA à Nanterre et La Défense, 60 € HT/h | Alefia',
    metaDescription: 'Un consultant IA à Nanterre et La Défense pour les indépendants et les TPE : prise en main de l’IA, automatisations, agents IA, règles d’usage pour vos équipes.',
    intro: 'À Nanterre et autour de La Défense, on accompagne des consultants, des cabinets et des petites entreprises qui travaillent avec de grands groupes. Ils ont besoin d’aller vite avec l’IA, mais sans prendre de risque avec les données de leurs clients.',
    local: [
      { title: 'Consultants et sous-traitants de grands comptes', desc: 'On configure des outils professionnels, on fixe des règles simples et on vous aide à les expliquer à vos clients.' },
      { title: 'TPE et commerces', desc: 'Réponses types, organisation, publications : des gains rapides, sans projet lourd.' },
    ],
    faq: [
      { q: 'Pouvez-vous former mon équipe en même temps ?', a: 'Oui. Une séance peut réunir plusieurs personnes. Pour une vraie formation d’équipe, finançable par l’OPCO, on a aussi des formations IA par métier.' },
    ],
    near: ['hauts-de-seine', 'boulogne-billancourt', 'argenteuil', 'paris'],
  },
  {
    slug: 'creteil',
    name: 'Créteil',
    kind: 'ville',
    dept: '94',
    parent: 'val-de-marne',
    in: 'à Créteil',
    travelIncluded: false,
    metaTitle: 'Consultant IA à Créteil : on vient vous aider, 60 € HT/h | Alefia',
    metaDescription: 'Un consultant IA à Créteil pour les commerçants, professions libérales et TPE du Val-de-Marne : prise en main de l’IA, automatisations, agents IA.',
    intro: 'À Créteil, on aide les commerçants, les professions libérales et les petites entreprises à utiliser l’IA dans leur quotidien : répondre plus vite, préparer les documents plus vite, oublier moins de choses.',
    local: [
      { title: 'Professions libérales', desc: 'Courriers, comptes rendus, organisation de l’agenda : on met en place des outils adaptés à votre métier et à vos contraintes de confidentialité.' },
      { title: 'Commerces', desc: 'Avis clients, réseaux sociaux, fiches produits : on prépare des modèles que vous réutilisez seul.' },
    ],
    faq: [
      { q: 'Combien coûte le déplacement à Créteil ?', a: 'Les frais sont annoncés avant de venir. Si vous préférez, la séance peut se faire à distance, dès 1 heure.' },
    ],
    near: ['val-de-marne', 'paris', 'seine-et-marne', 'essonne'],
  },
  {
    slug: 'versailles',
    name: 'Versailles',
    kind: 'ville',
    dept: '78',
    parent: 'yvelines',
    in: 'à Versailles',
    travelIncluded: false,
    metaTitle: 'Consultant IA à Versailles : on vient vous aider, 60 € HT/h | Alefia',
    metaDescription: 'Un consultant IA à Versailles pour les professions libérales, commerçants et TPE : prise en main de l’IA, automatisations, agents IA. Sur place ou à distance.',
    intro: 'À Versailles, on accompagne des professions libérales, des commerces et des acteurs du tourisme. On commence souvent par une séance sur place pour configurer les outils, puis on continue à distance.',
    local: [
      { title: 'Professions libérales', desc: 'Notaires, avocats, médecins, architectes : on automatise la rédaction et le tri, sans jamais mettre en danger le secret professionnel.' },
      { title: 'Tourisme et commerces', desc: 'Messages de visiteurs, avis, réponses en anglais : l’IA prépare, vous relisez et envoyez.' },
    ],
    faq: [
      { q: 'Peut-on tout faire à distance ?', a: 'Oui. Beaucoup de clients des Yvelines font la première séance sur place puis passent à distance, par séances d’une heure.' },
    ],
    near: ['yvelines', 'boulogne-billancourt', 'hauts-de-seine', 'essonne'],
  },
  {
    slug: 'argenteuil',
    name: 'Argenteuil',
    kind: 'ville',
    dept: '95',
    parent: 'val-d-oise',
    in: 'à Argenteuil',
    travelIncluded: false,
    metaTitle: 'Consultant IA à Argenteuil : on vient vous aider, 60 € HT/h | Alefia',
    metaDescription: 'Un consultant IA à Argenteuil pour les artisans, commerçants et TPE : prise en main de l’IA, automatisations, agents IA. Sur place ou à distance.',
    intro: 'À Argenteuil, on aide les artisans, les commerçants et les petites entreprises à mettre l’IA au service de leur quotidien : devis, factures, messages clients, publications.',
    local: [
      { title: 'Artisans', desc: 'On transforme vos notes de visite en devis propres et on prépare les relances, pour que le bureau ne mange plus vos soirées.' },
      { title: 'Commerces et services', desc: 'Messages, avis, réseaux sociaux : des modèles simples, utilisables depuis votre téléphone.' },
    ],
    faq: [
      { q: 'Venez-vous à Argenteuil ?', a: 'Oui. Les frais de déplacement sont annoncés avant de venir. Les séances à distance commencent dès 1 heure.' },
    ],
    near: ['val-d-oise', 'saint-denis', 'nanterre', 'hauts-de-seine'],
  },
];

export const lieuBySlug = (slug: string) => lieux.find((l) => l.slug === slug);
export const departements = lieux.filter((l) => l.kind === 'departement');
export const villes = lieux.filter((l) => l.kind === 'ville');
