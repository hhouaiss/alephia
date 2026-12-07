// Offre "conseil IA" d'Alefia (home depuis le 2026-12-04).
// Source : profil Malt de Hassan (relevé le 2026-12-04). Règle : rien de fictif.
// Les cas clients reprennent les missions publiées sur Malt ; le client du secteur de l'eau reste anonyme (NDA).
import type { FaqItem } from './offer';
import { PRICE_FROM } from './offer';

export const FORM_ANCHOR = '#demande';
export const CONSEIL_SLOGAN = 'Agence de conseil IA : comprendre, cadrer, former, construire.';

// Les quatre étapes de l'accompagnement. Le client entre là où il en est.
export const pillars = [
  {
    id: 'comprendre',
    name: 'Comprendre',
    title: 'Voir clair sur ce que l’IA change pour vous.',
    desc: 'Un atelier pour la direction et les équipes. Ce que l’IA sait faire aujourd’hui, ce qu’elle ne sait pas faire, et ce que ça change pour votre métier.',
    out: 'Une vision commune, sans jargon.',
  },
  {
    id: 'cadrer',
    name: 'Cadrer',
    title: 'Choisir les bons chantiers, chiffres à l’appui.',
    desc: 'On analyse vos process, on repère les tâches qui coûtent le plus de temps, on estime le gain et l’effort de chaque piste.',
    out: 'Une feuille de route priorisée et chiffrée.',
  },
  {
    id: 'former',
    name: 'Former',
    title: 'Rendre vos équipes autonomes.',
    desc: 'Des sessions sur mesure, construites sur vos cas réels, pas sur un catalogue. Chez vous ou à distance.',
    out: 'Un support personnalisé et une bibliothèque de prompts par métier. Éligible OPCO.',
  },
  {
    id: 'construire',
    name: 'Construire',
    title: 'Mettre l’IA au travail, dans vos outils.',
    desc: 'Agents IA, automatisations, assistants branchés sur vos logiciels. On développe, on teste avec vos équipes, on met en production.',
    out: 'Une solution en service, et une équipe qui sait s’en servir.',
  },
];

export const pains = [
  { title: 'Des usages isolés.', desc: 'Chacun teste dans son coin. Ce qui marche ne se partage pas, et rien ne se mesure.' },
  { title: 'Des projets qui ne démarrent pas.', desc: 'On sent le potentiel. Mais par où commencer, pour quel gain, à quel coût ?' },
  { title: 'Des règles qui manquent.', desc: 'Personne n’a dit ce qu’on peut confier à une IA, et ce qui doit rester chez vous.' },
];

// Outils cités sur le profil Malt. On travaille avec ce que le client utilise déjà.
// Logos officiels (public/images/tools, Wikimedia Commons). label : nom écrit à côté quand le fichier n'est qu'un symbole.
export const TOOLS = [
  { name: 'Microsoft 365 et Copilot', src: '/images/tools/m365.svg', h: 30, label: 'Microsoft 365 et Copilot' },
  { name: 'Google Workspace', src: '/images/tools/gworkspace.svg', h: 24 },
  { name: 'ChatGPT', src: '/images/tools/chatgpt.svg', h: 28, label: 'ChatGPT' },
  { name: 'Claude', src: '/images/tools/claude.svg', h: 28 },
  { name: 'n8n', src: '/images/tools/n8n.svg', h: 54 },
];

export const cases = [
  {
    sector: 'Industrie',
    client: 'Opérateur international du secteur de l’eau',
    title: 'Cadrer et automatiser le reporting d’exploitation.',
    steps: ['Cadrer', 'Construire'],
    before: 'Chaque ingénieur passait 1 h à 1 h 30 par jour à compiler le reporting à la main.',
    done: 'Cadrage, priorisation et chiffrage de trois chantiers : reporting quotidien, passation entre équipes, suivi des incidents sécurité. Le tout dans les outils Microsoft déjà en place.',
    result: 'Gain estimé de 5 à 7 h par semaine et par site.',
  },
  {
    sector: 'Droit',
    client: 'Cabinet d’avocats, Paris',
    title: 'Générer les actes courants avec l’IA.',
    steps: ['Cadrer', 'Construire', 'Former'],
    before: 'Conventions d’honoraires et mises en demeure produites à la main, par copier-coller.',
    done: 'Analyse des process, génération automatique des documents depuis le logiciel du cabinet, bibliothèque de prompts tirée de ses modèles, formation de l’équipe.',
    result: 'D’une production 100 % manuelle à une production assistée par IA.',
  },
  {
    sector: 'E-commerce',
    client: 'Kosilum',
    title: 'Former une équipe de 10 personnes en une demi-journée.',
    steps: ['Former'],
    before: 'Des profils très différents : marketing, achats, SAV, logistique, web.',
    done: 'Une session sur mesure de 4 h, cinq modules construits sur leurs cas réels, deux démonstrations en direct.',
    result: 'Un support de 47 slides annoté et une bibliothèque de prompts par métier.',
  },
];

export const conseilFaq: FaqItem[] = [
  {
    q: 'Par où commencer si on n’a encore rien fait ?',
    a: 'Par un appel de 20 minutes, sans engagement. On regarde où vous en êtes et on vous dit quelle étape a du sens. Souvent, c’est un atelier ou un cadrage.',
  },
  {
    q: 'Faut-il passer par les quatre étapes ?',
    a: 'Non. Vous entrez là où vous en êtes. Certains veulent seulement former leur équipe. D’autres arrivent avec un projet déjà identifié.',
  },
  {
    q: 'Combien ça coûte ?',
    a: `Les formations démarrent à ${PRICE_FROM} la journée. Le cadrage et le développement font l’objet d’un devis, après notre premier appel. Vous connaissez le prix avant de commencer.`,
  },
  {
    q: 'Les formations sont-elles finançables ?',
    a: 'Oui, elles sont éligibles au financement OPCO. On s’occupe de la partie administrative de A à Z.',
  },
  {
    q: 'Et nos données ?',
    a: 'On fixe dès le départ ce qu’on peut confier à une IA et ce qui reste chez vous. Quand c’est possible, on construit dans les outils que vous utilisez déjà, pour ne rien exposer de plus.',
  },
  {
    q: 'Faut-il une équipe technique ?',
    a: 'Non. On s’adresse aux équipes métier. Quand une solution doit être branchée sur vos logiciels, on s’en charge.',
  },
  {
    q: 'Où intervenez-vous ?',
    a: 'Sur site à Paris et en Île-de-France. À distance partout ailleurs.',
  },
];
