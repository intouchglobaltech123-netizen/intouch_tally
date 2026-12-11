// Notify IndexNow engines (Bing, Yandex, Naver, Seznam…) that the sitemap URLs changed.
// Run after a production deploy:  npm run indexnow
// The key file public/<key>.txt must be live at the site root first.
import { readdirSync, readFileSync } from 'node:fs';

const SITE = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.intouchglobaltech.com').replace(/\/$/, '');
const keyFile = readdirSync(new URL('../public/', import.meta.url)).find((f) => /^[a-f0-9]{32}\.txt$/.test(f));
if (!keyFile) throw new Error('IndexNow key file not found in public/');
const key = readFileSync(new URL(`../public/${keyFile}`, import.meta.url), 'utf8').trim();

const xml = await (await fetch(`${SITE}/sitemap.xml`)).text();
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: new URL(SITE).host, key, keyLocation: `${SITE}/${keyFile}`, urlList }),
});
console.log(`IndexNow: ${res.status} ${res.statusText} — ${urlList.length} URLs submitted`);
