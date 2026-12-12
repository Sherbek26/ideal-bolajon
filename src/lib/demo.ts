// Realistik demo-ma'lumotlar. Keyin Supabase'dan keladi.
import { addDays, dayMonth, dmy, OYLAR } from './dates';

const today = new Date();
const payDue = addDays(today, 1);
const olympiad = addDays(today, 9);

export const child = {
  firstName: 'Muhammadali', lastName: 'Aliyev', fullName: 'Aliyev Muhammadali',
  group: 'Quyoshcha guruhi', age: '5–6 yosh', branch: 'Chilonzor filiali', avatar: 'boy',
  birth: '14.03.2021', parent: 'Aliyeva Dilnoza', phone: '+998 90 123 45 67',
  address: 'Chilonzor tumani, 9-kvartal', blood: '—', allergies: 'Yo’q', since: '01.09.2024'
};

export const counters = { notifications: 3, chat: 2 };

export const homeStudy = { title: 'Uyda o’qiymiz', today: 'Ijodkorlik va hafta takrori', topic: 'Transport tarixi', done: 1, total: 5 };

/* ── Kun tartibi ─────────────────────────── */
export type Slot = { from: string; to: string; title: string; kind: 'lesson' | 'meal' | 'rest'; note?: string };
const baseDay: Slot[] = [
  { from: '08:00', to: '08:30', title: 'Bolalarni qabul qilish, ertalabki doira', kind: 'lesson', note: 'Salomlashish, kayfiyat doirasi' },
  { from: '08:30', to: '08:45', title: 'Badantarbiya', kind: 'lesson', note: 'Ertalabki mashqlar' },
  { from: '08:45', to: '09:15', title: 'Nonushta', kind: 'meal' },
  { from: '09:20', to: '09:50', title: 'Nutq o’stirish', kind: 'lesson', note: 'Tovushlar va so’z boyligi' },
  { from: '09:55', to: '10:25', title: 'Nimaga?', kind: 'lesson', note: 'Atrofimizdagi olam' },
  { from: '10:25', to: '10:40', title: 'Ikkinchi nonushta', kind: 'meal' },
  { from: '10:40', to: '11:10', title: 'Ingliz tili', kind: 'lesson', note: 'Colors and shapes' },
  { from: '11:15', to: '11:45', title: 'Loydan yasash', kind: 'lesson', note: 'Plastilin bilan ijod' },
  { from: '11:50', to: '12:30', title: 'Sayr', kind: 'lesson', note: 'Ochiq havoda o’yinlar' },
  { from: '12:30', to: '13:10', title: 'Tushlik', kind: 'meal' },
  { from: '13:10', to: '15:00', title: 'Uyqu', kind: 'rest' },
  { from: '15:20', to: '15:45', title: 'Peshin choyi', kind: 'meal' },
  { from: '15:50', to: '16:20', title: 'Matematika', kind: 'lesson', note: 'Sanash va shakllar' },
  { from: '16:50', to: '17:20', title: 'Kechki ovqat', kind: 'meal' },
  { from: '17:20', to: '18:30', title: 'Erkin o’yin, uyga ketish', kind: 'lesson' }
];
// Kunlarga qarab ba'zi mashg'ulotlar almashadi (1 = dushanba ... 6 = shanba)
const swaps: Record<number, Record<string, [string, string]>> = {
  2: { 'Ingliz tili': ['Rasm chizish', 'Akvarel bilan ishlash'], 'Matematika': ['Musiqa', 'Qo’shiq va ritm'] },
  3: { 'Loydan yasash': ['Konstruktor', 'LEGO bilan qurish'] },
  4: { 'Nimaga?': ['Tajribalar', 'Suv va havo sirlari'], 'Matematika': ['Shaxmat', 'Donalar bilan tanishuv'] },
  5: { 'Ingliz tili': ['Raqs', 'Ritmik harakatlar'] },
  6: { 'Loydan yasash': ['Teatr', 'Ertak sahnalashtirish'], 'Matematika': ['Musiqa', 'Qo’shiq va ritm'] }
};
export function scheduleFor(d: Date): Slot[] {
  const sw = swaps[d.getDay()] || {};
  return baseDay.map((s) => (sw[s.title] ? { ...s, title: sw[s.title][0], note: sw[s.title][1] } : s));
}

/* ── Menyu (2 haftalik aylanma) ──────────── */
export type Meal = { key: string; title: string; dish: string; parts: string; art: string };
const mealArt = ['bowl', 'apple', 'soup', 'cookie', 'plate'];
const mealTitles = ['Nonushta', 'Lanch', 'Tushlik', 'Peshin choyi', 'Kechki ovqat'];
const menus: Record<string, string[][]> = {
  '1': [
    ['Sutli guruch bo’tqasi', 'Olma', 'Mastava', 'Kefir, pechenye', 'Tovuqli palov'],
    ['Omlet, non va sariyog’', 'Banan', 'Lag’mon sho’rva', 'Sut, bulochka', 'Grechka, kotlet'],
    ['Manna bo’tqasi', 'Nok', 'Moshxo’rda', 'Qatiq, quritilgan meva', 'Dimlama'],
    ['Sutli suli bo’tqasi', 'Mandarin', 'Chuchvara sho’rva', 'Kakao, quymoq', 'Makaron, tefteli'],
    ['Tvorog zapekankasi', 'Olma', 'Baliqli sho’rva', 'Kompot, pirojki', 'Kartoshka pyuresi, go’shtli sous'],
    ['Sutli vermishel', 'Xurmo', 'Uy sho’rva', 'Kefir, mayiz', 'Tovuqli grechka']
  ],
  '2': [
    ['Sutli grechka bo’tqasi', 'Olma', 'Mastava', 'Kakao, pechenye', 'Osh'],
    ['Sutli grechka bo’tqasi, sariyog’li non, kakao', 'Banan', 'Tovuqli sho’rva', 'Sut, bulochka', 'Sabzavotli ragu'],
    ['Omlet, pishloqli non', 'Nok', 'Moshxo’rda', 'Qatiq, mayiz', 'Grechka, kotlet'],
    ['Manna bo’tqasi', 'Mandarin', 'Lag’mon sho’rva', 'Kompot, quymoq', 'Dimlama'],
    ['Sutli guruch bo’tqasi', 'Olma', 'Chuchvara sho’rva', 'Kefir, pirojki', 'Makaron, tefteli'],
    ['Tvorog, asal', 'Xurmo', 'Uy sho’rva', 'Choy, holva', 'Kartoshka pyuresi, tovuq']
  ]
};
const parts: Record<string, string> = {
  'Sutli grechka bo’tqasi': 'grechka, sut, sariyog’, shakar', 'Sutli guruch bo’tqasi': 'guruch, sut, sariyog’',
  'Mastava': 'guruch, mol go’shti, sabzi, kartoshka', 'Osh': 'guruch, sabzi, mol go’shti, no’xat',
  'Tovuqli palov': 'guruch, tovuq, sabzi', 'Moshxo’rda': 'mosh, guruch, sabzavot', 'Dimlama': 'go’sht, kartoshka, karam, sabzi'
};
export function menuFor(d: Date, week: number): Meal[] {
  const row = menus[String(week)][Math.max(0, d.getDay() - 1) % 6];
  return row.map((dish, i) => ({ key: mealTitles[i], title: mealTitles[i], dish, parts: parts[dish] || 'mavsumiy mahsulotlar', art: mealArt[i] }));
}

/* ── Albom ──────────────────────────────── */
export type Media = { id: string; art: string; bg: string; video?: string; caption: string; src?: string };
const scenes = [
  { art: 'palette', bg: 'linear-gradient(135deg,#FFD6E5,#FFB3CC)', caption: 'Rasm chizish mashg’uloti' },
  { art: 'ball', bg: 'linear-gradient(135deg,#D9F2FF,#A9D6FF)', caption: 'Sayrda futbol' },
  { art: 'teddy', bg: 'linear-gradient(135deg,#FFF0C2,#FFD77A)', caption: 'Erkin o’yin' },
  { art: 'books', bg: 'linear-gradient(135deg,#E9DDFF,#CDB8FF)', caption: 'Ertak vaqti' },
  { art: 'balloon', bg: 'linear-gradient(135deg,#FFE0D1,#FFB89A)', caption: 'Bayram tayyorgarligi' },
  { art: 'sunflower', bg: 'linear-gradient(135deg,#E1F7E7,#B6EBC6)', caption: 'Bog’da gul ekdik' },
  { art: 'car', bg: 'linear-gradient(135deg,#E5F1FF,#BFD9FF)', caption: '«Transport tarixi» loyihasi' },
  { art: 'rocket', bg: 'linear-gradient(135deg,#EEE6FD,#D4C2FF)', caption: 'Kosmos kuni' },
  { art: 'dice', bg: 'linear-gradient(135deg,#FCE4EE,#F7BCD5)', caption: 'Stol o’yinlari' },
  { art: 'puzzle', bg: 'linear-gradient(135deg,#FFF6DA,#FFE7A0)', caption: 'Pazl yig’dik' }
];
export type Folder = { id: string; title: string; count: number; days: { date: Date; items: Media[] }[] };
function makeFolder(y: number, m: number, count: number, dayList: number[]): Folder {
  let k = 0;
  const per = Math.ceil(count / dayList.length);
  const days = dayList.map((dd, di) => {
    const n = Math.min(per, count - di * per);
    const items: Media[] = Array.from({ length: Math.max(0, n) }, (_, i) => {
      const s = scenes[(m * 3 + di * 2 + i) % scenes.length]; k++;
      return { id: `${y}-${m}-${dd}-${i}`, ...s, video: (k % 7 === 3) ? `0:${pad2(12 + (k % 40))}` : undefined };
    });
    return { date: new Date(y, m, dd), items };
  }).filter((d) => d.items.length);
  return { id: `${y}-${m + 1}`, title: `${OYLAR[m][0].toUpperCase()}${OYLAR[m].slice(1)} ${y}`, count, days };
}
const pad2 = (n: number) => String(n).padStart(2, '0');
export const folders: Folder[] = [
  makeFolder(2026, 11, 24, [1, 3, 5, 8, 10]),
  makeFolder(2026, 10, 61, [3, 6, 11, 14, 18, 21, 25, 28]),
  makeFolder(2026, 9, 17, [6, 15, 27]),
  makeFolder(2026, 8, 96, [2, 5, 9, 12, 16, 19, 23, 26, 30]),
  makeFolder(2026, 4, 73, [5, 12, 15, 20, 27]),
  makeFolder(2026, 3, 127, [3, 8, 10, 15, 17, 22, 24, 29])
];
export const totalPhotos = folders.reduce((a, f) => a + f.count, 0);

/* ── Tadbirlar ──────────────────────────── */
export type EventItem = { id: string; tag: string; title: string; date: Date; time: string; place: string; text: string; art: string };
export const events: EventItem[] = [
  { id: 'olymp', tag: 'Olimpiada', title: 'Ingliz tili olimpiadasi', date: olympiad, time: '16:00', place: 'Musiqa zali', art: 'star',
    text: 'Katta va tayyorlov guruhlari uchun kichik olimpiada. Bolalar ranglar, hayvonlar va raqamlarni ingliz tilida aytadi. Ota-onalar tomosha qilishi mumkin.' },
  { id: 'newyear', tag: 'Bayram', title: 'Yangi yil ertaligi', date: new Date(2026, 11, 26), time: '10:00', place: 'Musiqa zali', art: 'balloon',
    text: 'Bolalar Qorbobo va Qorqiz bilan bayramni nishonlaydi. Kostyum: qorparcha yoki ertak qahramoni. Ota-onalar 9:45 gacha kelishlari so’raladi.' },
  { id: 'doctor', tag: 'Tibbiyot', title: 'Rejali tibbiy ko’rik', date: addDays(today, 4), time: '09:30', place: 'Tibbiyot xonasi', art: 'heart',
    text: 'Pediatr bolalarning bo’yi, vazni va umumiy holatini tekshiradi. Natijalar «Salomatlik» bo’limida chiqadi.' },
  { id: 'theatre', tag: 'Teatr', title: '«Zumrad va Qimmat» spektakli', date: addDays(today, -12), time: '11:00', place: 'Musiqa zali', art: 'books',
    text: 'Qo’g’irchoq teatri bolalarga xalq ertagini ko’rsatdi.' },
  { id: 'autumn', tag: 'Ko’rgazma', title: 'Kuz tuhfalari ko’rgazmasi', date: addDays(today, -40), time: '15:00', place: 'Foye', art: 'sunflower',
    text: 'Bolalar va ota-onalar tabiiy materiallardan yasalgan ishlarni namoyish qildi.' }
];

/* ── To'lov ─────────────────────────────── */
export const payment = {
  amount: '1 850 000', month: `${OYLAR[today.getMonth()][0].toUpperCase()}${OYLAR[today.getMonth()].slice(1)}`,
  due: dmy(payDue), dueDate: payDue, daysLeft: 1,
  history: [
    { month: 'Noyabr 2026', amount: '1 850 000', paid: '05.11.2026', via: 'Click' },
    { month: 'Oktabr 2026', amount: '1 850 000', paid: '03.10.2026', via: 'Payme' },
    { month: 'Sentabr 2026', amount: '1 850 000', paid: '02.09.2026', via: 'Naqd' },
    { month: 'May 2026', amount: '1 700 000', paid: '06.05.2026', via: 'Click' }
  ]
};

/* ── Salomatlik ─────────────────────────── */
export const health = {
  measures: [
    { date: 'Sen', height: 108.5, weight: 18.1 }, { date: 'Okt', height: 109.4, weight: 18.4 },
    { date: 'Noy', height: 110.6, weight: 18.9 }, { date: 'Dek', height: 111.8, weight: 19.4 }
  ],
  checkups: [
    { title: 'Pediatr ko’rigi', date: dmy(addDays(today, 4)), upcoming: true },
    { title: 'Stomatolog', date: '18.11.2026', upcoming: false },
    { title: 'Ko’z shifokori', date: '22.09.2026', upcoming: false }
  ]
};

/* ── Odatlar ────────────────────────────── */
export const habitList = [
  { id: 'teeth', title: 'Tishni yuvish', art: 'tooth', time: 'Ertalab va kechqurun' },
  { id: 'toys', title: 'O’yinchoqlarni yig’ish', art: 'teddy', time: 'Uxlashdan oldin' },
  { id: 'book', title: 'Ertak o’qish', art: 'books', time: '10 daqiqa' },
  { id: 'water', title: '4 stakan suv ichish', art: 'water', time: 'Kun davomida' }
];

/* ── Profil ─────────────────────────────── */
export const groupInfo = {
  name: 'Quyoshcha guruhi', age: '5–6 yosh', kids: 18, room: '2-qavat, 7-xona', hours: 'Du–Sh, 08:00–18:30',
  branch: 'Chilonzor filiali', address: 'Chilonzor tumani, Bunyodkor ko’chasi, 21-uy'
};
export const teachers = [
  { name: 'Karimova Nodira', role: 'Bosh tarbiyachi', exp: '12 yillik tajriba', art: 'teacher' },
  { name: 'Rahimova Sevara', role: 'Tarbiyachi yordamchisi', exp: '5 yillik tajriba', art: 'teacher2' },
  { name: 'Johnson Emily', role: 'Ingliz tili o’qituvchisi', exp: '7 yillik tajriba', art: 'teacher3' },
  { name: 'Tursunov Bekzod', role: 'Jismoniy tarbiya', exp: '9 yillik tajriba', art: 'coach' }
];

/* ── Bildirishnomalar va chat ───────────── */
export const notifications = [
  { id: 1, title: 'Albomga 12 ta yangi rasm qo’shildi', text: '«Transport tarixi» loyihasi', when: '1 soat oldin', art: 'camera', unread: true },
  { id: 2, title: 'To’lov muddati ertaga', text: `${payment.amount} so’m, ${payment.due} gacha`, when: '3 soat oldin', art: 'alarm', unread: true },
  { id: 3, title: 'Yangi e’lon: Ingliz tili olimpiadasi', text: `${dayMonth(olympiad)}, 16:00`, when: 'Kecha', art: 'megaphone', unread: true },
  { id: 4, title: 'Iltimosingiz qabul qilindi', text: 'Erta olib ketish, 15:00', when: '2 kun oldin', art: 'check', unread: false },
  { id: 5, title: 'Haftalik menyu yangilandi', text: '2-hafta menyusi', when: '3 kun oldin', art: 'bowl', unread: false }
];
export const chatSeed = [
  { id: 1, me: false, text: 'Assalomu alaykum, Dilnoza opa! Muhammadali bugun loydan juda chiroyli mashina yasadi 🚗', time: '11:52' },
  { id: 2, me: true, text: 'Va alaykum assalom! Rahmat, uyda ham faqat mashina haqida gapiryapti 😊', time: '11:58' },
  { id: 3, me: false, text: 'Ertaga sport kiyimini olib kelishni unutmang, badantarbiya zalda bo’ladi.', time: '12:05' }
];

export const homeTiles = {
  today: { lessons: baseDay.length },
  food: { meal: 'Sutli grechka bo’tqasi, sariyog’li non, kakao' },
  payment: { due: dmy(payDue), daysLeft: 1 },
  album: { photos: totalPhotos },
  event: { title: events[0].title, when: `${dayMonth(olympiad)} ${events[0].time}` },
  games: { count: 6 }
};

/* ── Uyda o'qiymiz ──────────────────────── */
export const study = {
  topic: '«Transport vaqt chizig’i» rasmi', theme: 'Transport tarixi', stars: 24, lesson: 1, lessons: 180,
  steps: [
    'Bola bilan birga eski va yangi transport rasmlarini ko’rib chiqing: arava, tuya, poyezd, mashina, samolyot, raketa.',
    'Uzun qog’ozga chap tomondan o’ngga chiziq torting. Bu «vaqt yo’li».',
    'Bolaga transportlarni eng qadimgisidan boshlab ketma-ket yopishtirishni yoki chizishni taklif qiling.',
    'Har biri haqida savol bering: «Bu nima bilan yuradi? Tez yuradimi?»',
    'Tayyor rasmni suratga olib, tarbiyachiga yuboring.'
  ],
  needs: ['Uzun qog’oz yoki obo’y bo’lagi', 'Rangli qalamlar', 'Yelim va qaychi', 'Jurnaldan transport rasmlari'],
  week: [{ d: 'Du', p: 1 }, { d: 'Se', p: 1 }, { d: 'Ch', p: 0.6 }, { d: 'Pa', p: 1 }, { d: 'Ju', p: 0.2 }, { d: 'Sh', p: 0 }],
  months: [
    { m: 'Sentabr', items: ['Bog’chaga xush kelibsiz', 'Mening oilam', 'Kuz sovg’alari', 'Sabzavotlar'] },
    { m: 'Oktabr', items: ['Mevalar', 'Uy hayvonlari', 'Yovvoyi hayvonlar', 'Qushlar'] },
    { m: 'Noyabr', items: ['Mening shahrim', 'Kasblar', 'Kiyimlar', 'Idishlar'] },
    { m: 'Dekabr', items: ['Transport tarixi', 'Qish keldi', 'Yangi yil'] }
  ]
};
export const quiz = [
  { q: 'Mashina, raketa, tuya. Qaysi so’z «M» tovushi bilan boshlanadi?', a: [{ t: 'Mashina', e: 'car', ok: true }, { t: 'Raketa', e: 'rocket' }, { t: 'Tuya', e: 'camel' }, { t: 'Shar', e: 'balloon' }] },
  { q: 'Qaysi transport osmonda uchadi?', a: [{ t: 'Raketa', e: 'rocket', ok: true }, { t: 'Mashina', e: 'car' }, { t: 'Tuya', e: 'camel' }, { t: 'Koptok', e: 'ball' }] },
  { q: 'Eng qadimgi transport qaysi?', a: [{ t: 'Raketa', e: 'rocket' }, { t: 'Tuya', e: 'camel', ok: true }, { t: 'Mashina', e: 'car' }, { t: 'Televizor', e: 'tv' }] },
  { q: 'Qaysi so’z «R» tovushi bilan boshlanadi?', a: [{ t: 'Tuya', e: 'camel' }, { t: 'Mashina', e: 'car' }, { t: 'Raketa', e: 'rocket', ok: true }, { t: 'Olma', e: 'apple' }] },
  { q: 'Qaysi biri transport emas?', a: [{ t: 'Mashina', e: 'car' }, { t: 'Raketa', e: 'rocket' }, { t: 'Tuya', e: 'camel' }, { t: 'Olma', e: 'apple', ok: true }] }
];
