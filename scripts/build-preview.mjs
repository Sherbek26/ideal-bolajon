// Bitta HTML preview: Next.js bilan bir xil komponentlar, esbuild + Tailwind bilan yig'iladi
import { build } from 'esbuild';
import { execSync } from 'node:child_process';
import { readFileSync, writeFileSync, mkdirSync, cpSync, rmSync } from 'node:fs';

const out = 'preview-dist';
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
await build({
  entryPoints: ['src/preview.tsx'], bundle: true, minify: true, format: 'iife', outfile: `${out}/app.js`,
  jsx: 'automatic', target: 'es2019', alias: { '@': './src' },
  define: { 'process.env.NEXT_PUBLIC_ASSET_BASE': '"./"', 'process.env.NEXT_PUBLIC_SUPABASE_URL': '""', 'process.env.NEXT_PUBLIC_SUPABASE_KEY': '""', 'process.env.NODE_ENV': '"production"' }
});
execSync(`npx tailwindcss -i app/globals.css -o ${out}/app.css --minify`, { stdio: 'inherit' });
const css = readFileSync(`${out}/app.css`, 'utf8');
const js = readFileSync(`${out}/app.js`, 'utf8').replace(/<\/script/gi, '<\\/script');
const html = `<!DOCTYPE html>
<html lang="uz"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Ideal Bolajon — ota-onalar ilovasi</title>
<meta name="claude:search" content="Bog'cha ota-onalari uchun telefon ilovasining bosh sahifasi va dizayn tizimi. Pastel pushti-lavanda uslubda, 3D illyustratsiyali yumaloq kartalar, pastki navigatsiya. Bolaning kuni, ovqat, to'lov, albom va o'yinlarga kirish kartalari bor. Mobil ilova prototipi. Xodimlar uchun admin panel: davomat, ota-onalar xabarlariga javob, iltimoslar, albomga rasm yuklash, menyu, to'lovlar, xodimlar.">
<meta name="theme-color" content="#F9C9E4">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Nunito:wght@500;600;700;800;900&family=Patrick+Hand&family=Luckiest+Guy&display=swap" rel="stylesheet">
<style>${css}</style></head>
<body><div id="root"></div><script>${js}</script></body></html>`;
writeFileSync(`${out}/index.html`, html);
rmSync(`${out}/app.js`); rmSync(`${out}/app.css`);
cpSync('public/emoji', `${out}/emoji`, { recursive: true });
console.log('preview ready', (html.length / 1024).toFixed(0) + ' KB');
