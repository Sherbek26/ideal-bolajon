'use client';
import { AnimatePresence, motion } from 'framer-motion';
import { useMemo } from 'react';
import { Overlay } from './screen';
import { ASSET_BASE } from '@/lib/asset';
import voiceLines from '@/data/voice-lines.json';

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

/* Yozib olingan ovozlar: public/voice/<id>.mp3 (ro'yxat: scripts/voice-lines.mjs tuzadi) */
const voiceKey = (t: string) => t.normalize('NFC').replace(/[’‘ʻʼ`´']/g, "'").replace(/[«»"“”]/g, '').replace(/\s+/g, ' ').trim().toLowerCase();
const VOICE = new Map((voiceLines as { id: string; k: string; ready: boolean }[]).filter((l) => l.ready).map((l) => [l.k, l.id]));
let player: HTMLAudioElement | null = null;
export function stopVoice() {
  try { player?.pause(); window.speechSynthesis?.cancel(); } catch { /* ovoz yo'q */ }
}

/** Brauzer ovozi (yozib olingan fayl bo'lmasa) */
function synthSpeak(text: string) {
  try {
    const synth = window.speechSynthesis; if (!synth) return;
    synth.cancel();
    const u = new SpeechSynthesisUtterance(text);
    const v = synth.getVoices().find((x) => /^uz/i.test(x.lang)) || synth.getVoices().find((x) => /^tr/i.test(x.lang));
    if (v) u.voice = v; u.rate = 0.9; u.pitch = 1.15;
    synth.speak(u);
  } catch { /* ovoz yo'q */ }
}

/** Ovoz bilan o'qish: yozib olingan fayl bo'lsa uni qo'yadi, bo'lmasa brauzer ovozida o'qiydi */
export function speak(text: string) {
  const id = VOICE.get(voiceKey(text));
  if (!id) return synthSpeak(text);
  stopVoice();
  try {
    player = new Audio(`${ASSET_BASE}voice/${id}.mp3`);
    player.play().catch(() => synthSpeak(text));
  } catch { synthSpeak(text); }
}

export const shuffle = <T,>(a: T[]) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
export const rand = (a: number, b: number) => a + Math.floor(Math.random() * (b - a + 1));

/** Boshqa tilda o'qish: rus (ru-RU) yoki ingliz (en-US) */
export function speakIn(text: string, lang: 'ru' | 'en' | 'uz') {
  if (lang === 'uz') return speak(text);
  try {
    const synth = window.speechSynthesis; if (!synth) return;
    stopVoice();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang === 'ru' ? 'ru-RU' : 'en-US';
    const v = synth.getVoices().find((x) => x.lang.toLowerCase().startsWith(lang));
    if (v) u.voice = v; u.rate = 0.85;
    synth.speak(u);
  } catch { /* ovoz yo'q */ }
}

/** Kichik ovoz effektlari (fayl kerak emas, WebAudio) */
let ctx: AudioContext | null = null;
export function sfx(kind: 'ok' | 'bad' | 'pop' | 'win' | 'tap') {
  try {
    if (typeof window === 'undefined') return;
    if (localStorage.getItem('ib-mute') === '1') return;
    ctx ??= new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
    const notes: Record<string, [number, number][]> = {
      ok: [[660, 0], [880, 0.09]], bad: [[220, 0], [180, 0.12]], pop: [[900, 0]], tap: [[520, 0]],
      win: [[523, 0], [659, 0.1], [784, 0.2], [1046, 0.32]]
    };
    const now = ctx.currentTime;
    for (const [f, t] of notes[kind]) {
      const o = ctx.createOscillator(); const g = ctx.createGain();
      o.type = kind === 'bad' ? 'sawtooth' : 'triangle'; o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, now + t); g.gain.exponentialRampToValueAtTime(kind === 'bad' ? 0.08 : 0.18, now + t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, now + t + (kind === 'win' ? 0.3 : 0.16));
      o.connect(g).connect(ctx.destination); o.start(now + t); o.stop(now + t + 0.35);
    }
  } catch { /* ovoz yo'q */ }
}
