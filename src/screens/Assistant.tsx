'use client';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Emoji3D } from '@/components/Emoji3D';
import { aiAnswers, aiChips, aiFallback } from '@/lib/content';

type Msg = { me: boolean; t: string };

/* Haqiqiy AI manzili (Netlify'da /api/ai). Bo'lmasa yoki javob kelmasa, tayyor javoblar ishlaydi. */
const AI_URL = process.env.NEXT_PUBLIC_AI_URL || '';
const canned = (t: string) => aiAnswers.find((x) => x.k.test(t))?.a ?? aiFallback;
async function askAI(q: string, history: Msg[]): Promise<string | null> {
  if (!AI_URL) return null;
  try {
    const r = await fetch(AI_URL, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ q, history: history.slice(-6) }), signal: AbortSignal.timeout(15000) });
    if (!r.ok) return null;
    const d = await r.json();
    return typeof d?.a === 'string' && d.a.trim() ? d.a.trim() : null;
  } catch { return null; }
}

export function Assistant() {
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [text, setText] = useState('');
  const [typing, setTyping] = useState(false);
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => { end.current?.scrollIntoView({ behavior: 'smooth', block: 'end' }); }, [msgs, typing]);
  const ask = (q: string) => {
    const t = q.trim(); if (!t || typing) return;
    const before = msgs;
    setMsgs((m) => [...m, { me: true, t }]); setText(''); setTyping(true);
    const t0 = Date.now();
    askAI(t, before).then((ai) => {
      const a = ai ?? canned(t);
      setTimeout(() => { setTyping(false); setMsgs((m) => [...m, { me: false, t: a }]); }, Math.max(0, 700 - (Date.now() - t0)));
    });
  };
  return (
    <div className="flex min-h-[100dvh] flex-col pb-[170px] sm:min-h-full">
      <header className="relative overflow-hidden rounded-b-[34px] bg-[linear-gradient(135deg,#E9D9FB,#F9C9E4)] px-5 pb-6 pt-[max(18px,env(safe-area-inset-top))]">
        <div className="absolute -right-8 -top-10 h-40 w-40 rounded-full bg-white/50 blur-2xl" />
        <div className="relative flex items-center gap-3">
          <motion.div animate={{ y: [0, -6, 0] }} transition={{ repeat: Infinity, duration: 3 }}><Emoji3D name="robot" size={78} /></motion.div>
          <div><h1 className="text-[26px] font-extrabold leading-tight">AI yordamchi</h1><div className="text-[14px] font-bold text-ink/60">Tarbiya, ovqat, uyqu va darslar bo‘yicha</div></div>
        </div>
      </header>
      <div className="flex flex-1 flex-col gap-2.5 px-4 pt-4">
        {msgs.length === 0 && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="rounded-[24px] bg-white p-4 text-[15px] font-semibold leading-relaxed shadow-soft">
            Assalomu alaykum! Muhammadali haqida savolingiz bo‘lsa yozing yoki quyidagi mavzulardan birini tanlang.
            <div className="mt-2 text-[12.5px] font-bold text-mute">{AI_URL ? 'Javoblar umumiy maslahat. Bolaning sog‘lig‘i bo‘yicha shifokor bilan maslahatlashing. Ism, manzil kabi shaxsiy ma’lumot yozmang.' : 'Namunaviy versiya: javoblar tayyorlab qo‘yilgan.'}</div>
          </motion.div>
        )}
        <AnimatePresence initial={false}>
          {msgs.map((m, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 10, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }}
              className={`max-w-[86%] whitespace-pre-line rounded-[22px] px-4 py-3 text-[15px] font-semibold leading-relaxed shadow-soft ${m.me ? 'self-end rounded-br-md bg-brand text-white' : 'self-start rounded-bl-md bg-white'}`}>{m.t}</motion.div>
          ))}
          {typing && (
            <motion.div key="typing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex gap-1 self-start rounded-[22px] bg-white px-4 py-4 shadow-soft">
              {[0, 1, 2].map((d) => <motion.span key={d} className="h-2 w-2 rounded-full bg-mute" animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.7, delay: d * 0.12 }} />)}
            </motion.div>
          )}
        </AnimatePresence>
        <div ref={end} />
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-[86px] z-20 px-3">
        <div className="no-scrollbar pointer-events-auto mb-2 flex gap-2 overflow-x-auto">
          {aiChips.map((c) => (
            <motion.button key={c} whileTap={{ scale: 0.95 }} onClick={() => ask(c)} className="shrink-0 rounded-full border border-white bg-white/85 px-3.5 py-2 text-[13.5px] font-bold shadow-soft backdrop-blur">{c}</motion.button>
          ))}
        </div>
        <form onSubmit={(e) => { e.preventDefault(); ask(text); }} className="pointer-events-auto flex items-center gap-2 rounded-full bg-white p-1.5 pl-4 shadow-lift">
          <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Savolingizni yozing…" className="min-w-0 flex-1 bg-transparent text-[15px] font-semibold outline-none placeholder:text-mute" />
          <motion.button whileTap={{ scale: 0.9 }} type="submit" aria-label="Yuborish" className="grid h-10 w-10 place-items-center rounded-full bg-brand text-white"><ArrowUp size={20} /></motion.button>
        </form>
      </div>
    </div>
  );
}
