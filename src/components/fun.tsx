'use client';
import { AnimatePresence, motion } from 'framer-motion';
import { useMemo } from 'react';
import { Overlay } from './screen';

const COLORS = ['#E8174A', '#FF8A1F', '#F5B400', '#22B573', '#3B82F6', '#8B5CF6', '#FF6B9A'];

/** Konfetti portlashi: show o'zgarganda (raqam) qayta ishlaydi */
export function Confetti({ burst }: { burst: number }) {
  const pieces = useMemo(() => Array.from({ length: 46 }, (_, i) => ({
    x: (Math.random() - 0.5) * 360, y: -(180 + Math.random() * 320), r: Math.random() * 720 - 360,
    c: COLORS[i % COLORS.length], s: 6 + Math.random() * 7, round: Math.random() > 0.5, d: Math.random() * 0.15
  // eslint-disable-next-line react-hooks/exhaustive-deps
  })), [burst]);
  return (
    <Overlay>
      <AnimatePresence>
        {burst > 0 && (
          <motion.div key={burst} className="absolute inset-0 overflow-hidden" initial={{ opacity: 1 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            {pieces.map((p, i) => (
              <motion.span key={i} className="absolute left-1/2 top-[62%]"
                style={{ width: p.s, height: p.round ? p.s : p.s * 1.6, background: p.c, borderRadius: p.round ? 99 : 2 }}
                initial={{ x: 0, y: 0, rotate: 0, opacity: 1 }}
                animate={{ x: p.x, y: [0, p.y, p.y + 520], rotate: p.r, opacity: [1, 1, 0] }}
                transition={{ duration: 1.6, delay: p.d, ease: 'easeOut', times: [0, 0.35, 1] }} />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </Overlay>
  );
}

/** Ovoz bilan o'qish (brauzer ruxsat bersa) */
export function speak(text: string) {
  try {
    const synth = window.speechSynthesis; if (!synth) return;
    synth.cancel();
    const u = new SpeechSynthesisUtterance(text);
    const v = synth.getVoices().find((x) => /^uz/i.test(x.lang)) || synth.getVoices().find((x) => /^tr/i.test(x.lang));
    if (v) u.voice = v; u.rate = 0.9; u.pitch = 1.15;
    synth.speak(u);
  } catch { /* ovoz yo'q */ }
}

export const shuffle = <T,>(a: T[]) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
export const rand = (a: number, b: number) => a + Math.floor(Math.random() * (b - a + 1));
