'use client';
import { motion } from 'framer-motion';
import { CalendarCheck2, Stethoscope } from 'lucide-react';
import { useState } from 'react';
import { Item, Screen, Segmented } from '@/components/screen';
import { Emoji3D } from '@/components/Emoji3D';
import { item } from '@/components/ui';
import { health } from '@/lib/demo';
import { Empty } from '@/components/screen';
import { loadHealth, OY, useLiveQuery } from '@/lib/liveApi';

function Chart({ values, labels, color, unit }: { values: number[]; labels: string[]; color: string; unit: string }) {
  const min = Math.min(...values) - 0.6, max = Math.max(...values) + 0.4;
  const W = 320, H = 130, px = (i: number) => 20 + (i * (W - 40)) / (values.length - 1), py = (v: number) => H - 22 - ((v - min) / (max - min)) * (H - 46);
  const d = values.map((v, i) => `${i ? 'L' : 'M'}${px(i)},${py(v)}`).join(' ');
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label="O'sish grafigi">
      <defs><linearGradient id={`g${color.slice(1)}`} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={color} stopOpacity=".25" /><stop offset="1" stopColor={color} stopOpacity="0" /></linearGradient></defs>
      <path d={`${d} L${px(values.length - 1)},${H - 22} L${px(0)},${H - 22} Z`} fill={`url(#g${color.slice(1)})`} />
      <motion.path d={d} fill="none" stroke={color} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.9 }} />
      {values.map((v, i) => (
        <g key={i}>
          <circle cx={px(i)} cy={py(v)} r="5" fill="#fff" stroke={color} strokeWidth="3" />
          <text x={px(i)} y={py(v) - 11} textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#2B2233">{v}</text>
          <text x={px(i)} y={H - 4} textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#9A8FA3">{labels[i]}</text>
        </g>
      ))}
      <text x={W - 4} y={12} textAnchor="end" fontSize="11" fontWeight="700" fill="#9A8FA3">{unit}</text>
    </svg>
  );
}

const fmt = (n: number) => String(Math.round(n * 10) / 10).replace('.', ',');
function LiveHealth({ onBack, data }: { onBack: () => void; data: Awaited<ReturnType<typeof loadHealth>> | null }) {
  const [m, setM] = useState<'h' | 'w'>('h');
  const list = data ?? [];
  const lab = (d: string) => `${Number(d.slice(8, 10))} ${OY[Number(d.slice(5, 7)) - 1].slice(0, 3)}`;
  const hs = list.filter((x) => x.height != null).slice(-6), ws = list.filter((x) => x.weight != null).slice(-6);
  const card = (title: string, arr: typeof list, key: 'height' | 'weight', unit: string, bg: string, art: string) => {
    const last = arr[arr.length - 1], first = arr[0];
    return (
      <Item className={`relative overflow-hidden rounded-[26px] ${bg} p-4 shadow-soft`}>
        <div className="text-[13px] font-bold text-mute">{title}</div>
        <div className="text-[28px] font-black leading-tight">{last ? fmt(last[key]!) : '—'}<span className="text-[15px] font-extrabold text-mute"> {unit}</span></div>
        {arr.length > 1 && <div className="text-[12.5px] font-extrabold text-solid-green">{last[key]! - first[key]! >= 0 ? '+' : ''}{fmt(last[key]! - first[key]!)} {unit}</div>}
        <Emoji3D name={art} size={64} className="absolute -bottom-2 -right-2" />
      </Item>
    );
  };
  const notes = list.filter((x) => x.note).slice().reverse();
  return (
    <Screen title="Salomatlik" onBack={onBack}>
      {data && !list.length ? <Empty art="heart" title="Hozircha o'lchovlar yo'q" text="Bog'cha hamshirasi bo'yi va vaznini o'lchab kiritgach, shu yerda chiqadi." /> : (<>
        <div className="grid grid-cols-2 gap-3">{card('Bo\'yi', hs, 'height', 'sm', 'bg-tint-sky', 'ruler')}{card('Vazni', ws, 'weight', 'kg', 'bg-tint-pink', 'heart')}</div>
        {(hs.length > 1 || ws.length > 1) && (
          <Item className="mt-3 rounded-[26px] bg-white p-4 shadow-soft">
            <Segmented value={m} onChange={setM} options={[{ key: 'h', label: 'Bo’yi' }, { key: 'w', label: 'Vazni' }]} />
            <div className="mt-3">
              {m === 'h' ? (hs.length > 1 ? <Chart key="h" values={hs.map((x) => x.height!)} labels={hs.map((x) => lab(x.day))} color="#3B82F6" unit="sm" /> : <p className="py-6 text-center text-[13px] font-bold text-mute">Grafik uchun kamida 2 ta o&apos;lchov kerak</p>)
                : (ws.length > 1 ? <Chart key="w" values={ws.map((x) => x.weight!)} labels={ws.map((x) => lab(x.day))} color="#E8174A" unit="kg" /> : <p className="py-6 text-center text-[13px] font-bold text-mute">Grafik uchun kamida 2 ta o&apos;lchov kerak</p>)}
            </div>
          </Item>
        )}
        {notes.length > 0 && <Item className="mb-2 mt-6 px-1 text-[17px] font-extrabold">Tibbiy yozuvlar</Item>}
        <div className="flex flex-col gap-2">
          {notes.map((c) => (
            <motion.div key={c.id} variants={item} className="flex items-center gap-3 rounded-[22px] bg-white p-3 shadow-soft">
              <span className="grid h-11 w-11 place-items-center rounded-[14px] bg-tint-sky text-solid-blue"><Stethoscope size={21} /></span>
              <span className="flex-1"><span className="block text-[15px] font-extrabold">{c.note}</span><span className="block text-[12.5px] font-semibold text-mute">{c.day.split('-').reverse().join('.')}</span></span>
            </motion.div>
          ))}
        </div>
      </>)}
    </Screen>
  );
}

export function Health({ onBack }: { onBack: () => void }) {
  const lq = useLiveQuery(loadHealth);
  if (lq.live) return <LiveHealth onBack={onBack} data={lq.data} />;
  return <DemoHealth onBack={onBack} />;
}
function DemoHealth({ onBack }: { onBack: () => void }) {
  const [m, setM] = useState<'h' | 'w'>('h');
  const last = health.measures[health.measures.length - 1], first = health.measures[0];
  return (
    <Screen title="Salomatlik" onBack={onBack}>
      <div className="grid grid-cols-2 gap-3">
        <Item className="relative overflow-hidden rounded-[26px] bg-tint-sky p-4 shadow-soft">
          <div className="text-[13px] font-bold text-mute">Bo&apos;yi</div>
          <div className="text-[28px] font-black leading-tight">{last.height}<span className="text-[15px] font-extrabold text-mute"> sm</span></div>
          <div className="text-[12.5px] font-extrabold text-solid-green">+{(last.height - first.height).toFixed(1)} sm 3 oyda</div>
          <Emoji3D name="ruler" size={64} className="absolute -bottom-2 -right-2" />
        </Item>
        <Item className="relative overflow-hidden rounded-[26px] bg-tint-pink p-4 shadow-soft">
          <div className="text-[13px] font-bold text-mute">Vazni</div>
          <div className="text-[28px] font-black leading-tight">{String(last.weight).replace('.', ',')}<span className="text-[15px] font-extrabold text-mute"> kg</span></div>
          <div className="text-[12.5px] font-extrabold text-solid-green">+{(last.weight - first.weight).toFixed(1).replace('.', ',')} kg 3 oyda</div>
          <Emoji3D name="heart" size={64} className="absolute -bottom-2 -right-2" />
        </Item>
      </div>
      <Item className="mt-3 rounded-[26px] bg-white p-4 shadow-soft">
        <Segmented value={m} onChange={setM} options={[{ key: 'h', label: 'Bo’yi' }, { key: 'w', label: 'Vazni' }]} />
        <div className="mt-3">
          {m === 'h'
            ? <Chart key="h" values={health.measures.map((x) => x.height)} labels={health.measures.map((x) => x.date)} color="#3B82F6" unit="sm" />
            : <Chart key="w" values={health.measures.map((x) => x.weight)} labels={health.measures.map((x) => x.date)} color="#E8174A" unit="kg" />}
        </div>
      </Item>
      <Item className="mb-2 mt-6 px-1 text-[17px] font-extrabold">Tibbiy ko&apos;riklar</Item>
      <div className="flex flex-col gap-2">
        {health.checkups.map((c) => (
          <motion.div key={c.title} variants={item} className="flex items-center gap-3 rounded-[22px] bg-white p-3 shadow-soft">
            <span className={`grid h-11 w-11 place-items-center rounded-[14px] ${c.upcoming ? 'bg-tint-pink text-brand' : 'bg-tint-sky text-solid-blue'}`}>
              {c.upcoming ? <CalendarCheck2 size={21} /> : <Stethoscope size={21} />}
            </span>
            <span className="flex-1"><span className="block text-[15px] font-extrabold">{c.title}</span><span className="block text-[12.5px] font-semibold text-mute">{c.date}</span></span>
            <span className={`rounded-full px-2 py-1 text-[11.5px] font-extrabold ${c.upcoming ? 'bg-brand text-white' : 'bg-tint-mint text-solid-green'}`}>{c.upcoming ? 'Rejada' : 'O’tdi'}</span>
          </motion.div>
        ))}
      </div>
    </Screen>
  );
}
