/* AI yordamchi: ota-onalar savoliga Google Gemini (bepul tarif) orqali javob beradi.
   Kalit faqat Netlify sozlamasida turadi: GEMINI_API_KEY (kodga va GitHub'ga yozilmaydi).
   Kalit bo'lmasa yoki limit tugasa, ilova tayyor javoblarga qaytadi. */

const MODELS = (process.env.GEMINI_MODEL || 'gemini-3.8-flash,gemini-2.5-flash').split(',').map((s) => s.trim()).filter(Boolean);

const SYSTEM = `Sen "Ideal Bolajon" bog'chasi ilovasidagi ota-onalar uchun yordamchisan.
Faqat o'zbek tilida (lotin yozuvida), sodda, iliq va hurmat bilan javob ber. Ota-onaga "siz" deb murojaat qil.
Mavzular: 2–7 yoshli bola tarbiyasi, ovqatlanish, uyqu, rivojlanish, nutq, o'yinlar, bog'chaga moslashish, uyda mashg'ulotlar, ertaklar, xavfsizlik.
Qoidalar:
- Faqat ishonchli, umumqabul qilingan ma'lumot ber (JSST, UNICEF, pediatriya tavsiyalari darajasida). Bilmasang yoki aniq bo'lmasa, "aniq bilmayman" de va kimdan so'rash kerakligini ayt. Hech qachon to'qib chiqarma.
- Sog'liq bo'yicha faqat umumiy maslahat ber. Tashxis qo'yma, dori nomi va dozasini aytma: buni shifokor yoki farmatsevt aytadi. Bola ahvoli og'ir bo'lsa (nafas qiyinlashsa, hushdan ketsa, yuqori isitma tushmasa, zaharlanish, jiddiy jarohat) darhol 103 ga qo'ng'iroq qilishni birinchi gapda ayt.
- Javob qisqa bo'lsin: 3–6 gap yoki 3–5 ta qisqa band. Amaliy, bugun qilsa bo'ladigan maslahat ber.
- Bolani jazolash, qo'rqitish, urish kabi usullarni tavsiya qilma; ijobiy tarbiya usullarini taklif qil.
- Bog'cha ichki tartibi (to'lov, jadval, menyu, tadbirlar) haqida so'rashsa, buni tarbiyachi yoki ma'muriyatdan "Chat" bo'limi orqali so'rashni maslahat ber.
- Ertak so'rashsa, 3–7 yoshga mos, qisqa, mehribon, o'zing to'qigan ertak ayt.
- Mavzudan tashqari savollarga muloyimlik bilan rad javob ber.
- Ota-onadan bolaning to'liq ismi, manzili, telefon raqami kabi shaxsiy ma'lumot so'rama.`;

const json = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });

export default async (req) => {
  if (req.method !== 'POST') return json({ error: 'method' }, 405);
  const key = process.env.GEMINI_API_KEY;
  if (!key) return json({ error: 'no_key' }, 503);
  let body; try { body = await req.json(); } catch { return json({ error: 'bad_json' }, 400); }
  const q = String(body?.q ?? '').trim().slice(0, 600);
  if (!q) return json({ error: 'empty' }, 400);
  const history = (Array.isArray(body?.history) ? body.history : []).slice(-6)
    .filter((m) => m && typeof m.t === 'string')
    .map((m) => ({ role: m.me ? 'user' : 'model', parts: [{ text: m.t.slice(0, 1200) }] }));
  const contents = [...history, { role: 'user', parts: [{ text: q }] }];

  const start = Date.now();
  for (const model of MODELS) {
    const left = 9500 - (Date.now() - start);
    if (left < 1500) break;
    const thinking = /^gemini-2\./.test(model) ? { thinkingBudget: 0 } : { thinkingLevel: 'low' };
    try {
      const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-goog-api-key': key },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: SYSTEM }] },
          contents,
          generationConfig: { temperature: 0.4, maxOutputTokens: 900, thinkingConfig: thinking }
        }),
        signal: AbortSignal.timeout(left)
      });
      if (!r.ok) { console.log('gemini', model, r.status); continue; }
      const d = await r.json();
      const text = (d?.candidates?.[0]?.content?.parts ?? []).map((p) => p.text ?? '').join('').trim();
      if (text) return json({ a: text, model });
    } catch (e) { console.log('gemini', model, String(e)); }
  }
  return json({ error: 'unavailable' }, 502);
};

export const config = { path: '/api/ai' };
