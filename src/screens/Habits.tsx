'use client';
import { motion } from 'framer-motion';
import { Check, Flame } from 'lucide-react';
import { Item, Screen } from '@/components/screen';
import { Emoji3D } from '@/components/Emoji3D';
import { Progress, item } from '@/components/ui';
import { habitList } from '@/lib/demo';
import { setState, todayKey, useStore } from '@/lib/store';
import { KUN_QISQA, addDays } from '@/lib/dates';

const NONE: string[] = [];
export function useHabitsToday() {
  const done = useStore((s) => s.habits[todayKey()] ?? NONE);
  return { done, total: habitList.length };
}

export function Habits({ onBack }: { onBack: () => void }) {
  const { done, total } = useHabitsToday();
  const streak = useStore((s) => s.streak);
  const all = done.length === total;
  const toggle = (id: string) => setState((s) => {
    const k = todayKey(); const cur = s.habits[k] ?? [];
    const next = cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id];
    return { ...s, habits: { ...s.habits, [k]: next } };
  });
  const last7 = Array.from({ length: 7 }, (_, i) => addDays(new Date(), i - 6));
  return (
    <Screen title="Odatlar" onBack={onBack}>
      <Item className="relative overflow-hidden rounded-[28px] bg-[linear-gradient(140deg,#E3F6EC,#D2F0E0)] p-4 shadow-soft">
        <div className="flex items-center gap-2 text-[15px] font-extrabold text-solid-green"><Flame size={18} fill="currentColor" />{streak + (all ? 1 : 0)} kunlik seriya</div>
        <div className="mt-1 text-[26px] font-black">{done.length}/{total} <span className="text-[15px] font-extrabold text-ink/50">bugun</span></div>
        <div className="mt-2 max-w-[62%]"><Progress value={done.length} total={total} color="#22B573" /></div>
        <div className="mt-3 flex gap-1.5">
          {last7.map((d, i) => {
            const on = i < 6 ? i >= 6 - streak : all;
            return (
              <span key={i} className="flex flex-col items-center gap-1">
                <span className={`grid h-8 w-8 place-items-center rounded-full ${on ? 'bg-solid-green text-white' : 'bg-white/80 text-mute'}`}>{on ? <Check size={16} strokeWidth={3} /> : <span className="text-[11px] font-bold">{d.getDate()}</span>}</span>
                <span className="text-[10.5px] font-bold text-mute">{KUN_QISQA[d.getDay()]}</span>
              </span>
            );
          })}
        </div>
        <Emoji3D name="clipboard" size={96} className="absolute -right-2 -top-1" />
      </Item>
      <Item className="mb-2 mt-6 px-1 text-[17px] font-extrabold">Bugungi vazifalar</Item>
      <div className="flex flex-col gap-2">
        {habitList.map((h) => {
          const on = done.includes(h.id);
          return (
            <motion.button key={h.id} variants={item} whileTap={{ scale: 0.97 }} onClick={() => toggle(h.id)}
              className={`flex items-center gap-3 rounded-[22px] p-3 text-left shadow-soft transition-colors ${on ? 'bg-tint-mint' : 'bg-white'}`}>
              <span className="grid h-12 w-12 place-items-center rounded-[16px] bg-bg"><Emoji3D name={h.art} size={34} /></span>
              <span className="flex-1">
                <span className={`block text-[15.5px] font-extrabold ${on ? 'text-ink/50 line-through decoration-2' : ''}`}>{h.title}</span>
                <span className="block text-[12.5px] font-semibold text-mute">{h.time}</span>
              </span>
              <motion.span animate={{ scale: on ? [1, 1.25, 1] : 1 }} className={`grid h-8 w-8 place-items-center rounded-full border-2 ${on ? 'border-solid-green bg-solid-green text-white' : 'border-[#E2D6E2] text-transparent'}`}>
                <Check size={17} strokeWidth={3.2} />
              </motion.span>
            </motion.button>
          );
        })}
      </div>
      {all && <Item className="mt-4 rounded-[22px] bg-white p-4 text-center text-[15px] font-extrabold text-solid-green shadow-soft"><span className="inline-flex items-center gap-2">Barakalla! Bugungi hamma odatlar bajarildi <Emoji3D name="party" size={26} /></span></Item>}
    </Screen>
  );
}
