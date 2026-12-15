/* Kutubxona: xalq ertaklari va masallar (mualliflik huquqi tugagan, matnni bolalar uchun o‘zimiz qayta yozdik)
   hamda o‘zimiz yozgan o‘rgatuvchi kitobchalar. Har bir sahifa 1–3 gap: 3–7 yoshli bolaga ovoz chiqarib o‘qish uchun. */
import type { Book } from './content';

const g = (a: string, b: string) => `linear-gradient(160deg,${a},${b})`;

export const moreBooks: Book[] = [
  /* ── Xalq ertaklari va masallar ── */
  {
    id: 'toshbaqa', kind: 'tale', title: 'Quyon va toshbaqa', age: '4–7 yosh', mins: 3, art: 'turtle', bg: g('#DFF5E7', '#A8E3C0'), source: 'Ezop masali asosida',
    pages: [
      { art: 'rabbit', text: 'Quyon juda tez yugurardi va bundan maqtanardi: «Hech kim meni quvib yetolmaydi!»' },
      { art: 'turtle', text: 'Toshbaqa sekin yurardi. U jilmayib: «Keling, poyga qilamiz», dedi. Hamma hayron qoldi.' },
      { art: 'tree', text: 'Poyga boshlandi. Quyon oldinga uchib ketdi, keyin daraxt soyasiga yotib: «Biroz uxlab olay», dedi.' },
      { art: 'turtle', text: 'Toshbaqa esa to‘xtamay, qadam-baqadam, sekin-sekin yuraverdi.' },
      { art: 'medal', text: 'Quyon uyg‘onganda toshbaqa marraga yetib bo‘lgan edi! Sabr va mehnat har doim yutadi.' }
    ]
  },
  {
    id: 'chumoli', kind: 'tale', title: 'Chumoli va chigirtka', age: '4–7 yosh', mins: 3, art: 'ant', bg: g('#FFF0C2', '#FFD77A'), source: 'Ezop masali asosida',
    pages: [
      { art: 'sun', text: 'Yoz kunlari chumoli tinmay don tashirdi. Chigirtka esa kun bo‘yi skripka chalib, qo‘shiq aytardi.' },
      { art: 'grasshopper', text: '— Kel, birga o‘ynaylik! — derdi chigirtka. — Qishga tayyorlanyapman, — derdi chumoli.' },
      { art: 'snowflake', text: 'Qish keldi, hamma yoq qor bilan qoplandi. Chigirtka sovqotib, och qoldi.' },
      { art: 'ant', text: 'U chumolining eshigini taqillatdi. Mehribon chumoli uni ichkariga kiritib, issiq choy va don berdi.' },
      { art: 'music', text: 'Chigirtka kelasi yozda mehnat qilishga va‘da berdi. Kechqurunlari esa hammaga kuy chalib berdi.' }
    ]
  },
  {
    id: 'sher', kind: 'tale', title: 'Sher va sichqoncha', age: '3–6 yosh', mins: 3, art: 'lion', bg: g('#FFE9A8', '#FFC86B'), source: 'Ezop masali asosida',
    pages: [
      { art: 'lion', text: 'Katta sher uxlab yotgan edi. Kichkina sichqoncha bilmasdan uning burnidan sakrab o‘tdi.' },
      { art: 'mouse', text: 'Sher uyg‘onib, sichqonchani panjasi bilan ushladi. — Meni qo‘yib yubor, bir kun senga yordam beraman! — dedi sichqoncha.' },
      { art: 'smile', text: 'Sher kulib yubordi: «Shunday kichkina bo‘lib menga qanday yordam berasan?» Ammo uni qo‘yib yubordi.' },
      { art: 'tree', text: 'Bir kuni sher ovchilarning to‘riga ilinib qoldi. U qancha urinsa ham chiqolmadi.' },
      { art: 'mouse', text: 'Sichqoncha yugurib keldi va o‘tkir tishlari bilan to‘rni kemirib, sherni ozod qildi. Kichkina do‘st ham katta yordam beradi!' }
    ]
  },
  {
    id: 'qarga', kind: 'tale', title: 'Aqlli qarg‘a', age: '4–7 yosh', mins: 2, art: 'crow', bg: g('#E5F1FF', '#C4DDFF'), source: 'Ezop masali asosida',
    pages: [
      { art: 'sun', text: 'Issiq kunda qarg‘a juda chanqadi. U bir ko‘zani topdi, ammo suv tubida juda oz edi.' },
      { art: 'crow', text: 'Tumshug‘i suvga yetmadi. Qarg‘a o‘ylab qoldi: «Nima qilsam ekan?»' },
      { art: 'water', text: 'U mayda toshlarni bittalab ko‘zaga tashlay boshladi. Bir, ikki, uch… Suv asta-sekin ko‘tarildi!' },
      { art: 'star', text: 'Qarg‘a suvni miriqib ichdi. Shoshilmay o‘ylagan odam har doim yo‘lini topadi.' }
    ]
  },
  {
    id: 'shamol', kind: 'tale', title: 'Shamol va Quyosh', age: '4–7 yosh', mins: 2, art: 'wind', bg: g('#E9DDFF', '#CDB8FF'), source: 'Ezop masali asosida',
    pages: [
      { art: 'wind', text: 'Shamol va Quyosh bahslashdi: «Kim kuchliroq?» Pastda plashli bir yo‘lovchi ketayotgan edi.' },
      { art: 'cloud', text: '— Kim uning plashini yechtira olsa, o‘sha kuchli, — dedi Quyosh. Shamol qattiq esa boshladi.' },
      { art: 'scarf', text: 'Shamol qancha kuchli essa, yo‘lovchi plashiga shuncha mahkam o‘ranib oldi.' },
      { art: 'sun', text: 'Keyin Quyosh mehr bilan iliq nur sochdi. Yo‘lovchi isib, plashini o‘zi yechib oldi. Mehr kuchdan kuchliroq!' }
    ]
  },
  {
    id: 'kaptar', kind: 'tale', title: 'Kaptar va chumoli', age: '3–6 yosh', mins: 2, art: 'bird', bg: g('#DFF5E7', '#A8E3C0'), source: 'Ezop masali asosida',
    pages: [
      { art: 'ant', text: 'Chumoli ariq bo‘yida suv ichayotib, suvga tushib ketdi. U yordam so‘rab qichqirdi.' },
      { art: 'bird', text: 'Daraxtdagi kaptar bir bargni uzib, suvga tashladi. Chumoli bargga chiqib, qirg‘oqqa yetib oldi.' },
      { art: 'leaf', text: 'Bir kuni bola kaptarga tosh otmoqchi bo‘ldi. Chumoli buni ko‘rib, bolaning oyog‘ini chimdib oldi.' },
      { art: 'heart', text: 'Bola chalg‘idi, kaptar esa uchib ketdi. Yaxshilik qilsang, yaxshilik qaytadi.' }
    ]
  },
  {
    id: 'ochkoz', kind: 'tale', title: 'Ochko‘z kuchukcha', age: '3–6 yosh', mins: 2, art: 'dog', bg: g('#FFE0CC', '#FFB68A'), source: 'Ezop masali asosida',
    pages: [
      { art: 'dog', text: 'Kuchukcha og‘zida katta suyak bilan ko‘prikdan o‘tib ketayotgan edi.' },
      { art: 'water', text: 'Suvga qaradi-yu, o‘zining aksini ko‘rdi: «Anavi kuchukchaning suyagi kattaroq ekan!»' },
      { art: 'surprised', text: 'U o‘sha suyakni olmoqchi bo‘lib «Vov!» dedi. Og‘zidagi suyak suvga tushib, oqib ketdi.' },
      { art: 'sad', text: 'Kuchukcha hech narsasiz qoldi. Bor narsangga shukr qilish kerak.' }
    ]
  },
  {
    id: 'uloqcha', kind: 'tale', title: 'Echki va uch uloqcha', age: '3–6 yosh', mins: 3, art: 'goat', bg: g('#FFF6DA', '#FFE49A'), source: 'Xalq ertagi asosida',
    pages: [
      { art: 'goat', text: 'Ona echki bozorga ketayotib uloqchalariga dedi: «Eshikni faqat mening ovozimga ochinglar!»' },
      { art: 'house', text: 'Uloqchalar qo‘shiq aytishdi: «Onajon qaytadi, sut olib keladi». Ular eshikni mahkam yopib o‘tirishdi.' },
      { art: 'wolf', text: 'Bo‘ri kelib, yo‘g‘on ovozda: «Eshikni och, men onangman!» dedi. — Bu onamning ovozi emas! — deyishdi uloqchalar.' },
      { art: 'key', text: 'Bo‘ri qancha urinsa ham, uloqchalar eshikni ochishmadi. Bo‘ri o‘rmonga qochib ketdi.' },
      { art: 'goat', text: 'Onasi qaytib, ularni maqtadi. Esda tut: notanish odamga eshikni ochma, kattalarni chaqir!' }
    ]
  },
  {
    id: 'qozichoq', kind: 'tale', title: 'Uch qo‘zichoq uyi', age: '3–6 yosh', mins: 3, art: 'sheep', bg: g('#FCE4EE', '#F7BCD5'), source: 'Xalq ertagi asosida',
    pages: [
      { art: 'sheep', text: 'Uch qo‘zichoq o‘zlariga uy qurishga qaror qilishdi.' },
      { art: 'leaf', text: 'Birinchisi tezda xashakdan uy qurib, o‘ynagani ketdi. Ikkinchisi shoxchalardan uy qurdi.' },
      { art: 'blocks', text: 'Uchinchisi esa uzoq ishladi: g‘isht tashidi, devor ko‘tardi, mustahkam uy qurdi.' },
      { art: 'wind', text: 'Kuchli shamol turdi. Xashak va shoxcha uylar uchib ketdi! Ikki qo‘zichoq ukasining uyiga yugurdi.' },
      { art: 'house', text: 'G‘isht uy qimirlamadi. Uchovi issiq uyda choy ichishdi. Mehnat bilan qilingan ish mustahkam bo‘ladi.' }
    ]
  },
  {
    id: 'zumrad', kind: 'tale', title: 'Zumrad va Qimmat', age: '4–7 yosh', mins: 4, art: 'girl', bg: g('#FFD5DF', '#FF9DB4'), source: 'O‘zbek xalq ertagi asosida',
    pages: [
      { art: 'girl', text: 'Bir bor ekan, bir yo‘q ekan, Zumrad ismli mehnatkash qiz bor ekan. Uning singlisi Qimmat esa erinchoq ekan.' },
      { art: 'tree', text: 'Bir kuni Zumrad o‘rmonda adashib qoldi va kichkina uychaga yetib keldi. U yerda yolg‘iz kampir yashardi.' },
      { art: 'grandma', text: 'Zumrad kampirga yordam berdi: uyni supurdi, suv tashidi, non yopdi. Kampir unga rahmat aytib, bir sandiqcha berdi.' },
      { art: 'gift', text: 'Uyda sandiqchani ochishsa, ichi qimmatbaho toshlarga to‘la ekan! Qimmat ham sovg‘a olmoqchi bo‘lib o‘rmonga ketdi.' },
      { art: 'grandma', text: 'Qimmat esa kampirga yordam bermadi, faqat «Menga ham sandiq ber!» dedi. Kampir unga bo‘sh sandiqcha berdi.' },
      { art: 'heart', text: 'Qimmat uyalib ketdi va shundan keyin opasidek mehnatkash bo‘ldi. Mehnat va mehr — eng katta boylik.' }
    ]
  },
  {
    id: 'bogirsoq', kind: 'tale', title: 'Bo‘g‘irsoq', age: '3–5 yosh', mins: 3, art: 'bread', bg: g('#FFF0C2', '#FFDC85'), source: 'Xalq ertagi asosida',
    pages: [
      { art: 'grandma', text: 'Buvijon xamir qorib, dumaloq bo‘g‘irsoq pishirdi va uni sovusin deb deraza tokchasiga qo‘ydi.' },
      { art: 'bread', text: 'Bo‘g‘irsoq dumalab-dumalab yo‘lga chiqdi: «Men bo‘g‘irsoq, dumaloqman, buvimdan qochib ketdim!»' },
      { art: 'rabbit', text: 'Yo‘lda quyon, bo‘ri va ayiq uchradi. Bo‘g‘irsoq hammasiga qo‘shiq aytib, dumalab o‘tib ketaverdi.' },
      { art: 'fox', text: 'Keyin ayyor tulki chiqdi: «Qo‘shig‘ing zo‘r ekan, burnimga chiqib ayt!» Bo‘g‘irsoq o‘ylab qoldi…' },
      { art: 'house', text: '«Yo‘q, buvim meni kutyapti!» dedi-da, uyiga dumalab qaytdi. Notanishlar gapiga ishonma, uyingga qayt!' }
    ]
  },
  {
    id: 'uycha', kind: 'tale', title: 'Kichkina uycha', age: '3–5 yosh', mins: 3, art: 'mushroom', bg: g('#FFE1EA', '#FFC2D4'), source: 'Xalq ertagi asosida',
    pages: [
      { art: 'mushroom', text: 'Dalada kichkina uycha turardi. Unga sichqoncha kelib joylashdi.' },
      { art: 'frog', text: 'Keyin baqacha keldi: «Uychada kim bor?» — «Men sichqonchaman. Kir, birga yashaymiz!»' },
      { art: 'rabbit', text: 'Ularga quyoncha, keyin tulkicha ham qo‘shildi. Hammasi birga ovqat pishirib, qo‘shiq aytishardi.' },
      { art: 'bear', text: 'Bir kuni ayiq keldi va uychaga sig‘madi. Uycha qiyshayib qoldi!' },
      { art: 'house', text: 'Do‘stlar xafa bo‘lishmadi. Hammasi birga ishlab, ayiq uchun ham joy bor katta uy qurishdi. Birga bo‘lsak, joy topiladi!' }
    ]
  },
  {
    id: 'tovuq', kind: 'tale', title: 'Ola tovuq va oltin tuxum', age: '3–5 yosh', mins: 2, art: 'chicken', bg: g('#FFF6DA', '#FFE49A'), source: 'Xalq ertagi asosida',
    pages: [
      { art: 'grandpa', text: 'Bobo va buvining Ola tovug‘i bor ekan. Bir kuni u oddiy emas, oltin tuxum qo‘yibdi!' },
      { art: 'egg', text: 'Bobo urdi — sindirolmadi. Buvi urdi — sindirolmadi. Tuxumni stol ustiga qo‘yishdi.' },
      { art: 'mouse', text: 'Sichqoncha yugurib o‘tdi, dumi tegib ketdi — tuxum yerga tushib, sinib qoldi.' },
      { art: 'chicken', text: 'Bobo bilan buvi yig‘lashdi. Tovuq dedi: «Yig‘lamanglar, men sizlarga oddiy, foydali tuxum qo‘yib beraman!»' }
    ]
  },
  {
    id: 'ordakcha', kind: 'tale', title: 'Xunuk o‘rdakcha', age: '4–7 yosh', mins: 4, art: 'duck', bg: g('#E5F1FF', '#C4DDFF'), source: 'H. K. Andersen ertagi asosida',
    pages: [
      { art: 'egg', text: 'O‘rdak tuxumlaridan jo‘jalar chiqdi. Oxirgisi esa katta va kulrang edi.' },
      { art: 'duck', text: 'Boshqalar uni «xunuk» deb masxara qilishdi. O‘rdakcha xafa bo‘lib, uzoqqa ketib qoldi.' },
      { art: 'snowflake', text: 'U butun qishni yolg‘iz o‘tkazdi. Sovuq bo‘lsa ham, sabr qildi.' },
      { art: 'flower', text: 'Bahor keldi. O‘rdakcha suvga qaradi-yu, hayron qoldi: u chiroyli oq oqqushga aylangan edi!' },
      { art: 'heart', text: 'Hech kimni tashqi ko‘rinishiga qarab masxara qilma. Har kim o‘zicha go‘zal.' }
    ]
  },
  {
    id: 'tulki', kind: 'tale', title: 'Tulki va uzum', age: '4–7 yosh', mins: 2, art: 'fox', bg: g('#E9DDFF', '#CDB8FF'), source: 'Ezop masali asosida',
    pages: [
      { art: 'grapes', text: 'Tulki tokda osilib turgan shirin uzumni ko‘rib qoldi.' },
      { art: 'fox', text: 'U sakradi, yana sakradi, lekin uzumga yetolmadi.' },
      { art: 'angry', text: 'Oxiri charchab: «Baribir u nordon», dedi-da, ketib qoldi.' },
      { art: 'thumbs', text: 'Qila olmagan ishingni yomonlama. Yana urinib ko‘r yoki yordam so‘ra!' }
    ]
  },

  /* ── O‘rgatuvchi kitobchalar (o‘zimiz yozdik) ── */
  {
    id: 'fasllar', kind: 'book', title: 'To‘rt fasl', age: '3–6 yosh', mins: 3, art: 'leaf', bg: g('#DFF5E7', '#A8E3C0'),
    pages: [
      { art: 'flower', text: 'Bahorda qor eriydi, gullar ochiladi, qushlar uyaga qaytadi.' },
      { art: 'sun', text: 'Yozda quyosh qizdiradi. Mevalar pishadi, biz suvda cho‘milamiz.' },
      { art: 'leaf', text: 'Kuzda barglar sarg‘ayib to‘kiladi. Bog‘larda uzum, olma, anor pishadi.' },
      { art: 'snowman', text: 'Qishda qor yog‘adi. Biz issiq kiyinib, qorbobo yasaymiz.' },
      { art: 'calendar', text: 'Hozir qaysi fasl? Derazadan qarab, oyijoningga aytib ber!' }
    ]
  },
  {
    id: 'raqamlar', kind: 'book', title: 'Raqamlar mamlakati', age: '3–5 yosh', mins: 3, art: 'abacus', bg: g('#FFE1EA', '#FFC2D4'),
    pages: [
      { art: 'sun', text: 'Bitta quyosh osmonda. 1 — bir!' },
      { art: 'shoe', text: 'Ikki oyoq, ikkita poyabzal. 2 — ikki!' },
      { art: 'bear', text: 'Uch ayiq bir uyda yashaydi. 3 — uch!' },
      { art: 'car', text: 'Mashinaning to‘rtta g‘ildiragi bor. 4 — to‘rt!' },
      { art: 'hand', text: 'Bir qo‘limda beshta barmoq. 5 — besh! Barmoqlaringni sanab ko‘r!' }
    ]
  },
  {
    id: 'tana', kind: 'book', title: 'Mening tanam', age: '3–5 yosh', mins: 2, art: 'boy', bg: g('#FFE0CC', '#FFB68A'),
    pages: [
      { art: 'boy', text: 'Ko‘zlarim bilan ko‘raman, quloqlarim bilan eshitaman.' },
      { art: 'tongue', text: 'Tilim bilan ta’mni bilaman: shirin, nordon, sho‘r.' },
      { art: 'hand', text: 'Qo‘llarim bilan chizaman, quraman, quchoqlayman.' },
      { art: 'shoe', text: 'Oyoqlarim bilan yuguraman, sakrayman, raqsga tushaman.' },
      { art: 'heart', text: 'Tanamni asrayman: qo‘limni yuvaman, foydali ovqat yeyman, vaqtida uxlayman.' }
    ]
  },
  {
    id: 'qollar', kind: 'book', title: 'Toza qo‘llar', age: '3–5 yosh', mins: 2, art: 'water', bg: g('#E5F1FF', '#C4DDFF'),
    pages: [
      { art: 'hand', text: 'Qo‘llarimizda ko‘zga ko‘rinmas mikroblar bo‘ladi.' },
      { art: 'water', text: 'Ovqatdan oldin va hojatxonadan keyin qo‘limni sovun bilan yuvaman.' },
      { art: 'sparkles', text: 'Kaftlarni ishqalayman, barmoqlar orasini, tirnoqlarni yuvaman. Sekin yigirmagacha sanayman.' },
      { art: 'thumbs', text: 'Toza sochiq bilan artaman. Mana, qo‘llarim yaltiradi!' }
    ]
  },
  {
    id: 'kasblar', kind: 'book', title: 'Kim bo‘laman?', age: '4–7 yosh', mins: 3, art: 'police', bg: g('#E9DDFF', '#CDB8FF'),
    pages: [
      { art: 'teacher', text: 'O‘qituvchi bolalarga o‘qish va yozishni o‘rgatadi.' },
      { art: 'ambulance', text: 'Shifokor kasallarni davolaydi. Tez yordam mashinasi shoshilib keladi.' },
      { art: 'police', text: 'Politsiyachi yo‘lda tartib saqlaydi va bizni himoya qiladi.' },
      { art: 'bread', text: 'Novvoy issiq non yopadi, oshpaz mazali ovqat pishiradi.' },
      { art: 'rocket', text: 'Sen kim bo‘lishni xohlaysan? Rasmini chizib, ustozingga ko‘rsat!' }
    ]
  },
  {
    id: 'shakllar', kind: 'book', title: 'Shakllar sayohati', age: '3–5 yosh', mins: 2, art: 'triangle', bg: g('#FFF6DA', '#FFE49A'),
    pages: [
      { art: 'circle', text: 'Doira dumaloq: quyosh, koptok, likopcha.' },
      { art: 'square', text: 'Kvadratning to‘rt tomoni teng: deraza, kubik, ro‘molcha.' },
      { art: 'triangle', text: 'Uchburchakning uchta burchagi bor: tom, bayroqcha, tarvuz bo‘lagi.' },
      { art: 'house', text: 'Uydan qanday shakllarni topa olasan? Qidirib ko‘r!' }
    ]
  },
  {
    id: 'uyalar', kind: 'book', title: 'Kim qayerda yashaydi?', age: '3–6 yosh', mins: 3, art: 'owl', bg: g('#DFF5E7', '#A8E3C0'),
    pages: [
      { art: 'bird', text: 'Qushcha daraxt shoxida, uyada yashaydi.' },
      { art: 'bear', text: 'Ayiq o‘rmonda, inida qishki uyquga yotadi.' },
      { art: 'fish', text: 'Baliq suvda suzadi, u yerda nafas oladi.' },
      { art: 'bee', text: 'Asalari uyada yashaydi va asal tayyorlaydi.' },
      { art: 'house', text: 'Men esa oilam bilan uyda yashayman. Sen qayerda yashaysan?' }
    ]
  },
  {
    id: 'kayfiyat', kind: 'book', title: 'Kayfiyatim qanday?', age: '3–6 yosh', mins: 3, art: 'smile', bg: g('#FCE4EE', '#F7BCD5'),
    pages: [
      { art: 'smile', text: 'Xursand bo‘lsam, kulaman va hammani quchoqlagim keladi.' },
      { art: 'sad', text: 'Xafa bo‘lsam, yig‘lagim keladi. Shunda oyim yoki ustozimga aytaman.' },
      { art: 'angry', text: 'Jahlim chiqsa, chuqur nafas olaman: burnimdan olaman, og‘zimdan sekin chiqaraman.' },
      { art: 'scared', text: 'Qo‘rqsam, kattalarning qo‘lini ushlayman. Ular meni himoya qiladi.' },
      { art: 'heart', text: 'Hamma tuyg‘u kerak. Muhimi, u haqida gapirib berish!' }
    ]
  }
];

/* Xalq topishmoqlari */
export const moreRiddles = [
  { q: 'Ustma-ust to‘rt to‘n kiyadi, yechintirsang ko‘z yoshing chiqadi.', a: 'Piyoz', art: 'onion' },
  { q: 'Qishda oq po‘stin kiyadi, yozda kulrang. Uzun qulog‘i bor.', a: 'Quyon', art: 'rabbit' },
  { q: 'Bir qozon oshim bor, ichida toshim bor. Yashil, katta, yozda keladi.', a: 'Tarvuz', art: 'watermelon' },
  { q: 'Tikanli to‘p, o‘rmonda yuradi, olma tashiydi.', a: 'Tipratikan', art: 'hedgehog' },
  { q: 'Uyini orqasida ko‘tarib yuradi, juda sekin yuradi.', a: 'Toshbaqa', art: 'turtle' },
  { q: 'Kunduzi uxlaydi, kechasi uchadi, ko‘zlari katta-katta.', a: 'Boyqush', art: 'owl' },
  { q: 'Gul ustida uchadi, shirin asal yig‘adi.', a: 'Asalari', art: 'bee' },
  { q: 'Uchta ko‘zi bor: qizil, sariq, yashil. Yo‘lda turadi.', a: 'Svetofor', art: 'traffic' },
  { q: 'Osmonda oq paxta, suzib yuradi, ba’zan yomg‘ir yog‘diradi.', a: 'Bulut', art: 'cloud' },
  { q: 'Qishda keladi, sovuqni yaxshi ko‘radi, issiqda erib ketadi.', a: 'Qor odam', art: 'snowman' },
  { q: 'Burni uzun, qulog‘i katta, eng katta hayvon.', a: 'Fil', art: 'elephant' },
  { q: 'Kechasi osmonda chiqadi, ba’zan dumaloq, ba’zan o‘roqdek.', a: 'Oy', art: 'moon' }
];

/* Tez aytishlar: nutq va talaffuzni mashq qilish uchun */
export const twisters = [
  { t: 'Shoshma, shoshma, shoshilsang — sho‘rva to‘kilar.', art: 'bowl', sound: 'Sh' },
  { t: 'Sariq sichqon sakkizta sabzi sanadi.', art: 'mouse', sound: 'S' },
  { t: 'Rustam rasm chizdi, rasmda raketa, raketa ravon ravona.', art: 'rocket', sound: 'R' },
  { t: 'Zebo zarg‘aldoq yeydi, zarg‘aldoq — zo‘r!', art: 'lemon', sound: 'Z' },
  { t: 'Choy choynakda, choynak chiroyli, choyni ichsang chanqoq qochar.', art: 'jar', sound: 'Ch' },
  { t: 'Qo‘zichoq qirda qo‘ng‘iroq qo‘ng‘illatdi.', art: 'sheep', sound: 'Q' },
  { t: 'Laylak laylakka laylo-laylo dedi.', art: 'bird', sound: 'L' },
  { t: 'G‘oz g‘ovdan g‘imirlab o‘tdi, g‘ozcha g‘aq-g‘aq dedi.', art: 'duck', sound: 'G‘' }
];
