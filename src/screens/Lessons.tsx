'use client';
import { motion } from 'framer-motion';
import { ChevronRight, Clock, Home as HomeIcon, Play, Target } from 'lucide-react';
import { useRef, useState } from 'react';
import { Item, Screen, Segmented } from '@/components/screen';
import { Emoji3D } from '@/components/Emoji3D';
import { tap } from '@/components/ui';
import { subjects, type Subject } from '@/lib/subjects';

/** Hozirgi o'quv oyi (sentabr = 0 … may = 8; yozda may takrori) va hafta */
export function nowInPlan(d = new Date()) {
  const m = d.getMonth();
  const idx = m >= 8 ? m - 8 : m <= 4 ? m + 4 : 8;
  const week = Math.min(3, Math.floor((d.getDate() - 1) / 7));
  return { idx, week };
}

export function LessonsList({ onBack, go }: { onBack: () => void; go: (p: string) => void }) {
  const { idx, week } = nowInPlan();
  return (
    <Screen title="Mashg‘ulotlar" onBack={onBack}>
      <Item className="rounded-[26px] bg-[linear-gradient(135deg,#EEE6FD,#FCE4EE)] p-4">
        <div className="flex items-center gap-3">
          <Emoji3D name="teacher" size={64} />
          <p className="text-[14px] font-bold leading-snug text-ink/75">Bog‘chadagi 8 ta mashg‘ulot. Har birida shu haftaning mavzusi, uyda qiladigan mashqlar va farzandingiz bilan o‘ynaydigan amaliy mashq bor.</p>
        </div>
      </Item>
      <div className="mt-4 flex flex-col gap-3">
        {subjects.map((s) => (
          <Item key={s.id}>
            <motion.button whileTap={tap} onClick={() => go(`lessons/${s.id}`)} className="flex w-full items-center gap-3 rounded-[24px] bg-white p-3 text-left shadow-soft">
              <span className="grid h-[68px] w-[68px] shrink-0 place-items-center rounded-[20px]" style={{ background: s.tint }}><Emoji3D name={s.art} size={48} /></span>
              <span className="min-w-0 flex-1">
                <span className="block text-[17px] font-extrabold leading-tight">{s.title}</span>
                <span className="mt-1 block truncate text-[13px] font-bold text-mute">Shu hafta: {s.plan[idx].weeks[week]}</span>
                <span className="mt-1 block text-[12px] font-extrabold" style={{ color: s.color }}>{s.perWeek}</span>
              </span>
              <ChevronRight className="text-mute" />
            </motion.button>
          </Item>
        ))}
      </div>
    </Screen>
  );
}

const PRACTICE_LABEL: Record<Subject['practice'], string> = {
  abacus: 'Abakusda sanash', artic: 'Til mashqlari', chess: 'Donalar yurishi', karate: 'Karate qizishi',
  emotions: 'Tuyg‘ular o‘yini', traffic: 'Svetofor va viktorina', 'words-ru': 'Ruscha so‘zlar', 'words-en': 'Inglizcha so‘zlar'
};

export function LessonDetail({ id, onBack, go }: { id: string; onBack: () => void; go: (p: string) => void }) {
  const s = subjects.find((x) => x.id === id) ?? subjects[0];
  const now = nowInPlan();
  const [tab, setTab] = useState<'now' | 'year' | 'goals'>('now');
  const [age, setAge] = useState<'kichik' | 'katta'>('katta');
  const topRef = useRef<HTMLDivElement>(null);
  const [mi, setMi] = useState(now.idx);
  const [wk, setWk] = useState(now.week);
  const isNow = mi === now.idx;
  const month = s.plan[mi];
  const openMonth = (i: number) => { setMi(i); setWk(i === now.idx ? now.week : 0); setTab('now'); topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
  return (
    <Screen title={s.title} onBack={onBack}>
      <div ref={topRef} className="-mt-2 h-0 scroll-mt-24" />
      <Item className="relative overflow-hidden rounded-[28px] p-5" style={{ background: s.tint }}>
        <Emoji3D name={s.art} size={110} className="absolute -right-2 -top-2 rotate-6" />
        <div className="max-w-[68%]">
          <div className="text-[13px] font-extrabold" style={{ color: s.color }}>{month.m} · {month.topic}</div>
          <div className="mt-1 text-[20px] font-extrabold leading-tight">{month.weeks[wk]}</div>
          {!isNow && <div className="mt-1 text-[12.5px] font-extrabold text-ink/55">{wk + 1}-hafta mavzusi</div>}
          <div className="mt-2 flex items-center gap-1.5 text-[12.5px] font-bold text-ink/60"><Clock size={14} />{s.perWeek}</div>
        </div>
        <motion.button whileTap={tap} onClick={() => go(`practice/${s.practice}.${mi}.${wk}`)}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-full py-3 text-[16px] font-extrabold text-white shadow-lift" style={{ background: s.color }}>
          <Play size={18} fill="currentColor" />{PRACTICE_LABEL[s.practice]}
        </motion.button>
      </Item>

      <Item className="mt-4"><Segmented value={tab} onChange={setTab} options={[{ key: 'now', label: isNow ? 'Shu oy' : month.m }, { key: 'year', label: 'Yillik reja' }, { key: 'goals', label: 'Maqsad' }]} /></Item>

      {tab === 'now' && (
        <>
          <Item className="mt-4 rounded-[24px] bg-white p-4 shadow-soft">
            <div className="mb-1 flex items-center justify-between gap-2">
              <span className="text-[16px] font-extrabold">{month.m}: {month.topic}</span>
              {!isNow && <button onClick={() => openMonth(now.idx)} className="shrink-0 rounded-full bg-bg px-3 py-1 text-[12px] font-extrabold" style={{ color: s.color }}>Shu oyga qaytish</button>}
            </div>
            <div className="mb-1.5 text-[12px] font-bold text-mute">Haftani tanlang, keyin yuqoridagi mashqni bajaring</div>
            {month.weeks.map((w, i) => {
              const done = mi < now.idx || (isNow && i < now.week);
              return (
                <button key={i} onClick={() => setWk(i)} className={`flex w-full items-center gap-3 rounded-[14px] px-2 py-2 text-left ${i === wk ? 'bg-bg' : ''}`}>
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full text-[13px] font-black text-white" style={{ background: i === wk || done ? s.color : '#D9CFDA' }}>{done && i !== wk ? '✓' : i + 1}</span>
                  <span className={`flex-1 text-[14.5px] ${i === wk ? 'font-extrabold' : 'font-semibold text-ink/75'}`}>{w}</span>
                  {i === wk && <Play size={14} style={{ color: s.color }} />}
                </button>
              );
            })}
          </Item>
          <Item className="mt-3 rounded-[24px] bg-tint-mint p-4">
            <div className="mb-2 flex items-center gap-2 text-[16px] font-extrabold"><HomeIcon size={18} className="text-solid-green" />Uyda birga qiling</div>
            <ul className="flex flex-col gap-1.5">{s.home.map((h) => <li key={h} className="flex gap-2 text-[14px] font-semibold leading-snug"><span className="text-solid-green">•</span>{h}</li>)}</ul>
          </Item>
          <Item className="mt-3 rounded-[24px] bg-white p-4 shadow-soft">
            <div className="mb-1 text-[16px] font-extrabold">Mashg‘ulot haqida</div>
            <p className="text-[14px] font-semibold leading-relaxed text-ink/75">{s.about}</p>
          </Item>
        </>
      )}

      {tab === 'year' && (
        <div className="mt-4 flex flex-col gap-2.5">
          {s.plan.map((m, i) => (
            <Item key={m.m}>
              <motion.button whileTap={tap} onClick={() => openMonth(i)} className={`w-full rounded-[22px] p-4 text-left ${i === now.idx ? 'bg-white shadow-lift ring-2' : 'bg-white/70'}`} style={i === now.idx ? { ['--tw-ring-color' as string]: s.color } : undefined}>
                <div className="flex items-baseline justify-between gap-2"><span className="text-[15.5px] font-extrabold">{m.m}{i === now.idx && <span className="ml-2 text-[11.5px] font-extrabold" style={{ color: s.color }}>hozir</span>}</span><span className="text-[13px] font-extrabold" style={{ color: s.color }}>{m.topic}</span></div>
                <div className="mt-1.5 text-[13px] font-semibold leading-relaxed text-ink/70">{m.weeks.join(' · ')}</div>
                <div className="mt-2 flex items-center gap-1 text-[12.5px] font-extrabold" style={{ color: s.color }}>Ochish va mashq qilish<ChevronRight size={15} /></div>
              </motion.button>
            </Item>
          ))}
        </div>
      )}

      {tab === 'goals' && (
        <>
          <Item className="mt-4"><Segmented value={age} onChange={setAge} options={[{ key: 'kichik', label: '3–5 yosh' }, { key: 'katta', label: '5–7 yosh' }]} /></Item>
          <Item className="mt-3 rounded-[24px] bg-white p-4 shadow-soft">
            <div className="mb-2 flex items-center gap-2 text-[16px] font-extrabold"><Target size={18} style={{ color: s.color }} />Yil oxirida bola</div>
            <ul className="flex flex-col gap-2">{s.goals[age].map((g) => <li key={g} className="flex gap-2 text-[14px] font-semibold leading-snug"><span style={{ color: s.color }}>✓</span>{g}</li>)}</ul>
          </Item>
          <Item className="mt-3 rounded-[24px] bg-white p-4 shadow-soft">
            <div className="mb-2 text-[16px] font-extrabold">Dars qanday o‘tadi</div>
            {s.lesson.map((l, i) => (
              <div key={i} className="flex gap-3 py-1.5">
                <span className="w-14 shrink-0 text-[12.5px] font-extrabold" style={{ color: s.color }}>{l.min}</span>
                <span><span className="block text-[14px] font-extrabold">{l.step}</span><span className="block text-[13px] font-semibold text-ink/65">{l.what}</span></span>
              </div>
            ))}
            <div className="mt-2 text-[12.5px] font-bold text-mute">{s.length}</div>
          </Item>
        </>
      )}
    </Screen>
  );
}
