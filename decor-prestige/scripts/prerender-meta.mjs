/* Po buildzie tworzy osobne pliki HTML dla podstron (dist/produkty.html itd.)
   z właściwym tytułem, opisem, canonical i Open Graph — Google i serwisy
   społecznościowe widzą je bez uruchamiania JavaScriptu. */

import { readFileSync, writeFileSync } from 'node:fs';
import { pages, SITE_URL } from '../src/data/seo.js';

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const base = readFileSync('dist/index.html', 'utf8');

for (const [path, meta] of Object.entries(pages)) {
  const url = `${SITE_URL}${path === '/' ? '/' : path}`;
  const t = esc(meta.title);
  const d = esc(meta.description);

  const html = base
    .replace(/<title>[^<]*<\/title>/, `<title>${t}</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, `$1${d}`)
    .replace(/(<link rel="canonical" href=")[^"]*/, `$1${url}`)
    .replace(/(<meta property="og:url" content=")[^"]*/, `$1${url}`)
    .replace(/(<meta property="og:title" content=")[^"]*/, `$1${t}`)
    .replace(/(<meta property="og:description" content=")[^"]*/, `$1${d}`)
    .replace(/(<meta name="twitter:title" content=")[^"]*/, `$1${t}`)
    .replace(/(<meta name="twitter:description" content=")[^"]*/, `$1${d}`);

  const file = path === '/' ? 'dist/index.html' : `dist${path}.html`;
  writeFileSync(file, html);
  console.log('SEO:', file);
}
