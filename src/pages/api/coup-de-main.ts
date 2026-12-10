// Formulaire court de la home (partenaire IA de proximité, depuis le 2026-12-09) : besoin, nom, téléphone, ville.
// Enregistré dans formation_leads sans migration : email et company sont NOT NULL, donc
// chaînes vides ; topics = besoins + ville ; tasks_extra = message ; source_page = chemin de la page (/ pour la home).
// Pas d'email de confirmation au prospect (pas d'email demandé) : seulement la notification interne.
import type { APIRoute } from 'astro';
import { Resend } from 'resend';
import { supabase } from '../../lib/supabase';
import { clientIp, isRateLimited } from '../../lib/rateLimit';
import { normalizePhone, parseProximiteLead, validateProximiteLead } from '../../lib/proximiteLead';
import { AMBER, BLUE, INK, INK_3, emailShell, escapeHtml, tableRows } from '../../lib/leadEmail';

export const prerender = false;

const resend = new Resend(import.meta.env.RESEND_API_KEY);

const CONTACT_EMAIL = 'hassan@alefia.co';
const FROM_NOTIF = 'Alefia Notifications <notifications@alefia.co>';

const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'] as const;
const MIN_FILL_MS = 3000;

const json = (body: unknown, status: number) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });

export const POST: APIRoute = async ({ request, clientAddress }) => {
  let fallbackIp: string | undefined;
  try { fallbackIp = clientAddress; } catch { /* adresse indisponible selon l'environnement */ }
  if (isRateLimited(`proximite:${clientIp(request, fallbackIp)}`)) {
    return json({ success: false, message: 'Trop de demandes. Réessayez dans quelques minutes.' }, 429);
  }

  let raw: Record<string, unknown>;
  try {
    raw = await request.json();
  } catch {
    return json({ success: false, message: 'Requête invalide' }, 400);
  }

  // Anti-spam sans friction : champ piège rempli ou envoi trop rapide. On répond comme un succès.
  const elapsedMs = Number(raw.elapsedMs);
  if (raw.fax_hp || !Number.isFinite(elapsedMs) || elapsedMs < MIN_FILL_MS) {
    return json({ success: true }, 200);
  }

  const lead = parseProximiteLead(raw);
  const shortForm = raw.form === 'court';
  const errors = validateProximiteLead(lead, { needsRequired: !shortForm });
  if (Object.keys(errors).length > 0) return json({ success: false, errors }, 400);

  const utm = Object.fromEntries(
    UTM_KEYS.map((key) => [key, typeof raw[key] === 'string' ? (raw[key] as string).slice(0, 200) : null])
  ) as Record<(typeof UTM_KEYS)[number], string | null>;
  const sourcePage = typeof raw.sourcePage === 'string' ? raw.sourcePage.slice(0, 200) : null;
  const phone = normalizePhone(lead.phone);
  const cityText = lead.city || 'Non précisée';

  // 1. Enregistrement en base
  let dbFailed = false;
  try {
    const { error } = await supabase.from('formation_leads').insert([{
      full_name: lead.fullName,
      company: '',
      email: '',
      phone,
      topics: [...lead.needs.map((n) => `Besoin : ${n}`), `Ville : ${cityText}`],
      tasks_extra: lead.message || null,
      consent: lead.consent,
      source_page: sourcePage,
      ...utm,
    }]);
    if (error) { dbFailed = true; console.error('Supabase error (proximite):', error); }
  } catch (err) {
    dbFailed = true;
    console.error('Supabase exception (proximite):', err);
  }

  // 2. Notification interne : à rappeler
  const sentAt = new Date().toLocaleString('fr-FR', { timeZone: 'Europe/Paris', dateStyle: 'full', timeStyle: 'short' });
  const sectionTitle = (text: string) =>
    `<p style="margin: 28px 0 4px; font-size: 13px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px; color: ${BLUE};">${text}</p>`;
  const notificationHtml = emailShell(`${lead.fullName} · ${cityText} · ${lead.phone}`, `
    <p style="margin: 0 0 4px; font-size: 13px; color: ${INK_3};">${escapeHtml(sentAt)}</p>
    <h1 style="margin: 0 0 20px; font-size: 24px; font-weight: 800; line-height: 1.2; color: ${INK};">Nouvelle demande de coup de main</h1>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background: #fff4dc; border-left: 4px solid ${AMBER}; border-radius: 8px;">
      <tr>
        <td style="padding: 14px 18px; font-size: 15px;">
          <strong>À rappeler :</strong> ${escapeHtml(lead.fullName)} (${escapeHtml(cityText)})<br>
          <a href="tel:${escapeHtml(phone)}" style="color: ${BLUE}; font-weight: 600;">${escapeHtml(lead.phone)}</a>
        </td>
      </tr>
    </table>
    ${sectionTitle('Sa demande')}
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0">${tableRows([
      ['Besoins', lead.needs.join(', ') || 'Non précisés (formulaire court)'],
      ['Message', lead.message || 'Aucun'],
      ['Ville', cityText],
      ['Consentement RGPD', lead.consent ? 'Oui' : 'Non'],
    ])}</table>
    ${sectionTitle('Provenance')}
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0">${tableRows([
      ['Page', sourcePage || 'Inconnue'],
      ...UTM_KEYS.filter((key) => utm[key]).map((key) => [key, utm[key] as string] as [string, string]),
    ])}</table>
    ${dbFailed ? `<p style="margin: 24px 0 0; color: #b91c1c; font-size: 14px;"><strong>Attention :</strong> l’enregistrement dans Supabase a échoué. Cet email est la seule trace de la demande.</p>` : ''}
  `);

  let notifOk = false;
  try {
    const notif = await resend.emails.send({
      from: FROM_NOTIF,
      to: CONTACT_EMAIL,
      subject: `Coup de main IA : ${lead.fullName} · ${cityText}`,
      html: notificationHtml,
    });
    notifOk = !notif.error;
    if (notif.error) console.error('Resend notification error (proximite):', notif.error);
  } catch (err) {
    console.error('Resend exception (proximite):', err);
  }

  if (dbFailed && !notifOk) return json({ success: false, message: 'Une erreur est survenue' }, 500);
  return json({ success: true }, 200);
};
