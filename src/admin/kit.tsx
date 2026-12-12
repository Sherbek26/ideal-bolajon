'use client';
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';

export const Card = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
  <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ type: 'spring', stiffness: 380, damping: 32 }}
    className={`rounded-[24px] bg-white p-5 shadow-soft ${className}`}>{children}</motion.div>
);
export const H2 = ({ children, right }: { children: React.ReactNode; right?: React.ReactNode }) => (
  <div className="mb-4 flex items-center justify-between gap-3"><h2 className="text-[18px] font-extrabold">{children}</h2>{right}</div>
);
export const Pill = ({ tone, children }: { tone: 'green' | 'yellow' | 'red' | 'purple' | 'gray'; children: React.ReactNode }) => {
  const c = { green: 'bg-tint-mint text-solid-green', yellow: 'bg-tint-yellow text-[#B98500]', red: 'bg-tint-pink text-brand', purple: 'bg-tint-lavender text-solid-purple', gray: 'bg-bg text-mute' }[tone];
  return <span className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-1 text-[12px] font-extrabold ${c}`}>{children}</span>;
};
export function Btn({ children, onClick, variant = 'primary', type = 'button', disabled, small }: { children: React.ReactNode; onClick?: () => void; variant?: 'primary' | 'soft' | 'ghost' | 'danger'; type?: 'button' | 'submit'; disabled?: boolean; small?: boolean }) {
  const v = { primary: 'bg-brand text-white shadow-[0_8px_20px_rgba(232,23,74,.25)]', soft: 'bg-brand-soft text-brand', ghost: 'bg-bg text-ink', danger: 'bg-tint-pink text-brand' }[variant];
  return (
    <motion.button whileTap={{ scale: 0.96 }} type={type} onClick={onClick} disabled={disabled}
      className={`inline-flex items-center justify-center gap-1.5 rounded-full font-extrabold transition-opacity disabled:opacity-40 ${small ? 'h-9 px-3.5 text-[13px]' : 'h-11 px-5 text-[14.5px]'} ${v}`}>{children}</motion.button>
  );
}
export const Field = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <label className="block"><span className="mb-1.5 block text-[13px] font-extrabold text-mute">{label}</span>{children}</label>
);
export const inputCls = 'h-11 w-full rounded-[14px] border border-[#EFE6F0] bg-bg px-3.5 text-[15px] font-semibold outline-none focus:border-brand';

/** Kichik xabar: "Saqlandi" va hokazo */
let pushToast: (t: string) => void = () => {};
export const toast = (t: string) => pushToast(t);
export function Toaster() {
  const [t, setT] = useState<string | null>(null);
  useEffect(() => { pushToast = (x) => { setT(x); setTimeout(() => setT((c) => (c === x ? null : c)), 2600); }; }, []);
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-6 z-[200] flex justify-center px-4">
      <AnimatePresence>{t && (
        <motion.div initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 30, opacity: 0 }}
          className="flex items-center gap-2 rounded-full bg-ink px-4 py-3 text-[14px] font-bold text-white shadow-lift"><CheckCircle2 size={18} className="text-[#7BE0A8]" />{t}</motion.div>
      )}</AnimatePresence>
    </div>
  );
}
export const hhmm = () => { const d = new Date(); return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`; };
