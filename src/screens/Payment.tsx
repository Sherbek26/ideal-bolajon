'use client';
import { CheckCircle2 } from 'lucide-react';
import { useState } from 'react';
import { Item, Screen, Sheet } from '@/components/screen';
import { Emoji3D } from '@/components/Emoji3D';
import { Button, item } from '@/components/ui';
import { motion } from 'framer-motion';
import { child, payment } from '@/lib/demo';
import { Empty } from '@/components/screen';
import { loadPayments, monthLabel, som, useLiveQuery } from '@/lib/liveApi';

export function Payment({ onBack }: { onBack: () => void }) {
  const [open, setOpen] = useState(false);
  const lq = useLiveQuery(loadPayments);
  if (lq.live) {
    const list = lq.data ?? [];
    const due = list.find((p) => !p.paid && p.amount > 0);
    const paid = list.filter((p) => p.paid);
    return (
      <Screen title="To'lov" onBack={onBack}>
        {lq.data && !list.length && <Empty art="money" title="Hozircha to'lov ma'lumoti yo'q" text="Bog'cha oylik summani kiritgach, shu yerda chiqadi." />}
        {due ? (
          <Item className="relative overflow-hidden rounded-[30px] bg-[linear-gradient(150deg,#FFE3EC,#FCE4EE_55%,#EEE6FD)] p-5 shadow-soft">
            <div className="text-[14px] font-bold text-ink/60">{monthLabel(due.month)} uchun</div>
            <div className="mt-1 text-[34px] font-black leading-none tracking-[-0.02em]">{som(due.amount)} <span className="text-[18px] font-extrabold text-ink/60">so&apos;m</span></div>
            <span className="mt-3 inline-flex rounded-full bg-brand px-3 py-1 text-[13px] font-extrabold text-white">To&apos;lanmagan</span>
            <Emoji3D name="alarm" size={110} className="absolute -right-3 top-3 rotate-[10deg]" />
            <div className="mt-5"><Button full onClick={() => setOpen(true)}>Qanday to&apos;lash mumkin</Button></div>
          </Item>
        ) : list.length > 0 && (
          <Item className="flex items-center gap-3 rounded-[26px] bg-tint-mint p-4 shadow-soft">
            <CheckCircle2 className="text-solid-green" size={30} /><span className="text-[15.5px] font-extrabold">Hamma oylar to&apos;langan. Rahmat!</span>
          </Item>
        )}
        {list.length > 0 && <Item className="mt-2 px-1 text-[12.5px] font-semibold text-mute">{child.fullName} · {child.group}</Item>}
        {paid.length > 0 && <Item className="mb-2 mt-6 px-1 text-[17px] font-extrabold">To&apos;lov tarixi</Item>}
        <div className="flex flex-col gap-2">
          {paid.map((h) => (
            <motion.div key={h.id} variants={item} className="flex items-center gap-3 rounded-[22px] bg-white p-3 shadow-soft">
              <span className="grid h-11 w-11 place-items-center rounded-[14px] bg-tint-mint text-solid-green"><CheckCircle2 size={22} /></span>
              <span className="flex-1 text-[15px] font-extrabold">{monthLabel(h.month)}</span>
              <span className="text-[14.5px] font-extrabold">{som(h.amount)}</span>
            </motion.div>
          ))}
        </div>
        <Sheet open={open} onClose={() => setOpen(false)} title="To'lov usuli">
          <p className="text-[15px] font-semibold leading-relaxed">Hozircha to&apos;lov bog&apos;cha kassasida qabul qilinadi. To&apos;laganingizdan keyin bog&apos;cha belgilaydi va bu yerda «To&apos;langan» bo&apos;lib chiqadi.</p>
          <div className="mt-5"><Button full onClick={() => setOpen(false)}>Tushunarli</Button></div>
        </Sheet>
      </Screen>
    );
  }
  return (
    <Screen title="To'lov" onBack={onBack}>
      <Item className="relative overflow-hidden rounded-[30px] bg-[linear-gradient(150deg,#FFE3EC,#FCE4EE_55%,#EEE6FD)] p-5 shadow-soft">
        <div className="text-[14px] font-bold text-ink/60">{payment.month} oyi uchun</div>
        <div className="mt-1 text-[34px] font-black leading-none tracking-[-0.02em]">{payment.amount} <span className="text-[18px] font-extrabold text-ink/60">so&apos;m</span></div>
        <div className="mt-3 text-[14px] font-bold text-ink/70">Muddat: {payment.due} gacha</div>
        <span className="mt-2 inline-flex rounded-full bg-brand px-3 py-1 text-[13px] font-extrabold text-white">{payment.daysLeft} kun qoldi</span>
        <Emoji3D name="alarm" size={120} className="absolute -right-3 top-3 rotate-[10deg]" />
        <div className="mt-5"><Button full onClick={() => setOpen(true)}>To&apos;lash</Button></div>
      </Item>
      <Item className="mt-2 px-1 text-[12.5px] font-semibold text-mute">{child.fullName} · {child.group}</Item>

      <Item className="mb-2 mt-6 px-1 text-[17px] font-extrabold">To&apos;lov tarixi</Item>
      <div className="flex flex-col gap-2">
        {payment.history.map((h) => (
          <motion.div key={h.month} variants={item} className="flex items-center gap-3 rounded-[22px] bg-white p-3 shadow-soft">
            <span className="grid h-11 w-11 place-items-center rounded-[14px] bg-tint-mint text-solid-green"><CheckCircle2 size={22} /></span>
            <span className="flex-1">
              <span className="block text-[15px] font-extrabold">{h.month}</span>
              <span className="block text-[12.5px] font-semibold text-mute">{h.paid} · {h.via}</span>
            </span>
            <span className="text-[14.5px] font-extrabold">{h.amount}</span>
          </motion.div>
        ))}
      </div>

      <Sheet open={open} onClose={() => setOpen(false)} title="To'lov usuli">
        <div className="flex flex-col gap-2.5">
          {[{ n: 'Click', c: '#0088E0' }, { n: 'Payme', c: '#00B4B4' }].map((p) => (
            <div key={p.n} className="flex items-center gap-3 rounded-[20px] bg-bg p-3.5 opacity-80">
              <span className="grid h-11 w-[72px] place-items-center rounded-[12px] text-[16px] font-black text-white" style={{ background: p.c }}>{p.n}</span>
              <span className="flex-1 text-[15px] font-extrabold">{p.n} orqali</span>
              <span className="rounded-full bg-white px-2.5 py-1 text-[12px] font-extrabold text-mute">tez orada</span>
            </div>
          ))}
          <p className="mt-1 text-[13.5px] font-semibold text-mute">Onlayn to&apos;lov keyingi bosqichda ulanadi. Hozircha bog&apos;cha kassasida to&apos;lash mumkin.</p>
        </div>
      </Sheet>
    </Screen>
  );
}
