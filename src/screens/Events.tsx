'use client';
import { motion } from 'framer-motion';
import { CalendarDays, Clock, MapPin } from 'lucide-react';
import { useState } from 'react';
import { Empty, Screen, Segmented, Sheet } from '@/components/screen';
import { Emoji3D } from '@/components/Emoji3D';
import { Button, item, tap } from '@/components/ui';
import { events, type EventItem } from '@/lib/demo';
import { dayLong, dayMonth } from '@/lib/dates';

export function Events({ onBack }: { onBack: () => void }) {
  const [tab, setTab] = useState<'next' | 'past'>('next');
  const [sel, setSel] = useState<EventItem | null>(null);
  const now = new Date(); now.setHours(0, 0, 0, 0);
  const shown = events.filter((e) => (tab === 'next' ? e.date >= now : e.date < now))
    .sort((a, b) => (tab === 'next' ? +a.date - +b.date : +b.date - +a.date));
  return (
    <Screen title="Tadbirlar va e'lonlar" onBack={onBack}>
      <Segmented value={tab} onChange={setTab} options={[{ key: 'next', label: 'Kelgusi' }, { key: 'past', label: 'O’tgan' }]} />
      <motion.div key={tab} initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.06 } } }} className="mt-4 flex flex-col gap-3">
        {shown.length === 0 && <Empty art="megaphone" title="Hozircha tadbirlar yo'q" />}
        {shown.map((e, i) => (
          <motion.div key={e.id} variants={item}
            className={`relative overflow-hidden rounded-[28px] p-4 shadow-soft ${tab === 'past' ? 'bg-white' : i === 0 ? 'bg-[linear-gradient(135deg,#FF4F7B,#E8174A)] text-white' : 'bg-[linear-gradient(135deg,#FFE1EA,#FCC8D8)]'}`}>
            <span className={`inline-flex rounded-full px-2.5 py-1 text-[12px] font-extrabold ${tab !== 'past' && i === 0 ? 'bg-white/25' : 'bg-white text-brand'}`}>{e.tag}</span>
            <div className="mt-2 max-w-[62%] text-[20px] font-extrabold leading-tight">{e.title}</div>
            <div className={`mt-2 flex flex-col gap-0.5 text-[13px] font-bold ${tab !== 'past' && i === 0 ? 'text-white/85' : 'text-ink/60'}`}>
              <span className="flex items-center gap-1.5"><CalendarDays size={14} />{dayMonth(e.date)}</span>
              <span className="flex items-center gap-1.5"><Clock size={14} />{e.time}</span>
            </div>
            <motion.button whileTap={tap} onClick={() => setSel(e)}
              className={`mt-3 rounded-[14px] px-4 py-2.5 text-[14px] font-extrabold ${tab !== 'past' && i === 0 ? 'bg-white text-brand' : 'bg-brand text-white'}`}>Batafsil</motion.button>
            <Emoji3D name={e.art} size={112} className="absolute -bottom-3 -right-2" />
          </motion.div>
        ))}
      </motion.div>
      <Sheet open={!!sel} onClose={() => setSel(null)} title={sel?.title}>
        {sel && (
          <div>
            <div className="flex flex-col gap-1.5 text-[14.5px] font-bold text-ink/70">
              <span className="flex items-center gap-2 first-letter:uppercase"><CalendarDays size={16} className="text-brand" />{dayLong(sel.date)}</span>
              <span className="flex items-center gap-2"><Clock size={16} className="text-brand" />{sel.time}</span>
              <span className="flex items-center gap-2"><MapPin size={16} className="text-brand" />{sel.place}</span>
            </div>
            <p className="mt-4 text-[16px] font-medium leading-relaxed">{sel.text}</p>
            <div className="mt-5"><Button full onClick={() => setSel(null)}>Tushunarli</Button></div>
          </div>
        )}
      </Sheet>
    </Screen>
  );
}
