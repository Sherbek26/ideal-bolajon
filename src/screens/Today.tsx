'use client';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { DayStrip, Item, Screen } from '@/components/screen';
import { item } from '@/components/ui';
import { scheduleFor } from '@/lib/demo';
import { dayLong, defaultDay, sameDay, toMin, weekDays } from '@/lib/dates';
import { Emoji3D } from '@/components/Emoji3D';
import { dayKey } from '@/lib/meals';
import { loadDay, useLiveQuery } from '@/lib/liveApi';

const line = { lesson: '#3B82F6', meal: '#FF8A1F', rest: '#8B5CF6' } as const;

export function Today({ onBack }: { onBack: () => void }) {
  const days = weekDays();
  const [day, setDay] = useState(defaultDay());
  const [now, setNow] = useState(() => new Date());
  useEffect(() => { const t = setInterval(() => setNow(new Date()), 30000); return () => clearInterval(t); }, []);
  const slots = scheduleFor(day);
  const dk = dayKey(day);
  const lq = useLiveQuery(() => loadDay(dk), [dk], 120);
  const isToday = sameDay(day, now);
  const nowMin = now.getHours() * 60 + now.getMinutes();

  return (
    <Screen title="Kun tartibi" onBack={onBack}>
      <DayStrip days={days} value={day} onChange={setDay} />
      {lq.live && day <= now && (
        <Item className="mt-3 rounded-[24px] bg-white p-4 shadow-soft">
          <div className="mb-2 flex items-center gap-2 text-[15.5px] font-extrabold"><Emoji3D name="clipboard" size={28} />Farzandingizning kuni</div>
          {!lq.data ? <p className="text-[13.5px] font-semibold text-mute">Tarbiyachi bu kun uchun hali belgi qo&apos;ymagan.</p>
            : lq.data.present === false ? <p className="text-[14.5px] font-extrabold text-brand">Bog&apos;chaga kelmagan</p> : (
              <div className="flex flex-wrap gap-1.5">
                {lq.data.present && <span className="rounded-full bg-tint-mint px-3 py-1.5 text-[13px] font-extrabold text-solid-green">Bog&apos;chada</span>}
                {[['Uyqu', lq.data.sleep], ['Ovqat', lq.data.meal], ['Kayfiyat', lq.data.mood]].filter(([, v]) => v).map(([k, v]) => (
                  <span key={k} className="rounded-full bg-bg px-3 py-1.5 text-[13px] font-bold"><span className="text-mute">{k}:</span> {v}</span>
                ))}
              </div>
            )}
          {lq.data?.note && <p className="mt-2 text-[13.5px] font-semibold text-ink/75">Tarbiyachi: {lq.data.note}</p>}
        </Item>
      )}
      <Item className="mb-2 mt-3 flex items-center justify-between px-1">
        <span className="text-[16px] font-extrabold first-letter:uppercase">{dayLong(day)}</span>
        <span className="text-[13px] font-bold text-mute">{slots.length} ta mashg&apos;ulot</span>
      </Item>
      <motion.div key={day.toDateString()} initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.035 } } }} className="flex flex-col gap-1.5">
        {slots.map((s) => {
          const current = isToday && nowMin >= toMin(s.from) && nowMin < toMin(s.to);
          const past = isToday && nowMin >= toMin(s.to);
          return (
            <motion.div key={s.from} variants={item}
              className={`flex items-center gap-3 rounded-[20px] px-3 py-3 transition-colors ${current ? 'bg-white shadow-lift' : ''} ${past ? 'opacity-55' : ''}`}>
              <span className="w-[86px] shrink-0 text-[13px] font-bold tabular-nums text-mute">{s.from} – {s.to}</span>
              <span className="h-10 w-1 shrink-0 rounded-full" style={{ background: line[s.kind] }} />
              <span className="min-w-0 flex-1">
                <span className="block text-[15px] font-extrabold leading-tight">{s.title}</span>
                {s.note && <span className="block truncate text-[12.5px] font-semibold text-mute">{s.note}</span>}
              </span>
              {current && <span className="shrink-0 rounded-full bg-brand-soft px-2 py-1 text-[11.5px] font-extrabold text-brand">• Hozir</span>}
            </motion.div>
          );
        })}
      </motion.div>
      <Item className="mt-4 flex flex-wrap gap-3 px-1 text-[12.5px] font-bold text-mute">
        <span className="flex items-center gap-1.5"><i className="h-3 w-1 rounded-full bg-solid-blue" />Mashg&apos;ulot</span>
        <span className="flex items-center gap-1.5"><i className="h-3 w-1 rounded-full bg-solid-orange" />Ovqat</span>
        <span className="flex items-center gap-1.5"><i className="h-3 w-1 rounded-full bg-solid-purple" />Dam olish</span>
      </Item>
    </Screen>
  );
}
