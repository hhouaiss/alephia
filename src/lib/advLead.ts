// Validation partagée du formulaire "Diagnostic saisie de commandes" (landing /adv) :
// utilisée par la page (côté client) et par /api/adv (côté serveur).
import { isDisposableEmail, normalizePhone } from './formationLead';

export { normalizePhone };

export const VOLUME_CHOICES = ['Moins de 10', '10 à 30', '30 à 100', 'Plus de 100'] as const;

export const FORMAT_CHOICES = ['Email (texte)', 'PDF en pièce jointe', 'Excel', 'WhatsApp ou SMS', 'Téléphone', 'Autre'] as const;

export interface AdvLead {
  volume: string;
  formats: string[];
  erp: string;
  fullName: string;
  company: string;
  email: string;
  phone: string;
  message: string;
  consent: boolean;
}

export type AdvField = keyof AdvLead;

export const ADV_FIELD_ORDER: AdvField[] = ['volume', 'formats', 'erp', 'fullName', 'company', 'email', 'phone', 'message', 'consent'];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;
// France, Belgique, Suisse, Luxembourg, Canada… : format local ou international, 8 à 15 chiffres
const PHONE_RE = /^(?:\+|00)?\d{8,15}$/;

const str = (value: unknown, max: number) => (typeof value === 'string' ? value.trim().slice(0, max) : '');
const bool = (value: unknown) => value === true || value === 'on' || value === 'true';

export const parseAdvLead = (raw: Record<string, unknown>): AdvLead => ({
  volume: str(raw.volume, 40),
  formats: Array.isArray(raw.formats) ? raw.formats.slice(0, FORMAT_CHOICES.length).map((f) => str(f, 60)).filter(Boolean) : [],
  erp: str(raw.erp, 100),
  fullName: str(raw.fullName, 150),
  company: str(raw.company, 150),
  email: str(raw.email, 200),
  phone: str(raw.phone, 30),
  message: str(raw.message, 3000),
  consent: bool(raw.consent),
});

export const validateAdvLead = (lead: AdvLead) => {
  const errors: Partial<Record<AdvField, string>> = {};

  if (!lead.volume) errors.volume = 'Choisissez un ordre de grandeur.';
  else if (!(VOLUME_CHOICES as readonly string[]).includes(lead.volume)) errors.volume = 'Choisissez dans la liste.';

  if (lead.formats.some((f) => !(FORMAT_CHOICES as readonly string[]).includes(f))) errors.formats = 'Choisissez dans la liste.';

  if (!lead.fullName) errors.fullName = 'Indiquez votre prénom et votre nom.';
  if (!lead.company) errors.company = 'Indiquez le nom de votre entreprise.';

  if (!lead.email) errors.email = 'Indiquez votre email professionnel.';
  else if (!EMAIL_RE.test(lead.email)) errors.email = 'Cette adresse email ne semble pas valide.';
  else if (isDisposableEmail(lead.email)) errors.email = 'Merci d’utiliser une adresse email durable, pas une adresse jetable.';

  if (!lead.phone) errors.phone = 'Indiquez un numéro pour caler le diagnostic.';
  else if (!PHONE_RE.test(normalizePhone(lead.phone))) errors.phone = 'Ce numéro ne semble pas valide.';

  if (!lead.consent) errors.consent = 'Votre accord est nécessaire pour que l’on puisse vous recontacter.';

  return errors;
};
