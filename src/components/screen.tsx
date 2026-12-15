'use client';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Emoji3D } from './Emoji3D';
import { item, list, tap } from './ui';
import { KUN_QISQA, sameDay } from '@/lib/dates';

/* ── Ekran sarlavhasi + tana ─────────────── */
export function Screen({ title, onBack, children, right, bg }: { title: string; onBack?: () => void; children: React.ReactNode; right?: React.ReactNode; bg?: React.ReactNode }) {
  return (
    <div className="relative min-h-full pb-32">
      {bg}
      <div className="sticky top-0 z-20 flex items-center gap-2 bg-bg/80 px-3 pb-2 pt-[max(14px,env(safe-area-inset-top))] backdrop-blur-xl">
        {onBack ? (
          <motion.button whileTap={{ scale: 0.9 }} onClick={onBack} aria-label="Orqaga"
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white shadow-soft">
            <ChevronLeft size={24} strokeWidth={2.4} />
          </motion.button>
        ) : <span className="w-1.5" />}
        <h1 className="flex-1 truncate text-[20px] font-extrabold">{title}</h1>
        {right}
      </div>
      <motion.div variants={list} initial="hidden" animate="show" className="relative px-4 pt-2">
        {children}
      </motion.div>
    </div>
  );
}

export const Item = ({ children, className = '', style }: { children: React.ReactNode; className?: string; style?: React.CSSProperties }) =>
  <motion.div variants={item} className={className} style={style}>{children}</motion.div>;

/* ── Hafta kunlari skrolli ───────────────── */
export function DayStrip({ days, value, onChange }: { days: Date[]; value: Date; onChange: (d: Date) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    ref.current?.querySelector<HTMLElement>('[data-on="1"]')?.scrollIntoView({ inline: 'center', block: 'nearest' });
  }, [value]);
  const today = new Date();
  return (
    <motion.div variants={item} ref={ref} className="no-scrollbar -mx-4 flex snap-x gap-2 overflow-x-auto px-4 py-2">
      {days.map((d) => {
        const on = sameDay(d, value);
        return (
          <motion.button key={d.toDateString()} data-on={on ? '1' : '0'} whileTap={{ scale: 0.92 }} onClick={() => onChange(d)}
            className={`relative flex shrink-0 snap-center flex-col items-center justify-center rounded-[20px] transition-all duration-300 ${on ? 'h-[78px] w-[62px] bg-brand text-white shadow-[0_10px_22px_rgba(232,23,74,.32)]' : 'h-[66px] w-[52px] bg-white text-ink shadow-soft'}`}>
            <span className={`text-[12.5px] font-bold ${on ? 'text-white/85' : 'text-mute'}`}>{KUN_QISQA[d.getDay()]}</span>
            <span className={`font-extrabold ${on ? 'text-[22px]' : 'text-[18px]'}`}>{d.getDate()}</span>
            {on && <span className="absolute bottom-2 h-1.5 w-1.5 rounded-full bg-white" />}
            {!on && sameDay(d, today) && <span className="absolute bottom-1.5 h-1 w-1 rounded-full bg-brand" />}
          </motion.button>
        );
      })}
    </motion.div>
  );
}

/* ── Segment tablar ──────────────────────── */
export function Segmented<T extends string>({ value, options, onChange }: { value: T; options: { key: T; label: string }[]; onChange: (v: T) => void }) {
  return (
    <motion.div variants={item} className="flex rounded-[18px] bg-white p-1 shadow-soft">
      {options.map((o) => (
        <button key={o.key} onClick={() => onChange(o.key)} className="relative flex-1 rounded-[14px] py-2.5 text-[14.5px] font-extrabold">
          {value === o.key && <motion.span layoutId="seg" className="absolute inset-0 rounded-[14px] bg-brand shadow-[0_6px_14px_rgba(232,23,74,.28)]" transition={{ type: 'spring', stiffness: 500, damping: 38 }} />}
          <span className={`relative ${value === o.key ? 'text-white' : 'text-mute'}`}>{o.label}</span>
        </button>
      ))}
    </motion.div>
  );
}

/* ── Telefon ramkasi ustidagi qatlam (sheet, viewer uchun) ── */
export function Overlay({ children }: { children: React.ReactNode }) {
  const [el, setEl] = useState<HTMLElement | null>(null);
  useEffect(() => { setEl(document.getElementById('phone-overlay')); }, []);
  return el ? createPortal(children, el) : null;
}

/* ── Pastdan chiqadigan oyna ─────────────── */
export function Sheet({ open, onClose, title, children }: { open: boolean; onClose: () => void; title?: string; children: React.ReactNode }) {
  return (
    <Overlay><AnimatePresence>
      {open && (
        <motion.div className="pointer-events-auto absolute inset-0 z-[60] flex flex-col justify-end" initial={{ opacity: 1 }} exit={{ opacity: 1 }}>
          <motion.div className="absolute inset-0 bg-[#2B2233]/35 backdrop-blur-[2px]" onClick={onClose}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
          <motion.div role="dialog" aria-modal="true"
            className="relative max-h-[88%] overflow-y-auto rounded-t-[32px] bg-white px-5 pb-[max(24px,env(safe-area-inset-bottom))] pt-3 shadow-[0_-10px_40px_rgba(120,60,110,.2)]"
            initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }} transition={{ type: 'spring', stiffness: 420, damping: 40 }}
            drag="y" dragConstraints={{ top: 0, bottom: 0 }} dragElastic={{ top: 0, bottom: 0.6 }}
            onDragEnd={(_, i) => { if (i.offset.y > 110) onClose(); }}>
            <div className="mx-auto mb-3 h-1.5 w-11 rounded-full bg-[#E9DFEA]" />
            {title && (
              <div className="mb-3 flex items-center">
                <h2 className="flex-1 text-[20px] font-extrabold">{title}</h2>
                <button onClick={onClose} aria-label="Yopish" className="grid h-10 w-10 place-items-center rounded-full bg-bg"><X size={20} /></button>
              </div>
            )}
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence></Overlay>
  );
}

/* ── Ro'yxat qatori ──────────────────────── */
export function Row({ icon, title, sub, right, onClick, danger }: { icon: React.ReactNode; title: string; sub?: string; right?: React.ReactNode; onClick?: () => void; danger?: boolean }) {
  return (
    <motion.button variants={item} whileTap={tap} onClick={onClick}
      className="flex w-full items-center gap-3 rounded-[22px] bg-white p-3 text-left shadow-soft">
      {icon}
      <span className="min-w-0 flex-1">
        <span className={`block truncate text-[15.5px] font-extrabold ${danger ? 'text-brand' : ''}`}>{title}</span>
        {sub && <span className="block truncate text-[13px] font-semibold text-mute">{sub}</span>}
      </span>
      {right ?? (onClick && <ChevronRight size={20} className="text-mute" />)}
    </motion.button>
  );
}
export const PinkIcon = ({ children }: { children: React.ReactNode }) =>
  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-[14px] bg-tint-pink text-brand">{children}</span>;

/* ── Bo'sh holat ─────────────────────────── */
export function Empty({ art, title, text }: { art: string; title: string; text?: string }) {
  return (
    <motion.div variants={item} className="flex flex-col items-center px-6 py-10 text-center">
      <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}>
        <Emoji3D name={art} size={132} />
      </motion.div>
      <div className="mt-4 text-[19px] font-extrabold">{title}</div>
      {text && <p className="mt-1 max-w-[260px] text-[14.5px] font-semibold text-mute">{text}</p>}
    </motion.div>
  );
}

/* ── Kalit-qiymat ────────────────────────── */
export const KV = ({ k, v }: { k: string; v: string }) => (
  <div className="flex items-baseline justify-between gap-3 border-b border-[#F3E8F1] py-3 last:border-0">
    <span className="text-[14px] font-semibold text-mute">{k}</span>
    <span className="text-right text-[15px] font-extrabold">{v}</span>
  </div>
);

/* ── Switch ──────────────────────────────── */
export function Switch({ on, onChange, label }: { on: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button role="switch" aria-checked={on} aria-label={label} onClick={() => onChange(!on)}
      className={`relative h-8 w-[52px] shrink-0 rounded-full transition-colors ${on ? 'bg-brand' : 'bg-[#E6DCE6]'}`}>
      <motion.span layout transition={{ type: 'spring', stiffness: 600, damping: 35 }}
        className={`absolute top-1 h-6 w-6 rounded-full bg-white shadow ${on ? 'right-1' : 'left-1'}`} />
    </button>
  );
}
