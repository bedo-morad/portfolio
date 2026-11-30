/**
 * Pings IndexNow after a production build so Bing (and therefore DuckDuckGo and
 * Copilot) recrawls the changed URLs within minutes instead of weeks.
 *
 * The key below must match the file served from public/<key>.txt. Google does
 * not use IndexNow; its equivalent is the sitemap plus Search Console.
 */
import { readFile } from 'node:fs/promises';

const KEY = '17c5bfc4cb5af6995445b132ff55bfff';
const HOST = 'abdalrahman.tech';
const ENDPOINT = 'https://api.indexnow.org/indexnow';

if (!process.env.RENDER) {
  console.log('IndexNow: skipped (not a Render production build).');
  process.exit(0);
}

const urls = [...(await readFile('dist/sitemap-0.xml', 'utf8')).matchAll(
  /<loc>(.*?)<\/loc>/g,
)].map((match) => match[1]);

if (!urls.length) {
  console.warn('IndexNow: no URLs found in dist/sitemap-0.xml.');
  process.exit(0);
}

try {
  const response = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({
      host: HOST,
      key: KEY,
      keyLocation: `https://${HOST}/${KEY}.txt`,
      urlList: urls,
    }),
    signal: AbortSignal.timeout(10_000),
  });
  console.log(`IndexNow: submitted ${urls.length} URLs, HTTP ${response.status}.`);
} catch (error) {
  // A failed ping must never fail a deploy; Bing still follows the sitemap.
  console.warn(`IndexNow: ping failed (${error.message}).`);
}
