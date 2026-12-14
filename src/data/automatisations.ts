// Pages SEO/GEO /automatisation/[slug] : une page par tâche concrète, façon Zapier
// ("relancer ses devis avec l'IA", "connecter Gmail à ChatGPT"...). Cible : artisans, commerçants, indépendants, TPE.
// Offre vendue : on le met en place avec vous, 60 € HT/h (src/data/proximite.ts), formulaire de rappel.
//
// Règles :
// - Rien de fictif : aucun client, chiffre de gain ou témoignage inventé. Les fonctions d'outils citées sont des fonctions
//   connues et stables (connecteurs, assistants personnalisés, réponses aux avis...). En cas de doute, rester général.
// - Pas de tiret cadratin. Phrases courtes.
// - /automatiser/* et /automatisation-ia/* sont des anciennes URL redirigées (vercel.json) : ne pas les réutiliser.

import type { FaqItem } from './offer';

export interface Automatisation {
  slug: string;
  /** Libellé court pour les listes : "Relancer ses devis" */
  label: string;
  /** Pour la phrase sous le bouton diagnostic : « on regarde comment {diagTask} dans votre cas » */
  diagTask: string;
  /** Catégorie, pour regrouper sur la page sommaire */
  category: 'Clients et ventes' | 'Emails et organisation' | 'Documents et gestion' | 'Communication';
  metaTitle: string;
  metaDescription: string;
  kicker: string;
  /** H1 : la partie `highlight` est surlignée */
  h1: string;
  highlight: string;
  intro: string;
  /** Pour qui (métiers) */
  who: string[];
  /** Outils utilisés */
  tools: { name: string; role: string }[];
  /** Ce qui coince aujourd'hui */
  pains: { title: string; desc: string }[];
  /** Comment ça marche, étape par étape (balisage HowTo) */
  how: { title: string; desc: string }[];
  /** Ce qu'il faut avoir avant de commencer */
  needs: string[];
  /** Points d'attention */
  cautions: string[];
  faq: FaqItem[];
  /** Automatisations proches (slugs) */
  related: string[];
  /** Agents IA liés (slugs de src/data/agents.ts) */
  agents: string[];
}

export const automatisations: Automatisation[] = [
  // ---------------------------------------------------------------- Clients et ventes
  {
    slug: 'relancer-devis-ia',
    label: 'Relancer ses devis',
    diagTask: 'relancer vos devis avec l’IA',
    category: 'Clients et ventes',
    metaTitle: 'Relancer ses devis automatiquement avec l’IA | Alefia',
    metaDescription: 'Un devis envoyé sans réponse ? Mettez en place une relance automatique, écrite par l’IA et validée par vous. Pour artisans et indépendants. Mise en place à 60 € HT/h.',
    kicker: 'Automatisation · Relance de devis',
    h1: 'Relancer ses devis sans y penser, avec l’IA.',
    highlight: 'sans y penser',
    intro: 'Beaucoup de devis restent sans réponse simplement parce que personne ne relance. On met en place un suivi qui repère les devis en attente et prépare un message de relance poli, adapté à chaque client. Vous relisez, vous envoyez.',
    who: ['Artisans et entreprises du bâtiment', 'Indépendants et consultants', 'Agences et prestataires de services'],
    tools: [
      { name: 'Un tableau de suivi (Google Sheets ou Excel)', role: 'La liste de vos devis, avec la date d’envoi et le statut' },
      { name: 'ChatGPT, Claude ou Gemini', role: 'Rédige une relance adaptée au client et au chantier' },
      { name: 'Make, Zapier ou n8n', role: 'Repère les devis sans réponse et prépare le brouillon dans votre messagerie' },
    ],
    pains: [
      { title: 'On n’ose pas relancer.', desc: 'Peur de déranger, pas le temps de trouver les mots. Le devis finit par être oublié.' },
      { title: 'On oublie qui relancer.', desc: 'Les devis sont dans les emails, les fichiers et la tête. Aucune vue d’ensemble.' },
    ],
    how: [
      { title: 'On liste vos devis en cours', desc: 'Dans un tableau simple, rempli à la main ou automatiquement depuis votre logiciel de devis.' },
      { title: 'On fixe la règle de relance', desc: 'Par exemple : sans réponse au bout de 7 jours, une relance. Au bout de 15 jours, une deuxième.' },
      { title: 'L’IA écrit le message', desc: 'Elle reprend le nom du client, l’objet du devis et votre ton habituel.' },
      { title: 'Vous validez', desc: 'Le message arrive en brouillon dans votre messagerie. Rien ne part sans vous.' },
    ],
    needs: ['Une messagerie Gmail ou Outlook', 'Vos devis en PDF ou dans un logiciel de devis', 'Un abonnement à un outil d’IA, ou l’envie d’en choisir un'],
    cautions: [
      'Gardez la validation humaine au début : une relance maladroite coûte plus cher qu’une relance oubliée.',
      'Ne relancez pas un client qui a déjà répondu par téléphone : prévoyez une case « répondu » dans le tableau.',
    ],
    faq: [
      { q: 'Faut-il changer de logiciel de devis ?', a: 'Non. On part de ce que vous utilisez déjà. Si votre logiciel n’exporte rien, un tableau rempli en deux secondes à chaque devis suffit.' },
      { q: 'Les relances partent-elles toutes seules ?', a: 'Seulement si vous le décidez. Au départ, on conseille de recevoir des brouillons à valider, puis d’automatiser l’envoi quand vous êtes à l’aise.' },
      { q: 'Combien de temps pour le mettre en place ?', a: 'Cela dépend de vos outils. On fait le point lors de l’appel et on vous annonce le nombre d’heures avant de commencer, à 60 € HT de l’heure.' },
    ],
    related: ['faire-devis-ia', 'trier-emails-ia', 'connecter-gmail-chatgpt'],
    agents: ['openai-dots', 'google-gemini-agent'],
  },
  {
    slug: 'faire-devis-ia',
    label: 'Faire ses devis plus vite',
    diagTask: 'faire vos devis plus vite avec l’IA',
    category: 'Clients et ventes',
    metaTitle: 'Faire ses devis avec l’IA, à partir de vos notes | Alefia',
    metaDescription: 'Transformez vos notes de visite ou un message vocal en devis propre avec l’IA, à partir de vos prix habituels. Pour artisans et indépendants d’Île-de-France. 60 € HT/h.',
    kicker: 'Automatisation · Devis',
    h1: 'Faire ses devis avec l’IA, à partir de vos notes de visite.',
    highlight: 'à partir de vos notes de visite',
    intro: 'Vous sortez d’une visite avec des notes, des photos ou un message vocal. L’IA en fait une trame de devis structurée, avec vos prestations et vos prix habituels. Vous vérifiez, vous ajustez, vous envoyez.',
    who: ['Artisans et entreprises du bâtiment', 'Paysagistes, déménageurs, nettoyage', 'Indépendants qui vendent des prestations sur mesure'],
    tools: [
      { name: 'Votre téléphone', role: 'Notes écrites ou dictées après la visite' },
      { name: 'ChatGPT, Claude ou Gemini avec un assistant personnalisé', role: 'Connaît votre grille de prix et votre façon de présenter un devis' },
      { name: 'Votre logiciel de devis ou un modèle Word', role: 'Où le devis final est mis en forme' },
    ],
    pains: [
      { title: 'Le devis se fait le soir.', desc: 'La journée est sur le terrain. Les devis s’accumulent et partent en retard.' },
      { title: 'Chaque devis repart de zéro.', desc: 'On recopie un ancien document, on oublie une ligne, on se trompe de prix.' },
    ],
    how: [
      { title: 'On rassemble votre grille de prix', desc: 'Prestations, unités, prix, mentions obligatoires.' },
      { title: 'On crée votre assistant devis', desc: 'Un assistant personnalisé dans l’outil d’IA de votre choix, avec vos prix et un modèle de devis.' },
      { title: 'Vous dictez ou collez vos notes', desc: 'Depuis votre téléphone, juste après la visite.' },
      { title: 'Vous vérifiez et envoyez', desc: 'L’IA propose une trame. Vous contrôlez les quantités et les prix avant de l’envoyer.' },
    ],
    needs: ['Une liste de vos prestations et prix, même approximative', 'Un smartphone', 'Un abonnement à un outil d’IA (on vous aide à choisir)'],
    cautions: [
      'Vérifiez toujours les quantités et les prix : l’IA peut se tromper dans un calcul.',
      'Les mentions légales du devis restent de votre responsabilité.',
    ],
    faq: [
      { q: 'L’IA peut-elle calculer les métrés ?', a: 'Elle peut faire les calculs à partir de dimensions que vous lui donnez, mais il faut les vérifier. Elle ne remplace pas votre œil sur le chantier.' },
      { q: 'Et si j’ai déjà un logiciel de devis ?', a: 'On garde votre logiciel. L’IA prépare le contenu, vous le reportez ou on automatise l’import si votre logiciel le permet.' },
      { q: 'Est-ce que ça marche pour un petit volume de devis ?', a: 'Oui. Même à quelques devis par semaine, le gain se voit vite, surtout sur les devis longs.' },
    ],
    related: ['relancer-devis-ia', 'assistant-ia-entreprise', 'factures-fournisseurs-ia'],
    agents: ['openai-dots', 'meta-muse'],
  },
  {
    slug: 'repondre-avis-google-ia',
    label: 'Répondre aux avis Google',
    diagTask: 'répondre à vos avis Google avec l’IA',
    category: 'Clients et ventes',
    metaTitle: 'Répondre aux avis Google avec l’IA, sans y passer vos soirées | Alefia',
    metaDescription: 'Répondez à chaque avis Google en quelques secondes avec l’IA, dans votre ton, avis négatifs compris. Pour commerces, restaurants et artisans. Mise en place à 60 € HT/h.',
    kicker: 'Automatisation · Avis Google',
    h1: 'Répondre à tous vos avis Google, sans y passer vos soirées.',
    highlight: 'sans y passer vos soirées',
    intro: 'Répondre aux avis montre que vous êtes là, et les futurs clients les lisent. Mais trouver les mots, surtout face à un avis injuste, prend du temps. On met en place un assistant qui prépare chaque réponse dans votre ton. Vous relisez et publiez.',
    who: ['Restaurants, cafés et commerces', 'Artisans et prestataires de services', 'Professions de santé et de bien-être'],
    tools: [
      { name: 'Votre fiche Google Business Profile', role: 'Où les avis arrivent et où vous publiez la réponse' },
      { name: 'ChatGPT, Claude ou Gemini avec un assistant personnalisé', role: 'Rédige la réponse dans votre ton, selon vos consignes' },
      { name: 'Make ou Zapier, en option', role: 'Vous envoie chaque nouvel avis avec une réponse prête' },
    ],
    pains: [
      { title: 'Les avis restent sans réponse.', desc: 'On les lit, on se dit « plus tard », et le plus tard n’arrive pas.' },
      { title: 'L’avis négatif fait mal.', desc: 'On répond à chaud, ou on ne répond pas. Les deux se voient.' },
    ],
    how: [
      { title: 'On écrit vos consignes', desc: 'Votre ton, vos formules, ce qu’on ne dit jamais, comment répondre à un avis négatif.' },
      { title: 'On crée l’assistant', desc: 'Vous collez un avis, il propose une réponse. Ou, en option, les nouveaux avis arrivent avec une réponse prête.' },
      { title: 'Vous relisez et publiez', desc: 'Sur votre fiche Google, en un clic.' },
    ],
    needs: ['Une fiche Google Business Profile dont vous êtes propriétaire', 'Un outil d’IA (gratuit ou payant)'],
    cautions: [
      'Ne publiez pas de réponse sans la relire : un mot de travers sur un avis négatif se voit longtemps.',
      'Ne donnez jamais d’information personnelle sur un client dans une réponse publique.',
    ],
    faq: [
      { q: 'Google autorise-t-il les réponses écrites par IA ?', a: 'Vous restez l’auteur de la réponse : l’IA vous aide à l’écrire, vous la relisez et la publiez sous votre nom. Évitez simplement les réponses génériques copiées-collées.' },
      { q: 'Et pour les avis négatifs ?', a: 'C’est là que l’assistant aide le plus : il propose une réponse calme et factuelle, que vous ajustez. On écrit ensemble les consignes pour ces cas.' },
      { q: 'Peut-on faire pareil sur d’autres plateformes ?', a: 'Oui, la même méthode marche pour TripAdvisor, Pages Jaunes ou les avis Facebook.' },
    ],
    related: ['publications-reseaux-sociaux-ia', 'repondre-whatsapp-ia', 'assistant-ia-entreprise'],
    agents: ['meta-muse', 'openai-dots'],
  },
  {
    slug: 'repondre-whatsapp-ia',
    label: 'Répondre aux messages WhatsApp',
    diagTask: 'répondre à vos messages WhatsApp avec l’IA',
    category: 'Clients et ventes',
    metaTitle: 'Répondre plus vite aux clients sur WhatsApp avec l’IA | Alefia',
    metaDescription: 'Messages rapides, réponses préparées par l’IA, tri des demandes : gagnez du temps sur WhatsApp Business sans perdre le contact humain. Pour commerçants et artisans. 60 € HT/h.',
    kicker: 'Automatisation · WhatsApp',
    h1: 'Répondre plus vite à vos clients sur WhatsApp.',
    highlight: 'plus vite',
    intro: 'Horaires, prix, disponibilités, suivi de commande : les mêmes questions reviennent toute la journée sur WhatsApp. On configure WhatsApp Business et un assistant IA pour que les réponses courantes soient prêtes en un geste, et que les vraies demandes ne se perdent plus.',
    who: ['Commerçants et grossistes', 'Artisans', 'Restaurants et traiteurs'],
    tools: [
      { name: 'WhatsApp Business', role: 'Messages rapides, message d’absence, message d’accueil, étiquettes' },
      { name: 'ChatGPT, Claude ou Gemini', role: 'Prépare les réponses plus longues, traduit si besoin' },
      { name: 'Muse de Meta, si vous l’utilisez', role: 'L’agent de Meta est aussi accessible dans WhatsApp' },
    ],
    pains: [
      { title: 'Les mêmes questions, toute la journée.', desc: 'Vous tapez dix fois par jour la même réponse, souvent en pleine activité.' },
      { title: 'Les demandes se perdent.', desc: 'Une commande ou un devis se noie entre deux messages personnels.' },
    ],
    how: [
      { title: 'On liste vos questions fréquentes', desc: 'Et on écrit une bonne réponse pour chacune.' },
      { title: 'On configure WhatsApp Business', desc: 'Messages rapides, message d’absence, étiquettes pour trier les demandes.' },
      { title: 'On ajoute l’IA pour le reste', desc: 'Un assistant qui prépare les réponses plus complexes, que vous collez après relecture.' },
    ],
    needs: ['Un compte WhatsApp Business (l’application gratuite suffit pour commencer)', 'La liste de vos questions fréquentes'],
    cautions: [
      'Un répondeur entièrement automatique sur WhatsApp passe par l’API officielle de Meta et un prestataire : c’est un projet à part, pas toujours utile pour une petite structure.',
      'Ne mettez pas de données clients sensibles dans un outil d’IA grand public.',
    ],
    faq: [
      { q: 'Faut-il passer à WhatsApp Business ?', a: 'C’est conseillé. L’application est gratuite et ajoute les messages rapides, les étiquettes et le catalogue. Vos conversations peuvent être conservées lors du passage.' },
      { q: 'Peut-on faire répondre une IA toute seule ?', a: 'C’est possible avec l’API officielle de WhatsApp, mais c’est plus lourd et payant. Pour la plupart des petites entreprises, des réponses préparées et validées suffisent.' },
      { q: 'Et si mes clients écrivent dans une autre langue ?', a: 'L’IA traduit leur message et prépare une réponse dans leur langue. Vous relisez avant d’envoyer.' },
    ],
    related: ['repondre-avis-google-ia', 'assistant-ia-entreprise', 'publications-reseaux-sociaux-ia'],
    agents: ['meta-muse', 'grok-bot'],
  },

  // ---------------------------------------------------------------- Emails et organisation
  {
    slug: 'trier-emails-ia',
    label: 'Trier ses emails',
    diagTask: 'trier vos emails avec l’IA',
    category: 'Emails et organisation',
    metaTitle: 'Trier ses emails avec l’IA dans Gmail ou Outlook | Alefia',
    metaDescription: 'Une boîte mail qui se trie seule : demandes clients en haut, factures rangées, réponses préparées. Avec Gemini, Copilot ou ChatGPT. Mise en place à 60 € HT/h en Île-de-France.',
    kicker: 'Automatisation · Emails',
    h1: 'Une boîte mail triée, et des réponses prêtes à envoyer.',
    highlight: 'des réponses prêtes à envoyer',
    intro: 'Les emails importants se noient entre les newsletters, les notifications et les factures. On met en place un tri automatique et un assistant qui prépare les réponses aux messages courants, directement dans Gmail ou Outlook.',
    who: ['Indépendants et professions libérales', 'Dirigeants de TPE', 'Commerciaux et agences'],
    tools: [
      { name: 'Gmail avec Gemini, ou Outlook avec Copilot', role: 'Résumés, brouillons de réponse, recherche dans les emails' },
      { name: 'Les filtres et règles de votre messagerie', role: 'Rangent automatiquement factures, notifications et newsletters' },
      { name: 'Make, Zapier ou n8n, en option', role: 'Classent les demandes clients et préparent une réponse avec l’IA' },
    ],
    pains: [
      { title: 'La boîte déborde.', desc: 'Les demandes importantes sont noyées. On en rate une, parfois un client.' },
      { title: 'Les mêmes réponses, encore et encore.', desc: 'Tarifs, disponibilités, documents à envoyer : on retape tout à chaque fois.' },
    ],
    how: [
      { title: 'On fait le ménage', desc: 'Filtres pour les newsletters, notifications et factures. Ce qui n’est pas pour vous ne vous dérange plus.' },
      { title: 'On repère vos emails types', desc: 'Les demandes qui reviennent, et la bonne réponse pour chacune.' },
      { title: 'On branche l’IA', desc: 'Gemini, Copilot ou ChatGPT prépare un brouillon de réponse pour les demandes courantes.' },
      { title: 'Vous gardez la main', desc: 'Les brouillons attendent votre relecture. Rien ne part tout seul.' },
    ],
    needs: ['Une messagerie Gmail, Google Workspace, Outlook ou Microsoft 365', 'Un accès administrateur à votre boîte'],
    cautions: [
      'Vérifiez que votre abonnement inclut l’IA de votre messagerie : selon les offres, Gemini ou Copilot sont inclus ou en option.',
      'Pour un cabinet soumis au secret professionnel, on choisit une configuration adaptée avant de brancher l’IA sur les emails.',
    ],
    faq: [
      { q: 'Gmail ou Outlook, ça change quelque chose ?', a: 'Les deux marchent. Gmail s’appuie sur Gemini, Outlook sur Copilot. On travaille avec ce que vous avez déjà.' },
      { q: 'L’IA lit-elle tous mes emails ?', a: 'Seulement ceux que vous lui confiez, selon la configuration choisie. On règle ensemble ce qu’elle peut voir.' },
      { q: 'Peut-elle répondre à ma place ?', a: 'Elle prépare des brouillons. L’envoi automatique est possible pour des cas très simples, mais on le déconseille au départ.' },
    ],
    related: ['connecter-gmail-chatgpt', 'compte-rendu-reunion-ia', 'relancer-devis-ia'],
    agents: ['google-gemini-agent', 'openai-dots', 'claude-duet'],
  },
  {
    slug: 'connecter-gmail-chatgpt',
    label: 'Connecter Gmail à ChatGPT',
    diagTask: 'connecter votre Gmail à ChatGPT',
    category: 'Emails et organisation',
    metaTitle: 'Connecter Gmail à ChatGPT ou Claude : le guide pour les pros | Alefia',
    metaDescription: 'Connectez Gmail à ChatGPT ou à Claude pour retrouver un email, résumer un échange ou préparer une réponse. Réglages, limites et sécurité. Mise en place à 60 € HT/h.',
    kicker: 'Automatisation · Gmail et IA',
    h1: 'Connecter Gmail à ChatGPT ou à Claude, proprement.',
    highlight: 'proprement',
    intro: 'ChatGPT et Claude peuvent se connecter à votre Gmail pour retrouver un email, résumer un long échange ou préparer une réponse. C’est très utile, à condition de bien régler les accès. On le configure avec vous et on vous montre les bons usages.',
    who: ['Indépendants et consultants', 'Dirigeants de TPE', 'Assistants et office managers'],
    tools: [
      { name: 'ChatGPT ou Claude', role: 'Leurs connecteurs donnent accès à Gmail, Google Agenda et Google Drive' },
      { name: 'Gmail ou Google Workspace', role: 'Votre messagerie, sans rien changer' },
      { name: 'Gemini, en alternative', role: 'Déjà intégré à Gmail si vous êtes sur Google Workspace' },
    ],
    pains: [
      { title: 'On cherche un email pendant dix minutes.', desc: 'Le devis de mars, la pièce jointe du fournisseur, la réponse du client : introuvables.' },
      { title: 'On copie-colle tout dans ChatGPT.', desc: 'Long, et on y met parfois plus d’informations qu’on ne le voudrait.' },
    ],
    how: [
      { title: 'On choisit le bon outil', desc: 'ChatGPT, Claude ou Gemini, selon vos abonnements et votre usage.' },
      { title: 'On active le connecteur', desc: 'Avec un compte professionnel, et seulement les accès utiles.' },
      { title: 'On teste sur vos vrais cas', desc: 'Retrouver un échange, résumer un fil, préparer une réponse.' },
      { title: 'On fixe les règles', desc: 'Ce qu’on demande à l’IA, ce qu’on ne lui demande pas, qui y a accès.' },
    ],
    needs: ['Un compte Gmail ou Google Workspace', 'Un abonnement ChatGPT ou Claude (selon l’offre, les connecteurs peuvent être réservés aux formules payantes)'],
    cautions: [
      'Préférez un abonnement professionnel (ChatGPT Business, Claude Team) : vos données ne servent pas à entraîner les modèles.',
      'Déconnectez l’accès si vous arrêtez de vous en servir.',
    ],
    faq: [
      { q: 'Est-ce que ChatGPT peut envoyer des emails à ma place ?', a: 'Selon les outils et les réglages, l’IA peut préparer ou envoyer des emails. On conseille de commencer par la lecture et les brouillons, et de garder l’envoi pour vous.' },
      { q: 'ChatGPT ou Claude pour Gmail ?', a: 'Les deux font bien le travail. Le bon choix dépend de l’outil que vous utilisez déjà au quotidien. Si vous êtes sur Google Workspace, Gemini est aussi une option.' },
      { q: 'Mes emails sont-ils en sécurité ?', a: 'Avec un abonnement professionnel et des accès limités au nécessaire, le risque est maîtrisé. On vous explique précisément ce que l’outil voit.' },
    ],
    related: ['trier-emails-ia', 'compte-rendu-reunion-ia', 'assistant-ia-entreprise'],
    agents: ['openai-dots', 'claude-duet', 'google-gemini-agent'],
  },
  {
    slug: 'compte-rendu-reunion-ia',
    label: 'Comptes rendus de réunion',
    diagTask: 'faire vos comptes rendus de réunion avec l’IA',
    category: 'Emails et organisation',
    metaTitle: 'Comptes rendus de réunion automatiques avec l’IA | Alefia',
    metaDescription: 'Fini les notes à reprendre : l’IA transcrit vos réunions et rendez-vous, puis rédige le compte rendu et les actions à suivre. Google Meet, Teams, Zoom. 60 € HT/h.',
    kicker: 'Automatisation · Réunions',
    h1: 'Des comptes rendus de réunion prêts quand vous raccrochez.',
    highlight: 'prêts quand vous raccrochez',
    intro: 'Rendez-vous client, réunion d’équipe, appel fournisseur : l’IA transcrit l’échange, puis rédige un compte rendu clair avec les décisions et les actions à suivre. Vous relisez et vous l’envoyez.',
    who: ['Consultants et agences', 'Dirigeants de TPE et PME', 'Professions libérales (hors données sensibles)'],
    tools: [
      { name: 'Google Meet, Microsoft Teams ou Zoom', role: 'Leurs fonctions de transcription et de résumé intégrées' },
      { name: 'ChatGPT, Claude ou Gemini', role: 'Met le compte rendu dans votre format habituel' },
      { name: 'Le dictaphone de votre téléphone', role: 'Pour les rendez-vous en personne, avec l’accord des participants' },
    ],
    pains: [
      { title: 'On prend des notes au lieu d’écouter.', desc: 'Et on les reprend le soir, quand on s’en souvient encore.' },
      { title: 'Les actions se perdent.', desc: 'Qui fait quoi, pour quand : rien n’est écrit, tout le monde a compris autre chose.' },
    ],
    how: [
      { title: 'On active la transcription', desc: 'Dans l’outil de visio que vous utilisez déjà.' },
      { title: 'On crée votre modèle de compte rendu', desc: 'Contexte, décisions, actions, échéances : votre format, pas un résumé générique.' },
      { title: 'L’IA rédige', desc: 'À partir de la transcription, en quelques secondes.' },
      { title: 'Vous relisez et envoyez', desc: 'Par email ou dans votre outil de suivi.' },
    ],
    needs: ['Un outil de visio (Meet, Teams ou Zoom) avec un abonnement qui inclut la transcription, ou un outil d’IA'],
    cautions: [
      'Prévenez les participants que la réunion est transcrite, et demandez leur accord.',
      'Ne transcrivez pas d’échanges couverts par le secret médical ou professionnel sans un outil adapté.',
    ],
    faq: [
      { q: 'Et pour un rendez-vous en face à face ?', a: 'Vous pouvez enregistrer avec votre téléphone, avec l’accord du client, puis faire transcrire et résumer l’enregistrement. Ou dicter vos notes juste après.' },
      { q: 'La transcription est-elle fiable en français ?', a: 'Elle est en général de bonne qualité, mais les noms propres et les termes techniques demandent une relecture.' },
      { q: 'Faut-il un abonnement en plus ?', a: 'Pas toujours. Selon votre offre Google Workspace, Microsoft 365 ou Zoom, la transcription peut déjà être incluse. On vérifie avec vous.' },
    ],
    related: ['trier-emails-ia', 'connecter-gmail-chatgpt', 'assistant-ia-entreprise'],
    agents: ['google-gemini-agent', 'claude-duet', 'openai-dots'],
  },

  // ---------------------------------------------------------------- Documents et gestion
  {
    slug: 'factures-fournisseurs-ia',
    label: 'Saisir ses factures fournisseurs',
    diagTask: 'saisir vos factures fournisseurs avec l’IA',
    category: 'Documents et gestion',
    metaTitle: 'Saisir ses factures fournisseurs automatiquement avec l’IA | Alefia',
    metaDescription: 'L’IA lit vos factures fournisseurs (PDF, photo, email), en extrait montants, dates et TVA, et prépare la saisie ou le tableau pour votre comptable. 60 € HT/h.',
    kicker: 'Automatisation · Factures',
    h1: 'Vos factures fournisseurs saisies sans les recopier.',
    highlight: 'sans les recopier',
    intro: 'Factures en PDF dans les emails, tickets en photo, documents papier : l’IA les lit, en extrait le fournisseur, la date, les montants et la TVA, puis les range dans un tableau ou prépare la saisie dans votre logiciel. Vous contrôlez, votre comptable est content.',
    who: ['Artisans et commerçants', 'Indépendants', 'TPE sans service comptable'],
    tools: [
      { name: 'ChatGPT, Claude ou Gemini', role: 'Lit la facture et en extrait les informations utiles' },
      { name: 'Make, Zapier ou n8n', role: 'Récupère les factures reçues par email et remplit le tableau' },
      { name: 'Google Sheets, Excel ou votre logiciel comptable', role: 'Où les données arrivent' },
    ],
    pains: [
      { title: 'La compta se fait en retard.', desc: 'Les factures s’empilent jusqu’à la fin du mois, ou jusqu’à ce que le comptable les réclame.' },
      { title: 'On recopie à la main.', desc: 'Dates, montants, TVA : long, ennuyeux, et source d’erreurs.' },
    ],
    how: [
      { title: 'On repère d’où viennent vos factures', desc: 'Emails, espaces fournisseurs, papier.' },
      { title: 'On automatise la récupération', desc: 'Les factures reçues par email sont rangées dans un dossier dès leur arrivée.' },
      { title: 'L’IA extrait les données', desc: 'Fournisseur, date, montants HT et TTC, TVA, numéro de facture.' },
      { title: 'Vous vérifiez', desc: 'Un tableau clair à contrôler, prêt pour votre comptable ou votre logiciel.' },
    ],
    needs: ['Vos factures en PDF ou en photo', 'Une messagerie et un espace de stockage (Google Drive, OneDrive...)', 'Idéalement, l’avis de votre expert-comptable sur le format attendu'],
    cautions: [
      'Contrôlez les montants : une erreur de lecture reste possible, surtout sur une photo floue.',
      'Gardez les originaux : l’IA ne remplace pas votre obligation de conservation des pièces.',
    ],
    faq: [
      { q: 'Mon logiciel comptable fait déjà de la reconnaissance de factures.', a: 'Dans ce cas, on s’en sert. L’IA est utile pour ce que votre logiciel ne fait pas : factures mal lues, récupération dans les emails, tableaux de suivi.' },
      { q: 'Est-ce compatible avec la facture électronique ?', a: 'Les factures électroniques structurées sont plus simples à traiter que les PDF. On adapte l’automatisation à ce que vous recevez.' },
      { q: 'Et pour les commandes clients ?', a: 'Pour les entreprises qui reçoivent beaucoup de commandes à ressaisir, nous avons une offre dédiée : l’automatisation de la saisie des commandes.' },
    ],
    related: ['faire-devis-ia', 'trier-emails-ia', 'assistant-ia-entreprise'],
    agents: ['grok-bot', 'openai-dots'],
  },
  {
    slug: 'assistant-ia-entreprise',
    label: 'Créer un assistant IA pour son entreprise',
    diagTask: 'créer un assistant IA pour votre entreprise',
    category: 'Documents et gestion',
    metaTitle: 'Créer un assistant IA qui connaît votre entreprise | Alefia',
    metaDescription: 'Un GPT personnalisé, un projet Claude ou un Gem Gemini qui connaît vos services, vos prix et vos documents. Pour répondre aux clients et préparer vos écrits. 60 € HT/h.',
    kicker: 'Automatisation · Assistant IA',
    h1: 'Un assistant IA qui connaît votre entreprise.',
    highlight: 'qui connaît votre entreprise',
    intro: 'Un ChatGPT qui ne sait rien de vous donne des réponses génériques. Un assistant personnalisé connaît vos services, vos prix, vos modèles de documents et votre façon d’écrire. On le crée avec vous, dans l’outil que vous utilisez déjà.',
    who: ['Tous les indépendants et petites entreprises', 'Équipes qui veulent les mêmes réponses pour tout le monde', 'Accueil et service client'],
    tools: [
      { name: 'GPT personnalisé (ChatGPT)', role: 'Un assistant avec vos consignes et vos documents' },
      { name: 'Projet Claude', role: 'Un espace de travail avec vos documents de référence' },
      { name: 'Gem (Gemini)', role: 'L’équivalent chez Google, pratique si vous êtes sur Workspace' },
    ],
    pains: [
      { title: 'Il faut tout réexpliquer à chaque fois.', desc: 'Qui vous êtes, ce que vous vendez, votre ton. Chaque conversation repart de zéro.' },
      { title: 'Les réponses sonnent faux.', desc: 'Trop longues, trop formelles, pas votre style. On réécrit tout.' },
    ],
    how: [
      { title: 'On rassemble vos documents', desc: 'Présentation, services, tarifs, conditions, emails types, FAQ.' },
      { title: 'On écrit les consignes', desc: 'Votre ton, ce que l’assistant doit faire, ce qu’il ne doit jamais dire.' },
      { title: 'On crée l’assistant', desc: 'Dans ChatGPT, Claude ou Gemini, selon vos abonnements.' },
      { title: 'On le teste sur vos vrais cas', desc: 'Et on l’ajuste jusqu’à ce que les réponses vous ressemblent.' },
    ],
    needs: ['Un abonnement à un outil d’IA (certaines fonctions demandent une offre payante)', 'Vos documents de présentation, même imparfaits'],
    cautions: [
      'Ne mettez pas dans l’assistant de documents confidentiels si l’abonnement n’est pas professionnel.',
      'Mettez l’assistant à jour quand vos prix ou vos services changent.',
    ],
    faq: [
      { q: 'GPT personnalisé, projet Claude ou Gem : lequel choisir ?', a: 'Celui de l’outil que vous utilisez déjà. Ils font des choses très proches. On vous aide à choisir si vous partez de zéro.' },
      { q: 'Mes clients peuvent-ils parler à l’assistant ?', a: 'Un assistant interne sert d’abord à vous et à votre équipe. Un assistant ouvert aux clients, sur votre site ou WhatsApp, est un projet différent, qu’on peut étudier ensemble.' },
      { q: 'Et les agents IA comme Muse ou les dots ?', a: 'Ils vont plus loin : ils agissent dans vos applications. Un bon assistant personnalisé est souvent la première marche avant un agent.' },
    ],
    related: ['faire-devis-ia', 'repondre-avis-google-ia', 'connecter-gmail-chatgpt'],
    agents: ['openai-dots', 'claude-duet', 'google-gemini-agent', 'meta-muse'],
  },

  // ---------------------------------------------------------------- Communication
  {
    slug: 'publications-reseaux-sociaux-ia',
    label: 'Publier sur les réseaux sociaux',
    diagTask: 'préparer vos publications sur les réseaux sociaux avec l’IA',
    category: 'Communication',
    metaTitle: 'Publier sur Instagram et Facebook avec l’IA, sans y passer des heures | Alefia',
    metaDescription: 'Un mois de publications Instagram et Facebook préparé en une séance avec l’IA, dans votre ton, puis programmé. Pour commerces, restaurants et artisans. 60 € HT/h.',
    kicker: 'Automatisation · Réseaux sociaux',
    h1: 'Publier régulièrement sur Instagram et Facebook, sans y passer des heures.',
    highlight: 'sans y passer des heures',
    intro: 'Publier régulièrement fait vivre votre commerce en ligne, mais trouver quoi dire chaque semaine épuise. Avec l’IA, on prépare en une fois un mois de publications à partir de vos photos et de vos nouveautés, dans votre ton. Puis on les programme.',
    who: ['Commerces, restaurants et boutiques', 'Artisans qui montrent leurs réalisations', 'Indépendants et coachs'],
    tools: [
      { name: 'ChatGPT, Claude ou Gemini', role: 'Idées de publications, textes, légendes et hashtags' },
      { name: 'Meta Business Suite', role: 'Programme les publications Instagram et Facebook' },
      { name: 'Muse de Meta, en option', role: 'L’agent de Meta peut aider à préparer vos contenus' },
    ],
    pains: [
      { title: 'La page tombe dans l’oubli.', desc: 'Trois publications en janvier, puis plus rien jusqu’en juin.' },
      { title: 'On ne sait pas quoi écrire.', desc: 'La photo est prête, mais la légende bloque.' },
    ],
    how: [
      { title: 'On définit votre ligne', desc: 'Ce que vous montrez, à qui vous parlez, votre ton.' },
      { title: 'On prépare un calendrier', desc: 'Un mois de sujets, à partir de vos photos, nouveautés et temps forts.' },
      { title: 'L’IA écrit les textes', desc: 'Vous corrigez ce qui ne vous ressemble pas.' },
      { title: 'On programme', desc: 'Dans Meta Business Suite. Vous n’avez plus qu’à répondre aux commentaires.' },
    ],
    needs: ['Une page Facebook et un compte Instagram professionnel', 'Des photos de votre activité'],
    cautions: [
      'Gardez vos vraies photos : les images générées par IA se repèrent et font perdre la confiance.',
      'Relisez chaque texte : une information fausse sur un prix ou un horaire se paie vite.',
    ],
    faq: [
      { q: 'Combien de publications par semaine ?', a: 'Mieux vaut une ou deux publications régulières que dix d’un coup puis plus rien. On choisit un rythme que vous pouvez tenir.' },
      { q: 'Peut-on faire pareil pour LinkedIn ?', a: 'Oui, la méthode est la même, avec un ton différent. On l’adapte à chaque réseau.' },
      { q: 'L’IA peut-elle répondre aux commentaires ?', a: 'Elle peut préparer les réponses, que vous publiez. On déconseille les réponses automatiques sur vos réseaux.' },
    ],
    related: ['repondre-avis-google-ia', 'repondre-whatsapp-ia', 'assistant-ia-entreprise'],
    agents: ['meta-muse', 'openai-dots'],
  },
];

export const automatisationBySlug = (slug: string) => automatisations.find((a) => a.slug === slug);

export const AUTOMATISATION_CATEGORIES = ['Clients et ventes', 'Emails et organisation', 'Documents et gestion', 'Communication'] as const;
