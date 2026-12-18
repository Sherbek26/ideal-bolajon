'use client';
import { AnimatePresence, motion } from 'framer-motion';
import { LogOut, ShieldCheck, type LucideIcon } from 'lucide-react';
import { Emoji3D } from '@/components/Emoji3D';
import { Toaster } from './kit';
import { useEffect, useState } from 'react';
import { initTelegram, syncBackButton, whenTelegram } from '@/lib/tg';

export type NavItem<K extends string> = { key: K; label: string; icon: LucideIcon; badge?: number };
type Me = { name: string; role: string; art: string };

/** Xodimlar panelining umumiy ko'rinishi: yon menyu (kompyuter), yuqori tablar (telefon) */
export function AdminShell<K extends string>({ me, badge, list, cur, onSelect, onOut, banner, children }: {
  me: Me; badge: string; list: NavItem<K>[]; cur: NavItem<K>; onSelect: (k: K) => void; onOut: () => void; banner?: React.ReactNode; children: React.ReactNode;
}) {
  // Telegram ichida: tepadagi "orqaga" tugmasi bosh bo'limga qaytaradi
  const [tgReady, setTgReady] = useState(false);
  useEffect(() => { initTelegram(); whenTelegram(() => setTgReady(true)); }, []);
  const home = list[0]?.key;
  useEffect(() => {
    if (!tgReady || !home) return;
    return syncBackButton(cur.key !== home, () => onSelect(home));
  }, [tgReady, cur.key, home]);
  return (
    <div className="min-h-[100dvh] bg-bg lg:flex">
      <aside className="sticky top-0 hidden h-[100dvh] w-[264px] shrink-0 flex-col border-r border-white bg-white/70 p-4 backdrop-blur-xl lg:flex">
        <div className="mb-5 flex items-center gap-2.5 px-2">
          <span className="grid h-11 w-11 place-items-center rounded-[14px] bg-[linear-gradient(135deg,#F9C9E4,#E9D9FB)]"><Emoji3D name="sun" size={30} /></span>
          <span><span className="block text-[16px] font-extrabold leading-tight">Ideal Bolajon</span><span className="block text-[12px] font-bold text-mute">Xodimlar paneli</span></span>
        </div>
        <nav className="no-scrollbar flex flex-1 flex-col gap-1 overflow-y-auto">
          {list.map((s) => {
            const on = s.key === cur.key;
            return (
              <button key={s.key} onClick={() => onSelect(s.key)} className={`relative flex h-11 items-center gap-3 rounded-[14px] px-3 text-left text-[14.5px] font-extrabold transition-colors ${on ? 'text-brand' : 'text-ink/75 hover:bg-white'}`}>
                {on && <motion.span layoutId="adm-nav" className="absolute inset-0 rounded-[14px] bg-brand-soft" transition={{ type: 'spring', stiffness: 420, damping: 36 }} />}
                <s.icon size={19} className="relative" /><span className="relative flex-1">{s.label}</span>{!!s.badge && <span className="relative grid h-6 min-w-6 place-items-center rounded-full bg-brand px-1.5 text-[12px] font-black text-white">{s.badge}</span>}
              </button>
            );
          })}
        </nav>
        <div className="mt-3 flex items-center gap-2.5 rounded-[18px] bg-white p-2.5 shadow-soft">
          <Emoji3D name={me.art} size={38} />
          <span className="min-w-0 flex-1"><span className="block truncate text-[14px] font-extrabold">{me.name}</span><span className="block truncate text-[12px] font-bold text-mute">{me.role}</span></span>
          <button onClick={onOut} aria-label="Chiqish" className="grid h-9 w-9 place-items-center rounded-full bg-bg"><LogOut size={17} /></button>
        </div>
      </aside>

      <main className="min-w-0 flex-1">
        <div className="sticky top-0 z-30 border-b border-white bg-bg/85 backdrop-blur-xl lg:hidden">
          <div className="flex items-center gap-2.5 px-4 pb-2 pt-[max(12px,env(safe-area-inset-top))]">
            <Emoji3D name={me.art} size={36} />
            <span className="min-w-0 flex-1"><span className="block truncate text-[15px] font-extrabold">{me.name}</span><span className="block text-[12px] font-bold text-mute">{me.role}</span></span>
            <button onClick={onOut} aria-label="Chiqish" className="grid h-10 w-10 place-items-center rounded-full bg-white shadow-soft"><LogOut size={18} /></button>
          </div>
          <div className="no-scrollbar flex gap-1.5 overflow-x-auto px-3 pb-2.5">
            {list.map((s) => (
              <button key={s.key} onClick={() => onSelect(s.key)} className={`flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-2 text-[13.5px] font-extrabold ${s.key === cur.key ? 'bg-brand text-white' : 'bg-white text-ink/80 shadow-soft'}`}>
                <s.icon size={16} />{s.label}{!!s.badge && <span className={`grid h-5 min-w-5 place-items-center rounded-full px-1 text-[11px] font-black ${s.key === cur.key ? 'bg-white text-brand' : 'bg-brand text-white'}`}>{s.badge}</span>}
              </button>
            ))}
          </div>
        </div>
        <div className="mx-auto max-w-[1120px] px-4 pb-16 pt-5 lg:px-8 lg:pt-8">
          {banner}
          <div className="mb-5 hidden items-center justify-between lg:flex">
            <h1 className="text-[28px] font-extrabold">{cur.label}</h1>
            <span className="flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[12.5px] font-extrabold text-solid-purple shadow-soft"><ShieldCheck size={15} />{badge}</span>
          </div>
          <h1 className="mb-4 text-[24px] font-extrabold lg:hidden">{cur.label}</h1>
          <AnimatePresence mode="wait">
            <motion.div key={cur.key} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -12 }} transition={{ duration: 0.22 }}>{children}</motion.div>
          </AnimatePresence>
        </div>
      </main>
      <Toaster />
    </div>
  );
}

/** Kirish sahifasi foni va kartasi */
export function AuthCard({ art = 'teacher', title, sub, children }: { art?: string; title: string; sub: string; children: React.ReactNode }) {
  return (
    <div className="relative grid min-h-[100dvh] place-items-center overflow-hidden bg-[linear-gradient(135deg,#F9C9E4,#E9D9FB)] p-4">
      <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-white/50 blur-3xl" />
      <div className="absolute -bottom-24 -right-10 h-80 w-80 rounded-full bg-white/40 blur-3xl" />
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="relative w-full max-w-[440px] rounded-[30px] bg-white/90 p-6 shadow-lift backdrop-blur-xl">
        <div className="flex items-center gap-3">
          <Emoji3D name={art} size={64} />
          <div><h1 className="text-[24px] font-extrabold leading-tight">{title}</h1><p className="text-[13.5px] font-bold text-mute">{sub}</p></div>
        </div>
        {children}
      </motion.div>
      <Toaster />
    </div>
  );
}
