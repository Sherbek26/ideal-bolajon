/* Kutubxona, Reels va AI uchun namunaviy matnlar (o'zimiz yozgan) */
import { moreBooks, moreRiddles, twisters as tw } from './tales';

export type Book = { id: string; title: string; kind: 'book' | 'tale'; age: string; mins: number; art: string; bg: string; source?: string; pages: { art: string; text: string }[] };

const baseBooks: Book[] = [
  {
    id: 'quyosh', kind: 'tale', title: 'Quyoshcha va bulutcha', age: '3–6 yosh', mins: 3, art: 'sun', bg: 'linear-gradient(160deg,#FFE9A8,#FFC86B)',
    pages: [
      { art: 'sun', text: 'Bir kuni ertalab Quyoshcha uyg‘ondi va hammaga kulib qaradi. Ammo osmonda kichkina bulutcha yig‘lab o‘tirardi.' },
      { art: 'rainbow', text: '— Nega yig‘layapsan? — so‘radi Quyoshcha. — Hech kim men bilan o‘ynamaydi, — dedi bulutcha.' },
      { art: 'sunflower', text: 'Quyoshcha bulutchani quchoqladi. Bulutchadan mayda yomg‘ir tomdi, Quyoshcha esa unga nur sochdi.' },
      { art: 'rainbow', text: 'Shunda osmonda chiroyli kamalak paydo bo‘ldi! Bolalar uni ko‘rib qarsak chalishdi. Do‘stlik — eng go‘zal rang.' }
    ]
  },
  {
    id: 'ayiqcha', kind: 'tale', title: 'Ayiqcha tishini yuvadi', age: '3–5 yosh', mins: 2, art: 'teddy', bg: 'linear-gradient(160deg,#FFE0CC,#FFB68A)',
    pages: [
      { art: 'teddy', text: 'Ayiqcha shirinlikni juda yaxshi ko‘rardi. Lekin kechqurun tishini yuvishni unutib qo‘yardi.' },
      { art: 'tooth', text: 'Bir kuni tishchasi: «Menga yordam ber, ayiqcha!» — deb shivirladi.' },
      { art: 'water', text: 'Ayiqcha cho‘tka va pastani oldi. Yuqoriga, pastga, aylantirib — tishlari yaltirab ketdi!' },
      { art: 'star', text: 'Endi ayiqcha har kuni ertalab va kechqurun tishini yuvadi. Sen ham shundaymisan?' }
    ]
  },
  {
    id: 'raketa', kind: 'book', title: 'Raketada oyga sayohat', age: '5–7 yosh', mins: 4, art: 'rocket', bg: 'linear-gradient(160deg,#D9D2FF,#A996FF)',
    pages: [
      { art: 'rocket', text: 'Muhammadali va do‘sti Robotcha raketaga o‘tirishdi. Uch, ikki, bir — uchdik!' },
      { art: 'globe', text: 'Pastda Yer shari ko‘k va yashil bo‘lib ko‘rindi. Ko‘k — bu dengizlar, yashil — o‘rmon va dalalar.' },
      { art: 'star', text: 'Atrofda yulduzlar miltillardi. Robotcha ularni sanadi: bir, ikki, uch… juda ko‘p!' },
      { art: 'robot', text: 'Oyga qo‘nib, ular sakrab yurishdi — u yerda hamma narsa yengil! Keyin uyga qaytib, oyimga hammasini aytib berishdi.' }
    ]
  },
  {
    id: 'mashina', kind: 'book', title: 'Kichkina mashina', age: '3–6 yosh', mins: 2, art: 'car', bg: 'linear-gradient(160deg,#FFD5DF,#FF9DB4)',
    pages: [
      { art: 'car', text: 'Qizil mashinacha yo‘lga chiqdi. Svetofor qizil yondi — mashinacha to‘xtadi.' },
      { art: 'sun', text: 'Sariq chiroq — tayyorlan! Yashil chiroq — yo‘l ochiq!' },
      { art: 'school', text: 'Mashinacha bolalarni bog‘chaga olib keldi. «Ehtiyot bo‘linglar, qo‘l ushlashib o‘tinglar!»' }
    ]
  },
  {
    id: 'mushuk', kind: 'tale', title: 'Mushukcha va sabzi', age: '3–5 yosh', mins: 3, art: 'cat', bg: 'linear-gradient(160deg,#DFF5E7,#A8E3C0)',
    pages: [
      { art: 'cat', text: 'Mushukcha bog‘da katta sabzini ko‘rdi va uni sug‘urmoqchi bo‘ldi. Tortdi, tortdi — chiqmadi!' },
      { art: 'dog', text: 'Kuchukcha yordamga keldi. Ikkovlashib tortishdi — baribir chiqmadi.' },
      { art: 'cow', text: 'Keyin sigir ham keldi. Uchovlashib bir, ikki, uch deb tortishdi —' },
      { art: 'carrot', text: 'Sabzi chiqdi! Ular sabzini bo‘lishib yeyishdi. Birga ishlasak, hamma narsa oson!' }
    ]
  }
];

const baseRiddles = [
  { q: 'Qishda ham, yozda ham bir rangda. Bu nima?', a: 'Archa', art: 'sparkles' },
  { q: 'Osmonda sariq koptok, hammani isitadi.', a: 'Quyosh', art: 'sun' },
  { q: 'O‘zi kichkina, to‘rt oyog‘i bor, «miyov» deydi.', a: 'Mushuk', art: 'cat' },
  { q: 'Qizil, dumaloq, shirin, daraxtda o‘sadi.', a: 'Olma', art: 'apple' },
  { q: 'Varaqlari bor, lekin daraxt emas. Ichida ertaklar yashaydi.', a: 'Kitob', art: 'book' },
  { q: 'Yetti rangli ko‘prik, yomg‘irdan keyin chiqadi.', a: 'Kamalak', art: 'rainbow' }
];

export const books: Book[] = [...baseBooks, ...moreBooks];
export const riddles = [...baseRiddles, ...moreRiddles];
export const twisters = tw;


export const reels = [
  { id: 'r1', title: 'Ertalabki badantarbiya', by: 'Malika opa', group: 'Quyoshcha guruhi', likes: 128, comments: 14, art: ['sun', 'ball', 'star'], bg: ['#FFD9A8', '#FF9F6E'] },
  { id: 'r2', title: 'Rasm darsida kamalak chizdik', by: 'Dilfuza opa', group: 'Quyoshcha guruhi', likes: 96, comments: 9, art: ['palette', 'rainbow', 'pencil'], bg: ['#D9D2FF', '#9F8BFF'] },
  { id: 'r3', title: 'Raqs to‘garagi: yangi harakat', by: 'Sevara opa', group: 'Raqs to‘garagi', likes: 211, comments: 27, art: ['party', 'sparkles', 'balloon'], bg: ['#FFC9DA', '#FF7EA6'] },
  { id: 'r4', title: 'Ingliz tili: hayvonlar nomi', by: 'Nodira opa', group: 'Ingliz tili', likes: 87, comments: 6, art: ['cat', 'dog', 'cow'], bg: ['#C9F0D9', '#6FD39C'] },
  { id: 'r5', title: 'Tushlikdan keyin mevali deserti', by: 'Oshxona', group: 'Ideal Bolajon', likes: 64, comments: 4, art: ['strawberry', 'banana', 'apple'], bg: ['#FFE7A8', '#FFC24D'] }
];

export const aiChips = ['Bolam ovqat tanlayapti', 'Kechki uyqu tartibi', 'Bugungi mavzuni uyda qanday takrorlaymiz?', 'Qisqa ertak aytib ber', 'Telefon vaqtini qanday cheklayman?'];

export const aiAnswers: { k: RegExp; a: string }[] = [
  { k: /ovqat|yemay|tanla/i, a: 'Bu yoshda ovqat tanlash ko‘p uchraydi. Yordam beradigan bir nechta usul:\n• Yangi taomni tanish taom yonida kichik porsiyada bering.\n• Bolani dasturxonga yordamga jalb qiling — o‘zi tayyorlagan taomni ko‘proq yeydi.\n• Majburlamang, 10–15 marta tatib ko‘rgandan keyin ko‘nikadi.\nBog‘chada bugun tushlikka sho‘rva va kotlet bor — uyda boshqa taom tanlasangiz bo‘ladi. Agar vazn yoki ishtahada xavotir bo‘lsa, pediatr bilan maslahatlashing.' },
  { k: /uyqu|uxla/i, a: 'Kechki tartib uchun oddiy reja:\n• 20:00 — iliq vanna yoki yuvinish\n• 20:20 — pijama, tish yuvish\n• 20:30 — kitob o‘qish (Kutubxonada «Ayiqcha tishini yuvadi» bor)\n• 21:00 — chiroqni o‘chirish\nUxlashdan bir soat oldin ekranni o‘chirish yaxshi natija beradi.' },
  { k: /mavzu|takror|uyda/i, a: 'Bu haftaning mavzusi — «Transport tarixi». Uyda 10 daqiqalik o‘yin:\n1. Uydagi o‘yinchoq mashinalarni eskisidan yangisiga qarab tering.\n2. «Bu nima bilan yuradi?» deb so‘rang: ot, g‘ildirak, motor.\n3. «Uyda o‘qiymiz» bo‘limidagi viktorinani birga yeching — 5 savol bor.' },
  { k: /ertak/i, a: 'Bir bor ekan, bir yo‘q ekan, kichkina Yulduzcha bor ekan. U har kecha bolalarga «Shirin tush!» deb miltillar ekan. Bir kuni bulut uni berkitib qo‘yibdi. Yulduzcha xafa bo‘lmabdi — bulutga hikoya aytib beribdi. Bulut kulib yuboribdi va tarqab ketibdi. O‘sha kechasi Yulduzcha avvalgidan ham yorqin porlabdi. ✨\nTo‘liq ertaklar Kutubxona bo‘limida.' },
  { k: /telefon|ekran|planshet|multfilm/i, a: 'Mutaxassislar 2–5 yoshli bolalar uchun kuniga taxminan 1 soatgacha ekran vaqtini tavsiya qiladi. Amaliy maslahatlar:\n• Vaqtni oldindan kelishib oling va taymer qo‘ying.\n• Ovqat paytida va uxlashdan oldin ekransiz.\n• Ekran o‘rniga «Barmoq bilan chiz» kabi faol o‘yinlarni taklif qiling.' },
  { k: /to'lov|tolov|to‘lov|pul/i, a: 'Shu oy uchun to‘lov — 1 850 000 so‘m, muddati ertaga. Batafsil «To‘lov» bo‘limida.' },
  { k: /salom|assalom/i, a: 'Assalomu alaykum, Dilnoza opa! Men Ideal Bolajon yordamchisiman. Muhammadalining kuni, ovqatlanish, uyqu yoki darslar haqida so‘rashingiz mumkin.' }
];
export const aiFallback = 'Yaxshi savol! Bu namunaviy versiya, shuning uchun hozircha bir nechta mavzuni bilaman: ovqatlanish, uyqu, uyda takrorlash, ertak va ekran vaqti. Quyidagi tugmalardan birini tanlab ko‘ring. Aniq savol bo‘lsa, tarbiyachiga Chat orqali yozing.';
