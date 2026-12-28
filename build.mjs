// Copies public/ to dist/ and fills in the site's own address.
// X and Telegram only show the preview card when its image has a full https:// address.
import { cp, readFile, writeFile, rm } from 'node:fs/promises';

const host = process.env.SITE_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL || (process.env.WORKERS_CI ? 'jailcat.xyz' : 'localhost:3000');
const site = (/^https?:\/\//.test(host) ? host : `${host.startsWith('localhost') ? 'http' : 'https'}://${host}`).replace(/\/+$/, '');

await rm('dist', { recursive: true, force: true });
await cp('public', 'dist', { recursive: true });
const page = await readFile('dist/index.html', 'utf8');
await writeFile('dist/index.html', page.replaceAll('__SITE_URL__', site));
await writeFile('dist/robots.txt', 'User-agent: *\nAllow: /\n');
console.log(`Built for ${site}`);
