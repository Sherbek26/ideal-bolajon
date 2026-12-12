'use client';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { DayStrip, Item, Screen } from '@/components/screen';
import { Emoji3D } from '@/components/Emoji3D';
import { menuFor } from '@/lib/demo';
import { defaultDay, KUNLAR, menuWeek, weekDays } from '@/lib/dates';

const circles = ['#FCE4EE', '#FFF6DA', '#E5F1FF', '#FFEFE2', '#EEE6FD'];

/* Fondagi chiziqli doodle'lar: sabzi, nok, qulupnay, brokkoli */
function Doodles() {
  const s = { fill: 'none', stroke: '#D9CFDA', strokeWidth: 2.2, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  const carrot = <g {...s}><path d="M8 36 L30 12 Q36 8 38 14 Q38 18 34 20 Z" /><path d="M32 12 l4 -8 M35 13 l8 -4 M34 16 l8 2" /><path d="M16 28 l4 2 M21 22 l4 2" /></g>;
  const pear = <g {...s}><path d="M24 8 q-4 10 -10 18 q-6 12 6 16 q4 1 8 0 q12 -4 6 -16 q-6 -8 -10 -18Z" /><path d="M24 8 l2 -6 M26 4 q6 -2 8 2" /></g>;
  const straw = <g {...s}><path d="M8 14 q16 -8 32 0 q-4 22 -16 28 q-12 -6 -16 -28Z" /><path d="M16 10 l8 -6 l8 6" /><path d="M16 22 h.1 M24 20 h.1 M32 22 h.1 M20 30 h.1 M28 30 h.1" /></g>;
  const broc = <g {...s}><path d="M20 40 l2 -14 M28 40 l-2 -14 M18 40 h12" /><path d="M12 24 q-6 -8 2 -12 q2 -8 10 -6 q8 -4 12 4 q8 2 4 12 q-2 4 -10 4 h-12 q-4 0 -6 -2Z" /></g>;
  const items = [
    { el: carrot, x: '6%', y: 160, r: -12 }, { el: pear, x: '78%', y: 230, r: 10 }, { el: straw, x: '10%', y: 470, r: 8 },
    { el: broc, x: '74%', y: 560, r: -8 }, { el: carrot, x: '80%', y: 830, r: 20 }, { el: straw, x: '4%', y: 760, r: -14 }, { el: pear, x: '42%', y: 1000, r: 4 }
  ];
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {items.map((d, i) => (
        <svg key={i} viewBox="0 0 48 48" width="58" height="58" className="absolute" style={{ left: d.x, top: d.y, transform: `rotate(${d.r}deg)` }}>{d.el}</svg>
      ))}
    </div>
  );
}

export function Menu({ onBack }: { onBack: () => void }) {
  const days = weekDays();
  const [day, setDay] = useState(defaultDay());
  const week = menuWeek(day);
  const meals = menuFor(day, week);

  return (
    <Screen title="Menyu" onBack={onBack} bg={<Doodles />}>
      <DayStrip days={days} value={day} onChange={setDay} />
      <Item className="relative mt-4 flex items-center justify-center gap-3">
        <motion.h2 key={day.getDay()} initial={{ scale: 0.8, opacity: 0, rotate: -4 }} animate={{ scale: 1, opacity: 1, rotate: -2 }}
          className="font-comic text-[46px] uppercase leading-none tracking-wide text-brand" style={{ textShadow: '3px 3px 0 #FFD3DE' }}>
          {KUNLAR[day.getDay()]}
        </motion.h2>
        <span className="rotate-[8deg] rounded-[10px] bg-brand px-2.5 py-1 font-hand text-[18px] leading-none text-white shadow-[0_6px_14px_rgba(232,23,74,.3)]">{week}-hafta</span>
      </Item>

      <div className="relative mt-6">
        {/* punktir yo'lak */}
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 500" preserveAspectRatio="none" aria-hidden>
          <path d="M30 40 C 70 60, 80 80, 70 130 S 20 190, 30 240 S 80 300, 70 340 S 20 400, 30 460" fill="none" stroke="#F3B4C8" strokeWidth="0.7" strokeDasharray="2.2 2.2" vectorEffect="non-scaling-stroke" style={{ strokeWidth: 3 }} />
        </svg>
        <motion.div key={day.toDateString()} initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.08 } } }} className="relative flex flex-col gap-1">
          {meals.map((m, i) => (
            <motion.div key={m.key} variants={{ hidden: { opacity: 0, scale: 0.7 }, show: { opacity: 1, scale: 1, transition: { type: 'spring', stiffness: 300, damping: 22 } } }}
              className={`flex ${i % 2 ? 'justify-end' : 'justify-start'}`}>
              <div className="relative grid h-[190px] w-[190px] place-items-center rounded-full p-5 text-center shadow-soft" style={{ background: circles[i % circles.length] }}>
                <div className="flex flex-col items-center">
                  <Emoji3D name={m.art} size={58} />
                  <div className="mt-1 font-hand text-[23px] leading-none text-brand">{m.title}</div>
                  <div className="mt-1 text-[13.5px] font-extrabold leading-tight">{m.dish}</div>
                  <div className="mt-0.5 line-clamp-2 text-[11.5px] font-semibold leading-tight text-mute">{m.parts}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </Screen>
  );
}
