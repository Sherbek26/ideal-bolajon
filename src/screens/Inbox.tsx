'use client';
import { motion } from 'framer-motion';
import { SendHorizontal } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Screen } from '@/components/screen';
import { Emoji3D } from '@/components/Emoji3D';
import { item } from '@/components/ui';
import { chatSeed, notifications, teachers } from '@/lib/demo';
import { setState, useStore } from '@/lib/store';

const NONE: never[] = [];
export function Notifications({ onBack }: { onBack: () => void }) {
  const posts = useStore((s) => s.posts ?? NONE);
  const ups = useStore((s) => s.uploads ?? NONE);
  const live = [
    ...posts.map((p) => ({ id: p.id, title: `Yangi e’lon: ${p.title}`, text: p.text, when: 'Hozirgina', art: 'megaphone', unread: true })),
    ...(ups.length ? [{ id: 'ups', title: `Albomga ${ups.length} ta yangi rasm qo’shildi`, text: ups[0].caption || 'Yangi yuklangan', when: 'Hozirgina', art: 'camera', unread: true }] : [])
  ];
  return (
    <Screen title="Bildirishnomalar" onBack={onBack}>
      <div className="flex flex-col gap-2">
        {[...live, ...notifications].map((n) => (
          <motion.div key={n.id} variants={item} className={`relative flex items-center gap-3 rounded-[22px] p-3 shadow-soft ${n.unread ? 'bg-white' : 'bg-white/60'}`}>
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-[16px] bg-tint-pink"><Emoji3D name={n.art} size={34} /></span>
            <span className="min-w-0 flex-1">
              <span className="block text-[14.5px] font-extrabold leading-snug">{n.title}</span>
              <span className="block truncate text-[12.5px] font-semibold text-mute">{n.text} · {n.when}</span>
            </span>
            {n.unread && <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-brand" />}
          </motion.div>
        ))}
      </div>
    </Screen>
  );
}

const hhmm = () => { const d = new Date(); return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`; };

export function Chat({ onBack }: { onBack: () => void }) {
  const extra = useStore((s) => s.chat);
  const msgs = [...chatSeed, ...extra];
  const [text, setText] = useState('');
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => { end.current?.scrollIntoView({ behavior: 'smooth' }); }, [msgs.length]);
  const send = (e: React.FormEvent) => {
    e.preventDefault(); const t = text.trim(); if (!t) return;
    setState((s) => ({ ...s, chat: [...s.chat, { id: Date.now(), me: true, text: t, time: hhmm() }] }));
    setText(''); // javobni tarbiyachi admin paneldan yozadi
  };
  const t = teachers[0];
  return (
    <Screen title={t.name} onBack={onBack} right={<span className="grid h-11 w-11 place-items-center rounded-full bg-white shadow-soft"><Emoji3D name={t.art} size={32} /></span>}>
      <div className="flex flex-col gap-2 pb-20">
        <div className="mx-auto mb-1 rounded-full bg-white px-3 py-1 text-[12px] font-bold text-mute shadow-soft">Bugun</div>
        {msgs.map((m) => (
          <motion.div key={m.id} variants={item} initial="hidden" animate="show" className={`flex ${m.me ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[78%] rounded-[22px] px-3.5 py-2.5 text-[15px] font-semibold leading-snug shadow-soft ${m.me ? 'rounded-br-[8px] bg-brand text-white' : 'rounded-bl-[8px] bg-white'}`}>
              {m.text}<span className={`ml-2 align-bottom text-[11px] font-bold ${m.me ? 'text-white/70' : 'text-mute'}`}>{m.time}</span>
            </div>
          </motion.div>
        ))}
        <div ref={end} />
      </div>
      <form onSubmit={send} className="sticky bottom-[max(16px,env(safe-area-inset-bottom))] z-10 flex items-center gap-2 rounded-[24px] bg-white/90 p-1.5 shadow-nav backdrop-blur-xl">
        <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Xabar yozing…" aria-label="Xabar"
          className="h-11 flex-1 bg-transparent px-3 text-[16px] font-semibold outline-none placeholder:text-mute" />
        <button aria-label="Yuborish" className="grid h-11 w-11 place-items-center rounded-full bg-brand text-white"><SendHorizontal size={20} /></button>
      </form>
    </Screen>
  );
}
