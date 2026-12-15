'use client';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Clock, Volume2 } from 'lucide-react';
import { useState } from 'react';
import { Screen, Segmented, Item } from '@/components/screen';
import { Emoji3D } from '@/components/Emoji3D';
import { item, list, tap } from '@/components/ui';
import { speak } from '@/components/fun';
import { books, riddles, twisters } from '@/lib/content';

type Seg = 'tale' | 'book' | 'riddle' | 'say';

export function Library({ go }: { go: (p: string) => void }) {
  const [seg, setSeg] = useState<Seg>('tale');
  return (
    <div className="pb-32">
      <header className="relative overflow-hidden rounded-b-[34px] bg-[linear-gradient(135deg,#F9C9E4,#E9D9FB)] px-5 pb-6 pt-[max(18px,env(safe-area-inset-top))]">
        <div className="absolute -left-10 -top-10 h-40 w-40 rounded-full bg-white/50 blur-2xl" />
        <div className="relative flex items-end justify-between">
          <div><div className="text-[14px] font-bold text-ink/60">Oila bilan o‘qiymiz</div><h1 className="text-[30px] font-extrabold">Kutubxona</h1></div>
          <Emoji3D name="books" size={92} className="-mb-2" />
        </div>
      </header>
      <div className="px-4 pt-4">
        <Segmented value={seg} onChange={setSeg} options={[{ key: 'tale', label: 'Ertaklar' }, { key: 'book', label: 'Kitoblar' }, { key: 'riddle', label: 'Topishmoq' }, { key: 'say', label: 'Tez aytish' }]} />
        <AnimatePresence mode="wait">
          <motion.div key={seg} variants={list} initial="hidden" animate="show" exit={{ opacity: 0 }} className="mt-4 flex flex-col gap-3">
            {seg === 'say' ? twisters.map((t, i) => <Twister key={i} t={t} />) : seg === 'riddle' ? riddles.map((r, i) => <Riddle key={i} r={r} />) : books.filter((b) => b.kind === seg).map((b) => (
              <motion.button key={b.id} variants={item} whileTap={tap} onClick={() => go(`book/${b.id}`)}
                className="flex items-center gap-4 rounded-[26px] bg-white p-3 text-left shadow-soft">
                <span className="grid h-[92px] w-[78px] shrink-0 place-items-center rounded-[18px]" style={{ background: b.bg }}><Emoji3D name={b.art} size={58} /></span>
                <span className="flex-1">
                  <span className="block text-[17px] font-extrabold leading-tight">{b.title}</span>
                  <span className="mt-1.5 flex items-center gap-3 text-[13px] font-bold text-mute"><span>{b.age}</span><span className="flex items-center gap-1"><Clock size={13} />{b.mins} daq</span></span>
                  <span className="mt-2 inline-block rounded-full bg-brand-soft px-2.5 py-1 text-[12px] font-extrabold text-brand">{b.pages.length} sahifa</span>
                </span>
              </motion.button>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

function Twister({ t }: { t: (typeof twisters)[number] }) {
  const [n, setN] = useState(0);
  return (
    <motion.div variants={item} className="rounded-[26px] bg-white p-4 shadow-soft">
      <div className="flex items-start gap-3">
        <Emoji3D name={t.art} size={54} />
        <div className="flex-1">
          <span className="inline-block rounded-full bg-tint-lavender px-2.5 py-0.5 text-[12px] font-extrabold text-solid-purple">«{t.sound}» tovushi</span>
          <p className="mt-1.5 text-[17px] font-extrabold leading-snug">{t.t}</p>
        </div>
      </div>
      <div className="mt-3 flex items-center gap-2">
        <motion.button whileTap={tap} onClick={() => speak(t.t)} className="flex items-center gap-1.5 rounded-full bg-brand px-3.5 py-2 text-[14px] font-extrabold text-white"><Volume2 size={16} />Tinglash</motion.button>
        <motion.button whileTap={tap} onClick={() => setN((x) => Math.min(x + 1, 3))} className="rounded-full bg-brand-soft px-3.5 py-2 text-[14px] font-extrabold text-brand">Aytdim!</motion.button>
        <span className="ml-auto text-[20px]">{'⭐'.repeat(n)}<span className="opacity-20">{'⭐'.repeat(3 - n)}</span></span>
      </div>
      <p className="mt-2 text-[12.5px] font-bold text-mute">Avval sekin, keyin tezroq, uch marta ayting.</p>
    </motion.div>
  );
}

function Riddle({ r }: { r: (typeof riddles)[number] }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.button variants={item} whileTap={tap} onClick={() => setOpen((o) => !o)} className="relative overflow-hidden rounded-[26px] bg-tint-yellow p-5 text-left shadow-soft">
      <div className="pr-16 text-[17px] font-extrabold leading-snug">{r.q}</div>
      <AnimatePresence initial={false} mode="wait">
        {open ? (
          <motion.div key="a" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-3 flex items-center gap-2">
            <span className="rounded-full bg-white px-3 py-1.5 text-[16px] font-black text-solid-green">{r.a}</span><Emoji3D name={r.art} size={40} />
          </motion.div>
        ) : (
          <motion.div key="q" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mt-3 text-[13.5px] font-bold text-ink/50">Javobni ko‘rish uchun bosing</motion.div>
        )}
      </AnimatePresence>
      <span className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-white text-[22px] font-black text-solid-yellow">?</span>
    </motion.button>
  );
}

export function Reader({ id, onBack }: { id: string; onBack: () => void }) {
  const b = books.find((x) => x.id === id) ?? books[0];
  const [p, setP] = useState(0);
  const [dir, setDir] = useState(1);
  const page = b.pages[p];
  const to = (n: number) => { if (n < 0 || n >= b.pages.length) return; setDir(n > p ? 1 : -1); setP(n); };
  return (
    <Screen title={b.title} onBack={onBack}>
      <Item>
        <div className="relative overflow-hidden rounded-[30px] shadow-soft" style={{ background: b.bg }}>
          <AnimatePresence mode="wait" custom={dir}>
            <motion.div key={p} custom={dir} initial={{ x: dir * 60, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -dir * 60, opacity: 0 }} transition={{ duration: 0.25 }}
              drag="x" dragConstraints={{ left: 0, right: 0 }} onDragEnd={(_, i) => { if (i.offset.x < -60) to(p + 1); else if (i.offset.x > 60) to(p - 1); }}
              className="flex min-h-[430px] flex-col items-center px-6 pb-6 pt-8 text-center">
              <motion.div animate={{ y: [0, -8, 0] }} transition={{ repeat: Infinity, duration: 3 }}><Emoji3D name={page.art} size={150} /></motion.div>
              <p className="mt-6 rounded-[22px] bg-white/80 p-4 text-[18px] font-bold leading-relaxed backdrop-blur">{page.text}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </Item>
      <Item className="mt-4 flex items-center gap-3">
        <motion.button whileTap={tap} onClick={() => to(p - 1)} disabled={p === 0} aria-label="Oldingi" className="grid h-12 w-12 place-items-center rounded-full bg-white shadow-soft disabled:opacity-40"><ChevronLeft /></motion.button>
        <div className="flex flex-1 justify-center gap-1.5">{b.pages.map((_, i) => <span key={i} className={`h-2 rounded-full transition-all ${i === p ? 'w-6 bg-brand' : 'w-2 bg-ink/15'}`} />)}</div>
        <motion.button whileTap={tap} onClick={() => speak(page.text)} aria-label="Ovoz chiqarib o'qish" className="grid h-12 w-12 place-items-center rounded-full bg-brand text-white"><Volume2 size={22} /></motion.button>
        <motion.button whileTap={tap} onClick={() => to(p + 1)} disabled={p === b.pages.length - 1} aria-label="Keyingi" className="grid h-12 w-12 place-items-center rounded-full bg-white shadow-soft disabled:opacity-40"><ChevronRight /></motion.button>
      </Item>
      {p === b.pages.length - 1 && <Item className="mt-4 text-center text-[15px] font-extrabold text-solid-purple">Tamom! Yoqdimi? Ertaga boshqasini o‘qiymiz 💜</Item>}
      {b.source && <Item className="mt-2 text-center text-[12.5px] font-bold text-mute">{b.source}</Item>}
    </Screen>
  );
}
