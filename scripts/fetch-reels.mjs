// Har kuni (GitHub Actions'da) bolalar videolarini yig'ib public/reels.json yozadi.
// Manbalar: src/data/reels-sources.json + bazadagi reels_channels / reels_videos (xodimlar qo'shgan).
// Faqat ro'yxatdagi rasmiy bolalar kanallari olinadi; jonli efir, treyler va h.k. tashlab yuboriladi.
import { readFile, writeFile } from 'node:fs/promises';

const SRC = JSON.parse(await readFile(new URL('../src/data/reels-sources.json', import.meta.url), 'utf8'));
const OUT = new URL('../public/reels.json', import.meta.url);
const SB_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SB_KEY = process.env.NEXT_PUBLIC_SUPABASE_KEY;
const UA = { 'user-agent': 'Mozilla/5.0 (IdealBolajon reels builder)', 'accept-language': 'en' };
const BAD = /(\blive\b|стрим|прямой эфир|трансляц|\bstream|trailer|трейлер|teaser|тизер|реклама|\bad\b|giveaway|розыгрыш|horror|ужас|scary|halloween|хэллоуин|hanukkah|версия\)|сквозь вселенные|reaction|реакция|prank|пранк|unboxing|распаковка|rojdestvo|christmas|рождеств|xmas)/i;
const PER_CHANNEL = 15;

async function get(url, ms = 15000, extra = {}) {
  const c = new AbortController(); const t = setTimeout(() => c.abort(), ms);
  try { const r = await fetch(url, { headers: { ...UA, ...extra }, signal: c.signal }); return r; } finally { clearTimeout(t); }
}

async function db(table, query) {
  if (!SB_URL || !SB_KEY) return [];
  try {
    const r = await get(`${SB_URL}/rest/v1/${table}?${query}`, 15000, { apikey: SB_KEY });
    if (!r.ok) { console.log(`DB ${table}: ${r.status}`); return []; }
    return await r.json();
  } catch (e) { console.log(`DB ${table}: ${e.message}`); return []; }
}

async function resolve(channel) {
  if (/^UC[\w-]{22}$/.test(channel)) return channel;
  const m = channel.match(/(?:youtube\.com\/)?(@[\w.\-]+)|channel\/(UC[\w-]{22})/);
  if (m?.[2]) return m[2];
  const handle = m?.[1] ?? (channel.startsWith('@') ? channel : '@' + channel);
  const r = await get(`https://www.youtube.com/${handle}`);
  const html = await r.text();
  return html.match(/"externalId":"(UC[\w-]{22})"/)?.[1] ?? html.match(/channel\/(UC[\w-]{22})"/)?.[1] ?? null;
}

const dec = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');

async function feed(id) {
  const r = await get(`https://www.youtube.com/feeds/videos.xml?channel_id=${id}`);
  if (!r.ok) throw new Error(`RSS ${r.status}`);
  const xml = await r.text();
  const title = dec(xml.match(/<title>([^<]*)<\/title>/)?.[1] ?? '');
  const items = [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map(([, e]) => ({
    id: e.match(/<yt:videoId>([^<]+)/)?.[1],
    title: dec(e.match(/<title>([^<]*)<\/title>/)?.[1] ?? ''),
    short: /\/shorts\//.test(e.match(/<link[^>]+href="([^"]+)"/)?.[1] ?? ''),
    published: e.match(/<published>([^<]+)/)?.[1] ?? ''
  })).filter((v) => v.id);
  return { title, items };
}

// Ichiga joylash (embed) taqiqlangan videolarni tashlab yuborish
async function embeddable(id) {
  try { const r = await get(`https://www.youtube.com/oembed?format=json&url=https://www.youtube.com/watch?v=${id}`, 10000); return r.ok ? await r.json() : null; }
  catch { return null; }
}

const dbChannels = await db('reels_channels', 'select=channel,name,lang,expect&active=eq.true');
const dbVideos = await db('reels_videos', 'select=video_id,title,channel,lang,kind');
const hidden = new Set(dbVideos.filter((v) => v.kind === 'hide').map((v) => v.video_id));
const channels = [...SRC.channels, ...dbChannels];

const videos = [];
const seen = new Set();
const seenTitle = new Set();
for (const ch of channels) {
  try {
    const id = await resolve(ch.channel);
    if (!id) { console.log(`SKIP ${ch.name}: kanal topilmadi (${ch.channel})`); continue; }
    const f = await feed(id);
    if (ch.expect && !f.title.toLowerCase().includes(ch.expect.toLowerCase())) { console.log(`SKIP ${ch.name}: RSS sarlavhasi "${f.title}" mos emas`); continue; }
    let n = 0;
    const list = f.items.filter((v) => !BAD.test(v.title) && !hidden.has(v.id)).sort((a, b) => Number(b.short) - Number(a.short));
    for (const v of list) {
      const tk = v.title.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
      if (n >= PER_CHANNEL || seen.has(v.id) || seenTitle.has(tk)) continue;
      if (!(await embeddable(v.id))) continue;
      seen.add(v.id); seenTitle.add(tk); n++;
      videos.push({ id: v.id, title: v.title, channel: ch.name || f.title, lang: ch.lang || 'en', short: v.short, published: v.published });
    }
    console.log(`OK ${ch.name} -> ${id} "${f.title}": ${n} ta video`);
  } catch (e) { console.log(`SKIP ${ch.name}: ${e.message}`); }
}

const pins = [...SRC.pins.map((p) => ({ ...p, video_id: p.id })), ...dbVideos.filter((v) => v.kind === 'pin')];
let pinned = 0;
for (const p of pins) {
  if (seen.has(p.video_id) || hidden.has(p.video_id)) continue;
  const o = await embeddable(p.video_id);
  if (!o) { console.log(`PIN SKIP ${p.video_id}`); continue; }
  seen.add(p.video_id); pinned++;
  videos.push({ id: p.video_id, title: p.title || o.title, channel: p.channel || o.author_name, lang: p.lang || 'uz', short: false, pinned: true, published: '' });
}
console.log(`PINS: ${pinned}`);

if (videos.length < 5) {
  console.log(`Juda kam video (${videos.length}); eski reels.json saqlanadi`);
} else {
  await writeFile(OUT, JSON.stringify({ updated: new Date().toISOString(), videos }));
  console.log(`reels.json: ${videos.length} ta video`);
}
