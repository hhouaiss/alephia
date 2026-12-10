// Validation partagée du formulaire court de /proximite (page et /api/coup-de-main).
// Volontairement minimal : besoin, nom, téléphone. Pas d'email ni d'entreprise obligatoires.
import { normalizePhone } from './formationLead';

export { normalizePhone };

export const NEED_CHOICES = [
  'Automatiser certaines tâches',
  'Mieux utiliser ChatGPT ou un autre outil IA',
  'Créer un assistant IA',
  'Me former à l’IA',
  'J’ai une idée ou un problème particulier',
  'Je ne sais pas encore',
] as const;

export interface ProximiteLead {
  needs: string[];
  message: string;
  fullName: string;
  phone: string;
  city: string;
  consent: boolean;
}

export type ProximiteField = keyof ProximiteLead;

export const PX_FIELD_ORDER: ProximiteField[] = ['needs', 'message', 'fullName', 'phone', 'city', 'consent'];

const PHONE_RE = /^(?:\+|00)?\d{8,15}$/;

const str = (value: unknown, max: number) => (typeof value === 'string' ? value.trim().slice(0, max) : '');
const bool = (value: unknown) => value === true || value === 'on' || value === 'true';

export const parseProximiteLead = (raw: Record<string, unknown>): ProximiteLead => ({
  needs: Array.isArray(raw.needs) ? raw.needs.slice(0, NEED_CHOICES.length).map((n) => str(n, 80)).filter(Boolean) : [],
  message: str(raw.message, 3000),
  fullName: str(raw.fullName, 150),
  phone: str(raw.phone, 30),
  city: str(raw.city, 100),
  consent: bool(raw.consent),
});

// Formulaire court (page pubs /expert-ia) : nom, téléphone et consentement ; le besoin devient facultatif.
export const validateProximiteLead = (lead: ProximiteLead, { needsRequired = true }: { needsRequired?: boolean } = {}) => {
  const errors: Partial<Record<ProximiteField, string>> = {};

  if (lead.needs.length === 0) { if (needsRequired) errors.needs = 'Cochez au moins une case, même « Je ne sais pas encore ».'; }
  else if (lead.needs.some((n) => !(NEED_CHOICES as readonly string[]).includes(n))) errors.needs = 'Choisissez dans la liste.';

  if (!lead.fullName) errors.fullName = 'Indiquez votre nom, qu’on sache qui appeler.';

  if (!lead.phone) errors.phone = 'Indiquez un numéro pour qu’on vous rappelle.';
  else if (!PHONE_RE.test(normalizePhone(lead.phone))) errors.phone = 'Ce numéro ne semble pas valide.';

  if (!lead.consent) errors.consent = 'Votre accord est nécessaire pour que l’on puisse vous rappeler.';

  return errors;
};
