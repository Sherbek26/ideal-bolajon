'use client';
import { motion } from 'framer-motion';
import { ChevronLeft } from 'lucide-react';
import { Emoji3D } from '@/components/Emoji3D';
import { Button } from '@/components/ui';

export const PAGES: Record<string, { title: string; art: string; tint: string }> = {
  notifications: { title: 'Bildirishnomalar', art: 'bell', tint: '#FCE4EE' },
  chat: { title: 'Chat', art: 'chat', tint: '#EEE6FD' },
  request: { title: 'Kun uchun iltimos', art: 'memo', tint: '#EEE6FD' },
  study: { title: 'Uyda o’qiymiz', art: 'book', tint: '#FFEFE2' },
  today: { title: 'Kun tartibi', art: 'calendar', tint: '#FCE4EE' },
  food: { title: 'Menyu', art: 'bowl', tint: '#EEE6FD' },
  habits: { title: 'Odatlar', art: 'clipboard', tint: '#E3F6EC' },
  payment: { title: 'To’lov', art: 'alarm', tint: '#FCE4EE' },
  album: { title: 'Albom', art: 'camera', tint: '#FFEFE2' },
  health: { title: 'Salomatlik', art: 'heart', tint: '#E5F1FF' },
  events: { title: 'Tadbirlar va e’lonlar', art: 'megaphone', tint: '#EEE6FD' },
  games: { title: 'O’yinlar', art: 'puzzle', tint: '#FFF6DA' },
  library: { title: 'Kutubxona', art: 'books', tint: '#FFEFE2' },
  ai: { title: 'AI yordamchi', art: 'sparkles', tint: '#EEE6FD' },
  reels: { title: 'Reels', art: 'game', tint: '#FCE4EE' },
  profile: { title: 'Profil', art: 'boy', tint: '#FCE4EE' }
};

export function Placeholder({ page, onBack, extra }: { page: string; onBack?: () => void; extra?: React.ReactNode }) {
  const p = PAGES[page] ?? { title: page, art: 'sparkles', tint: '#FCE4EE' };
  return (
    <div className="min-h-full pb-32">
      <div className="sticky top-0 z-20 flex items-center gap-2 bg-bg/80 px-3 pb-2 pt-[max(14px,env(safe-area-inset-top))] backdrop-blur-xl">
        {onBack ? (
          <motion.button whileTap={{ scale: 0.9 }} onClick={onBack} aria-label="Orqaga"
            className="grid h-11 w-11 place-items-center rounded-full bg-white shadow-soft">
            <ChevronLeft size={24} strokeWidth={2.4} />
          </motion.button>
        ) : <span className="w-2" />}
        <h1 className="text-[20px] font-extrabold">{p.title}</h1>
      </div>
      <div className="px-4 pt-4">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.12 }}
          className="flex flex-col items-center rounded-[28px] px-6 py-10 text-center shadow-soft" style={{ background: p.tint }}>
          <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}>
            <Emoji3D name={p.art} size={128} />
          </motion.div>
          <div className="mt-5 text-[19px] font-extrabold">Bu ekran keyingi bosqichda</div>
          <p className="mt-1.5 max-w-[260px] text-[14.5px] font-semibold text-mute">
            «{p.title}» ekrani shu uslubda navbatdagi qadamda qo&apos;shiladi.
          </p>
          {onBack && <div className="mt-6"><Button onClick={onBack}>Bosh sahifaga qaytish</Button></div>}
        </motion.div>
        {extra}
      </div>
    </div>
  );
}
