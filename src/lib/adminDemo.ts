/* Admin panel uchun namunaviy ma'lumotlar */
import { addDays } from './dates';

export type Role = 'rahbar' | 'tarbiyachi';
export const staffUsers: Record<Role, { name: string; role: string; group?: string; art: string; login: string }> = {
  rahbar: { name: 'Usmonova Gulchehra', role: 'Bog‘cha rahbari', art: 'teacher3', login: 'rahbar' },
  tarbiyachi: { name: 'Karimova Nodira', role: 'Bosh tarbiyachi', group: 'Quyoshcha guruhi', art: 'teacher', login: 'nodira' }
};

export const groups = [
  { id: 'quyosh', name: 'Quyoshcha guruhi', age: '5–6 yosh', kids: 18, teacher: 'Karimova Nodira', color: '#FFEFE2' },
  { id: 'yulduz', name: 'Yulduzcha guruhi', age: '4–5 yosh', kids: 20, teacher: 'Qodirova Madina', color: '#EEE6FD' },
  { id: 'kamalak', name: 'Kamalak guruhi', age: '3–4 yosh', kids: 16, teacher: 'Ergasheva Zarina', color: '#E3F6EC' },
  { id: 'tayyorlov', name: 'Tayyorlov guruhi', age: '6–7 yosh', kids: 22, teacher: 'Nazarova Feruza', color: '#E5F1FF' }
];

const names = [
  ['Aliyev Muhammadali', 'Aliyeva Dilnoza'], ['Karimova Sofiya', 'Karimov Jasur'], ['Toshmatov Abdulloh', 'Toshmatova Nilufar'],
  ['Rahimova Mubina', 'Rahimov Otabek'], ['Yusupov Ibrohim', 'Yusupova Kamola'], ['Nazarova Oysha', 'Nazarov Sardor'],
  ['Ismoilov Umar', 'Ismoilova Gulnora'], ['Saidova Zahro', 'Saidov Bobur'], ['Qodirov Yusuf', 'Qodirova Maftuna'],
  ['Ergasheva Robiya', 'Ergashev Anvar'], ['Mirzayev Ali', 'Mirzayeva Shahnoza'], ['Hasanova Asal', 'Hasanov Doniyor'],
  ['Sobirov Muhammad', 'Sobirova Dildora'], ['Olimova Malika', 'Olimov Rustam'], ['Jo‘rayev Ahmad', 'Jo‘rayeva Feruza'],
  ['Tursunova Imona', 'Tursunov Akmal'], ['Abdullayev Said', 'Abdullayeva Lola'], ['Xolmatova Samira', 'Xolmatov Elyor']
];
const arts = ['boy', 'teddy', 'car', 'sunflower', 'rocket', 'balloon', 'ball', 'rainbow', 'robot', 'star', 'cat', 'palette', 'dog', 'sun', 'puzzle', 'strawberry', 'globe', 'heart'];
export type Kid = { id: string; name: string; parent: string; login: string; phone: string; art: string; present: boolean; pay: 'paid' | 'due' | 'late'; height: number; weight: number };
export const kids: Kid[] = names.map(([n, p], i) => ({
  id: `k${i + 1}`, name: n, parent: p, login: i === 0 ? 'dilnoza' : `${p.split(' ')[1].toLowerCase().replace(/[^a-z]/g, '')}${String(i + 1).padStart(2, '0')}`, phone: `+998 9${i % 10} ${100 + i * 7} ${String(10 + i * 3).slice(-2)} ${String(20 + i * 5).slice(-2)}`,
  art: arts[i], present: ![5, 11, 16].includes(i),
  pay: i === 0 || i % 5 === 2 ? 'due' : i % 7 === 4 ? 'late' : 'paid',
  height: 108 + (i * 7) % 12, weight: 17 + ((i * 5) % 6) + (i % 2 ? 0.5 : 0)
}));

export type Thread = { kidId: string; parent: string; kid: string; last: string; time: string; unread: number; msgs: { me: boolean; text: string; time: string }[] };
export const threads: Thread[] = [
  { kidId: 'k2', parent: 'Karimov Jasur', kid: 'Karimova Sofiya', last: 'Sofiya bugun tushlikni yedimi?', time: '12:31', unread: 1,
    msgs: [{ me: false, text: 'Assalomu alaykum. Sofiya bugun tushlikni yedimi? Ertalab ishtahasi yo‘q edi.', time: '12:31' }] },
  { kidId: 'k4', parent: 'Rahimov Otabek', kid: 'Rahimova Mubina', last: 'Raqs to‘garagi soat nechada?', time: '11:10', unread: 1,
    msgs: [{ me: false, text: 'Raqs to‘garagi bugun soat nechada tugaydi?', time: '11:10' }] },
  { kidId: 'k9', parent: 'Qodirova Maftuna', kid: 'Qodirov Yusuf', last: 'Rahmat, ko‘rdim!', time: 'Kecha', unread: 0,
    msgs: [{ me: true, text: 'Yusuf bugun rasm darsida birinchi bo‘lib chizdi 👏', time: 'Kecha' }, { me: false, text: 'Rahmat, ko‘rdim!', time: 'Kecha' }] }
];

export type AdminRequest = { id: string; kid: string; parent: string; type: string; date: string; note: string; status: 'pending' | 'accepted' | 'rejected'; reply?: string };
const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const seedRequests: AdminRequest[] = [
  { id: 's1', kid: 'Karimova Sofiya', parent: 'Karimov Jasur', type: 'early', date: iso(new Date()), note: 'Soat 15:00 da olib ketaman, shifokorga boramiz', status: 'pending' },
  { id: 's2', kid: 'Saidova Zahro', parent: 'Saidov Bobur', type: 'other-person', date: iso(new Date()), note: 'Buvisi Saodat opa olib ketadi', status: 'pending' },
  { id: 's3', kid: 'Ismoilov Umar', parent: 'Ismoilova Gulnora', type: 'absent', date: iso(addDays(new Date(), 1)), note: 'Ertaga qishloqqa ketamiz', status: 'accepted', reply: 'Yaxshi, yo‘lingiz bexatar bo‘lsin!' }
];
export const REQ_TYPES: Record<string, { label: string; art: string }> = {
  absent: { label: 'Bola kelmaydi', art: 'hourglass' }, early: { label: 'Erta olib ketadi', art: 'alarm' },
  'other-person': { label: 'Boshqa odam olib ketadi', art: 'teacher2' }, food: { label: 'Ovqat bo‘yicha', art: 'bowl' }, other: { label: 'Boshqa', art: 'memo' }
};

export const staff = [
  { name: 'Usmonova Gulchehra', role: 'Rahbar', group: 'Hamma guruhlar', login: 'rahbar', art: 'teacher3' },
  { name: 'Karimova Nodira', role: 'Tarbiyachi', group: 'Quyoshcha', login: 'nodira', art: 'teacher' },
  { name: 'Rahimova Sevara', role: 'Tarbiyachi yordamchisi', group: 'Quyoshcha', login: 'sevara', art: 'teacher2' },
  { name: 'Qodirova Madina', role: 'Tarbiyachi', group: 'Yulduzcha', login: 'madina', art: 'teacher2' },
  { name: 'Tursunov Bekzod', role: 'Jismoniy tarbiya', group: 'Hamma guruhlar', login: 'bekzod', art: 'coach' }
];
export const fmtSum = (n: number) => n.toLocaleString('ru-RU').replace(/,/g, ' ') ;
