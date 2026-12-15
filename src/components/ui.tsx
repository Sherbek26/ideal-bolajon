'use client';
import { motion, type Variants } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';
import { Emoji3D } from './Emoji3D';

/* ── Tokenlar ─────────────────────────────── */
export const tones = {
  pink: 'bg-tint-pink', lavender: 'bg-tint-lavender', mint: 'bg-tint-mint',
  peach: 'bg-tint-peach', yellow: 'bg-tint-yellow', sky: 'bg-tint-sky'
} as const;
export type Tone = keyof typeof tones;

export const solids = {
  red: 'bg-solid-red', purple: 'bg-solid-purple', green: 'bg-solid-green',
  orange: 'bg-solid-orange', blue: 'bg-solid-blue', yellow: 'bg-solid-yellow'
} as const;
export type Solid = keyof typeof solids;

/* ── Animatsiya variantlari ───────────────── */
export const list: Variants = { show: { transition: { staggerChildren: 0.055, delayChildren: 0.05 } } };
export const item: Variants = {
  hidden: { opacity: 0, y: 14, scale: 0.98 },
  show: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', stiffness: 380, damping: 30 } }
};
export const tap = { scale: 0.97 };

/* ── Kichik kvadrat ikonka ────────────────── */
export function IconBadge({ icon: Icon, color = 'red', size = 34 }: { icon: LucideIcon; color?: Solid; size?: number }) {
  return (
    <span className={`inline-grid place-items-center rounded-icon text-white ${solids[color]}`}
      style={{ width: size, height: size, boxShadow: '0 4px 10px rgba(0,0,0,.10), inset 0 -2px 0 rgba(0,0,0,.08)' }}>
      <Icon size={size * 0.53} strokeWidth={2.4} />
    </span>
  );
}

/* ── Qizil raqamli badge ──────────────────── */
export function CountBadge({ n }: { n: number }) {
  if (!n) return null;
  return (
    <span className="absolute -right-0.5 -top-0.5 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-brand px-1 text-[11px] font-extrabold text-white ring-2 ring-white">
      {n}
    </span>
  );
}

/* ── Dumaloq tugma ────────────────────────── */
export function RoundButton({ icon: Icon, badge = 0, label, onClick }: { icon: LucideIcon; badge?: number; label: string; onClick?: () => void }) {
  return (
    <motion.button whileTap={{ scale: 0.92 }} onClick={onClick} aria-label={label}
      className="relative grid h-11 w-11 place-items-center rounded-full bg-white/80 text-ink shadow-soft backdrop-blur">
      <Icon size={21} strokeWidth={2.2} />
      <CountBadge n={badge} />
    </motion.button>
  );
}

/* ── Chip ─────────────────────────────────── */
export function Chip({ children, icon }: { children: React.ReactNode; icon?: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/85 px-2.5 py-1 text-[12.5px] font-bold text-ink shadow-[0_2px_8px_rgba(180,120,170,.12)]">
      {icon}{children}
    </span>
  );
}

/* ── Progress chizig'i ────────────────────── */
export function Progress({ value, total, color = '#E8174A', track = 'rgba(255,255,255,.75)' }: { value: number; total: number; color?: string; track?: string }) {
  const pct = Math.max(4, Math.round((value / total) * 100));
  return (
    <div className="h-2 w-full overflow-hidden rounded-full" style={{ background: track }}>
      <motion.div className="h-full rounded-full" style={{ background: color }}
        initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1], delay: 0.3 }} />
    </div>
  );
}

/* ── Asosiy tugma ─────────────────────────── */
export function Button({ children, variant = 'primary', onClick, full, disabled }: { children: React.ReactNode; variant?: 'primary' | 'soft' | 'ghost'; onClick?: () => void; full?: boolean; disabled?: boolean }) {
  const cls = {
    primary: 'bg-brand text-white shadow-[0_10px_22px_rgba(232,23,74,.30)]',
    soft: 'bg-brand-soft text-brand',
    ghost: 'bg-white text-ink shadow-soft'
  }[variant];
  return (
    <motion.button whileTap={tap} onClick={onClick} disabled={disabled}
      className={`h-[52px] rounded-[18px] px-6 text-[16px] font-extrabold disabled:opacity-50 ${cls} ${full ? 'w-full' : ''}`}>
      {children}
    </motion.button>
  );
}

/* ── Bo'lim kartasi (to'r uchun) ──────────── */
type TileProps = {
  tone: Tone; icon: LucideIcon; iconColor: Solid; title: string;
  art: string; artSize?: number; children?: React.ReactNode; onClick?: () => void; className?: string;
};
export function Tile({ tone, icon, iconColor, title, art, artSize = 78, children, onClick, className = '' }: TileProps) {
  return (
    <motion.button variants={item} whileTap={tap} onClick={onClick}
      className={`relative flex min-h-[156px] flex-col overflow-hidden rounded-card p-3.5 text-left shadow-soft ${tones[tone]} ${className}`}>
      <IconBadge icon={icon} color={iconColor} />
      <span className="mt-2.5 block text-[15.5px] font-extrabold leading-tight text-ink">{title}</span>
      <span className="relative z-10 mt-1 flex flex-col items-start pr-9 text-[12.5px] font-semibold leading-snug text-mute">{children}</span>
      <Emoji3D name={art} size={artSize} className="absolute -bottom-2 -right-2" />
    </motion.button>
  );
}
