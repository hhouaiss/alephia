#!/usr/bin/env node
// IndexNow : prévient Bing (et Yandex, Seznam, Naver...) qu'une page est nouvelle ou modifiée.
// Google ne prend pas en charge IndexNow : pour Google, le sitemap suffit.
//
// À lancer APRÈS le déploiement en production (le script attend que les pages répondent) :
//   npm run indexnow -- /automatisation /automatisation/relancer-devis-ia
//   npm run indexnow -- --all          (toutes les URL du sitemap en ligne)
//   npm run indexnow -- --dry-run ...  (affiche sans envoyer)
//
// La clé est publique par conception : elle est servie à https://alefia.co/<clé>.txt (fichier dans public/).

const HOST = 'alefia.co';
const ORIGIN = `https://${HOST}`;
const KEY = 'aa0d534fa0f78d824aabbff0195dce47';
const KEY_LOCATION = `${ORIGIN}/${KEY}.txt`;
const ENDPOINT = 'https://api.indexnow.org/indexnow';
const WAIT_MS = 5 * 60 * 1000; // attente max du déploiement
const STEP_MS = 15 * 1000;

const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const all = args.includes('--all');
const inputs = args.filter((a) => !a.startsWith('--'));

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function toUrl(input) {
  const url = new URL(input, ORIGIN);
  if (url.host !== HOST) throw new Error(`URL hors du site : ${input}`);
  url.protocol = 'https:';
  return url.toString().replace(/\/$/, url.pathname === '/' ? '/' : '');
}

async function sitemapUrls() {
  const index = await (await fetch(`${ORIGIN}/sitemap-index.xml`)).text();
  const maps = [...index.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  const urls = [];
  for (const map of maps) {
    const xml = await (await fetch(map)).text();
    urls.push(...[...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]));
  }
  return urls;
}

async function status(url) {
  try {
    const res = await fetch(url, { method: 'GET', redirect: 'manual' });
    return { code: res.status, body: url === KEY_LOCATION ? (await res.text()).trim() : '' };
  } catch {
    return { code: 0, body: '' };
  }
}

// Attend que le déploiement soit en ligne : fichier de clé servi et toutes les pages en 200.
async function waitUntilLive(urls) {
  const deadline = Date.now() + WAIT_MS;
  for (;;) {
    const key = await status(KEY_LOCATION);
    const codes = await Promise.all(urls.map(async (u) => [u, (await status(u)).code]));
    const notReady = codes.filter(([, c]) => c !== 200);
    const keyOk = key.code === 200 && key.body === KEY;
    if (keyOk && notReady.length === 0) return;
    if (Date.now() > deadline) {
      if (!keyOk) console.error(`Fichier de clé introuvable ou incorrect : ${KEY_LOCATION} (HTTP ${key.code})`);
      for (const [u, c] of notReady) console.error(`Page pas encore en ligne : ${u} (HTTP ${c})`);
      process.exit(1);
    }
    console.log(`En attente du déploiement (${notReady.length} page(s) pas prêtes${keyOk ? '' : ', clé pas encore servie'})...`);
    await sleep(STEP_MS);
  }
}

const urls = [...new Set(all ? await sitemapUrls() : inputs.map(toUrl))];
if (urls.length === 0) {
  console.error('Aucune URL. Exemple : npm run indexnow -- /automatisation');
  process.exit(1);
}

console.log(`${urls.length} URL :\n${urls.map((u) => `  ${u}`).join('\n')}`);
if (dryRun) process.exit(0);

await waitUntilLive(urls);

const res = await fetch(ENDPOINT, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList: urls }),
});
// 200 = reçu, 202 = reçu, clé en cours de vérification. 403 = clé invalide, 422 = URL hors du site, 429 = trop de requêtes.
console.log(`IndexNow : HTTP ${res.status}${res.ok ? ' (envoyé)' : ` ${await res.text()}`}`);
process.exit(res.ok ? 0 : 1);
