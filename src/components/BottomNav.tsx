'use client';
import { motion } from 'framer-motion';
import { Home, BookOpen, Sparkles, Clapperboard, User } from 'lucide-react';

export type TabKey = 'home' | 'library' | 'ai' | 'reels' | 'profile';
export const TABS: { key: TabKey; label: string; icon: typeof Home }[] = [
  { key: 'home', label: 'Bosh sahifa', icon: Home },
  { key: 'library', label: 'Kutubxona', icon: BookOpen },
  { key: 'ai', label: 'AI', icon: Sparkles },
  { key: 'reels', label: 'Reels', icon: Clapperboard },
  { key: 'profile', label: 'Profil', icon: User }
];

export function BottomNav({ active, onChange }: { active: TabKey; onChange: (t: TabKey) => void }) {
  return (
    <nav className="pointer-events-none absolute inset-x-0 bottom-0 z-30 px-3 pb-[max(12px,env(safe-area-inset-bottom))]">
      <div className="pointer-events-auto mx-auto flex items-stretch justify-between rounded-[28px] border border-white/70 bg-white/75 px-1.5 py-1.5 shadow-nav backdrop-blur-xl">
        {TABS.map(({ key, label, icon: Icon }) => {
          const on = key === active;
          const isAI = key === 'ai';
          return (
            <motion.button key={key} whileTap={{ scale: 0.9 }} onClick={() => onChange(key)}
              aria-current={on ? 'page' : undefined}
              className={`relative flex flex-1 flex-col items-center gap-0.5 rounded-[22px] py-1.5 text-[10.5px] font-bold ${on ? 'text-brand' : 'text-mute'}`}>
              {on && (
                <motion.span layoutId="navpill" className="absolute inset-0 rounded-[22px] bg-brand-soft/70"
                  transition={{ type: 'spring', stiffness: 500, damping: 38 }} />
              )}
              <span className={`relative grid place-items-center ${isAI ? 'h-7 w-7 rounded-full bg-gradient-to-br from-[#FF6B9A] to-[#B48CFF] text-white shadow-[0_4px_12px_rgba(232,23,74,.35)]' : 'h-7 w-7'}`}>
                <Icon size={isAI ? 16 : 22} strokeWidth={on ? 2.5 : 2.1} fill={isAI ? 'currentColor' : 'none'} />
              </span>
              <span className="relative">{label}</span>
            </motion.button>
          );
        })}
      </div>
    </nav>
  );
}
