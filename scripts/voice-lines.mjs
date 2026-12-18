/* Ilovadagi barcha o'zbekcha ovozli gaplar ro'yxatini tuzadi: src/data/voice-lines.json
   Har bir gapga id beriladi. Ovoz fayli public/voice/<id>.mp3 bo'lsa, ilova shu faylni qo'yadi,
   bo'lmasa brauzer ovozida o'qiydi. Ishga tushirish: node scripts/voice-lines.mjs */
import jitiFactory from 'jiti';
import { writeFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const jiti = jitiFactory(fileURLToPath(import.meta.url), { alias: { '@': fileURLToPath(new URL('../src', import.meta.url)) }, interopDefault: true });
const { books, twisters } = jiti('../src/lib/content.ts');
const { quiz } = jiti('../src/lib/demo.ts');
const S = jiti('../src/lib/subjects.ts');

/* Games.tsx, GamesMore.tsx va Practice.tsx ichidagi qisqa ro'yxatlar (o'zgarsa shu yerda ham yangilang) */
const PRAISE = ['Barakalla!', 'Zo‘r!', 'Ofarin!', 'Juda yaxshi!'];
const NUM_UZ = ['nol', 'bir', 'ikki', 'uch', 'to‘rt', 'besh', 'olti', 'yetti', 'sakkiz', 'to‘qqiz', 'o‘n', 'o‘n bir', 'o‘n ikki', 'o‘n uch', 'o‘n to‘rt', 'o‘n besh', 'o‘n olti', 'o‘n yetti', 'o‘n sakkiz', 'o‘n to‘qqiz', 'yigirma'];
const COLORS = ['Qizil', 'Ko’k', 'Sariq', 'Yashil', 'To’q sariq', 'Binafsha', 'Pushti', 'Jigarrang', 'Qora', 'Havo rang'];
const ANIMALS = ['Miyov-miyov', 'Vov-vov', 'Mo’-o’-o’', 'Ho’-o’-o’', 'R-r-r'];
const WORDS = { A: 'Anor', B: 'Baliq', D: 'Daraxt', E: 'Eshik', O: 'Olma', K: 'Kitob', L: 'Lola', M: 'Mashina', S: 'Sabzi', T: 'Tuya', U: 'Uy', Z: 'Zebra' };
const LETTERS = ['O', 'U', 'L', 'T', 'A', 'B', 'D', 'E', 'K', 'M', 'S', 'Z', 'OT', 'UY', 'ON'];
const DIGITS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '12', '15', '20', '38', '47'];
const DIGIT_SAY = { 12: 'o‘n ikki', 15: 'o‘n besh', 20: 'yigirma', 38: 'o‘ttiz sakkiz', 47: 'qirq yetti' };
const PNAME = ['Shoh', 'Farzin', 'Ruh', 'Fil', 'Ot', 'Piyoda'];

const out = []; const seen = new Set();
const add = (group, id, text, say = text) => {
  const k = key(text); if (seen.has(k)) return; seen.add(k);
  out.push({ id, group, text, say });
};
export function key(t) { return t.normalize('NFC').replace(/[’‘ʻʼ`´']/g, "'").replace(/[«»"“”]/g, '').replace(/\s+/g, ' ').trim().toLowerCase(); }

PRAISE.forEach((t, i) => add('Maqtov', `maqtov-${i + 1}`, t));
add('Maqtov', 'maqtov-5', 'Barakalla, endi tinchlandik');
add('Nafas mashqi', 'nafas-1', 'Nafas ol'); add('Nafas mashqi', 'nafas-2', 'Sekin chiqar');
NUM_UZ.forEach((n, i) => add('Sharlarni yor', `shar-${i}`, `${n} raqamli sharni yor`, `${n[0].toUpperCase()}${n.slice(1)} raqamli sharni yor!`));
COLORS.forEach((c, i) => add('Rangni top', `rang-${i + 1}`, `${c} rangni top`, `${c} rangni top!`));
ANIMALS.forEach((s, i) => add('Hayvon ovozlari', `hayvon-${i + 1}`, s));
LETTERS.forEach((g) => { const w = g.length === 1 ? WORDS[g] : undefined; add('Harflar', `harf-${g.toLowerCase()}`, w ? `${g}. ${w}` : g, w ? `${g}... ${w}.` : `${g}.`); });
DIGITS.forEach((d) => add('Raqamlar', `raqam-${d}`, d, (DIGIT_SAY[d] ?? NUM_UZ[+d]).replace(/^./, (c) => c.toUpperCase()) + '.'));
PNAME.forEach((p, i) => add('Shaxmat', `shaxmat-${i + 1}`, p));
S.artic.forEach((a, i) => add('Til mashqlari', `til-${i + 1}`, a.name));
S.karateMoves.forEach((m, i) => add('Karate', `karate-${i + 1}`, m.name, m.name.replace(/\s*\(rei\)/, '')));
S.emotions.forEach((e, i) => add('Tuyg‘ular', `tuygu-${i + 1}`, e.uz));
S.emotionStories.forEach((e, i) => add('Tuyg‘ular', `tuygu-hikoya-${i + 1}`, e.text));
S.roadQuiz.forEach((q, i) => add('Yo‘l qoidalari', `yol-${i + 1}`, q.q));
quiz.forEach((q, i) => add('Viktorina', `viktorina-${i + 1}`, q.q));
twisters.forEach((t, i) => add('Tez aytish', `tez-${i + 1}`, t.t));
books.forEach((b) => {
  add('Kitoblar va ertaklar', `kitob-${b.id}-0`, b.title);
  b.pages.forEach((p, i) => add('Kitoblar va ertaklar', `kitob-${b.id}-${i + 1}`, p.text));
});

for (const l of out) l.ready = existsSync(new URL(`../public/voice/${l.id}.mp3`, import.meta.url));
writeFileSync(new URL('../src/data/voice-lines.json', import.meta.url), JSON.stringify(out.map(({ id, text, ready }) => ({ id, k: key(text), ready })), null, 0) + '\n');
writeFileSync(process.argv[2] ?? '/dev/null', JSON.stringify(out, null, 1));
console.log(out.length, 'ta gap;', out.filter((l) => l.ready).length, 'tasida ovoz fayli bor');
