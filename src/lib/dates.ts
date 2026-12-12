export const OYLAR = ['yanvar','fevral','mart','aprel','may','iyun','iyul','avgust','sentabr','oktabr','noyabr','dekabr'];
export const OYLAR_BOSH = OYLAR.map((m) => m[0].toUpperCase() + m.slice(1));
export const KUNLAR = ['Yakshanba','Dushanba','Seshanba','Chorshanba','Payshanba','Juma','Shanba'];
export const KUN_QISQA = ['Ya','Du','Se','Ch','Pa','Ju','Sh'];
export const pad = (n: number) => String(n).padStart(2, '0');
export const addDays = (d: Date, n: number) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
export const sameDay = (a: Date, b: Date) => a.toDateString() === b.toDateString();
export const dmy = (d: Date) => `${pad(d.getDate())}.${pad(d.getMonth() + 1)}.${d.getFullYear()}`;
export const dayMonth = (d: Date) => `${d.getDate()}-${OYLAR[d.getMonth()]}`;
export const dayLong = (d: Date) => `${dayMonth(d)}, ${KUNLAR[d.getDay()].toLowerCase()}`;
export const toMin = (hhmm: string) => { const [h, m] = hhmm.split(':').map(Number); return h * 60 + m; };

/** Joriy o'quv haftasi: dushanbadan shanbagacha (yakshanba bo'lsa, keyingi hafta) */
export function weekDays(today = new Date()) {
  const dow = today.getDay();
  const monday = addDays(today, dow === 0 ? 1 : 1 - dow);
  return Array.from({ length: 6 }, (_, i) => addDays(monday, i));
}
export function defaultDay(today = new Date()) {
  return today.getDay() === 0 ? weekDays(today)[0] : today;
}
/** O'quv yili boshidan beri hafta raqami (2 haftalik menyu aylanmasi uchun) */
export const menuWeek = (d: Date) => (Math.floor((d.getTime() / 86400000 + 3) / 7) % 2) + 1;
