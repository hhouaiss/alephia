// Formulaire "Diagnostic saisie de commandes" de la landing /adv (depuis le 2026-12-07).
// Enregistré dans formation_leads (pas de nouvelle table) : topics = [volume, formats…, ERP],
// tasks_extra = message, source_page = '/adv'. Les demandes se distinguent par source_page.
import type { APIRoute } from 'astro';
import { Resend } from 'resend';
import { supabase } from '../../lib/supabase';
import { clientIp, isRateLimited } from '../../lib/rateLimit';
import { normalizePhone, parseAdvLead, validateAdvLead } from '../../lib/advLead';
import { AMBER, BLUE, INK, INK_2, INK_3, MIST, emailShell, escapeHtml, tableRows } from '../../lib/leadEmail';

export const prerender = false;

const resend = new Resend(import.meta.env.RESEND_API_KEY);

// Boîte de contact : en dur, comme /api/conseil
const CONTACT_EMAIL = 'hassan@alefia.co';
const FROM_LEAD = `Hassan de Alefia <${CONTACT_EMAIL}>`;
const FROM_NOTIF = 'Alefia Notifications <notifications@alefia.co>';

const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'] as const;
const MIN_FILL_MS = 3000;

const json = (body: unknown, status: number) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });

export const POST: APIRoute = async ({ request, clientAddress }) => {
  let fallbackIp: string | undefined;
  try { fallbackIp = clientAddress; } catch { /* adresse indisponible selon l'environnement */ }
  if (isRateLimited(`adv:${clientIp(request, fallbackIp)}`)) {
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

  const lead = parseAdvLead(raw);
  const errors = validateAdvLead(lead);
  if (Object.keys(errors).length > 0) return json({ success: false, errors }, 400);

  const utm = Object.fromEntries(
    UTM_KEYS.map((key) => [key, typeof raw[key] === 'string' ? (raw[key] as string).slice(0, 200) : null])
  ) as Record<(typeof UTM_KEYS)[number], string | null>;
  const sourcePage = typeof raw.sourcePage === 'string' ? raw.sourcePage.slice(0, 200) : null;
  const phone = normalizePhone(lead.phone);
  const formatsText = lead.formats.length ? lead.formats.join(', ') : 'Non précisé';
  const erpText = lead.erp || 'Non précisé';

  // 1. Enregistrement en base
  let dbFailed = false;
  try {
    const { error } = await supabase.from('formation_leads').insert([{
      full_name: lead.fullName,
      company: lead.company,
      email: lead.email,
      phone,
      topics: [`Commandes par jour : ${lead.volume}`, ...lead.formats.map((f) => `Format : ${f}`), `ERP : ${erpText}`],
      tasks_extra: lead.message || null,
      consent: lead.consent,
      source_page: sourcePage,
      ...utm,
    }]);
    if (error) { dbFailed = true; console.error('Supabase error (adv):', error); }
  } catch (err) {
    dbFailed = true;
    console.error('Supabase exception (adv):', err);
  }

  const firstName = lead.fullName.split(/\s+/)[0];
  const sentAt = new Date().toLocaleString('fr-FR', { timeZone: 'Europe/Paris', dateStyle: 'full', timeStyle: 'short' });
  const sectionTitle = (text: string) =>
    `<p style="margin: 28px 0 4px; font-size: 13px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px; color: ${BLUE};">${text}</p>`;
  const contextRows: [string, string][] = [
    ['Commandes par jour', lead.volume],
    ['Formats reçus', formatsText],
    ['ERP', erpText],
    ['Message', lead.message || 'Aucun'],
  ];

  // 2. Récapitulatif interne
  const notificationHtml = emailShell(`${lead.company} · ${lead.volume} commandes/jour · ${lead.phone}`, `
    <p style="margin: 0 0 4px; font-size: 13px; color: ${INK_3};">${escapeHtml(sentAt)}</p>
    <h1 style="margin: 0 0 20px; font-size: 24px; font-weight: 800; line-height: 1.2; color: ${INK};">Nouvelle demande de diagnostic ADV</h1>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background: #fff4dc; border-left: 4px solid ${AMBER}; border-radius: 8px;">
      <tr>
        <td style="padding: 14px 18px; font-size: 15px;">
          <strong>À rappeler sous 24 h :</strong> ${escapeHtml(lead.fullName)}, ${escapeHtml(lead.company)}<br>
          <a href="tel:${escapeHtml(phone)}" style="color: ${BLUE}; font-weight: 600;">${escapeHtml(lead.phone)}</a> ·
          <a href="mailto:${escapeHtml(lead.email)}" style="color: ${BLUE};">${escapeHtml(lead.email)}</a>
        </td>
      </tr>
    </table>
    ${sectionTitle('Son contexte')}
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0">${tableRows(contextRows)}</table>
    ${sectionTitle('Coordonnées')}
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0">${tableRows([
      ['Prénom et nom', lead.fullName],
      ['Entreprise', lead.company],
      ['Email', lead.email],
      ['Téléphone', lead.phone],
      ['Consentement RGPD', lead.consent ? 'Oui' : 'Non'],
    ])}</table>
    ${sectionTitle('Provenance')}
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0">${tableRows([
      ['Page', sourcePage || 'Inconnue'],
      ...UTM_KEYS.filter((key) => utm[key]).map((key) => [key, utm[key] as string] as [string, string]),
    ])}</table>
    ${dbFailed ? `<p style="margin: 24px 0 0; color: #b91c1c; font-size: 14px;"><strong>Attention :</strong> l’enregistrement dans Supabase a échoué. Cet email est la seule trace de la demande.</p>` : ''}
  `);

  // 3. Confirmation au prospect
  const nextSteps = [
    ['On vous recontacte sous 24 h ouvrées.', 'Pour caler les 45 minutes du diagnostic, au ' + lead.phone + '.'],
    ['On regarde vos commandes réelles.', 'Volumes, formats, temps de saisie, ERP.'],
    ['Vous recevez le gain chiffré.', 'Et, si ça vaut le coup, une proposition de pilote en 48 h, à prix fixe.'],
  ];
  const confirmationHtml = emailShell('Votre demande de diagnostic est bien reçue.', `
    <h1 style="margin: 0 0 18px; font-size: 26px; font-weight: 800; line-height: 1.2; color: ${INK};">
      Merci ${escapeHtml(firstName)}, votre demande est <span style="background: linear-gradient(transparent 60%, ${AMBER} 60%);">bien reçue.</span>
    </h1>
    <p style="margin: 0 0 16px; color: ${INK_2};">On vous recontacte sous 24 h ouvrées pour le diagnostic de la saisie des commandes chez ${escapeHtml(lead.company)}.</p>
    <p style="margin: 0 0 8px; color: ${INK_2};">Pour aller vite, gardez sous la main deux ou trois commandes reçues récemment, dans leur format d’origine (email, PDF, Excel). Vous pourrez retirer les prix si vous le souhaitez.</p>
    ${sectionTitle('La suite')}
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
      ${nextSteps.map(([title, desc], i) => `
      <tr>
        <td style="width: 44px; padding: 10px 0; vertical-align: top;">
          <div style="width: 30px; height: 30px; line-height: 30px; border-radius: 15px; background: ${BLUE}; color: #ffffff; text-align: center; font-size: 14px; font-weight: 700;">${i + 1}</div>
        </td>
        <td style="padding: 10px 0; font-size: 15px; color: ${INK_2};"><strong style="color: ${INK};">${escapeHtml(title)}</strong><br>${escapeHtml(desc)}</td>
      </tr>`).join('')}
    </table>
    ${sectionTitle('Votre demande')}
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background: ${MIST}; border-radius: 10px;">
      <tr><td style="padding: 6px 18px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0">${tableRows(contextRows)}</table>
      </td></tr>
    </table>
    <p style="margin: 24px 0 0; color: ${INK_2};">Une question d’ici là ? Répondez simplement à cet email.</p>
    <p style="margin: 20px 0 0;">À très vite,<br><strong>Hassan Houaiss</strong><br><span style="color: ${INK_3}; font-size: 14px;">Fondateur d’Alefia</span></p>
  `);

  const [notif, confirmation] = await Promise.allSettled([
    resend.emails.send({
      from: FROM_NOTIF,
      to: CONTACT_EMAIL,
      replyTo: lead.email,
      subject: `Diagnostic ADV : ${lead.company} · ${lead.volume} commandes/jour`,
      html: notificationHtml,
    }),
    resend.emails.send({
      from: FROM_LEAD,
      to: lead.email,
      replyTo: CONTACT_EMAIL,
      subject: 'Votre demande de diagnostic est bien reçue',
      html: confirmationHtml,
    }),
  ]);

  const notifOk = notif.status === 'fulfilled' && !notif.value.error;
  if (!notifOk) console.error('Resend notification error (adv):', notif.status === 'fulfilled' ? notif.value.error : notif.reason);
  if (confirmation.status === 'rejected' || confirmation.value.error) {
    console.error('Resend confirmation error (adv):', confirmation.status === 'fulfilled' ? confirmation.value.error : confirmation.reason);
  }

  if (dbFailed && !notifOk) return json({ success: false, message: 'Une erreur est survenue' }, 500);
  return json({ success: true }, 200);
};
