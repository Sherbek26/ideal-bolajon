/* Bog‘chadagi 8 ta mashg‘ulot bo‘yicha metodika (3–7 yosh).
   Tuzilishi: maqsadlar (kichik guruh 3–5 yosh, katta guruh 5–7 yosh), dars tuzilishi,
   sentabrdan mayga oylik reja (har oyda 4 hafta mavzusi) va uyda ota-ona bilan mashqlar. */

export type Practice = 'abacus' | 'artic' | 'chess' | 'karate' | 'emotions' | 'traffic' | 'words-ru' | 'words-en';
export type Month = { m: string; topic: string; weeks: [string, string, string, string] };
export type Subject = {
  id: string; title: string; short: string; art: string; color: string; tint: string; practice: Practice;
  about: string; perWeek: string; length: string;
  goals: { kichik: string[]; katta: string[] };
  lesson: { step: string; min: string; what: string }[];
  plan: Month[];
  home: string[];
  tools: string[];
};

const M = ['Sentabr', 'Oktabr', 'Noyabr', 'Dekabr', 'Yanvar', 'Fevral', 'Mart', 'Aprel', 'May'];
const plan = (rows: [string, string, string, string, string][]): Month[] => rows.map(([topic, a, b, c, d], i) => ({ m: M[i], topic, weeks: [a, b, c, d] }));

export const subjects: Subject[] = [
  {
    id: 'mental', title: 'Mental arifmetika', short: 'Mental', art: 'abacus', color: '#FF8A1F', tint: '#FFEFE2', practice: 'abacus',
    about: 'Abakus (soroban) yordamida sanashni o‘rganamiz. Avval toshchalarni qo‘l bilan suramiz, keyin abakusni ko‘z oldimizga keltirib, hisobni xayolda qilamiz. Bu diqqat, xotira va tasavvurni rivojlantiradi.',
    perWeek: 'Haftada 2 marta', length: 'Kichik guruh 15–20 daqiqa, katta guruh 25–30 daqiqa',
    goals: {
      kichik: ['1 dan 10 gacha sanash va raqamni taniy olish', 'Abakusda 1–9 sonini qo‘yish', 'Ikki qo‘l barmoqlarini to‘g‘ri ishlatish (bosh barmoq va ko‘rsatkich barmoq)', 'Bir xil ritmda harakat qilish va diqqatni 10 daqiqa ushlash'],
      katta: ['Abakusda 1–99 sonlarni qo‘yish va o‘qish', '«Kichik do‘stlar» (5 orqali) va «katta do‘stlar» (10 orqali) qoidalari bilan qo‘shish va ayirish', 'Xayolda (abakussiz) 2–3 xonali bo‘lmagan sonlarni qo‘shish', 'Flesh-kartalarni tez o‘qish va ko‘rib eslab qolish']
    },
    lesson: [
      { step: 'Barmoq gimnastikasi', min: '3 daq', what: 'Barmoqlarni qizdirish, «salom, barmoqlar» o‘yini.' },
      { step: 'Takrorlash', min: '5 daq', what: 'O‘tgan darsdagi sonlarni abakusda qo‘yib ko‘rsatish.' },
      { step: 'Yangi qoida', min: '7 daq', what: 'Tarbiyachi katta abakusda ko‘rsatadi, bolalar birga takrorlaydi.' },
      { step: 'Mashq va o‘yin', min: '7 daq', what: 'Diktant: tarbiyachi aytadi, bolalar abakusda hisoblaydi. Flesh-kartalar.' },
      { step: 'Xayolda hisob', min: '3 daq', what: 'Ko‘zni yumib, abakusni tasavvur qilib hisoblash. Maqtov va yulduzcha.' }
    ],
    plan: plan([
      ['Abakus bilan tanishuv', 'Abakus qismlari: ramka, yuqori va pastki toshlar', 'To‘g‘ri o‘tirish, abakusni ushlash', 'Bosh barmoq va ko‘rsatkich barmoq qoidasi', '«0» ni qo‘yish, abakusni tozalash'],
      ['1 dan 4 gacha', '1 va 2 sonlari', '3 va 4 sonlari', '1–4 oralig‘ida qo‘shish', '1–4 oralig‘ida ayirish'],
      ['5 soni va 5–9', 'Yuqori tosh: 5', '6 va 7 sonlari', '8 va 9 sonlari', 'Oddiy qo‘shish va ayirish 1–9'],
      ['Kichik do‘stlar: qo‘shish', '+4 = +5 −1', '+3 va +2 (5 orqali)', '+1 (5 orqali)', 'Aralash misollar, diktant'],
      ['Kichik do‘stlar: ayirish', '−4 = −5 +1', '−3 va −2 (5 orqali)', '−1 (5 orqali)', 'Aralash qo‘shish-ayirish'],
      ['O‘nliklar', '10–90 ni qo‘yish', '2 xonali sonlarni o‘qish', 'O‘nliklarni qo‘shish', '2 xonali oddiy misollar'],
      ['Katta do‘stlar: qo‘shish', '+9 = +10 −1, +8 = +10 −2', '+7, +6, +5 (10 orqali)', '+4 dan +1 gacha (10 orqali)', 'Aralash misollar'],
      ['Katta do‘stlar: ayirish', '−9 = −10 +1', '−8 dan −5 gacha', '−4 dan −1 gacha', 'Aralash misollar'],
      ['Xayoliy hisob va bayram', 'Ko‘z yumib 1 xonali hisob', 'Flesh-kartalar musobaqasi', 'Ota-onalar uchun ochiq dars', 'Yil yakuni: sertifikat va yulduzlar']
    ]),
    home: ['Har kuni 5 daqiqa: bola abakusda 3 ta sonni qo‘yib ko‘rsatsin', 'Uydagi narsalarni sanang: qoshiq, olma, zinapoya', 'Ilovadagi «Abakus» mashqini birga o‘ynang', 'Bola xato qilsa, tuzatmang, «yana sanaymizmi?» deb so‘rang'],
    tools: ['Har bir bolaga 13 qatorli kichik abakus', 'Tarbiyachi uchun katta demonstratsion abakus', 'Flesh-kartalar 0–99', 'Ish daftari va qalam']
  },
  {
    id: 'logo', title: 'Logopediya', short: 'Nutq', art: 'speech', color: '#E8174A', tint: '#FCE4EE', practice: 'artic',
    about: 'Bolaning tovushlarni to‘g‘ri aytishi, nafas olishi va ravon gapirishi ustida ishlaymiz. Artikulyatsion gimnastika, nafas mashqlari, tez aytishlar va hikoya tuzish orqali nutqni boyitamiz.',
    perWeek: 'Guruhda haftada 2 marta, kerak bo‘lsa yakka tartibda', length: 'Guruh 15–20 daqiqa, yakka 15 daqiqa',
    goals: {
      kichik: ['Lab va til uchun 8–10 ta mashqni bajarish', 'Sokin, uzun nafas chiqarish (shamcha, kapalak)', 'Unli tovushlarni aniq aytish', 'Oddiy 3–4 so‘zli gap tuzish'],
      katta: ['S, Z, Sh, J, Ch, L, R tovushlarini to‘g‘ri aytish', 'So‘zdagi tovushni topish (boshida, o‘rtasida, oxirida)', 'Rasm bo‘yicha 5–6 gapli hikoya tuzish', 'Tez aytishlarni aniq va tez aytish']
    },
    lesson: [
      { step: 'Salomlashish', min: '2 daq', what: 'Ko‘zguga qarab jilmayish, «salom» o‘yini.' },
      { step: 'Nafas mashqi', min: '3 daq', what: 'Paxtani puflash, shamchani o‘chirish, sharni shishirish.' },
      { step: 'Artikulyatsion gimnastika', min: '5 daq', what: 'Ko‘zgu oldida 5–6 ta mashq: «Kurakcha», «Soat», «Ot», «Mazali murabbo».' },
      { step: 'Tovush ustida ish', min: '6 daq', what: 'Tovushni alohida, bo‘g‘inda, so‘zda, gapda aytish. Tez aytish.' },
      { step: 'O‘yin va hikoya', min: '4 daq', what: 'Rasm bo‘yicha so‘z topish yoki kichik hikoya. Maqtov.' }
    ],
    plan: plan([
      ['Nutqni tekshirish va tanishuv', 'Har bir bolani tinglab ko‘rish', 'Ko‘zgu bilan tanishuv', 'Lab mashqlari: «Tabassum», «Naycha»', 'Nafas: «Kapalakni uchir»'],
      ['Til mashqlari', '«Kurakcha» va «Igna»', '«Soat» va «Belanchak»', '«Ot» va «Zamburug‘»', '«Mazali murabbo», takrorlash'],
      ['Unli tovushlar va eshitish', 'A, O, U tovushlari', 'I, E, O‘ tovushlari', 'Tovushni eshitib qarsak chalish', 'Shovqinli tovushlarni ajratish'],
      ['S va Z tovushlari', 'S: «Nasos» o‘yini', 'S bo‘g‘in va so‘zlarda', 'Z: «Chivin» o‘yini', 'S va Z ni farqlash'],
      ['Sh va J tovushlari', 'Sh: «Ilon» o‘yini', 'Sh so‘zlarda, tez aytish', 'J: «Qo‘ng‘iz» o‘yini', 'S va Sh ni farqlash'],
      ['Ch va L tovushlari', 'Ch: «Poyezd» o‘yini', 'Ch so‘zlarda', 'L: «Kema», «Indyuk»', 'L so‘z va gaplarda'],
      ['R tovushi', '«Baraban» va «Motor» mashqi', 'R bo‘g‘inlarda', 'R so‘zlarda', 'R va L ni farqlash'],
      ['So‘z va gap', 'So‘zni bo‘g‘inlarga bo‘lish', 'Birlik va ko‘plik', 'Sifat qo‘shib gap tuzish', 'Predlog va ko‘makchilar'],
      ['Bog‘langan nutq', 'Rasm bo‘yicha hikoya', 'Ertakni qayta hikoya qilish', 'She’r yodlash bayrami', 'Yakuniy tekshiruv va tavsiyalar']
    ]),
    home: ['Har kuni ertalab ko‘zgu oldida 5 daqiqa gimnastika (ilovadagi «Til mashqlari»)', 'Bolani shoshiltirmang, gapini oxirigacha tinglang', 'Xato aytsa, to‘g‘risini o‘zingiz chiroyli qilib qaytaring', 'Kechqurun ertak o‘qib, «keyin nima bo‘ldi?» deb so‘rang'],
    tools: ['Har bir bolaga ko‘zgu', 'Paxta, shamcha, sharlar, pufak', 'Tovush rasmlari kartalari', 'Logoped daftari (har bola uchun)']
  },
  {
    id: 'chess', title: 'Shaxmat', short: 'Shaxmat', art: 'chess', color: '#2B2233', tint: '#EEE6FD', practice: 'chess',
    about: 'Shaxmat taxtasi, donalar va ularning yurishini ertak va o‘yinlar orqali o‘rganamiz. Shaxmat mantiq, sabr va oldindan o‘ylashni o‘rgatadi.',
    perWeek: 'Haftada 2 marta', length: 'Kichik guruh 15–20 daqiqa, katta guruh 25–30 daqiqa',
    goals: {
      kichik: ['Oq va qora maydonlarni, gorizontal va vertikalni bilish', 'Har bir donaning nomi va qayerda turishini bilish', 'Piyoda, ruh va filning yurishi', 'Navbat bilan o‘ynash, yutqazishni qabul qilish'],
      katta: ['Hamma donalarning yurishi va urishi', 'Shoh, kish va mat tushunchasi', 'Oddiy matlar: 1 yurishda mat', 'To‘liq partiyani qoidaga ko‘ra o‘ynash']
    },
    lesson: [
      { step: 'Shaxmat ertagi', min: '4 daq', what: 'Yangi dona haqida qisqa ertak, rasmini ko‘rsatish.' },
      { step: 'Ko‘rsatish', min: '6 daq', what: 'Katta devor taxtasida donaning yurishi.' },
      { step: 'Didaktik o‘yin', min: '8 daq', what: '«Qopchada nima bor?», «Kim tezroq yetadi», «Bitta dona bilan urish».' },
      { step: 'Juftlikda o‘yin', min: '8 daq', what: 'Faqat o‘rganilgan donalar bilan mini-o‘yin.' },
      { step: 'Yakun', min: '2 daq', what: 'Bugun nimani o‘rgandik? Donani taxtaga qaytarish.' }
    ],
    plan: plan([
      ['Shaxmat mamlakati', 'Taxta: oq va qora katakchalar', 'Gorizontal, vertikal, diagonal', 'Markaz va burchak', 'Donalar bilan tanishuv'],
      ['Piyoda', 'Piyoda qanday yuradi', 'Piyoda qanday uradi', '«Piyodalar urushi» o‘yini', 'Piyoda malika bo‘ladi'],
      ['Ruh va fil', 'Ruhning yurishi', '«Ruh labirinti» o‘yini', 'Filning yurishi', 'Oq va qora fil'],
      ['Farzin va ot', 'Farzin: eng kuchli dona', 'Otning yurishi: «G» harfi', '«Ot sakrashi» o‘yini', 'Ot va piyodalar'],
      ['Shoh', 'Shohning yurishi', 'Shohni himoya qilish', 'Shoh piyodalarga qarshi', 'Takrorlash o‘yinlari'],
      ['Kish va mat', 'Kish deganda nima', 'Kishdan qochishning 3 yo‘li', 'Mat va pat', 'Bir yurishda mat'],
      ['Partiya boshlanishi', 'Donalarni joyiga qo‘yish', 'Markazni egallash', 'Rokirovka', 'Birinchi to‘liq partiya'],
      ['Oddiy matlar', 'Ikki ruh bilan mat', 'Farzin va shoh bilan mat', 'Ruh va shoh bilan mat', 'Mat masalalari'],
      ['Turnir', 'Guruh ichida mini-turnir', 'Ota-ona bilan o‘yin kuni', 'Yutuq va mag‘lubiyatni qabul qilish', 'Yil yakuni: diplom']
    ]),
    home: ['Uyda shaxmat taxtasi bo‘lsa, kuniga bitta dona yurishini birga takrorlang', 'Ilovadagi «Donalar yurishi» mashqini o‘ynang', 'Bola yutqazsa, «yaxshi o‘ynading, yana o‘ynaymiz» deb qo‘llab-quvvatlang', 'Partiyani 10 daqiqadan uzun qilmang'],
    tools: ['Devor uchun katta magnit taxta', 'Har juftlikka shaxmat to‘plami', 'Polga yoziladigan katta taxta (harakatli o‘yin uchun)', 'Shaxmat ertaklari kartalari']
  },
  {
    id: 'karate', title: 'Karate', short: 'Karate', art: 'karate', color: '#22B573', tint: '#E3F6EC', practice: 'karate',
    about: 'Karate darsida bola tanasini boshqarishni, intizomni va hurmatni o‘rganadi. Mashqlar o‘yin tarzida, xavfsiz va urishsiz (kontaktsiz) o‘tadi.',
    perWeek: 'Haftada 2 marta', length: 'Kichik guruh 20 daqiqa, katta guruh 30 daqiqa',
    goals: {
      kichik: ['Ta’zim (rei) qilish va murabbiyni tinglash', 'Asosiy turishlar: hachiji-dachi, zenkutsu-dachi', 'Muvozanat: bir oyoqda 5 soniya turish', 'Qo‘l mushti va oddiy zarba (choku-zuki) havoda'],
      katta: ['Oi-zuki, age-uke, gedan-barai, mae-geri', 'Sanashni yapon tilida 1–10', 'Taikyoku shodan katasining boshlanishi', 'Juftlikda xavfsiz mashq va qoidalar']
    },
    lesson: [
      { step: 'Ta’zim va saflanish', min: '2 daq', what: 'Saf, ta’zim, «Osu!» bilan salomlashish.' },
      { step: 'Qizish', min: '6 daq', what: 'Yugurish, bo‘g‘inlarni aylantirish, hayvon yurishlari.' },
      { step: 'Texnika', min: '10 daq', what: 'Turish, zarba yoki blok: murabbiy sanaydi, bolalar takrorlaydi.' },
      { step: 'Harakatli o‘yin', min: '7 daq', what: '«Svetofor», «Samuray ko‘prigi», muvozanat o‘yinlari.' },
      { step: 'Tinchlanish va ta’zim', min: '3 daq', what: 'Nafas mashqi, o‘tirib dam olish, ta’zim.' }
    ],
    plan: plan([
      ['Dojo qoidalari', 'Ta’zim va «Osu!»', 'Saflanish, tinglash qoidasi', 'Xavfsizlik: hech kimni urmaymiz', 'Qizish o‘yinlari'],
      ['Turishlar', 'Hachiji-dachi (tabiiy turish)', 'Zenkutsu-dachi (oldinga turish)', 'Kiba-dachi (chavandoz turishi)', 'Turishlar o‘yini'],
      ['Qo‘l zarbalari', 'Musht yasash', 'Choku-zuki (joyida zarba)', 'Oi-zuki (qadam bilan)', 'Zarba va nafas'],
      ['Bloklar', 'Gedan-barai (pastki blok)', 'Age-uke (yuqori blok)', 'Soto-uke (o‘rta blok)', 'Bloklar ketma-ketligi'],
      ['Oyoq zarbalari', 'Muvozanat mashqlari', 'Mae-geri (oldinga tepish) havoda', 'Mae-geri yostiqqa', 'Qo‘l va oyoq birga'],
      ['Sanash va ritm', 'Yaponcha sanash 1–5', 'Yaponcha sanash 6–10', 'Ritm bilan zarba', 'Kombinatsiyalar'],
      ['Kata', 'Kata nima', 'Taikyoku shodan: 1-qism', 'Taikyoku shodan: 2-qism', 'Katani birga bajarish'],
      ['Chaqqonlik', 'Arqondan sakrash', 'Konuslar orasidan yugurish', 'Juftlikda xavfsiz mashq', 'Reaksiya o‘yinlari'],
      ['Namoyish', 'Takrorlash', 'Ota-onalar uchun chiqish', 'Kamar bayrami (ichki)', 'Yil yakuni']
    ]),
    home: ['Ertalab birga 5 daqiqa qizish (ilovadagi «Karate qizishi»)', 'Bola bir oyoqda turishni sanab o‘ynasin', 'Karateni faqat zalda va himoya uchun ishlatishni eslating', 'Kiyim: kimono yoki qulay sport kiyimi, yalangoyoq'],
    tools: ['Tatami yoki yumshoq gilam', 'Yumshoq lapalar va yostiqlar', 'Konuslar, arqon', 'Kimono (ixtiyoriy)']
  },
  {
    id: 'psy', title: 'Psixologik mashg‘ulotlar', short: 'Psixolog', art: 'heart', color: '#8B5CF6', tint: '#EEE6FD', practice: 'emotions',
    about: 'Bola o‘z tuyg‘ularini tanishni, ularni so‘z bilan aytishni, do‘stlashishni va qiyin vaziyatda tinchlanishni o‘rganadi. Mashg‘ulotlar o‘yin, ertak va rasm orqali o‘tadi.',
    perWeek: 'Haftada 1 marta', length: 'Kichik guruh 15–20 daqiqa, katta guruh 25 daqiqa',
    goals: {
      kichik: ['Quvonch, xafalik, jahl, qo‘rquvni yuzdan tanish', 'Ismini va guruhdoshlarini bilish', 'Navbat kutish, o‘yinchoqni bo‘lishish', 'Nafas bilan tinchlanish (shar nafasi)'],
      katta: ['Tuyg‘ularini so‘z bilan aytish: «Men xafa bo‘ldim, chunki…»', 'Nizoni so‘z bilan hal qilish', 'Diqqat va xotira o‘yinlari', 'Maktabga tayyorlik: qoidaga amal qilish, mustaqillik']
    },
    lesson: [
      { step: 'Salomlashish doirasi', min: '3 daq', what: 'Doira bo‘lib o‘tirish, «bugun kayfiyatim…» kartasi.' },
      { step: 'Isinish o‘yini', min: '4 daq', what: '«Ko‘zgu», «Sehrli to‘p», «Qarsak zanjiri».' },
      { step: 'Asosiy mavzu', min: '8 daq', what: 'Ertak, rasm yoki rolli o‘yin orqali mavzu.' },
      { step: 'Ijod', min: '5 daq', what: 'Kayfiyatni chizish, plastilin, birga kollaj.' },
      { step: 'Xayrlashuv', min: '2 daq', what: 'Shar nafasi, bir-birimizga yaxshi so‘z.' }
    ],
    plan: plan([
      ['Men va guruhim', 'Tanishuv: ismim', 'Mening sevimli narsam', 'Guruh qoidalari', 'Do‘stim bilan o‘yin'],
      ['Quvonch', 'Quvonch qanday ko‘rinadi', 'Meni nima xursand qiladi', 'Boshqani xursand qilish', 'Quvonch rasmi'],
      ['Xafalik', 'Xafalik yuzda', 'Xafa bo‘lsam nima qilaman', 'Do‘stimni yupatish', '«Yomg‘irdan keyin quyosh»'],
      ['Jahl', 'Jahl qanday seziladi', 'Jahlni to‘xtatish: «Toshbaqa» usuli', 'Shar nafasi', 'Kechirim so‘rash'],
      ['Qo‘rquv', 'Nimadan qo‘rqamiz', 'Qo‘rquvni rasmga chizib kulgili qilish', 'Kattalardan yordam so‘rash', 'Jasorat ertagi'],
      ['Do‘stlik', 'Do‘st qanday bo‘ladi', 'Bo‘lishish va navbat', 'Birga qurish o‘yini', 'Nizoni so‘z bilan hal qilish'],
      ['Diqqat va xotira', '«Nima o‘zgardi?»', '«Farqini top»', 'Ketma-ketlikni eslash', '«Quloq, burun, ko‘z» o‘yini'],
      ['Men o‘zimni bilaman', 'Mening tanam: chegaralar', '«Yo‘q» deyish mumkin', 'Men qila olaman', 'Mustaqillik o‘yinlari'],
      ['Maktabga tayyorlik', 'Qoida bo‘yicha o‘yin', 'Topshiriqni tinglab bajarish', 'Kelajakdagi men', 'Yakuniy kuzatuv va tavsiyalar']
    ]),
    home: ['Kechqurun so‘rang: «Bugun seni nima xursand qildi?»', 'Bola jahli chiqsa, birga «shar nafasi»ni qiling', 'Tuyg‘ularini nomlang: «Ko‘ryapman, sen xafa bo‘lding»', 'Ilovadagi «Tuyg‘ular» o‘yinini birga o‘ynang'],
    tools: ['Tuyg‘ular kartalari va kayfiyat termometri', 'Yumshoq to‘p', 'Qalam, qog‘oz, plastilin', 'Tinch burchak (yostiqlar, kitoblar)']
  },
  {
    id: 'road', title: 'Yo‘l harakati qoidalari', short: 'YHQ', art: 'traffic', color: '#3B82F6', tint: '#E5F1FF', practice: 'traffic',
    about: 'Bola ko‘chada xavfsiz yurishni, svetofor va piyodalar o‘tish joyini, transportda o‘zini tutishni o‘yin orqali o‘rganadi. Har bir mavzu maketda va hovlidagi «yo‘lda» mashq qilinadi.',
    perWeek: 'Haftada 1 marta', length: 'Kichik guruh 15 daqiqa, katta guruh 25 daqiqa',
    goals: {
      kichik: ['Svetofor ranglarini va ma’nosini bilish', 'Yo‘lni faqat katta odamning qo‘lini ushlab kesib o‘tish', 'Yo‘lak va qatnov qismini farqlash', 'Transport turlarini nomlash'],
      katta: ['Piyodalar o‘tish joyi, yer osti o‘tish yo‘li', '8–10 ta asosiy belgini tanish', 'Avtobus va mashinada xavfsizlik (kamar, bolalar o‘rindig‘i)', 'Velosiped va samokatda xavfsizlik, yorug‘lik qaytargich']
    },
    lesson: [
      { step: 'Sirli mehmon', min: '3 daq', what: 'Svetoforcha yoki Inspektor qo‘g‘irchog‘i keladi.' },
      { step: 'Suhbat', min: '5 daq', what: 'Rasm yoki maket bo‘yicha savol-javob.' },
      { step: 'Amaliy mashq', min: '8 daq', what: 'Poldagi «zebra»da o‘tish, belgilar bilan o‘yin.' },
      { step: 'Harakatli o‘yin', min: '6 daq', what: '«Svetofor», «Shofyorlar», «Rangli mashinalar».' },
      { step: 'Mustahkamlash', min: '3 daq', what: 'Bir qoidani birga aytamiz, rasm bo‘yash.' }
    ],
    plan: plan([
      ['Ko‘cha va yo‘l', 'Ko‘cha nima, kim yuradi', 'Yo‘lak va qatnov qismi', 'Kattalar qo‘lini ushlab yuramiz', 'Hovlidagi yo‘lda sayr'],
      ['Svetofor', 'Qizil: to‘xta', 'Sariq: tayyorlan', 'Yashil: atrofga qarab o‘t', 'Piyoda svetofori'],
      ['O‘tish joyi', '«Zebra» chizig‘i', 'Chapga, o‘ngga, yana chapga qarash', 'Yer osti o‘tish yo‘li', 'Yugurmasdan o‘tish'],
      ['Transport', 'Yengil mashina, avtobus, tramvay', 'Maxsus mashinalar: 101, 102, 103', 'Bekatda kutish qoidasi', 'Transportdan tushish'],
      ['Qishda yo‘l', 'Sirpanchiq yo‘l', 'Qor uyumlari orqasidan chiqmaslik', 'Chana bilan yo‘lga chiqmaslik', 'Qorong‘ida yorug‘lik qaytargich'],
      ['Yo‘l belgilari 1', 'Piyodalar o‘tish joyi belgisi', '«Ehtiyot bo‘ling, bolalar»', 'Avtobus bekati belgisi', 'Belgilar loto o‘yini'],
      ['Yo‘l belgilari 2', '«Piyoda yurishi taqiqlangan»', '«Velosiped yo‘lkasi»', '«Shifoxona», «Yo‘l ishlari»', 'Belgilarni maketga qo‘yish'],
      ['Yo‘lovchi', 'Xavfsizlik kamari, bolalar o‘rindig‘i', 'Avtobusda o‘zini tutish', 'Haydovchini chalg‘itmaslik', 'Rolli o‘yin: avtobus'],
      ['Velosiped va yoz', 'Velosiped va samokat qoidalari', 'Dubulg‘a va himoya', 'Hovlida o‘ynash joyi', 'Yakuniy viktorina va guvohnoma']
    ]),
    home: ['Har safar yo‘l kesib o‘tganda svetoforni bola o‘zi aytsin', 'Bolani hech qachon yo‘lga yolg‘iz chiqarmang', 'Mashinada har doim bolalar o‘rindig‘i va kamar', 'Ilovadagi «Svetofor» o‘yinini birga o‘ynang'],
    tools: ['Polga yoziladigan yo‘l va «zebra»', 'Svetofor maketi, belgilar to‘plami', 'O‘yinchoq mashinalar', 'Inspektor kiyimi va jezl']
  },
  {
    id: 'ru', title: 'Rus tili', short: 'Rus tili', art: 'speech', color: '#E8174A', tint: '#FFEFE2', practice: 'words-ru',
    about: 'Rus tilini qo‘shiq, o‘yin va rasm orqali eshitib, gapirib o‘rganamiz. Maqsad: kundalik so‘zlarni tushunish va oddiy gaplarni aytish. Yozish va o‘qish bu yoshda shart emas.',
    perWeek: 'Haftada 2 marta', length: 'Kichik guruh 15 daqiqa, katta guruh 20–25 daqiqa',
    goals: {
      kichik: ['Salomlashish va xayrlashish: «Привет», «Пока»', '30–40 ta oddiy so‘zni tushunish', 'Ranglar va 1–5 gacha sanash', '2–3 ta qo‘shiq va she’rcha'],
      katta: ['100 ga yaqin so‘z (oila, hayvonlar, ovqat, kiyim)', '«Это…», «У меня есть…», «Я люблю…» gaplari', '1–10 gacha sanash', 'Oddiy savolga javob berish: «Как тебя зовут?»']
    },
    lesson: [
      { step: 'Salom qo‘shig‘i', min: '3 daq', what: '«Здравствуйте» qo‘shig‘i, doirada salomlashish.' },
      { step: 'Takrorlash', min: '4 daq', what: 'O‘tgan so‘zlar: rasm ko‘rsatish, «Что это?»' },
      { step: 'Yangi so‘zlar', min: '6 daq', what: '4–6 ta yangi so‘z: rasm, predmet, harakat bilan.' },
      { step: 'O‘yin', min: '6 daq', what: '«Чего не стало?», «Сумка-сюрприз», «Покажи…».' },
      { step: 'Qo‘shiq va xayrlashuv', min: '3 daq', what: 'Mavzuga oid qo‘shiq, «До свидания!».' }
    ],
    plan: plan([
      ['Знакомство', 'Привет! Пока!', 'Меня зовут…', 'Как дела? Хорошо!', 'Qo‘shiq: «Здравствуйте»'],
      ['Цвета', 'Красный, жёлтый', 'Синий, зелёный', 'Белый, чёрный', '«Какого цвета?» o‘yini'],
      ['Счёт', 'Один, два, три', 'Четыре, пять', 'Шесть – десять', 'Sanash o‘yinlari'],
      ['Семья', 'Мама, папа', 'Бабушка, дедушка', 'Брат, сестра', '«Это моя семья»'],
      ['Игрушки', 'Мяч, кукла, машинка', 'Мишка, кубики', '«У меня есть…»', 'Do‘kon o‘yini'],
      ['Животные', 'Кошка, собака', 'Корова, лошадь', 'Лиса, волк, медведь', 'Ovozlar o‘yini'],
      ['Еда', 'Хлеб, молоко', 'Яблоко, банан', '«Я люблю…»', 'Oshxona o‘yini'],
      ['Одежда и тело', 'Шапка, куртка', 'Голова, руки, ноги', '«Покажи нос!»', 'Kiyinish o‘yini'],
      ['Повторение', 'Времена года', 'Sevimli o‘yinlar', 'Ota-onalar uchun konsert', 'Yil yakuni']
    ]),
    home: ['Kuniga 5 ta so‘zni ilovadagi kartalarda tinglang va takrorlang', 'Ruscha multfilmni birga ko‘rib, 2–3 so‘zni so‘rang', 'Bola aralashtirib gapirsa, tuzatmang, to‘g‘risini o‘zingiz ayting', 'Ruscha qo‘shiqlarni mashinada qo‘ying'],
    tools: ['Rasm kartalari', 'Qo‘g‘irchoq «Маша»', 'Audio qo‘shiqlar', 'Predmetlar qutisi']
  },
  {
    id: 'en', title: 'Ingliz tili', short: 'Ingliz tili', art: 'globe', color: '#3B82F6', tint: '#E5F1FF', practice: 'words-en',
    about: 'Ingliz tilini qo‘shiq, harakat (TPR), o‘yin va rasm orqali o‘rganamiz. Bola so‘zni eshitadi, harakat bilan ko‘rsatadi, keyin o‘zi aytadi.',
    perWeek: 'Haftada 2 marta', length: 'Kichik guruh 15 daqiqa, katta guruh 20–25 daqiqa',
    goals: {
      kichik: ['Hello, Goodbye, Thank you', '30–40 ta oddiy so‘zni tushunish', 'Ranglar va 1–5 gacha sanash', '3–4 ta harakatli qo‘shiq'],
      katta: ['100 ga yaqin so‘z', '«This is…», «I have…», «I like…» gaplari', '1–10 gacha sanash, alifbo qo‘shig‘i', '«What is your name?», «How old are you?» savollariga javob']
    },
    lesson: [
      { step: 'Hello song', min: '3 daq', what: 'Salomlashish qo‘shig‘i va harakatlar.' },
      { step: 'Review', min: '4 daq', what: 'O‘tgan so‘zlar: «What is it?», «Show me…».' },
      { step: 'New words', min: '6 daq', what: '4–6 so‘z: rasm, predmet, harakat bilan.' },
      { step: 'Game', min: '6 daq', what: '«Simon says», «What’s missing?», «Magic bag».' },
      { step: 'Song and goodbye', min: '3 daq', what: 'Mavzu qo‘shig‘i, «Goodbye!».' }
    ],
    plan: plan([
      ['Hello!', 'Hello, Goodbye', 'My name is…', 'Stand up, sit down', 'Hello song'],
      ['Colors', 'Red, yellow, blue', 'Green, orange, pink', 'Black, white', '«What colour is it?»'],
      ['Numbers', 'One, two, three', 'Four, five', 'Six to ten', '«How many?» o‘yini'],
      ['My family', 'Mum, dad', 'Grandma, grandpa', 'Brother, sister', '«This is my mum»'],
      ['Toys', 'Ball, doll, car', 'Teddy, blocks', '«I have a…»', 'Toy shop o‘yini'],
      ['Animals', 'Cat, dog', 'Cow, horse, sheep', 'Lion, monkey, elephant', 'Animal sounds'],
      ['Food', 'Apple, banana', 'Bread, milk', '«I like…»', 'Picnic o‘yini'],
      ['My body', 'Head, shoulders, knees', 'Eyes, ears, mouth, nose', 'Hands, feet', '«Head, shoulders» qo‘shig‘i'],
      ['Review', 'Weather and seasons', 'ABC song', 'Show for parents', 'Goodbye party']
    ]),
    home: ['Kuniga 5 ta so‘zni ilovadagi kartalarda tinglang', 'Reels’dagi inglizcha qo‘shiqlarni birga kuylang', 'Uydagi narsalarni inglizcha nomlab o‘ynang: «Where is the ball?»', 'Bolani tarjima qilishga majburlamang, harakat bilan ko‘rsatsin'],
    tools: ['Flashcards', 'Qo‘g‘irchoq «Teddy»', 'Audio qo‘shiqlar', 'Magic bag (predmetlar qopchasi)']
  }
];

/* So‘z kartalari (rus va ingliz) */
export const words: { art: string; uz: string; ru: string; en: string; theme: string }[] = [
  { art: 'cat', uz: 'mushuk', ru: 'кошка', en: 'cat', theme: 'Hayvonlar' },
  { art: 'dog', uz: 'it', ru: 'собака', en: 'dog', theme: 'Hayvonlar' },
  { art: 'horse', uz: 'ot', ru: 'лошадь', en: 'horse', theme: 'Hayvonlar' },
  { art: 'fox', uz: 'tulki', ru: 'лиса', en: 'fox', theme: 'Hayvonlar' },
  { art: 'bear', uz: 'ayiq', ru: 'медведь', en: 'bear', theme: 'Hayvonlar' },
  { art: 'rabbit', uz: 'quyon', ru: 'заяц', en: 'rabbit', theme: 'Hayvonlar' },
  { art: 'fish', uz: 'baliq', ru: 'рыба', en: 'fish', theme: 'Hayvonlar' },
  { art: 'elephant', uz: 'fil', ru: 'слон', en: 'elephant', theme: 'Hayvonlar' },
  { art: 'apple', uz: 'olma', ru: 'яблоко', en: 'apple', theme: 'Ovqat' },
  { art: 'bread', uz: 'non', ru: 'хлеб', en: 'bread', theme: 'Ovqat' },
  { art: 'egg', uz: 'tuxum', ru: 'яйцо', en: 'egg', theme: 'Ovqat' },
  { art: 'cheese', uz: 'pishloq', ru: 'сыр', en: 'cheese', theme: 'Ovqat' },
  { art: 'watermelon', uz: 'tarvuz', ru: 'арбуз', en: 'watermelon', theme: 'Ovqat' },
  { art: 'grapes', uz: 'uzum', ru: 'виноград', en: 'grapes', theme: 'Ovqat' },
  { art: 'ball', uz: 'koptok', ru: 'мяч', en: 'ball', theme: 'O‘yinchoqlar' },
  { art: 'car', uz: 'mashina', ru: 'машина', en: 'car', theme: 'O‘yinchoqlar' },
  { art: 'teddy', uz: 'ayiqcha', ru: 'мишка', en: 'teddy bear', theme: 'O‘yinchoqlar' },
  { art: 'blocks', uz: 'kubiklar', ru: 'кубики', en: 'blocks', theme: 'O‘yinchoqlar' },
  { art: 'hat', uz: 'shapka', ru: 'шапка', en: 'hat', theme: 'Kiyim' },
  { art: 'shoe', uz: 'tufli', ru: 'ботинок', en: 'shoe', theme: 'Kiyim' },
  { art: 'gloves', uz: 'qo‘lqop', ru: 'перчатки', en: 'gloves', theme: 'Kiyim' },
  { art: 'scarf', uz: 'sharf', ru: 'шарф', en: 'scarf', theme: 'Kiyim' },
  { art: 'sun', uz: 'quyosh', ru: 'солнце', en: 'sun', theme: 'Tabiat' },
  { art: 'moon', uz: 'oy', ru: 'луна', en: 'moon', theme: 'Tabiat' },
  { art: 'tree', uz: 'daraxt', ru: 'дерево', en: 'tree', theme: 'Tabiat' },
  { art: 'flower', uz: 'gul', ru: 'цветок', en: 'flower', theme: 'Tabiat' },
  { art: 'house', uz: 'uy', ru: 'дом', en: 'house', theme: 'Tabiat' },
  { art: 'grandma', uz: 'buvi', ru: 'бабушка', en: 'grandma', theme: 'Oila' },
  { art: 'grandpa', uz: 'bobo', ru: 'дедушка', en: 'grandpa', theme: 'Oila' },
  { art: 'girl', uz: 'qizcha', ru: 'девочка', en: 'girl', theme: 'Oila' },
  { art: 'boy', uz: 'o‘g‘il bola', ru: 'мальчик', en: 'boy', theme: 'Oila' }
];

export const colorsWords = [
  { hex: '#E8174A', uz: 'qizil', ru: 'красный', en: 'red' }, { hex: '#F5B400', uz: 'sariq', ru: 'жёлтый', en: 'yellow' },
  { hex: '#3B82F6', uz: 'ko‘k', ru: 'синий', en: 'blue' }, { hex: '#22B573', uz: 'yashil', ru: 'зелёный', en: 'green' },
  { hex: '#FF8A1F', uz: 'to‘q sariq', ru: 'оранжевый', en: 'orange' }, { hex: '#F472B6', uz: 'pushti', ru: 'розовый', en: 'pink' }
];

/* Artikulyatsion gimnastika */
export const artic = [
  { name: 'Tabassum', art: 'smile', how: 'Lablarni keng jilmaytiring, tishlar ko‘rinsin. 5 gacha sanab turing.' },
  { name: 'Naycha', art: 'love', how: 'Lablarni oldinga cho‘zib naycha qiling. 5 gacha sanang.' },
  { name: 'Kurakcha', art: 'tongue', how: 'Keng tilni pastki labga qo‘ying, tinch ushlang. 5 gacha sanang.' },
  { name: 'Igna', art: 'tongue', how: 'Tilni ingichka qilib oldinga cho‘zing. 5 gacha sanang.' },
  { name: 'Soat', art: 'alarm', how: 'Og‘izni ochib, til uchini o‘ngga-chapga, soat mili kabi harakatlantiring. 10 marta.' },
  { name: 'Belanchak', art: 'pinwheel', how: 'Til uchini yuqori tishlarga, keyin pastki tishlarga tegizing. 10 marta.' },
  { name: 'Ot', art: 'horse', how: 'Til bilan tanglayni «taq-taq» qilib urib, ot tuyog‘i ovozini chiqaring. 10 marta.' },
  { name: 'Mazali murabbo', art: 'jar', how: 'Keng til bilan yuqori labni yuqoridan pastga yalang, xuddi murabbo yegandek. 5 marta.' },
  { name: 'Zamburug‘', art: 'mushroom', how: 'Tilni tanglayga yopishtirib, og‘izni keng oching. 5 gacha sanang.' },
  { name: 'Shamcha', art: 'wind', how: 'Burundan nafas oling, og‘izdan sekin va uzun puflang, xuddi shamni o‘chirgandek.' }
];

/* Karate qizishi */
export const karateMoves = [
  { name: 'Ta’zim (rei)', art: 'karate', secs: 5, how: 'Oyoqlar birga, qo‘llar yonda. Biroz egilib «Osu!» deymiz.' },
  { name: 'Joyida yugurish', art: 'shoe', secs: 20, how: 'Tizzalarni baland ko‘tarib joyida yuguramiz.' },
  { name: 'Bosh aylantirish', art: 'smile', secs: 10, how: 'Boshni sekin o‘ngga, keyin chapga buramiz.' },
  { name: 'Qo‘l tegirmoni', art: 'pinwheel', secs: 15, how: 'Qo‘llarni yon tomonga cho‘zib, aylantiramiz.' },
  { name: 'Laylak', art: 'bird', secs: 10, how: 'Bir oyoqda turamiz, qo‘llar yonda. Keyin boshqa oyoq.' },
  { name: 'Zenkutsu-dachi', art: 'muscle', secs: 15, how: 'Bir oyoq oldinda bukilgan, orqadagisi to‘g‘ri. Qaddi rost.' },
  { name: 'Choku-zuki', art: 'hand', secs: 20, how: 'Musht qilib, navbatma-navbat oldinga zarba beramiz (havoga). «Ichi, ni, san…» deb sanaymiz.' },
  { name: 'Mae-geri', art: 'shoe', secs: 20, how: 'Tizzani ko‘tarib, oyoqni oldinga sekin tepamiz va qaytaramiz.' },
  { name: 'Shar nafasi', art: 'balloon', secs: 15, how: 'Burundan nafas olib qorinni shishiramiz, og‘izdan sekin chiqaramiz.' },
  { name: 'Ta’zim (rei)', art: 'karate', secs: 5, how: 'Saflanamiz va «Osu!» deb ta’zim qilamiz. Barakalla!' }
];
export const japaneseCount = ['ichi', 'ni', 'san', 'shi', 'go', 'roku', 'shichi', 'hachi', 'ku', 'ju'];

/* Tuyg‘ular */
export const emotions = [
  { key: 'smile', uz: 'Xursand', tip: 'Quvonchingni boshqalar bilan bo‘lish!' },
  { key: 'sad', uz: 'Xafa', tip: 'Oyijon yoki ustozingga ayt. Quchoqlash yordam beradi.' },
  { key: 'angry', uz: 'Jahli chiqqan', tip: '«Shar nafasi»ni qil: 3 marta chuqur nafas.' },
  { key: 'scared', uz: 'Qo‘rqqan', tip: 'Katta odamning qo‘lini ushla, u seni himoya qiladi.' },
  { key: 'surprised', uz: 'Hayron', tip: '«Bu nima ekan?» deb so‘rab ko‘r!' },
  { key: 'sleepy', uz: 'Uyqusi kelgan', tip: 'Dam olish vaqti. Ertak o‘qib, uxlaymiz.' }
];
export const emotionStories = [
  { text: 'Alining tug‘ilgan kunida unga velosiped sovg‘a qilishdi.', a: 'smile' },
  { text: 'Malikaning sharchasi uchib ketdi.', a: 'sad' },
  { text: 'Birov Jasurning qurgan minorasini buzib ketdi.', a: 'angry' },
  { text: 'Kechasi chiroq o‘chib qoldi va qorong‘i bo‘ldi.', a: 'scared' },
  { text: 'Qutini ochsa, ichidan kuchukcha chiqdi!', a: 'surprised' },
  { text: 'Kun bo‘yi o‘ynab, kechqurun ko‘zlari yumilib ketyapti.', a: 'sleepy' },
  { text: 'Do‘sti unga o‘yinchog‘ini bo‘lishdi.', a: 'smile' },
  { text: 'Katta it qattiq vovulladi.', a: 'scared' }
];

/* Yo‘l harakati viktorinasi */
export const roadQuiz = [
  { q: 'Svetoforning qaysi rangida to‘xtaymiz?', opts: ['Qizil', 'Yashil', 'Sariq'], a: 0, art: 'traffic' },
  { q: 'Yo‘lni qayerdan kesib o‘tamiz?', opts: ['Zebra (o‘tish joyi)dan', 'Qayerdan xohlasak', 'Mashinalar orasidan'], a: 0, art: 'crosswalk' },
  { q: 'Yo‘ldan o‘tishdan oldin nima qilamiz?', opts: ['Chapga va o‘ngga qaraymiz', 'Yuguramiz', 'Telefonga qaraymiz'], a: 0, art: 'crosswalk' },
  { q: 'Yo‘lni kim bilan kesib o‘tamiz?', opts: ['Katta odamning qo‘lini ushlab', 'Yolg‘iz', 'Do‘stim bilan yugurib'], a: 0, art: 'grandpa' },
  { q: 'Mashinada nima taqamiz?', opts: ['Xavfsizlik kamari', 'Shapka', 'Hech narsa'], a: 0, art: 'seat' },
  { q: 'Tez yordam mashinasi raqami?', opts: ['103', '101', '102'], a: 0, art: 'ambulance' },
  { q: 'Koptok yo‘lga dumalab ketsa nima qilamiz?', opts: ['Kattalarni chaqiramiz', 'Orqasidan yuguramiz', 'Yo‘lda o‘ynaymiz'], a: 0, art: 'ball' },
  { q: 'Velosipedda nima kiyamiz?', opts: ['Dubulg‘a', 'Shippak', 'Hech narsa'], a: 0, art: 'bike' },
  { q: 'Yashil chiroq yondi. Darhol yuguramizmi?', opts: ['Yo‘q, avval atrofga qaraymiz', 'Ha, yuguramiz', 'Ko‘zni yumib o‘tamiz'], a: 0, art: 'traffic' },
  { q: 'Avtobus kutganda qayerda turamiz?', opts: ['Bekatda, yo‘ldan uzoqroqda', 'Yo‘l chetida', 'Yo‘l o‘rtasida'], a: 0, art: 'bus' }
];
