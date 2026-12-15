'use client';
import { motion } from 'framer-motion';
import { Volume2 } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Emoji3D } from '@/components/Emoji3D';
import { Confetti, rand, sfx, shuffle, speak } from '@/components/fun';
import { Choice, GameShell, useRounds, type Level } from './Games';

type Props = { level: Level; onBack: () => void };
type St = '' | 'ok' | 'bad';
const NUM_UZ = ['nol', 'bir', 'ikki', 'uch', 'to‘rt', 'besh', 'olti', 'yetti', 'sakkiz', 'to‘qqiz', 'o‘n', 'o‘n bir', 'o‘n ikki', 'o‘n uch', 'o‘n to‘rt', 'o‘n besh', 'o‘n olti', 'o‘n yetti', 'o‘n sakkiz', 'o‘n to‘qqiz', 'yigirma'];

/* 7. Sharlarni yor: aytilgan raqamli sharni bos */
const BCOL = ['#E8174A', '#FF8A1F', '#F5B400', '#22B573', '#3B82F6', '#8B5CF6', '#FF6B9A'];
export function BalloonGame({ level, onBack }: Props) {
  const g = useRounds();
  const max = level === 'easy' ? 5 : level === 'mid' ? 10 : 20;
  const count = level === 'easy' ? 4 : level === 'mid' ? 6 : 8;
  const task = useMemo(() => {
    const nums = new Set<number>(); while (nums.size < count) nums.add(rand(1, max));
    const list = [...nums];
    return { target: list[rand(0, list.length - 1)], balls: shuffle(list).map((n, i) => ({ n, c: BCOL[i % BCOL.length], x: 6 + ((i * 88) / count) + rand(-3, 3), d: rand(0, 8) / 10, sp: 3 + rand(0, 20) / 10, top: 70 + rand(0, 160) })) };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [g.round, level]);
  const [popped, setPopped] = useState<number[]>([]);
  const [bad, setBad] = useState<number | null>(null);
  useEffect(() => { setPopped([]); setBad(null); const t = setTimeout(() => speak(`${NUM_UZ[task.target]} raqamli sharni yor`), 300); return () => clearTimeout(t); }, [task]);
  return (
    <GameShell title="Sharlarni yor" onBack={onBack} round={g.round} stars={g.stars} onReplay={g.reset}>
      <div className="mt-1 flex items-center gap-2">
        <h2 className="flex-1 text-[22px] font-extrabold">Qaysi sharda <span className="text-brand">{task.target}</span>?</h2>
        <button onClick={() => speak(`${NUM_UZ[task.target]} raqamli sharni yor`)} aria-label="Tinglash" className="grid h-11 w-11 place-items-center rounded-full bg-white shadow-soft"><Volume2 size={20} /></button>
      </div>
      <div className="relative mt-4 h-[420px] overflow-hidden rounded-[28px] bg-[linear-gradient(180deg,#CFE8FF,#EAF5FF)] shadow-soft">
        <Emoji3D name="cloud" size={80} className="absolute left-4 top-6 opacity-80" />
        <Emoji3D name="cloud" size={60} className="absolute right-6 top-24 opacity-70" />
        {task.balls.map((b) => !popped.includes(b.n) && (
          <motion.button key={`${g.round}-${b.n}`} onClick={() => {
            if (b.n === task.target) { sfx('pop'); setPopped((p) => [...p, b.n]); g.win(); }
            else { setBad(b.n); g.wrong(); setTimeout(() => setBad(null), 400); }
          }}
            initial={{ y: 440 }} animate={{ y: b.top, x: bad === b.n ? [0, -8, 8, 0] : 0 }}
            transition={{ duration: b.sp, delay: b.d, ease: 'easeOut' }}
            className="absolute top-0 flex flex-col items-center" style={{ left: `${b.x}%` }}>
            <span className="grid h-[72px] w-[60px] place-items-center rounded-[50%_50%_48%_48%] text-[28px] font-black text-white shadow-[inset_-6px_-8px_0_rgba(0,0,0,.12)]" style={{ background: b.c }}>{b.n}</span>
            <span className="h-14 w-px bg-ink/30" />
          </motion.button>
        ))}
      </div>
      <Confetti burst={g.burst} />
    </GameShell>
  );
}

/* 8. Soyasini top */
const SHADOW_POOL = ['rabbit', 'cat', 'dog', 'elephant', 'horse', 'turtle', 'bird', 'fish', 'snail', 'duck', 'owl', 'penguin', 'hedgehog', 'squirrel', 'lion', 'whale', 'dino', 'unicorn', 'butterfly', 'car', 'rocket', 'teddy'];
export function ShadowGame({ level, onBack }: Props) {
  const g = useRounds();
  const n = level === 'easy' ? 3 : level === 'mid' ? 4 : 6;
  const task = useMemo(() => { const opts = shuffle(SHADOW_POOL).slice(0, n); return { a: opts[rand(0, n - 1)], opts }; }, [g.round, n]); // eslint-disable-line react-hooks/exhaustive-deps
  const [st, setSt] = useState<Record<string, St>>({});
  useEffect(() => setSt({}), [g.round]);
  return (
    <GameShell title="Soyasini top" onBack={onBack} round={g.round} stars={g.stars} onReplay={g.reset}>
      <h2 className="mt-1 text-[22px] font-extrabold">Bu kimning soyasi?</h2>
      <div className="mt-4 grid h-[210px] place-items-center rounded-[28px] bg-white shadow-soft">
        <motion.div key={g.round} initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
          <Emoji3D name={task.a} size={150} style={{ filter: st[task.a] === 'ok' ? 'none' : 'brightness(0) opacity(.75)', transition: 'filter .5s' }} />
        </motion.div>
      </div>
      <div className={`mt-5 grid gap-3 ${n === 3 ? 'grid-cols-3' : n === 4 ? 'grid-cols-2' : 'grid-cols-3'}`}>
        {task.opts.map((o) => (
          <Choice key={o} state={st[o] || ''} onClick={() => { if (st[o] || st[task.a] === 'ok') return; if (o === task.a) { setSt((s) => ({ ...s, [o]: 'ok' })); g.win(); } else { setSt((s) => ({ ...s, [o]: 'bad' })); g.wrong(); } }}>
            <Emoji3D name={o} size={58} />
          </Choice>
        ))}
      </div>
      <Confetti burst={g.burst} />
    </GameShell>
  );
}

/* 9. Ortiqchasini top */
const GROUPS: { name: string; items: string[] }[] = [
  { name: 'Mevalar', items: ['apple', 'pear', 'banana', 'strawberry', 'grapes', 'watermelon', 'lemon'] },
  { name: 'Sabzavotlar', items: ['tomato', 'cucumber', 'potato', 'onion', 'turnip'] },
  { name: 'Hayvonlar', items: ['cat', 'dog', 'horse', 'cow', 'sheep', 'goat', 'rabbit', 'fox', 'bear', 'lion'] },
  { name: 'Transport', items: ['car', 'bus', 'bike', 'rocket', 'ambulance', 'police'] },
  { name: 'Kiyimlar', items: ['hat', 'shoe', 'gloves', 'scarf'] },
  { name: 'Qushlar', items: ['bird', 'owl', 'duck', 'penguin', 'chicken', 'crow'] },
  { name: 'Hasharotlar', items: ['bee', 'butterfly', 'ladybug', 'ant', 'grasshopper', 'snail'] }
];
export function OddGame({ level, onBack }: Props) {
  const g = useRounds();
  const n = level === 'easy' ? 3 : level === 'mid' ? 4 : 5;
  const task = useMemo(() => {
    const [a, b] = shuffle(GROUPS);
    const same = shuffle(a.items).slice(0, n - 1);
    const odd = b.items[rand(0, b.items.length - 1)];
    return { group: a.name, odd, opts: shuffle([...same, odd]) };
  }, [g.round, n]); // eslint-disable-line react-hooks/exhaustive-deps
  const [st, setSt] = useState<Record<string, St>>({});
  useEffect(() => setSt({}), [g.round]);
  return (
    <GameShell title="Ortiqchasini top" onBack={onBack} round={g.round} stars={g.stars} onReplay={g.reset}>
      <h2 className="mt-1 text-[22px] font-extrabold">Qaysi biri ortiqcha?</h2>
      <p className="mt-1 text-[14px] font-bold text-mute">{st[task.odd] === 'ok' ? `To‘g‘ri! Qolganlari: ${task.group.toLowerCase()}.` : 'Bittasi boshqalarga o‘xshamaydi.'}</p>
      <div className={`mt-5 grid gap-3 ${n === 4 ? 'grid-cols-2' : 'grid-cols-3'}`}>
        {task.opts.map((o) => (
          <Choice key={o} state={st[o] || ''} onClick={() => { if (st[o] || st[task.odd] === 'ok') return; if (o === task.odd) { setSt((s) => ({ ...s, [o]: 'ok' })); g.win(); } else { setSt((s) => ({ ...s, [o]: 'bad' })); g.wrong(); } }}>
            <Emoji3D name={o} size={62} />
          </Choice>
        ))}
      </div>
      <Confetti burst={g.burst} />
    </GameShell>
  );
}

/* 10. Keyingisi qaysi? (naqsh) */
export function PatternGame({ level, onBack }: Props) {
  const g = useRounds();
  const task = useMemo(() => {
    const pool = shuffle(['apple', 'star', 'heart2', 'circle', 'triangle', 'square', 'sun', 'moon', 'flower', 'leaf', 'fish', 'ball']);
    const unit = level === 'easy' ? [pool[0], pool[1]] : level === 'mid' ? shuffle([[pool[0], pool[0], pool[1]], [pool[0], pool[1], pool[2]]])[0] : [pool[0], pool[1], pool[1], pool[2]];
    const len = unit.length * 2 + 1;
    const seq = Array.from({ length: len }, (_, i) => unit[i % unit.length]);
    const a = unit[len % unit.length];
    const opts = shuffle([...new Set([a, ...unit, pool[3]])]).slice(0, 3);
    if (!opts.includes(a)) opts[0] = a;
    return { seq, a, opts: shuffle(opts) };
  }, [g.round, level]); // eslint-disable-line react-hooks/exhaustive-deps
  const [st, setSt] = useState<Record<string, St>>({});
  useEffect(() => setSt({}), [g.round]);
  const solved = st[task.a] === 'ok';
  return (
    <GameShell title="Keyingisi qaysi?" onBack={onBack} round={g.round} stars={g.stars} onReplay={g.reset}>
      <h2 className="mt-1 text-[22px] font-extrabold">Qatorni davom ettir</h2>
      <div className="mt-4 flex flex-wrap items-center justify-center gap-1.5 rounded-[28px] bg-white p-4 shadow-soft">
        {task.seq.map((s, i) => <motion.span key={`${g.round}-${i}`} initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: i * 0.06 }}><Emoji3D name={s} size={44} /></motion.span>)}
        <span className={`grid h-[52px] w-[52px] place-items-center rounded-[16px] border-[3px] border-dashed ${solved ? 'border-solid-green bg-tint-mint' : 'border-brand/50'}`}>
          {solved ? <Emoji3D name={task.a} size={44} /> : <span className="text-[26px] font-black text-brand">?</span>}
        </span>
      </div>
      <div className="mt-5 grid grid-cols-3 gap-3">
        {task.opts.map((o) => (
          <Choice key={o} state={st[o] || ''} onClick={() => { if (st[o] || solved) return; if (o === task.a) { setSt((s) => ({ ...s, [o]: 'ok' })); g.win(); } else { setSt((s) => ({ ...s, [o]: 'bad' })); g.wrong(); } }}>
            <Emoji3D name={o} size={56} />
          </Choice>
        ))}
      </div>
      <Confetti burst={g.burst} />
    </GameShell>
  );
}
