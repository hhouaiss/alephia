// Validation partagée du formulaire "Parler de mon projet" (home conseil IA) :
// utilisée par la page (côté client) et par /api/conseil (côté serveur).
import { isDisposableEmail, normalizePhone } from './formationLead';

export { normalizePhone };

// Libellés enregistrés tels quels en base (colonne topics de formation_leads)
export const NEED_CHOICES = [
  'Comprendre ce que l’IA peut faire pour nous',
  'Cadrer un projet IA',
  'Former mon équipe',
  'Construire une solution IA',
  'Je ne sais pas encore',
] as const;

export interface ConseilLead {
  needs: string[];
  fullName: string;
  company: string;
  email: string;
  phone: string;
  message: string;
  consent: boolean;
}

export type ConseilField = keyof ConseilLead;

export const CONSEIL_FIELD_ORDER: ConseilField[] = ['needs', 'fullName', 'company', 'email', 'phone', 'message', 'consent'];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;
const FR_PHONE_RE = /^(?:\+33|0033|0)[1-9]\d{8}$/;

const str = (value: unknown, max: number) => (typeof value === 'string' ? value.trim().slice(0, max) : '');
const bool = (value: unknown) => value === true || value === 'on' || value === 'true';

export const parseConseilLead = (raw: Record<string, unknown>): ConseilLead => ({
  needs: Array.isArray(raw.needs) ? raw.needs.slice(0, NEED_CHOICES.length).map((n) => str(n, 100)).filter(Boolean) : [],
  fullName: str(raw.fullName, 150),
  company: str(raw.company, 150),
  email: str(raw.email, 200),
  phone: str(raw.phone, 30),
  message: str(raw.message, 3000),
  consent: bool(raw.consent),
});

export const validateConseilLead = (lead: ConseilLead) => {
  const errors: Partial<Record<ConseilField, string>> = {};

  if (lead.needs.some((n) => !(NEED_CHOICES as readonly string[]).includes(n))) errors.needs = 'Choisissez dans la liste.';

  if (!lead.fullName) errors.fullName = 'Indiquez votre prénom et votre nom.';
  if (!lead.company) errors.company = 'Indiquez le nom de votre entreprise.';

  if (!lead.email) errors.email = 'Indiquez votre email professionnel.';
  else if (!EMAIL_RE.test(lead.email)) errors.email = 'Cette adresse email ne semble pas valide.';
  else if (isDisposableEmail(lead.email)) errors.email = 'Merci d’utiliser une adresse email durable, pas une adresse jetable.';

  if (!lead.phone) errors.phone = 'Indiquez un numéro pour que l’on puisse vous rappeler.';
  else if (!FR_PHONE_RE.test(normalizePhone(lead.phone))) errors.phone = 'Indiquez un numéro français valide, par exemple 06 12 34 56 78.';

  if (!lead.consent) errors.consent = 'Votre accord est nécessaire pour que l’on puisse vous recontacter.';

  return errors;
};
