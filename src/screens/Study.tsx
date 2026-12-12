'use client';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Play, Star, Volume2, X, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';
import { Item, Screen, Sheet } from '@/components/screen';
import { Emoji3D } from '@/components/Emoji3D';
import { Button, item, tap } from '@/components/ui';
import { Confetti, speak } from '@/components/fun';
import { quiz, study } from '@/lib/demo';

function Ring({ p, label }: { p: number; label: string }) {
  const r = 18, c = 2 * Math.PI * r;
  return (
    <div className="flex flex-col items-center gap-1">
      <svg width="46" height="46" viewBox="0 0 46 46">
        <circle cx="23" cy="23" r={r} fill="none" stroke="#F3E6F0" strokeWidth="5" />
        <motion.circle cx="23" cy="23" r={r} fill="none" stroke={p >= 1 ? '#22B573' : '#FF8A1F'} strokeWidth="5" strokeLinecap="round"
          strokeDasharray={c} initial={{ strokeDashoffset: c }} animate={{ strokeDashoffset: c * (1 - p) }} transition={{ duration: 0.9, delay: 0.2 }}
          transform="rotate(-90 23 23)" />
        {p >= 1 && <path d="M16 23.5l4.5 4.5 9-9" fill="none" stroke="#22B573" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />}
      </svg>
      <span className="text-[12px] font-bold text-mute">{label}</span>
    </div>
  );
}

export function Study({ onBack, go }: { onBack: () => void; go: (p: string) => void }) {
  const [openM, setOpenM] = useState<string | null>('Dekabr');
  return (
    <Screen title="Uyda o'qiymiz" onBack={onBack}>
      <Item className="relative overflow-hidden rounded-[30px] bg-[linear-gradient(140deg,#FFE7D6,#FFF3D2)] p-5 shadow-soft">
        <span className="inline-flex rounded-full bg-white/80 px-2.5 py-1 text-[12px] font-extrabold text-solid-orange">Hafta mavzusi: {study.theme}</span>
        <div className="mt-2 max-w-[68%] text-[21px] font-extrabold leading-tight">{study.topic}</div>
        <div className="mt-3 flex items-center gap-3 text-[13.5px] font-extrabold">
          <span className="flex items-center gap-1 text-[#C98A00]"><Star size={16} fill="#F5B400" strokeWidth={0} />{study.stars} ball</span>
          <span className="text-ink/55">{study.lesson}/{study.lessons} mashg&apos;ulot</span>
        </div>
        <Emoji3D name="car" size={116} className="absolute -bottom-2 -right-3 rotate-[-6deg]" />
      </Item>

      <Item className="mt-4 rounded-[26px] bg-white p-4 shadow-soft">
        <div className="mb-3 text-[17px] font-extrabold">Qanday shug&apos;ullanish kerak</div>
        <ol className="flex flex-col gap-3">
          {study.steps.map((s, i) => (
            <li key={i} className="flex gap-3">
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand-soft text-[13px] font-extrabold text-brand">{i + 1}</span>
              <span className="pt-0.5 text-[15px] font-medium leading-snug">{s}</span>
            </li>
          ))}
        </ol>
      </Item>

      <Item className="mt-3 rounded-[26px] bg-tint-lavender p-4 shadow-soft">
        <div className="mb-2 text-[17px] font-extrabold">Nima kerak bo&apos;ladi</div>
        <ul className="flex flex-col gap-1.5">
          {study.needs.map((n) => <li key={n} className="flex items-center gap-2 text-[15px] font-semibold"><CheckCircle2 size={17} className="text-solid-purple" />{n}</li>)}
        </ul>
      </Item>

      <Item className="mt-4"><Button full onClick={() => go('study/quiz')}><span className="inline-flex items-center gap-2"><Play size={18} fill="currentColor" />Boshlash</span></Button></Item>

      <Item className="mt-6 rounded-[26px] bg-white p-4 shadow-soft">
        <div className="mb-3 text-[17px] font-extrabold">Bu hafta</div>
        <div className="flex justify-between">{study.week.map((w) => <Ring key={w.d} p={w.p} label={w.d} />)}</div>
      </Item>

      <Item className="mb-2 mt-6 px-1 text-[17px] font-extrabold">Barcha mavzular</Item>
      <div className="flex flex-col gap-2">
        {study.months.map((m) => {
          const on = openM === m.m;
          return (
            <motion.div key={m.m} variants={item} className="overflow-hidden rounded-[22px] bg-white shadow-soft">
              <button onClick={() => setOpenM(on ? null : m.m)} className="flex w-full items-center gap-3 p-4 text-left">
                <span className="flex-1 text-[16px] font-extrabold">{m.m}</span>
                <span className="text-[13px] font-bold text-mute">{m.items.length} mavzu</span>
                <motion.span animate={{ rotate: on ? 180 : 0 }}><ChevronDown size={20} className="text-mute" /></motion.span>
              </button>
              <AnimatePresence initial={false}>
                {on && (
                  <motion.ul initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden px-4">
                    {m.items.map((t, i) => (
                      <li key={t} className="flex items-center gap-2 border-t border-[#F3E8F1] py-3 text-[15px] font-semibold">
                        <span className={`h-2 w-2 rounded-full ${m.m === 'Dekabr' && i > 0 ? 'bg-[#E2D6E2]' : 'bg-solid-green'}`} />{t}
                      </li>
                    ))}
                  </motion.ul>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </Screen>
  );
}

export function Quiz({ onBack }: { onBack: () => void }) {
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [stars, setStars] = useState(0);
  const [burst, setBurst] = useState(0);
  const [ask, setAsk] = useState(false);
  const done = i >= quiz.length;
  const q = quiz[Math.min(i, quiz.length - 1)];

  const choose = (k: number) => {
    if (picked != null) return;
    setPicked(k);
    if (q.a[k].ok) { setStars((s) => s + 1); setBurst((b) => b + 1); speak('Barakalla!'); }
    setTimeout(() => { setPicked(null); setI((n) => n + 1); }, q.a[k].ok ? 1300 : 1100);
  };

  return (
    <div className="flex min-h-full flex-col bg-[linear-gradient(180deg,#FBF5FA,#FFF3E8)] px-4 pb-10 pt-[max(14px,env(safe-area-inset-top))]">
      <div className="flex items-center gap-3">
        <motion.button whileTap={{ scale: 0.9 }} onClick={() => (done ? onBack() : setAsk(true))} aria-label="Chiqish" className="grid h-11 w-11 place-items-center rounded-full bg-white shadow-soft"><X size={22} /></motion.button>
        <div className="h-3 flex-1 overflow-hidden rounded-full bg-white shadow-inner">
          <motion.div className="h-full rounded-full bg-[linear-gradient(90deg,#FF8A1F,#E8174A)]" animate={{ width: `${(Math.min(i, quiz.length) / quiz.length) * 100}%` }} />
        </div>
        <span className="flex items-center gap-1 rounded-full bg-white px-2.5 py-1.5 text-[14px] font-extrabold shadow-soft"><Star size={16} fill="#F5B400" strokeWidth={0} />{stars}</span>
      </div>

      {done ? (
        <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="flex flex-1 flex-col items-center justify-center text-center">
          <Emoji3D name="trophy" size={150} />
          <div className="mt-4 text-[26px] font-extrabold">Barakalla, Muhammadali!</div>
          <div className="mt-1 text-[16px] font-bold text-mute">{quiz.length} savoldan {stars} tasi to&apos;g&apos;ri</div>
          <div className="mt-3 flex gap-1">{Array.from({ length: quiz.length }, (_, k) => <Star key={k} size={30} fill={k < stars ? '#F5B400' : '#EFE5EE'} strokeWidth={0} />)}</div>
          <div className="mt-7 w-full"><Button full onClick={onBack}>Tayyor</Button></div>
        </motion.div>
      ) : (
        <>
          <div className="mt-6 text-[14px] font-extrabold text-solid-orange">Haftani takrorlaymiz · {i + 1}/{quiz.length}</div>
          <AnimatePresence mode="wait">
            <motion.div key={i} initial={{ x: 40, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -40, opacity: 0 }} className="flex flex-1 flex-col">
              <div className="mt-2 flex items-start gap-3">
                <h2 className="flex-1 text-[23px] font-extrabold leading-tight">{q.q}</h2>
                <motion.button whileTap={{ scale: 0.9 }} onClick={() => speak(q.q)} aria-label="Ovozli o'qish" className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-brand text-white shadow-[0_8px_18px_rgba(232,23,74,.3)]"><Volume2 size={22} /></motion.button>
              </div>
              <div className="mt-6 grid flex-1 grid-cols-2 content-start gap-3">
                {q.a.map((a, k) => {
                  const state = picked == null ? '' : a.ok ? 'ok' : picked === k ? 'bad' : 'dim';
                  return (
                    <motion.button key={a.t} whileTap={tap} onClick={() => choose(k)}
                      animate={state === 'bad' ? { x: [0, -8, 8, -6, 6, 0] } : state === 'ok' ? { scale: [1, 1.06, 1] } : {}}
                      className={`flex aspect-square flex-col items-center justify-center rounded-[28px] shadow-soft transition-colors ${state === 'ok' ? 'bg-tint-mint ring-4 ring-solid-green' : state === 'bad' ? 'bg-tint-pink ring-4 ring-brand' : state === 'dim' ? 'bg-white opacity-50' : 'bg-white'}`}>
                      <Emoji3D name={a.e} size={84} />
                      <span className="mt-2 text-[17px] font-extrabold">{a.t}</span>
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>
          </AnimatePresence>
        </>
      )}
      <Confetti burst={burst} />
      <Sheet open={ask} onClose={() => setAsk(false)}>
        <div className="flex flex-col items-center pb-2 text-center">
          <Emoji3D name="teddy" size={96} />
          <div className="mt-2 text-[21px] font-extrabold">O&apos;yindan chiqasizmi?</div>
          <p className="mt-1 text-[14.5px] font-semibold text-mute">Javoblar saqlanmaydi.</p>
          <div className="mt-5 grid w-full grid-cols-2 gap-2.5"><Button variant="soft" onClick={onBack}>Chiqish</Button><Button onClick={() => setAsk(false)}>Davom etish</Button></div>
        </div>
      </Sheet>
    </div>
  );
}
