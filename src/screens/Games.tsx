'use client';
import { AnimatePresence, motion } from 'framer-motion';
import { Eraser, Star, Volume2, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Screen, Sheet } from '@/components/screen';
import { Emoji3D } from '@/components/Emoji3D';
import { Button, item, tap } from '@/components/ui';
import { Confetti, rand, sfx, shuffle, speak } from '@/components/fun';
import { setState, useStore } from '@/lib/store';
import { BalloonGame, OddGame, PatternGame, ShadowGame } from './GamesMore';

export type Level = 'easy' | 'mid' | 'hard';
const LEVELS: { key: Level; label: string; color: string; bg: string; stars: number }[] = [
  { key: 'easy', label: 'Oson', color: '#22B573', bg: '#E3F6EC', stars: 1 },
  { key: 'mid', label: 'O’rtacha', color: '#FF8A1F', bg: '#FFEFE2', stars: 2 },
  { key: 'hard', label: 'Qiyin', color: '#E8174A', bg: '#FCE4EE', stars: 3 }
];
export const GAMES = [
  { id: 'count', title: 'Sanab ko’r', sub: 'Olmalarni sanab, raqamni tanla', art: 'apple', bg: 'linear-gradient(135deg,#FFE1EA,#FFC2D4)' },
  { id: 'draw', title: 'Barmoq bilan chiz', sub: 'Raqamni nuqtalar bo’ylab chiz', art: 'pencil', bg: 'linear-gradient(135deg,#E5F1FF,#C4DDFF)' },
  { id: 'pairs', title: 'Juftini top', sub: 'Bir xil rasmlarni top', art: 'joker', bg: 'linear-gradient(135deg,#EEE6FD,#D6C6FF)' },
  { id: 'write', title: 'Yozishni o’rgan', sub: 'Harflarni yozib ko’r', art: 'memo', bg: 'linear-gradient(135deg,#FFF6DA,#FFE49A)' },
  { id: 'colors', title: 'Ranglar', sub: 'Aytilgan rangni top', art: 'palette', bg: 'linear-gradient(135deg,#E3F6EC,#BDEBD0)' },
  { id: 'animals', title: 'Kim nima deydi', sub: 'Hayvon ovozini top', art: 'cow', bg: 'linear-gradient(135deg,#FFEFE2,#FFD2B0)' },
  { id: 'balloons', title: 'Sharlarni yor', sub: 'Aytilgan raqamli sharni bos', art: 'balloon', bg: 'linear-gradient(135deg,#FFE0D1,#FFB89A)', isNew: true },
  { id: 'shadow', title: 'Soyasini top', sub: 'Qaysi soya kimniki?', art: 'rabbit', bg: 'linear-gradient(135deg,#E9DDFF,#CDB8FF)', isNew: true },
  { id: 'odd', title: 'Ortiqchasini top', sub: 'Qaysi biri bu guruhga kirmaydi?', art: 'magic', bg: 'linear-gradient(135deg,#E3F6EC,#BDEBD0)', isNew: true },
  { id: 'pattern', title: 'Keyingisi qaysi?', sub: 'Naqshni davom ettir', art: 'blocks', bg: 'linear-gradient(135deg,#FFF6DA,#FFE49A)', isNew: true }
] as { id: string; title: string; sub: string; art: string; bg: string; isNew?: boolean }[];
export const STICKERS = ['unicorn', 'dino', 'rocket', 'crown2', 'teddy2', 'whale', 'butterfly', 'kite', 'snowman', 'penguin', 'ladybug', 'drum', 'gift', 'magic', 'medal', 'hedgehog', 'squirrel', 'owl', 'castle', 'rainbow'];

export function GamesList({ onBack, go }: { onBack: () => void; go: (p: string) => void }) {
  const [sel, setSel] = useState<(typeof GAMES)[number] | null>(null);
  return (
    <Screen title="O'yinlar" onBack={onBack}>
      <StickerAlbum />
      <div className="mt-4 flex flex-col gap-3">
        {GAMES.map((g) => (
          <motion.button key={g.id} variants={item} whileTap={tap} onClick={() => setSel(g)}
            className="relative flex h-[118px] items-center overflow-hidden rounded-[28px] p-5 text-left shadow-soft" style={{ background: g.bg }}>
            <span className="relative z-10 max-w-[62%]">
              <span className="block text-[21px] font-extrabold leading-tight">{g.title}</span>
              <span className="mt-1 block text-[13.5px] font-bold text-ink/60">{g.sub}</span>
            </span>
            <Emoji3D name={g.art} size={108} className="absolute -bottom-2 right-2 rotate-[-6deg]" />
            {g.isNew && <span className="absolute left-4 top-3 rounded-full bg-brand px-2 py-0.5 text-[11px] font-black text-white">YANGI</span>}
          </motion.button>
        ))}
      </div>
      <Sheet open={!!sel} onClose={() => setSel(null)} title={sel?.title}>
        <div className="flex flex-col gap-2.5">
          <p className="mb-1 text-[14.5px] font-semibold text-mute">Darajani tanlang</p>
          {LEVELS.map((l) => (
            <motion.button key={l.key} whileTap={tap} onClick={() => { const g = sel!; setSel(null); go(`games/${g.id}:${l.key}`); }}
              className="flex items-center gap-3 rounded-[20px] p-4 text-left" style={{ background: l.bg }}>
              <span className="flex-1 text-[18px] font-extrabold" style={{ color: l.color }}>{l.label}</span>
              <span className="flex gap-0.5">{[1, 2, 3].map((s) => <Star key={s} size={22} fill={s <= l.stars ? l.color : '#fff'} strokeWidth={0} />)}</span>
            </motion.button>
          ))}
        </div>
      </Sheet>
    </Screen>
  );
}

/* ── Stikerlar albomi: har 5 yulduzga bitta stiker ── */
function StickerAlbum() {
  const stars = useStore((s) => s.gameStars);
  const stickers = useStore((s) => s.stickers);
  const [mute, setMute] = useState(false);
  useEffect(() => { setMute(localStorage.getItem('ib-mute') === '1'); }, []);
  const toggle = () => { const m = !mute; setMute(m); localStorage.setItem('ib-mute', m ? '1' : '0'); if (!m) sfx('pop'); };
  return (
    <motion.div variants={item} className="relative overflow-hidden rounded-[28px] bg-[linear-gradient(135deg,#FFF6DA,#FFE1EA)] p-4 shadow-soft">
      <div className="flex items-center gap-3">
        <motion.span animate={{ rotate: [0, -8, 8, 0] }} transition={{ repeat: Infinity, duration: 2.4 }}><Emoji3D name="fox" size={62} /></motion.span>
        <div className="flex-1">
          <div className="text-[17px] font-extrabold">Stikerlarim: {stickers.length}/{STICKERS.length}</div>
          <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-white"><motion.div className="h-full rounded-full bg-solid-yellow" animate={{ width: `${((stars % 5) / 5) * 100}%` }} /></div>
          <div className="mt-1 text-[12.5px] font-bold text-ink/60">Yangi stikergacha {5 - (stars % 5)} ta yulduz</div>
        </div>
        <button onClick={toggle} className="rounded-full bg-white px-3 py-1.5 text-[12.5px] font-extrabold shadow-soft">{mute ? 'Ovoz o‘chiq' : 'Ovoz yoniq'}</button>
      </div>
      {stickers.length > 0 && (
        <div className="no-scrollbar -mx-4 mt-3 flex gap-1.5 overflow-x-auto px-4">
          {stickers.map((k, i) => <motion.span key={i} initial={{ scale: 0 }} animate={{ scale: 1 }} className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white shadow-soft"><Emoji3D name={k} size={36} /></motion.span>)}
        </div>
      )}
    </motion.div>
  );
}

/* ── O'yin qobig'i: progress, yulduzlar, natija ── */
const ROUNDS = 5;
export function GameShell({ title, onBack, round, stars, children, onReplay }: { title: string; onBack: () => void; round: number; stars: number; children: React.ReactNode; onReplay: () => void }) {
  const [ask, setAsk] = useState(false);
  const done = round >= ROUNDS;
  return (
    <div className="flex min-h-full flex-col bg-[linear-gradient(180deg,#FBF5FA,#F3EEFF)] px-4 pb-10 pt-[max(14px,env(safe-area-inset-top))]">
      <div className="flex items-center gap-3">
        <motion.button whileTap={{ scale: 0.9 }} onClick={() => (done ? onBack() : setAsk(true))} aria-label="Chiqish" className="grid h-11 w-11 place-items-center rounded-full bg-white shadow-soft"><X size={22} /></motion.button>
        <div className="h-3 flex-1 overflow-hidden rounded-full bg-white">
          <motion.div className="h-full rounded-full bg-[linear-gradient(90deg,#8B5CF6,#E8174A)]" animate={{ width: `${(Math.min(round, ROUNDS) / ROUNDS) * 100}%` }} />
        </div>
        <span className="flex items-center gap-1 rounded-full bg-white px-2.5 py-1.5 text-[14px] font-extrabold shadow-soft"><Star size={16} fill="#F5B400" strokeWidth={0} />{stars}</span>
      </div>
      <div className="mt-4 text-[14px] font-extrabold text-solid-purple">{title}{!done && ` · ${round + 1}/${ROUNDS}`}</div>
      {done ? (
        <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="flex flex-1 flex-col items-center justify-center text-center">
          <Emoji3D name="trophy" size={150} />
          <div className="mt-4 text-[26px] font-extrabold">Ajoyib!</div>
          <div className="mt-1 text-[16px] font-bold text-mute">{ROUNDS} ta topshiriqdan {stars} tasi birinchi urinishda</div>
          <div className="mt-6 grid w-full grid-cols-2 gap-2.5"><Button variant="soft" onClick={onBack}>Chiqish</Button><Button onClick={onReplay}>Yana o&apos;ynash</Button></div>
        </motion.div>
      ) : children}
      <Sheet open={ask} onClose={() => setAsk(false)}>
        <div className="flex flex-col items-center pb-2 text-center">
          <Emoji3D name="teddy" size={96} />
          <div className="mt-2 text-[21px] font-extrabold">O&apos;yindan chiqasizmi?</div>
          <div className="mt-5 grid w-full grid-cols-2 gap-2.5"><Button variant="soft" onClick={onBack}>Chiqish</Button><Button onClick={() => setAsk(false)}>Davom etish</Button></div>
        </div>
      </Sheet>
    </div>
  );
}

/** Umumiy holat: raund, yulduz, konfetti */
export function useRounds() {
  const [round, setRound] = useState(0);
  const [stars, setStars] = useState(0);
  const [burst, setBurst] = useState(0);
  const [miss, setMiss] = useState(false);
  const win = () => {
    if (!miss) {
      setStars((s) => s + 1);
      setState((s) => {
        const n = (s.gameStars ?? 0) + 1;
        const earned = n % 5 === 0 && (s.stickers ?? []).length < STICKERS.length;
        return { ...s, gameStars: n, stickers: earned ? [...(s.stickers ?? []), STICKERS[(s.stickers ?? []).length]] : s.stickers ?? [] };
      });
    }
    sfx('win'); setBurst((b) => b + 1); speak(shuffle(['Barakalla!', 'Zo‘r!', 'Ofarin!', 'Juda yaxshi!'])[0]);
    setTimeout(() => { setMiss(false); setRound((r) => r + 1); }, 1100);
  };
  const wrong = () => { sfx('bad'); setMiss(true); };
  const reset = () => { setRound(0); setStars(0); setMiss(false); };
  return { round, stars, burst, win, wrong, reset };
}

export function Choice({ children, onClick, state }: { children: React.ReactNode; onClick: () => void; state: '' | 'ok' | 'bad' }) {
  return (
    <motion.button whileTap={tap} onClick={onClick} animate={state === 'bad' ? { x: [0, -8, 8, -6, 6, 0] } : state === 'ok' ? { scale: [1, 1.08, 1] } : {}}
      className={`grid h-[84px] place-items-center rounded-[24px] text-[34px] font-black shadow-soft transition-colors ${state === 'ok' ? 'bg-tint-mint text-solid-green ring-4 ring-solid-green' : state === 'bad' ? 'bg-tint-pink text-brand ring-4 ring-brand' : 'bg-white'}`}>
      {children}
    </motion.button>
  );
}

/* 1. Sanab ko'r */
function CountGame({ level, onBack }: { level: Level; onBack: () => void }) {
  const g = useRounds();
  const max = level === 'easy' ? 5 : level === 'mid' ? 10 : 15;
  const task = useMemo(() => {
    const n = rand(level === 'hard' ? 5 : 1, max);
    const opts = new Set([n]); while (opts.size < (level === 'easy' ? 3 : 4)) opts.add(Math.max(1, n + rand(-3, 3)));
    return { n, opts: shuffle([...opts]), art: shuffle(['apple', 'pear', 'strawberry', 'banana'])[0] };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [g.round, level]);
  const [st, setSt] = useState<Record<number, '' | 'ok' | 'bad'>>({});
  useEffect(() => setSt({}), [g.round]);
  return (
    <GameShell title="Sanab ko'r" onBack={onBack} round={g.round} stars={g.stars} onReplay={g.reset}>
      <h2 className="mt-1 text-[22px] font-extrabold">Nechta meva bor?</h2>
      <div className="mt-4 flex min-h-[220px] flex-wrap content-center justify-center gap-2 rounded-[28px] bg-white p-4 shadow-soft">
        {Array.from({ length: task.n }, (_, i) => (
          <motion.span key={`${g.round}-${i}`} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: i * 0.05, type: 'spring' }}><Emoji3D name={task.art} size={task.n > 10 ? 44 : 56} /></motion.span>
        ))}
      </div>
      <div className={`mt-5 grid gap-3 ${task.opts.length === 3 ? 'grid-cols-3' : 'grid-cols-2'}`}>
        {task.opts.map((o) => (
          <Choice key={o} state={st[o] || ''} onClick={() => { if (st[o]) return; if (o === task.n) { setSt((s) => ({ ...s, [o]: 'ok' })); g.win(); } else { setSt((s) => ({ ...s, [o]: 'bad' })); g.wrong(); } }}>{o}</Choice>
        ))}
      </div>
      <Confetti burst={g.burst} />
    </GameShell>
  );
}

/* 2 va 4. Nuqtalar bo'ylab chizish (raqam yoki harf) */
const WORDS: Record<string, string> = { A: 'Anor', B: 'Baliq', D: 'Daraxt', E: 'Eshik', O: 'Olma', K: 'Kitob', L: 'Lola', M: 'Mashina', S: 'Sabzi', T: 'Tuya', U: 'Uy', Z: 'Zebra' };
function TraceGame({ kind, level, onBack }: { kind: 'digit' | 'letter'; level: Level; onBack: () => void }) {
  const g = useRounds();
  const pool = kind === 'digit'
    ? (level === 'easy' ? ['1', '2', '3', '4', '5'] : level === 'mid' ? ['2', '3', '5', '6', '7', '8', '9'] : ['12', '15', '20', '38', '47'])
    : (level === 'easy' ? ['O', 'U', 'L', 'T', 'A'] : level === 'mid' ? ['B', 'D', 'E', 'K', 'M'] : ['S', 'Z', 'OT', 'UY', 'ON']);
  const glyph = useMemo(() => shuffle(pool)[0], [g.round, level]); // eslint-disable-line react-hooks/exhaustive-deps
  const cv = useRef<HTMLCanvasElement>(null);
  const dots = useRef<{ x: number; y: number; hit: boolean }[]>([]);
  const drawing = useRef(false);
  const last = useRef<{ x: number; y: number } | null>(null);
  const [pct, setPct] = useState(0);
  const solved = useRef(false);

  const paint = () => {
    const c = cv.current; if (!c) return; const x = c.getContext('2d')!; const s = c.width / c.clientWidth;
    for (const d of dots.current) { x.beginPath(); x.arc(d.x, d.y, (d.hit ? 5 : 4.2) * s, 0, Math.PI * 2); x.fillStyle = d.hit ? '#22B573' : '#C9B9D6'; x.fill(); }
  };
  useEffect(() => {
    const c = cv.current; if (!c) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1); const w = c.clientWidth, h = c.clientHeight;
    c.width = w * dpr; c.height = h * dpr;
    const ctx = c.getContext('2d')!; ctx.clearRect(0, 0, c.width, c.height);
    // Belgini yashirin chizib, chetidan nuqtalar olamiz
    const off = document.createElement('canvas'); off.width = c.width; off.height = c.height;
    const o = off.getContext('2d')!; const fs = (glyph.length > 1 ? 0.5 : 0.78) * h * dpr;
    o.font = `900 ${fs}px Nunito, system-ui, sans-serif`; o.textAlign = 'center'; o.textBaseline = 'middle';
    o.lineWidth = 2 * dpr; o.strokeStyle = '#000'; o.strokeText(glyph, c.width / 2, c.height / 2 + fs * 0.04);
    const data = o.getImageData(0, 0, off.width, off.height).data; const step = Math.round(13 * dpr); const pts: { x: number; y: number; hit: boolean }[] = [];
    for (let y = 0; y < off.height; y += 3) for (let xx = 0; xx < off.width; xx += 3) {
      if (data[(y * off.width + xx) * 4 + 3] > 100 && !pts.some((p) => Math.hypot(p.x - xx, p.y - y) < step)) pts.push({ x: xx, y, hit: false });
    }
    dots.current = pts; solved.current = false; setPct(0);
    ctx.font = o.font; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = 'rgba(139,92,246,.07)'; ctx.fillText(glyph, c.width / 2, c.height / 2 + fs * 0.04);
    paint();
  }, [glyph]); // eslint-disable-line react-hooks/exhaustive-deps

  const pos = (e: React.PointerEvent) => { const c = cv.current!; const r = c.getBoundingClientRect(); const s = c.width / r.width; return { x: (e.clientX - r.left) * s, y: (e.clientY - r.top) * s }; };
  const move = (e: React.PointerEvent) => {
    if (!drawing.current) return; const c = cv.current!; const x = c.getContext('2d')!; const p = pos(e); const s = c.width / c.clientWidth;
    x.strokeStyle = '#E8174A'; x.lineWidth = 9 * s; x.lineCap = 'round'; x.lineJoin = 'round';
    x.beginPath(); const l = last.current ?? p; x.moveTo(l.x, l.y); x.lineTo(p.x, p.y); x.stroke(); last.current = p;
    let n = 0; for (const d of dots.current) { if (!d.hit && Math.hypot(d.x - p.x, d.y - p.y) < 16 * s) d.hit = true; if (d.hit) n++; }
    paint(); const v = n / Math.max(1, dots.current.length); setPct(v);
    if (v >= 0.82 && !solved.current) { solved.current = true; g.win(); }
  };
  const clear = () => { const c = cv.current; if (!c) return; dots.current.forEach((d) => (d.hit = false)); setPct(0); solved.current = false;
    const x = c.getContext('2d')!; x.clearRect(0, 0, c.width, c.height); paint(); };

  const word = kind === 'letter' && glyph.length === 1 ? WORDS[glyph] : undefined;
  return (
    <GameShell title={kind === 'digit' ? 'Barmoq bilan chiz' : 'Yozishni o’rgan'} onBack={onBack} round={g.round} stars={g.stars} onReplay={g.reset}>
      <div className="mt-1 flex items-center gap-3">
        <h2 className="flex-1 text-[22px] font-extrabold">{kind === 'digit' ? `«${glyph}» raqamini chiz` : `«${glyph}» ni yoz`}{word && <span className="block text-[15px] font-bold text-mute">{glyph} — {word}</span>}</h2>
        <motion.button whileTap={{ scale: 0.9 }} onClick={() => speak(word ? `${glyph}. ${word}` : glyph)} aria-label="Ovozli" className="grid h-12 w-12 place-items-center rounded-full bg-brand text-white"><Volume2 size={22} /></motion.button>
      </div>
      <div className="relative mt-4 rounded-[28px] bg-white p-2 shadow-soft">
        <canvas ref={cv} className="h-[340px] w-full touch-none rounded-[22px]"
          onPointerDown={(e) => { drawing.current = true; last.current = pos(e); (e.target as HTMLElement).setPointerCapture(e.pointerId); }}
          onPointerMove={move} onPointerUp={() => { drawing.current = false; last.current = null; }} onPointerCancel={() => { drawing.current = false; last.current = null; }} />
      </div>
      <div className="mt-4 flex items-center gap-3">
        <div className="h-3 flex-1 overflow-hidden rounded-full bg-white"><div className="h-full rounded-full bg-solid-green transition-all" style={{ width: `${Math.round(pct * 100)}%` }} /></div>
        <motion.button whileTap={tap} onClick={clear} className="flex items-center gap-1.5 rounded-full bg-white px-4 py-2.5 text-[14px] font-extrabold shadow-soft"><Eraser size={17} />Tozalash</motion.button>
      </div>
      <Confetti burst={g.burst} />
    </GameShell>
  );
}

/* 3. Juftini top */
const PAIR_ARTS = ['apple', 'car', 'rocket', 'teddy', 'ball', 'sun', 'cat', 'dog', 'balloon', 'star'];
function PairsGame({ level, onBack }: { level: Level; onBack: () => void }) {
  const g = useRounds();
  const n = level === 'easy' ? 3 : level === 'mid' ? 4 : 6;
  const deck = useMemo(() => shuffle(shuffle(PAIR_ARTS).slice(0, n).flatMap((a) => [a, a])).map((a, i) => ({ id: i, a })), [g.round, n]);
  const [open, setOpen] = useState<number[]>([]);
  const [found, setFound] = useState<string[]>([]);
  const [tries, setTries] = useState(0);
  useEffect(() => { setOpen([]); setFound([]); setTries(0); }, [deck]);
  const flip = (c: { id: number; a: string }) => {
    if (open.length === 2 || open.includes(c.id) || found.includes(c.a)) return;
    const next = [...open, c.id]; setOpen(next);
    if (next.length === 2) {
      setTries((t) => t + 1);
      const [x, y] = next.map((id) => deck[id].a);
      setTimeout(() => {
        if (x === y) { const f = [...found, x]; setFound(f); if (f.length === n) { if (tries + 1 > n + 2) g.wrong(); g.win(); } }
        setOpen([]);
      }, x === y ? 350 : 800);
    }
  };
  return (
    <GameShell title="Juftini top" onBack={onBack} round={g.round} stars={g.stars} onReplay={g.reset}>
      <h2 className="mt-1 text-[22px] font-extrabold">Bir xil rasmlarni top</h2>
      <div className={`mt-4 grid gap-2.5 ${n === 6 ? 'grid-cols-4' : 'grid-cols-3'}`}>
        {deck.map((c) => {
          const up = open.includes(c.id) || found.includes(c.a);
          return (
            <motion.button key={`${g.round}-${c.id}`} whileTap={{ scale: 0.94 }} onClick={() => flip(c)} className="relative aspect-[3/4]" style={{ perspective: 600 }}>
              <motion.span className="absolute inset-0 grid place-items-center rounded-[18px] shadow-soft" animate={{ rotateY: up ? 180 : 0 }} transition={{ duration: 0.35 }}
                style={{ transformStyle: 'preserve-3d', background: 'linear-gradient(135deg,#B48CFF,#E8174A)' }}>
                <span className="text-[26px] font-black text-white/90" style={{ backfaceVisibility: 'hidden' }}>?</span>
                <span className={`absolute inset-0 grid place-items-center rounded-[18px] ${found.includes(c.a) ? 'bg-tint-mint' : 'bg-white'}`} style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}>
                  <Emoji3D name={c.a} size={n === 6 ? 46 : 60} />
                </span>
              </motion.span>
            </motion.button>
          );
        })}
      </div>
      <div className="mt-4 text-center text-[14px] font-bold text-mute">Urinishlar: {tries}</div>
      <Confetti burst={g.burst} />
    </GameShell>
  );
}

/* 5. Ranglar */
const COLOR_SET = [
  { n: 'Qizil', c: '#E8174A' }, { n: 'Ko’k', c: '#3B82F6' }, { n: 'Sariq', c: '#F5C400' }, { n: 'Yashil', c: '#22B573' },
  { n: 'To’q sariq', c: '#FF8A1F' }, { n: 'Binafsha', c: '#8B5CF6' }, { n: 'Pushti', c: '#FF7EB3' }, { n: 'Jigarrang', c: '#8B5A3C' },
  { n: 'Qora', c: '#2B2233' }, { n: 'Havo rang', c: '#7CC8FF' }
];
function ColorsGame({ level, onBack }: { level: Level; onBack: () => void }) {
  const g = useRounds();
  const k = level === 'easy' ? 3 : level === 'mid' ? 4 : 6;
  const pool = level === 'easy' ? COLOR_SET.slice(0, 4) : level === 'mid' ? COLOR_SET.slice(0, 7) : COLOR_SET;
  const task = useMemo(() => { const opts = shuffle(pool).slice(0, k); return { opts, target: opts[rand(0, k - 1)] }; }, [g.round, level]); // eslint-disable-line react-hooks/exhaustive-deps
  const [st, setSt] = useState<Record<string, '' | 'ok' | 'bad'>>({});
  useEffect(() => { setSt({}); speak(`${task.target.n} rangni top`); }, [task]);
  return (
    <GameShell title="Ranglar" onBack={onBack} round={g.round} stars={g.stars} onReplay={g.reset}>
      <div className="mt-1 flex items-center gap-3">
        <h2 className="flex-1 text-[24px] font-extrabold">«{task.target.n}» rangni top</h2>
        <motion.button whileTap={{ scale: 0.9 }} onClick={() => speak(`${task.target.n} rangni top`)} aria-label="Ovozli" className="grid h-12 w-12 place-items-center rounded-full bg-brand text-white"><Volume2 size={22} /></motion.button>
      </div>
      <div className={`mt-6 grid gap-4 ${k === 3 ? 'grid-cols-3' : k === 4 ? 'grid-cols-2' : 'grid-cols-3'}`}>
        {task.opts.map((o) => (
          <motion.button key={o.n} whileTap={tap} animate={st[o.n] === 'bad' ? { x: [0, -8, 8, -6, 6, 0] } : st[o.n] === 'ok' ? { scale: [1, 1.12, 1] } : {}}
            onClick={() => { if (st[o.n]) return; if (o === task.target) { setSt((s) => ({ ...s, [o.n]: 'ok' })); g.win(); } else { setSt((s) => ({ ...s, [o.n]: 'bad' })); g.wrong(); } }}
            className={`relative mx-auto aspect-square w-full max-w-[150px] rounded-full shadow-lift ${st[o.n] === 'ok' ? 'ring-[6px] ring-solid-green' : st[o.n] === 'bad' ? 'opacity-40' : ''}`}
            style={{ background: `radial-gradient(circle at 32% 28%, rgba(255,255,255,.55), transparent 42%), ${o.c}` }} aria-label={o.n} />
        ))}
      </div>
      <Confetti burst={g.burst} />
    </GameShell>
  );
}

/* 6. Kim nima deydi */
const ANIMALS = [
  { n: 'Mushuk', s: 'Miyov-miyov', a: 'cat' }, { n: 'It', s: 'Vov-vov', a: 'dog' }, { n: 'Sigir', s: 'Mo’-o’-o’', a: 'cow' },
  { n: 'Tuya', s: 'Ho’-o’-o’', a: 'camel' }, { n: 'Ayiqcha', s: 'R-r-r', a: 'teddy' }
];
function AnimalsGame({ level, onBack }: { level: Level; onBack: () => void }) {
  const g = useRounds();
  const k = level === 'easy' ? 2 : level === 'mid' ? 3 : 4;
  const task = useMemo(() => { const opts = shuffle(ANIMALS).slice(0, k); return { opts, target: opts[rand(0, k - 1)] }; }, [g.round, level]); // eslint-disable-line react-hooks/exhaustive-deps
  const [st, setSt] = useState<Record<string, '' | 'ok' | 'bad'>>({});
  useEffect(() => { setSt({}); speak(task.target.s); }, [task]);
  return (
    <GameShell title="Kim nima deydi" onBack={onBack} round={g.round} stars={g.stars} onReplay={g.reset}>
      <motion.button key={task.target.s} whileTap={tap} onClick={() => speak(task.target.s)}
        className="mt-2 flex items-center gap-3 rounded-[28px] bg-white p-4 text-left shadow-soft">
        <span className="grid h-14 w-14 place-items-center rounded-full bg-brand text-white"><Volume2 size={26} /></span>
        <span><span className="block text-[13px] font-bold text-mute">Kim shunday deydi?</span><span className="text-[24px] font-black">«{task.target.s}»</span></span>
      </motion.button>
      <div className="mt-5 grid grid-cols-2 gap-3">
        {task.opts.map((o) => (
          <motion.button key={o.n} whileTap={tap} animate={st[o.n] === 'bad' ? { x: [0, -8, 8, -6, 6, 0] } : {}}
            onClick={() => { if (st[o.n]) return; if (o === task.target) { setSt((s) => ({ ...s, [o.n]: 'ok' })); g.win(); } else { setSt((s) => ({ ...s, [o.n]: 'bad' })); g.wrong(); } }}
            className={`flex aspect-square flex-col items-center justify-center rounded-[28px] shadow-soft ${st[o.n] === 'ok' ? 'bg-tint-mint ring-4 ring-solid-green' : st[o.n] === 'bad' ? 'bg-tint-pink opacity-60' : 'bg-white'}`}>
            <Emoji3D name={o.a} size={88} /><span className="mt-1 text-[17px] font-extrabold">{o.n}</span>
          </motion.button>
        ))}
      </div>
      <Confetti burst={g.burst} />
    </GameShell>
  );
}

export function GamePlay({ id, onBack }: { id: string; onBack: () => void }) {
  const [game, lv] = id.split(':') as [string, Level];
  const level = (['easy', 'mid', 'hard'].includes(lv) ? lv : 'easy') as Level;
  return (
    <AnimatePresence mode="wait">
      {game === 'count' && <CountGame level={level} onBack={onBack} />}
      {game === 'draw' && <TraceGame kind="digit" level={level} onBack={onBack} />}
      {game === 'write' && <TraceGame kind="letter" level={level} onBack={onBack} />}
      {game === 'pairs' && <PairsGame level={level} onBack={onBack} />}
      {game === 'colors' && <ColorsGame level={level} onBack={onBack} />}
      {game === 'animals' && <AnimalsGame level={level} onBack={onBack} />}
      {game === 'balloons' && <BalloonGame level={level} onBack={onBack} />}
      {game === 'shadow' && <ShadowGame level={level} onBack={onBack} />}
      {game === 'odd' && <OddGame level={level} onBack={onBack} />}
      {game === 'pattern' && <PatternGame level={level} onBack={onBack} />}
    </AnimatePresence>
  );
}
