'use client';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Pause, Play, RotateCcw, Volume2 } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Item, Screen, Segmented } from '@/components/screen';
import { Emoji3D } from '@/components/Emoji3D';
import { Button, tap } from '@/components/ui';
import { Confetti, rand, sfx, shuffle, speak, speakIn } from '@/components/fun';
import { artic, colorsWords, emotions, emotionStories, japaneseCount, karateMoves, roadQuiz, subjects, words, type Practice as Kind } from '@/lib/subjects';

const TITLES: Record<Kind, string> = {
  abacus: 'Abakus', artic: 'Til mashqlari', chess: 'Shaxmat donalari', karate: 'Karate qizishi',
  emotions: 'Tuyg‘ular', traffic: 'Svetofor', 'words-ru': 'Ruscha so‘zlar', 'words-en': 'Inglizcha so‘zlar'
};

/* Yo'l: practice/<tur> yoki practice/<tur>.<oy>.<hafta> (oy: sentabr = 0 … may = 8) */
export function PracticeScreen({ kind, onBack }: { kind: string; onBack: () => void }) {
  const [raw, mStr, wStr] = (kind ?? '').split('.');
  const k = (raw in TITLES ? raw : 'abacus') as Kind;
  const mi = mStr !== undefined && mStr !== '' && !Number.isNaN(Number(mStr)) ? Math.max(0, Math.min(8, Number(mStr))) : undefined;
  const wk = wStr !== undefined && !Number.isNaN(Number(wStr)) ? Math.max(0, Math.min(3, Number(wStr))) : 0;
  const subj = subjects.find((x) => x.practice === k);
  const month = mi !== undefined && subj ? subj.plan[mi] : undefined;
  return (
    <Screen title={TITLES[k]} onBack={onBack}>
      {month && subj && (
        <Item className="mb-4 rounded-[22px] p-4" style={{ background: subj.tint }}>
          <div className="text-[13px] font-extrabold" style={{ color: subj.color }}>{month.m} · {month.topic}</div>
          <div className="mt-1 text-[16.5px] font-extrabold leading-tight">{wk + 1}-hafta: {month.weeks[wk]}</div>
        </Item>
      )}
      {k === 'abacus' && <Abacus month={mi} />}
      {k === 'artic' && <Artic start={mi === undefined ? 0 : (mi * 2) % artic.length} />}
      {k === 'chess' && <Chess month={mi} />}
      {k === 'karate' && <Karate />}
      {k === 'emotions' && <Emotions month={mi} />}
      {k === 'traffic' && <Traffic month={mi} />}
      {k === 'words-ru' && <Words lang="ru" month={mi} />}
      {k === 'words-en' && <Words lang="en" month={mi} />}
    </Screen>
  );
}

/* ── 1. Abakus (soroban): 2 ustun, o'nlik va birlik ── */
type Rod = { up: boolean; low: number };
const rodVal = (r: Rod) => (r.up ? 5 : 0) + r.low;
function Abacus({ month }: { month?: number }) {
  const startBig = month !== undefined && month >= 5;
  const [mode, setMode] = useState<'free' | 'task'>('task');
  const [rods, setRods] = useState<Rod[]>([{ up: false, low: 0 }, { up: false, low: 0 }]);
  const [lvl, setLvl] = useState<'small' | 'big'>(startBig ? 'big' : 'small');
  const [target, setTarget] = useState(() => (startBig ? rand(10, 99) : month !== undefined && month <= 1 ? rand(1, 4) : rand(1, 9)));
  const [burst, setBurst] = useState(0);
  const [score, setScore] = useState(0);
  const [bad, setBad] = useState(false);
  const value = rodVal(rods[0]) * 10 + rodVal(rods[1]);
  const next = (l = lvl) => { setRods([{ up: false, low: 0 }, { up: false, low: 0 }]); setTarget(l === 'small' ? rand(1, 9) : rand(10, 99)); setBad(false); };
  const set = (i: number, f: (r: Rod) => Rod) => { sfx('tap'); setRods((rs) => rs.map((r, j) => (j === i ? f(r) : r))); setBad(false); };
  const check = () => { if (value === target) { sfx('win'); speak('Barakalla!'); setBurst((b) => b + 1); setScore((s) => s + 1); setTimeout(() => next(), 900); } else { sfx('bad'); setBad(true); } };
  return (
    <>
      <Item><Segmented value={mode} onChange={(m) => { setMode(m); next(); }} options={[{ key: 'task', label: 'Sonni qo‘y' }, { key: 'free', label: 'Erkin sanash' }]} /></Item>
      {mode === 'task' && (
        <Item className="mt-3 flex items-center justify-between rounded-[22px] bg-tint-peach p-4">
          <div><div className="text-[13px] font-extrabold text-solid-orange">Abakusda qo‘ying</div><div className="text-[44px] font-black leading-none">{target}</div></div>
          <div className="flex flex-col items-end gap-2">
            <div className="flex gap-1.5">{(['small', 'big'] as const).map((l) => <button key={l} onClick={() => { setLvl(l); next(l); }} className={`rounded-full px-3 py-1 text-[12.5px] font-extrabold ${lvl === l ? 'bg-solid-orange text-white' : 'bg-white text-solid-orange'}`}>{l === 'small' ? '1–9' : '10–99'}</button>)}</div>
            <span className="text-[14px] font-extrabold">⭐ {score}</span>
          </div>
        </Item>
      )}
      <Item className="mt-4">
        <div className={`mx-auto w-full max-w-[300px] rounded-[26px] border-[10px] border-[#8A5A3B] bg-[#F7E7CF] p-3`}>
          <div className="flex justify-center gap-10">
            {rods.map((r, i) => (
              <div key={i} className="relative flex w-[64px] flex-col items-center">
                <span className="absolute inset-y-0 left-1/2 w-1.5 -translate-x-1/2 rounded-full bg-[#8A5A3B]" />
                {/* yuqori tosh (5): pastga tushsa hisobda */}
                <div className={`relative flex h-[86px] w-full flex-col items-center ${r.up ? 'justify-end' : 'justify-start'}`}>
                  <motion.button layout aria-label="Besh" onClick={() => set(i, (x) => ({ ...x, up: !x.up }))}
                    className={`relative z-10 h-[34px] w-[64px] rounded-[50%] shadow-md ${r.up ? 'bg-[radial-gradient(circle_at_35%_30%,#8EC5FF,#3B82F6)]' : 'bg-[radial-gradient(circle_at_35%_30%,#FF9AB3,#E8174A)]'}`} />
                </div>
                <div className="relative z-10 my-1 h-2 w-[86px] rounded bg-[#5B3A26]" />
                {/* pastki toshlar (1): yuqoriga chiqsa hisobda */}
                <div className="relative flex h-[190px] w-full flex-col items-center gap-1">
                  {[0, 1, 2, 3].filter((k) => k < r.low).map((k) => (
                    <motion.button layout key={k} aria-label="Bir" onClick={() => set(i, (x) => ({ ...x, low: k }))}
                      className="relative z-10 h-[34px] w-[64px] shrink-0 rounded-[50%] bg-[radial-gradient(circle_at_35%_30%,#8EC5FF,#3B82F6)] shadow-md" />
                  ))}
                  <span className="flex-1" />
                  {[0, 1, 2, 3].filter((k) => k >= r.low).map((k) => (
                    <motion.button layout key={k} aria-label="Bir" onClick={() => set(i, (x) => ({ ...x, low: k + 1 }))}
                      className="relative z-10 h-[34px] w-[64px] shrink-0 rounded-[50%] bg-[radial-gradient(circle_at_35%_30%,#FFE08A,#F5B400)] shadow-md" />
                  ))}
                </div>
                <div className="mt-2 text-[12px] font-extrabold text-[#8A5A3B]">{i === 0 ? 'o‘nlik' : 'birlik'}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-3 text-center text-[13px] font-bold text-mute">Yuqoridagi tosh 5 ga, pastdagilar 1 ga teng. Ko‘k rangga kirgan toshlar hisobda.</div>
      </Item>
      <Item className="mt-4 flex items-center gap-2.5">
        <div className="flex-1 rounded-[20px] bg-white p-3 text-center shadow-soft"><span className="text-[13px] font-bold text-mute">Abakusda: </span><span className="text-[26px] font-black">{value}</span></div>
        <motion.button whileTap={tap} onClick={() => { setRods([{ up: false, low: 0 }, { up: false, low: 0 }]); setBad(false); }} aria-label="Tozalash" className="grid h-14 w-14 place-items-center rounded-full bg-white shadow-soft"><RotateCcw /></motion.button>
        {mode === 'task' && <motion.button whileTap={tap} onClick={check} className="flex h-14 items-center gap-1.5 rounded-full bg-solid-orange px-5 text-[16px] font-extrabold text-white"><Check />Tekshir</motion.button>}
      </Item>
      {bad && <Item className="mt-3 text-center text-[14.5px] font-extrabold text-brand">Hali emas. Toshlarni yana sanab ko‘r!</Item>}
      <Confetti burst={burst} />
    </>
  );
}

/* ── 2. Artikulyatsion gimnastika ── */
function useTimer(secs: number, onEnd: () => void) {
  const [left, setLeft] = useState(secs);
  const [run, setRun] = useState(false);
  const end = useRef(onEnd); end.current = onEnd;
  useEffect(() => { setLeft(secs); setRun(false); }, [secs]);
  useEffect(() => {
    if (!run) return;
    if (left <= 0) { setRun(false); end.current(); return; }
    const t = setTimeout(() => setLeft((l) => l - 1), 1000);
    return () => clearTimeout(t);
  }, [run, left]);
  return { left, run, start: () => { if (left <= 0) setLeft(secs); setRun(true); }, stop: () => setRun(false), reset: () => { setRun(false); setLeft(secs); } };
}

function Artic({ start = 0 }: { start?: number }) {
  const [i, setI] = useState(start);
  const [done, setDone] = useState<number[]>([]);
  const [burst, setBurst] = useState(0);
  const ex = artic[i];
  const t = useTimer(10, () => { sfx('ok'); setDone((d) => (d.includes(i) ? d : [...d, i])); if (done.length + 1 >= artic.length) setBurst((b) => b + 1); });
  const go = (n: number) => { t.reset(); setI((n + artic.length) % artic.length); };
  return (
    <>
      <Item className="rounded-[28px] bg-tint-pink p-5 text-center">
        <div className="text-[13px] font-extrabold text-brand">{i + 1}/{artic.length} · Ko‘zgu oldida bajaring</div>
        <motion.div key={i} initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="mt-2 flex justify-center">
          <motion.div animate={t.run ? { scale: [1, 1.08, 1] } : {}} transition={{ repeat: Infinity, duration: 1 }}><Emoji3D name={ex.art} size={120} /></motion.div>
        </motion.div>
        <div className="mt-2 text-[24px] font-extrabold">«{ex.name}»</div>
        <p className="mt-2 text-[15px] font-semibold leading-relaxed text-ink/75">{ex.how}</p>
        <div className="relative mx-auto mt-4 grid h-24 w-24 place-items-center">
          <svg viewBox="0 0 100 100" className="absolute inset-0 -rotate-90"><circle cx="50" cy="50" r="44" fill="none" stroke="#fff" strokeWidth="10" /><circle cx="50" cy="50" r="44" fill="none" stroke="#E8174A" strokeWidth="10" strokeLinecap="round" strokeDasharray={276} strokeDashoffset={276 * (t.left / 10)} style={{ transition: 'stroke-dashoffset 1s linear' }} /></svg>
          <span className="text-[30px] font-black">{t.left}</span>
        </div>
      </Item>
      <Item className="mt-4 grid grid-cols-3 gap-2.5">
        <Button variant="soft" onClick={() => go(i - 1)}>Oldingi</Button>
        <Button onClick={() => (t.run ? t.stop() : (speak(ex.name), t.start()))}>{t.run ? <Pause size={18} /> : <Play size={18} />}{t.run ? 'To‘xta' : 'Boshla'}</Button>
        <Button variant="soft" onClick={() => go(i + 1)}>Keyingi</Button>
      </Item>
      <Item className="mt-4 flex flex-wrap justify-center gap-1.5">
        {artic.map((a, k) => <button key={k} onClick={() => go(k)} className={`rounded-full px-3 py-1.5 text-[12.5px] font-extrabold ${k === i ? 'bg-brand text-white' : done.includes(k) ? 'bg-tint-mint text-solid-green' : 'bg-white text-ink/60'}`}>{done.includes(k) ? '✓ ' : ''}{a.name}</button>)}
      </Item>
      {done.length === artic.length && <Item className="mt-3 text-center text-[16px] font-extrabold text-solid-green">Hamma mashqlar bajarildi. Barakalla!</Item>}
      <Confetti burst={burst} />
    </>
  );
}

/* ── 3. Shaxmat: donani yulduzga yetkaz ── */
type Piece = 'rook' | 'bishop' | 'queen' | 'king' | 'knight' | 'pawn';
const GLYPH: Record<Piece, string> = { king: '♔', queen: '♕', rook: '♖', bishop: '♗', knight: '♘', pawn: '♙' };
const PNAME: Record<Piece, string> = { king: 'Shoh', queen: 'Farzin', rook: 'Ruh', bishop: 'Fil', knight: 'Ot', pawn: 'Piyoda' };
const PHOW: Record<Piece, string> = {
  rook: 'Ruh to‘g‘ri chiziqda yuradi: oldinga, orqaga, o‘ngga, chapga, istalgancha.',
  bishop: 'Fil faqat diagonal bo‘ylab, o‘z rangidagi katakchalarda yuradi.',
  queen: 'Farzin ham to‘g‘ri, ham diagonal yuradi. U eng kuchli dona.',
  king: 'Shoh har tomonga faqat bitta katak yuradi.',
  knight: 'Ot «G» harfi bo‘lib sakraydi: ikki katak to‘g‘ri, bir katak yonga.',
  pawn: 'Piyoda faqat oldinga bitta katak yuradi. Birinchi yurishda ikki katak ham mumkin.'
};
function moves(p: Piece, x: number, y: number): [number, number][] {
  const out: [number, number][] = [];
  const ok = (a: number, b: number) => a >= 0 && a < 8 && b >= 0 && b < 8;
  const ray = (dx: number, dy: number) => { for (let k = 1; k < 8; k++) { const a = x + dx * k, b = y + dy * k; if (!ok(a, b)) break; out.push([a, b]); } };
  if (p === 'rook' || p === 'queen') [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([a, b]) => ray(a, b));
  if (p === 'bishop' || p === 'queen') [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(([a, b]) => ray(a, b));
  if (p === 'king') for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) if ((a || b) && ok(x + a, y + b)) out.push([x + a, y + b]);
  if (p === 'knight') [[1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]].forEach(([a, b]) => ok(x + a, y + b) && out.push([x + a, y + b]));
  if (p === 'pawn') { if (ok(x, y - 1)) out.push([x, y - 1]); if (y === 6) out.push([x, y - 2]); }
  return out;
}
const MONTH_PIECE: Piece[] = ['rook', 'pawn', 'rook', 'queen', 'king', 'king', 'knight', 'queen', 'bishop'];
function Chess({ month }: { month?: number }) {
  const [p, setP] = useState<Piece>(month !== undefined ? MONTH_PIECE[month] : 'rook');
  const [pos, setPos] = useState<[number, number]>([3, 4]);
  const [star, setStar] = useState<[number, number]>([3, 0]);
  const [count, setCount] = useState(0);
  const [burst, setBurst] = useState(0);
  const [wrong, setWrong] = useState<string | null>(null);
  const legal = useMemo(() => moves(p, pos[0], pos[1]), [p, pos]);
  const newStar = (piece: Piece, from: [number, number]) => { const m = moves(piece, from[0], from[1]); setStar(m.length ? m[rand(0, m.length - 1)] : from); };
  const pick = (piece: Piece) => { const start: [number, number] = piece === 'pawn' ? [rand(0, 7), 6] : [rand(2, 5), rand(2, 5)]; setP(piece); setPos(start); newStar(piece, start); speak(PNAME[piece]); };
  const click = (x: number, y: number) => {
    if (x === pos[0] && y === pos[1]) return;
    if (!legal.some(([a, b]) => a === x && b === y)) { sfx('bad'); setWrong(`${x}${y}`); setTimeout(() => setWrong(null), 400); return; }
    setPos([x, y]); sfx('pop');
    if (x === star[0] && y === star[1]) {
      sfx('win'); setBurst((b) => b + 1); setCount((c) => c + 1);
      const from: [number, number] = p === 'pawn' && y <= 1 ? [x, 6] : [x, y];
      setTimeout(() => { if (p === 'pawn' && y <= 1) setPos(from); newStar(p, from); }, 600);
    }
  };
  return (
    <>
      <Item className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4">
        {(Object.keys(GLYPH) as Piece[]).map((k) => (
          <button key={k} onClick={() => pick(k)} className={`flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-2 text-[14px] font-extrabold ${p === k ? 'bg-ink text-white' : 'bg-white text-ink shadow-soft'}`}><span className="text-[20px] leading-none">{GLYPH[k]}</span>{PNAME[k]}</button>
        ))}
      </Item>
      <Item className="mt-3 rounded-[20px] bg-tint-lavender p-3 text-[14px] font-bold leading-snug">{PHOW[p]} <span className="text-solid-purple">Yulduzni oling!</span> <span className="whitespace-nowrap">⭐ {count}</span></Item>
      <Item className="mt-3">
        <div className="grid aspect-square w-full grid-cols-8 overflow-hidden rounded-[18px] border-4 border-[#6B4A35] shadow-soft">
          {Array.from({ length: 64 }, (_, n) => {
            const x = n % 8, y = Math.floor(n / 8);
            const dark = (x + y) % 2 === 1;
            const can = legal.some(([a, b]) => a === x && b === y);
            const here = pos[0] === x && pos[1] === y;
            const isStar = star[0] === x && star[1] === y;
            return (
              <button key={n} onClick={() => click(x, y)} className={`relative grid place-items-center ${dark ? 'bg-[#B58863]' : 'bg-[#F0D9B5]'} ${wrong === `${x}${y}` ? 'bg-brand/60' : ''}`}>
                {can && !here && <span className={`absolute rounded-full ${isStar ? 'inset-1 ring-4 ring-solid-green/70' : 'h-3 w-3 bg-solid-green/55'}`} />}
                {isStar && !here && <span className="relative text-[22px]">⭐</span>}
                {here && <motion.span layoutId="piece" className="relative text-[34px] leading-none drop-shadow">{GLYPH[p]}</motion.span>}
              </button>
            );
          })}
        </div>
        <div className="mt-2 text-center text-[12.5px] font-bold text-mute">Yashil nuqtalar: dona bora oladigan joylar</div>
      </Item>
      <Confetti burst={burst} />
    </>
  );
}

/* ── 4. Karate qizishi ── */
function Karate() {
  const [i, setI] = useState(-1);
  const [left, setLeft] = useState(0);
  const [pause, setPause] = useState(false);
  const mv = i >= 0 && i < karateMoves.length ? karateMoves[i] : null;
  useEffect(() => { if (mv) { setLeft(mv.secs); speak(mv.name); } }, [i]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (!mv || pause) return;
    if (left <= 0) { sfx('ok'); setI((x) => x + 1); return; }
    const t = setTimeout(() => {
      setLeft((l) => l - 1);
      if (/zuki|geri/i.test(mv.name)) { const k = mv.secs - left; if (k % 2 === 0) speakIn(japaneseCount[(k / 2) % 10], 'en'); }
    }, 1000);
    return () => clearTimeout(t);
  }, [left, mv, pause]);
  if (i < 0) return (
    <Item className="rounded-[28px] bg-tint-mint p-6 text-center">
      <Emoji3D name="karate" size={130} className="mx-auto" />
      <div className="mt-2 text-[22px] font-extrabold">Karate qizishi</div>
      <p className="mt-2 text-[14.5px] font-semibold text-ink/70">{karateMoves.length} ta mashq, taxminan 3 daqiqa. Yalangoyoq, keng joyda bajaring.</p>
      <div className="mt-4 flex flex-wrap justify-center gap-1.5">{japaneseCount.map((j, k) => <span key={j} className="rounded-full bg-white px-2.5 py-1 text-[12.5px] font-extrabold">{k + 1} · {j}</span>)}</div>
      <div className="mt-5"><Button onClick={() => setI(0)}><Play size={18} />Boshladik! Osu!</Button></div>
    </Item>
  );
  if (!mv) return (
    <Item className="rounded-[28px] bg-tint-mint p-6 text-center">
      <Emoji3D name="medal" size={130} className="mx-auto" />
      <div className="mt-2 text-[24px] font-extrabold">Osu! Zo‘r bajarding!</div>
      <div className="mt-5"><Button onClick={() => setI(0)}><RotateCcw size={18} />Yana bir bor</Button></div>
      <Confetti burst={1} />
    </Item>
  );
  return (
    <>
      <div className="h-2.5 overflow-hidden rounded-full bg-white"><motion.div className="h-full bg-solid-green" animate={{ width: `${(i / karateMoves.length) * 100}%` }} /></div>
      <Item className="mt-4 rounded-[28px] bg-tint-mint p-6 text-center">
        <div className="text-[13px] font-extrabold text-solid-green">{i + 1}/{karateMoves.length}</div>
        <motion.div key={i} initial={{ scale: 0.5 }} animate={{ scale: 1 }}><motion.div animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 1.2 }}><Emoji3D name={mv.art} size={120} className="mx-auto" /></motion.div></motion.div>
        <div className="mt-2 text-[24px] font-extrabold">{mv.name}</div>
        <p className="mt-2 text-[15px] font-semibold leading-relaxed text-ink/75">{mv.how}</p>
        <div className="mt-4 text-[56px] font-black leading-none text-solid-green">{left}</div>
      </Item>
      <Item className="mt-4 grid grid-cols-2 gap-2.5">
        <Button variant="soft" onClick={() => setPause((x) => !x)}>{pause ? <Play size={18} /> : <Pause size={18} />}{pause ? 'Davom' : 'Pauza'}</Button>
        <Button onClick={() => setI((x) => x + 1)}>Keyingi</Button>
      </Item>
    </>
  );
}

/* ── 5. Tuyg'ular va shar nafasi ── */
function Emotions({ month }: { month?: number }) {
  const [tab, setTab] = useState<'game' | 'breath'>(month === 2 || month === 6 ? 'breath' : 'game');
  return (
    <>
      <Item><Segmented value={tab} onChange={setTab} options={[{ key: 'game', label: 'Kim qanday his qildi?' }, { key: 'breath', label: 'Shar nafasi' }]} /></Item>
      <div className="mt-4">{tab === 'game' ? <EmoGame /> : <Breath />}</div>
    </>
  );
}
function EmoGame() {
  const [n, setN] = useState(0);
  const [pick, setPick] = useState<string | null>(null);
  const [burst, setBurst] = useState(0);
  const order = useMemo(() => shuffle(emotionStories), []);
  const st = order[n % order.length];
  const opts = useMemo(() => shuffle([st.a, ...shuffle(emotions.map((e) => e.key).filter((k) => k !== st.a)).slice(0, 2)]), [st]);
  const right = pick === st.a;
  const em = emotions.find((e) => e.key === st.a)!;
  return (
    <>
      <Item className="rounded-[26px] bg-tint-lavender p-5 text-center">
        <Emoji3D name="speech" size={60} className="mx-auto" />
        <p className="mt-2 text-[18px] font-extrabold leading-snug">{st.text}</p>
        <button onClick={() => speak(st.text)} className="mt-2 inline-flex items-center gap-1 text-[13px] font-extrabold text-solid-purple"><Volume2 size={15} />Tinglash</button>
        <div className="mt-1 text-[14px] font-bold text-ink/60">U o‘zini qanday his qildi?</div>
      </Item>
      <Item className="mt-4 grid grid-cols-3 gap-2.5">
        {opts.map((k) => {
          const e = emotions.find((x) => x.key === k)!;
          const state = pick === k ? (k === st.a ? 'ok' : 'bad') : '';
          return (
            <motion.button key={k} whileTap={tap} animate={state === 'bad' ? { x: [0, -6, 6, 0] } : {}} onClick={() => { if (right) return; setPick(k); if (k === st.a) { sfx('win'); setBurst((b) => b + 1); speak(e.uz); } else sfx('bad'); }}
              className={`flex flex-col items-center rounded-[22px] p-3 shadow-soft ${state === 'ok' ? 'bg-tint-mint ring-4 ring-solid-green' : state === 'bad' ? 'bg-tint-pink' : 'bg-white'}`}>
              <Emoji3D name={k} size={58} /><span className="mt-1 text-[13px] font-extrabold">{e.uz}</span>
            </motion.button>
          );
        })}
      </Item>
      <AnimatePresence>{right && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-4 rounded-[22px] bg-white p-4 text-center shadow-soft">
          <div className="text-[15px] font-extrabold text-solid-green">To‘g‘ri! {em.uz}.</div>
          <div className="mt-1 text-[14px] font-semibold text-ink/70">{em.tip}</div>
          <div className="mt-3"><Button onClick={() => { setPick(null); setN((x) => x + 1); }}>Keyingisi</Button></div>
        </motion.div>
      )}</AnimatePresence>
      <Confetti burst={burst} />
    </>
  );
}
function Breath() {
  const [on, setOn] = useState(false);
  const [phase, setPhase] = useState<'in' | 'out'>('in');
  const [cycles, setCycles] = useState(0);
  useEffect(() => {
    if (!on) return;
    if (cycles >= 5) { setOn(false); speak('Barakalla, endi tinchlandik'); return; }
    speak(phase === 'in' ? 'Nafas ol' : 'Sekin chiqar');
    const t = setTimeout(() => { if (phase === 'in') setPhase('out'); else { setPhase('in'); setCycles((c) => c + 1); } }, 4000);
    return () => clearTimeout(t);
  }, [on, phase, cycles]);
  return (
    <Item className="rounded-[28px] bg-tint-sky p-6 text-center">
      <div className="text-[15px] font-bold text-ink/70">Jahl chiqsa yoki xavotir bo‘lsa: burundan nafas olib sharni shishiramiz, og‘izdan sekin chiqaramiz.</div>
      <div className="relative mx-auto mt-6 grid h-56 place-items-center">
        <motion.div animate={{ scale: on ? (phase === 'in' ? 1.5 : 0.8) : 1 }} transition={{ duration: 4, ease: 'easeInOut' }}><Emoji3D name="balloon" size={120} /></motion.div>
      </div>
      <div className="text-[24px] font-extrabold text-solid-blue">{on ? (phase === 'in' ? 'Nafas ol…' : 'Sekin chiqar…') : cycles >= 5 ? 'Barakalla!' : 'Tayyormisan?'}</div>
      <div className="mt-1 text-[13px] font-bold text-mute">{Math.min(cycles, 5)}/5</div>
      <div className="mt-4"><Button onClick={() => { setCycles(0); setPhase('in'); setOn((x) => !x); }}>{on ? 'To‘xtatish' : 'Boshlash'}</Button></div>
    </Item>
  );
}

/* ── 6. Svetofor o'yini va viktorina ── */
function Traffic({ month }: { month?: number }) {
  const [tab, setTab] = useState<'light' | 'quiz'>(month !== undefined && month % 2 === 1 ? 'quiz' : 'light');
  return (
    <>
      <Item><Segmented value={tab} onChange={setTab} options={[{ key: 'light', label: 'Svetofor o‘yini' }, { key: 'quiz', label: 'Viktorina' }]} /></Item>
      <div className="mt-4">{tab === 'light' ? <LightGame /> : <RoadQuiz />}</div>
    </>
  );
}
function LightGame() {
  const [light, setLight] = useState<'red' | 'yellow' | 'green'>('red');
  const [step, setStep] = useState(0);
  const [msg, setMsg] = useState('Yashil yonsa, «O‘taman» tugmasini bos!');
  const [burst, setBurst] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setLight((l) => (l === 'red' ? 'yellow' : l === 'yellow' ? 'green' : 'red')), light === 'yellow' ? 1200 : rand(1800, 3200));
    return () => clearTimeout(t);
  }, [light]);
  const go = () => {
    if (light === 'green') { sfx('ok'); const s = step + 1; setStep(s); setMsg('To‘g‘ri! Atrofga qarab o‘tdik.'); if (s % 5 === 0) { setBurst((b) => b + 1); sfx('win'); } }
    else { sfx('bad'); setMsg(light === 'red' ? 'To‘xta! Qizilda o‘tilmaydi.' : 'Sariqda kutamiz, shoshilmaymiz.'); setStep(0); }
  };
  const lamp = (c: 'red' | 'yellow' | 'green', hex: string) => <span className="h-16 w-16 rounded-full transition-all" style={{ background: light === c ? hex : '#3a3a3a', boxShadow: light === c ? `0 0 28px ${hex}` : 'none' }} />;
  return (
    <>
      <Item className="flex items-center gap-5 rounded-[28px] bg-white p-5 shadow-soft">
        <div className="flex flex-col gap-2.5 rounded-[24px] bg-[#222] p-3">{lamp('red', '#FF3B3B')}{lamp('yellow', '#FFC400')}{lamp('green', '#22D36B')}</div>
        <div className="flex-1">
          <div className="text-[15px] font-extrabold leading-snug">{msg}</div>
          <div className="mt-3 flex items-center gap-1">{Array.from({ length: 5 }, (_, k) => <span key={k} className={`h-3 flex-1 rounded-full ${k < step % 5 || (step > 0 && step % 5 === 0) ? 'bg-solid-green' : 'bg-bg'}`} />)}</div>
          <div className="mt-1 text-[12.5px] font-bold text-mute">5 marta to‘g‘ri o‘ting</div>
        </div>
      </Item>
      <Item className="mt-4"><motion.button whileTap={{ scale: 0.95 }} onClick={go} className="flex w-full items-center justify-center gap-2 rounded-[24px] bg-solid-blue py-5 text-[22px] font-extrabold text-white shadow-lift"><Emoji3D name="crosswalk" size={40} />O‘taman</motion.button></Item>
      <Confetti burst={burst} />
    </>
  );
}
function RoadQuiz() {
  const qs = useMemo(() => shuffle(roadQuiz).map((q) => { const o = shuffle(q.opts.map((t, k) => ({ t, ok: k === q.a }))); return { ...q, o }; }), []);
  const [n, setN] = useState(0);
  const [pick, setPick] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [burst, setBurst] = useState(0);
  if (n >= qs.length) return (
    <Item className="rounded-[28px] bg-tint-sky p-6 text-center">
      <Emoji3D name="police" size={120} className="mx-auto" />
      <div className="mt-2 text-[22px] font-extrabold">{qs.length} savoldan {score} tasi to‘g‘ri!</div>
      <p className="mt-1 text-[14px] font-semibold text-ink/70">Sen yo‘l qoidalarini bilasan. Barakalla!</p>
      <div className="mt-4"><Button onClick={() => { setN(0); setScore(0); setPick(null); }}>Qaytadan</Button></div>
      <Confetti burst={1} />
    </Item>
  );
  const q = qs[n];
  return (
    <>
      <Item className="rounded-[26px] bg-tint-sky p-5 text-center">
        <div className="text-[13px] font-extrabold text-solid-blue">{n + 1}/{qs.length}</div>
        <Emoji3D name={q.art} size={88} className="mx-auto mt-1" />
        <p className="mt-2 text-[18px] font-extrabold leading-snug">{q.q}</p>
        <button onClick={() => speak(q.q)} className="mt-1 inline-flex items-center gap-1 text-[13px] font-extrabold text-solid-blue"><Volume2 size={15} />Tinglash</button>
      </Item>
      <div className="mt-4 flex flex-col gap-2.5">
        {q.o.map((o, k) => (
          <motion.button key={k} whileTap={tap} onClick={() => { if (pick !== null) return; setPick(k); if (o.ok) { setScore((s) => s + 1); sfx('ok'); setBurst((b) => b + 1); } else sfx('bad'); setTimeout(() => { setPick(null); setN((x) => x + 1); }, 1300); }}
            className={`rounded-[20px] p-4 text-left text-[16px] font-extrabold shadow-soft ${pick !== null && o.ok ? 'bg-tint-mint text-solid-green ring-4 ring-solid-green' : pick === k ? 'bg-tint-pink text-brand' : 'bg-white'}`}>{o.t}</motion.button>
        ))}
      </div>
      <Confetti burst={burst} />
    </>
  );
}

/* ── 7. So'z kartalari (rus / ingliz) ── */
/* Oylik reja bo'yicha boshlang'ich bo'lim: 0 salomlashish, 1 ranglar, 2 sanash, 3 oila, 4 o'yinchoqlar, 5 hayvonlar, 6 ovqat, 7 kiyim, 8 takrorlash */
const MONTH_THEME: (string | null)[] = ['Oila', null, null, 'Oila', 'O‘yinchoqlar', 'Hayvonlar', 'Ovqat', 'Kiyim', 'Tabiat'];
const NUMS = [
  { n: 1, ru: 'один', en: 'one' }, { n: 2, ru: 'два', en: 'two' }, { n: 3, ru: 'три', en: 'three' }, { n: 4, ru: 'четыре', en: 'four' }, { n: 5, ru: 'пять', en: 'five' },
  { n: 6, ru: 'шесть', en: 'six' }, { n: 7, ru: 'семь', en: 'seven' }, { n: 8, ru: 'восемь', en: 'eight' }, { n: 9, ru: 'девять', en: 'nine' }, { n: 10, ru: 'десять', en: 'ten' }
];
function Words({ lang, month }: { lang: 'ru' | 'en'; month?: number }) {
  const [tab, setTab] = useState<'cards' | 'quiz' | 'colors' | 'nums'>(month === 1 ? 'colors' : month === 2 ? 'nums' : 'cards');
  const themes = [...new Set(words.map((w) => w.theme))];
  const [theme, setTheme] = useState((month !== undefined && MONTH_THEME[month]) || themes[0]);
  const list = words.filter((w) => w.theme === theme);
  return (
    <>
      <Item><Segmented value={tab} onChange={setTab} options={[{ key: 'cards', label: 'Kartalar' }, { key: 'quiz', label: 'Top-chi?' }, { key: 'colors', label: 'Ranglar' }, { key: 'nums', label: 'Sonlar' }]} /></Item>
      {(tab === 'cards' || tab === 'quiz') && (
        <Item className="no-scrollbar -mx-4 mt-3 flex gap-2 overflow-x-auto px-4">
          {themes.map((t) => <button key={t} onClick={() => setTheme(t)} className={`shrink-0 rounded-full px-3.5 py-1.5 text-[13.5px] font-extrabold ${t === theme ? 'bg-brand text-white' : 'bg-white shadow-soft'}`}>{t}</button>)}
        </Item>
      )}
      <div className="mt-4">
        {tab === 'cards' && (
          <div className="grid grid-cols-2 gap-3">
            {list.map((w) => (
              <motion.button key={w.art} whileTap={tap} onClick={() => speakIn(w[lang], lang)} className="flex flex-col items-center rounded-[24px] bg-white p-3 shadow-soft">
                <Emoji3D name={w.art} size={74} />
                <span className="mt-1 text-[19px] font-extrabold">{w[lang]}</span>
                <span className="text-[12.5px] font-bold text-mute">{w.uz}</span>
                <span className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-brand-soft px-2.5 py-0.5 text-[12px] font-extrabold text-brand"><Volume2 size={13} />Tinglash</span>
              </motion.button>
            ))}
          </div>
        )}
        {tab === 'quiz' && <WordQuiz key={theme + lang} lang={lang} list={list} />}
        {tab === 'nums' && (
          <div className="grid grid-cols-2 gap-3">
            {NUMS.map((c) => (
              <motion.button key={c.n} whileTap={tap} onClick={() => speakIn(c[lang], lang)} className="flex flex-col items-center rounded-[22px] bg-white p-3 shadow-soft">
                <span className="text-[40px] font-black leading-none text-brand">{c.n}</span>
                <span className="mt-1 text-[17px] font-extrabold">{c[lang]}</span>
                <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-brand-soft px-2.5 py-0.5 text-[12px] font-extrabold text-brand"><Volume2 size={13} />Tinglash</span>
              </motion.button>
            ))}
          </div>
        )}
        {tab === 'colors' && (
          <div className="grid grid-cols-3 gap-3">
            {colorsWords.map((c) => (
              <motion.button key={c.hex} whileTap={tap} onClick={() => speakIn(c[lang], lang)} className="flex flex-col items-center rounded-[22px] bg-white p-3 shadow-soft">
                <span className="h-14 w-14 rounded-full shadow-inner" style={{ background: c.hex }} />
                <span className="mt-1.5 text-[15px] font-extrabold">{c[lang]}</span>
                <span className="text-[11.5px] font-bold text-mute">{c.uz}</span>
              </motion.button>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
function WordQuiz({ lang, list }: { lang: 'ru' | 'en'; list: typeof words }) {
  const pool = list.length >= 3 ? list : words;
  const [n, setN] = useState(0);
  const [pick, setPick] = useState<string | null>(null);
  const [burst, setBurst] = useState(0);
  const task = useMemo(() => { const a = pool[rand(0, pool.length - 1)]; return { a, opts: shuffle([a, ...shuffle(pool.filter((w) => w.art !== a.art)).slice(0, 2)]) }; }, [n]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { const t = setTimeout(() => speakIn(task.a[lang], lang), 300); return () => clearTimeout(t); }, [task, lang]);
  return (
    <>
      <Item className="rounded-[26px] bg-tint-yellow p-5 text-center">
        <div className="text-[14px] font-bold text-ink/60">Eshit va rasmni top</div>
        <motion.button whileTap={tap} onClick={() => speakIn(task.a[lang], lang)} className="mx-auto mt-3 grid h-20 w-20 place-items-center rounded-full bg-brand text-white shadow-lift"><Volume2 size={36} /></motion.button>
        {pick === task.a.art && <div className="mt-3 text-[22px] font-extrabold">{task.a[lang]} = {task.a.uz}</div>}
      </Item>
      <Item className="mt-4 grid grid-cols-3 gap-2.5">
        {task.opts.map((w) => {
          const st = pick === w.art ? (w.art === task.a.art ? 'ok' : 'bad') : '';
          return (
            <motion.button key={w.art} whileTap={tap} animate={st === 'bad' ? { x: [0, -6, 6, 0] } : {}} onClick={() => {
              if (pick === task.a.art) return; setPick(w.art);
              if (w.art === task.a.art) { sfx('win'); setBurst((b) => b + 1); setTimeout(() => { setPick(null); setN((x) => x + 1); }, 1300); } else sfx('bad');
            }} className={`grid place-items-center rounded-[22px] p-3 shadow-soft ${st === 'ok' ? 'bg-tint-mint ring-4 ring-solid-green' : st === 'bad' ? 'bg-tint-pink' : 'bg-white'}`}>
              <Emoji3D name={w.art} size={70} />
            </motion.button>
          );
        })}
      </Item>
      <Confetti burst={burst} />
    </>
  );
}
