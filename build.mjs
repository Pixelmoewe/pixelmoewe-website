// Baut aus den .jsx-Quellen fertiges HTML und kleines JavaScript (siehe readme.md, "Website ändern")
import { readFileSync as rd, writeFileSync, mkdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { createRequire } from 'node:module';
import vm from 'node:vm';
import { transformSync } from 'esbuild';

const need = createRequire(import.meta.url);
const root = new URL('../', import.meta.url);
const src = f => rd(new URL(f, root), 'utf8');
const NM = new URL('./node_modules/', import.meta.url);
const mod = f => rd(new URL(f, NM), 'utf8');
const min = (code, loader = 'jsx') => transformSync(code, { loader, minify: true, target: 'es2020', charset: 'utf8' }).code;

const names = ['arrow-right', 'calendar-days', 'contact', 'download', 'instagram', 'mail', 'menu', 'moon', 'music-2', 'package', 'send', 'sun', 'x'];
const icons = Object.fromEntries(names.map(n => [n, mod(`lucide-static/icons/${n}.svg`).match(/<svg[^>]*>([\s\S]*)<\/svg>/)[1].replace(/\s+/g, ' ').trim()]));

// Nur die Bausteine des Design-Systems, ohne die Beispielseiten (ui_kits)
const ds = src('ds_bundle.js').replace(/\/\/ ui_kits\/[\s\S]*?(?=\n__ds_ns\.)/, '');
const lib = mod('react/umd/react.production.min.js') + '\n' + mod('react-dom/umd/react-dom.production.min.js') + '\n' + min(ds, 'js');
const base = `const ICONS=${JSON.stringify(icons)};\n` + src('chrome.jsx');

const pages = [
  ['index', 'home.jsx', 'Pixelmöwe – Saves time. Steals fries.'],
  ['impressum', 'impressum.jsx', src('impressum.html').match(/<title>(.*?)<\/title>/)[1]],
  ['datenschutz', 'datenschutz.jsx', src('datenschutz.html').match(/<title>(.*?)<\/title>/)[1]]
];

mkdirSync(new URL('js/', root), { recursive: true });
const ver = s => createHash('sha1').update(s).digest('hex').slice(0, 8);
writeFileSync(new URL('js/lib.js', root), lib);

for (const [name, file, title] of pages) {
  const code = min(base + '\n' + src(file));
  writeFileSync(new URL(`js/${name}.js`, root), code);

  let html = '';
  const React = need('react');
  const win = { __render: el => { html = need('react-dom/server').renderToString(el); } };
  const ctx = vm.createContext({ window: win, React, console, matchMedia: () => ({ matches: false }) });
  win.React = React;
  vm.runInContext(ds, ctx);
  vm.runInContext(code, ctx);
  if (!html) throw new Error(name + ': leer');

  const robots = src(name + '.html').match(/<meta name="(?:robots|description)"[^>]*>/g) || [];
  writeFileSync(new URL(name + '.html', root), `<!DOCTYPE html>
<!-- Erzeugt von build/build.mjs, nicht von Hand ändern -->
<html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title>
${robots.map(r => r + '\n').join('')}<script>try{var t=localStorage.getItem('pm-theme')||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');document.documentElement.dataset.theme=t}catch(e){}</script>
<link rel="icon" href="favicon.png">
${['fonts', 'colors', 'typography', 'spacing', 'base', 'styles', 'site'].map(c => `<link rel="stylesheet" href="${c}.css">`).join('\n')}
<script defer src="js/lib.js?v=${ver(lib)}"></script>
<script defer src="js/${name}.js?v=${ver(code)}"></script>
<script defer src="https://api.pirsch.io/pa.js" id="pianjs" data-code="CaSEs1vrJghYUKG8PjYR8VygxG07cOJD"></script>
</head><body>
<div id="root">${html}</div>
</body></html>
`);
  console.log(name, 'html', html.length, 'js', code.length);
}
