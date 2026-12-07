// Gabarit HTML commun aux emails des formulaires (conseil, adv) : couleurs, bandeau, tableaux.
const CONTACT_EMAIL = 'hassan@alefia.co';

// Couleurs de la home, reprises dans les emails
export const BLUE = '#10118b';
export const AMBER = '#ffa500';
export const INK = '#14153a';
export const INK_2 = '#4a4c6a';
export const INK_3 = '#6f7190';
export const MIST = '#eef0f8';
export const FONT = "'Archivo', Arial, Helvetica, sans-serif";

export const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);


// Gabarit commun : bandeau bleu avec le logo, carte blanche, pied de page discret
export const emailShell = (preheader: string, body: string) => `<!DOCTYPE html>
<html lang="fr">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="color-scheme" content="light">
    <link href="https://fonts.googleapis.com/css2?family=Archivo:wght@400;600;800&display=swap" rel="stylesheet">
  </head>
  <body style="margin: 0; padding: 0; background: ${MIST}; font-family: ${FONT}; color: ${INK};">
    <div style="display: none; max-height: 0; overflow: hidden; opacity: 0;">${escapeHtml(preheader)}</div>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background: ${MIST};">
      <tr>
        <td align="center" style="padding: 32px 12px;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width: 600px; background: #ffffff; border-radius: 16px; overflow: hidden;">
            <tr>
              <td style="background: ${BLUE}; padding: 22px 32px;">
                <span style="font-family: ${FONT}; font-size: 26px; font-weight: 800; letter-spacing: -1px; color: #ffffff;">alefia<span style="color: ${AMBER};">.</span></span>
              </td>
            </tr>
            <tr>
              <td style="padding: 32px; font-family: ${FONT}; font-size: 16px; line-height: 1.6; color: ${INK};">
                ${body}
              </td>
            </tr>
          </table>
          <p style="margin: 20px 0 0; font-family: ${FONT}; font-size: 12px; color: ${INK_3};">
            Alefia · Conseil et formation IA · <a href="https://alefia.co" style="color: ${INK_3};">alefia.co</a> · <a href="mailto:${CONTACT_EMAIL}" style="color: ${INK_3};">${CONTACT_EMAIL}</a>
          </p>
        </td>
      </tr>
    </table>
  </body>
</html>`;

export const tableRows = (rows: [string, string][]) => rows.map(([label, value]) => `
  <tr>
    <td style="padding: 10px 12px 10px 0; border-bottom: 1px solid #e3e5f0; color: ${INK_3}; font-size: 14px; vertical-align: top; width: 38%;">${escapeHtml(label)}</td>
    <td style="padding: 10px 0; border-bottom: 1px solid #e3e5f0; font-size: 15px; white-space: pre-wrap;">${escapeHtml(value)}</td>
  </tr>`).join('');
