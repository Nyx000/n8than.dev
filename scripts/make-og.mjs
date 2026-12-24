// Generates public/og-default.png (1200×630), the share card: the built home page with only the
// sky, the name and the tagline left on it. Run: `bun run build && bun scripts/make-og.mjs`
import sharp from 'sharp';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const chrome = process.env.CHROME ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const dist = join(import.meta.dir, '../dist');
const home = await Bun.file(`${dist}/index.html`).text(); // fails here when there is no build
// Its own profile: without one, Chrome hands the page to a window that is already open.
const profile = await mkdtemp(join(tmpdir(), 'og-'));
const shot = join(profile, 'card.png');

const css = `
  .menu, .picked, footer { display: none !important; }
  .band { flex: 0 0 352px !important; }
  .title-screen { grid-template-columns: 1fr !important; gap: 12px !important; max-width: none !important; padding: 0 72px !important; }
  .hero-name { margin-left: -6px !important; font-size: 112px !important; }
  .hero-tagline { font-size: 38px !important; line-height: 1.3 !important; }`;

const server = Bun.serve({
  port: 0,
  fetch(req) {
    const { pathname } = new URL(req.url);
    if (pathname !== '/') return new Response(Bun.file(dist + pathname));
    return new Response(home.replace('</head>', `<style>${css}</style></head>`), {
      headers: { 'content-type': 'text/html' },
    });
  },
});

// The window is taller than the card because Chrome counts its own frame in it.
await Bun.$`${chrome} --headless --user-data-dir=${profile} --hide-scrollbars --force-prefers-reduced-motion --window-size=1200,800 --virtual-time-budget=4000 --screenshot=${shot} ${server.url.href}`.quiet();
// On Windows chrome.exe returns at once and the picture follows.
for (let i = 0; i < 200 && !(await Bun.file(shot).exists()); i++) await Bun.sleep(100);
await Bun.sleep(500);
server.stop(true);

await sharp(shot)
  .extract({ left: 0, top: 0, width: 1200, height: 630 })
  .png({ palette: true, colours: 128, dither: 0, effort: 10 })
  .toFile(join(import.meta.dir, '../public/og-default.png'));
await rm(profile, { recursive: true, force: true, maxRetries: 5 });
