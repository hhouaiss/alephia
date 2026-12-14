// Prise de rendez-vous Calendly (home) : popup au clic, calendrier intégré au défilement, suivi des étapes.
// Aucun script Calendly au chargement de la page : widget.js et widget.css sont chargés à la première utilisation.
// Secours : chaque lien [data-calendly] garde href = URL Calendly (target _blank), donc sans JS ou si le script
// ne charge pas, Calendly s'ouvre dans un nouvel onglet.
import { track } from './track';

const SCRIPT_SRC = 'https://assets.calendly.com/assets/external/widget.js';
const STYLE_HREF = 'https://assets.calendly.com/assets/external/widget.css';
const CALENDLY_ORIGIN = 'https://calendly.com';
const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term'];
const PRIMARY_COLOR = '10118b';

type CalendlyApi = {
  initPopupWidget: (opts: { url: string }) => void;
  initInlineWidget: (opts: { url: string; parentElement: HTMLElement }) => void;
};

const storageGet = (key: string) => { try { return sessionStorage.getItem(key); } catch { return null; } };

// UTM de la visite (stockés par RappelForm, ou lus dans l'URL courante) + emplacement du bouton.
export const calendlyUrl = (base: string, content: string) => {
  const url = new URL(base);
  const params = new URLSearchParams(window.location.search);
  UTM_KEYS.forEach((key) => {
    const v = params.get(key) ?? storageGet(key);
    if (v) url.searchParams.set(key, v);
  });
  url.searchParams.set('utm_content', content);
  url.searchParams.set('primary_color', PRIMARY_COLOR);
  return url.toString();
};

let loading: Promise<CalendlyApi> | null = null;
const loadCalendly = () => {
  const w = window as unknown as { Calendly?: CalendlyApi };
  if (w.Calendly) return Promise.resolve(w.Calendly);
  if (loading) return loading;
  // Le JS et la feuille de style doivent être prêts tous les deux : sans le CSS, le popup s'insère en bas
  // de page sans être positionné et le navigateur y fait défiler la page.
  const add = <T extends HTMLLinkElement | HTMLScriptElement>(el: T) =>
    new Promise<void>((res, rej) => { el.onload = () => res(); el.onerror = () => rej(new Error('calendly load error')); document.head.appendChild(el); });
  const css = document.createElement('link');
  css.rel = 'stylesheet';
  css.href = STYLE_HREF;
  const js = document.createElement('script');
  js.src = SCRIPT_SRC;
  js.async = true;
  loading = new Promise<CalendlyApi>((resolve, reject) => {
    const timer = window.setTimeout(() => reject(new Error('calendly timeout')), 8000);
    Promise.all([add(css), add(js)]).then(() => {
      window.clearTimeout(timer);
      w.Calendly ? resolve(w.Calendly) : reject(new Error('calendly missing'));
    }, (err) => { window.clearTimeout(timer); reject(err); });
  }).catch((err) => { loading = null; throw err; });
  return loading;
};

const openInNewTab = (url: string) => {
  // Pas de 'noopener' dans window.open : il renverrait toujours null. On coupe opener à la main.
  const win = window.open(url, '_blank');
  if (win) win.opener = null;
  else window.location.href = url;
};

// Emplacement du dernier bouton cliqué (data-cta), transmis avec les étapes de réservation du popup.
let lastLocation = 'unknown';

export const initCalendly = (base: string) => {
  // Boutons : URL complète dans le href (secours), popup au clic.
  document.querySelectorAll<HTMLAnchorElement>('a[data-calendly]').forEach((a) => {
    const url = calendlyUrl(base, a.dataset.calendly || 'site');
    a.href = url;
    a.addEventListener('click', (e) => {
      lastLocation = a.dataset.cta || `calendly-${a.dataset.calendly || 'site'}`;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return; // nouvel onglet voulu
      e.preventDefault();
      loadCalendly()
        .then((c) => c.initPopupWidget({ url }))
        .catch(() => openInNewTab(url));
    });
  });

  // Calendrier intégré : chargé quand la section approche de l'écran.
  const inline = document.querySelector<HTMLElement>('[data-calendly-inline]');
  const inlineLocation = inline?.dataset.calendlyInline || 'inline';
  if (inline) {
    const url = calendlyUrl(base, inlineLocation);
    let started = false;
    const start = () => {
      if (started) return;
      started = true;
      loadCalendly()
        .then((c) => {
          inline.querySelector('[data-calendly-fallback]')?.remove();
          c.initInlineWidget({ url, parentElement: inline });
        })
        .catch(() => { started = false; inline.classList.add('is-failed'); });
    };
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        if (entries.some((en) => en.isIntersecting)) { io.disconnect(); start(); }
      }, { rootMargin: '400px 0px' });
      io.observe(inline);
    } else {
      start();
    }
  }

  // Suivi des étapes de réservation (messages postés par l'iframe Calendly).
  // location : inline-<type de page> pour le calendrier intégré, sinon le dernier bouton cliqué (popup).
  // page_variant est ajouté par track().
  window.addEventListener('message', (e) => {
    if (e.origin !== CALENDLY_ORIGIN) return;
    const event = (e.data as { event?: unknown } | null)?.event;
    const inlineFrame = inline?.querySelector('iframe');
    const location = inlineFrame && e.source === inlineFrame.contentWindow ? inlineLocation : lastLocation;
    if (event === 'calendly.event_type_viewed') track('rdv_view', { location });
    else if (event === 'calendly.date_and_time_selected') track('rdv_slot_selected', { location });
    else if (event === 'calendly.event_scheduled') track('rdv_booked', { event_category: 'lead', event_label: 'calendly', location });
  });
};
