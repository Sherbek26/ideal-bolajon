'use client';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { CheckCircle2, Clock3, XCircle } from 'lucide-react';
import { Empty, Item, Screen, Sheet } from '@/components/screen';
import { Emoji3D } from '@/components/Emoji3D';
import { Button, item } from '@/components/ui';
import { setState, useStore, type RequestItem } from '@/lib/store';
import { addDays, dayMonth } from '@/lib/dates';
import { loadRequests, sendRequest, useLiveQuery } from '@/lib/liveApi';
import { errText } from '@/lib/supa';

const TYPES = [
  { key: 'absent', label: 'Bola kelmaydi', art: 'hourglass' },
  { key: 'early', label: 'Erta olib ketaman', art: 'alarm' },
  { key: 'other-person', label: 'Boshqa odam olib ketadi', art: 'teacher2' },
  { key: 'food', label: 'Ovqat bo’yicha', art: 'bowl' },
  { key: 'other', label: 'Boshqa', art: 'memo' }
];
const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

export function Requests({ onBack }: { onBack: () => void }) {
  const demo = useStore((s) => s.requests);
  const lq = useLiveQuery(loadRequests, [], 20);
  const requests: RequestItem[] = lq.live ? (lq.data ?? []) : demo;
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const [open, setOpen] = useState(false);
  const [type, setType] = useState(TYPES[0].key);
  const [date, setDate] = useState(iso(new Date()));
  const [note, setNote] = useState('');


  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (lq.live) {
      setBusy(true); setErr('');
      try { await sendRequest(type, date, note.trim().slice(0, 500)); setOpen(false); setNote(''); await lq.reload(); } catch (x) { setErr(errText(x)); }
      setBusy(false); return;
    }
    const r: RequestItem = { id: String(Date.now()), type, date, note: note.trim(), status: 'pending', created: Date.now() };
    setState((s) => ({ ...s, requests: [r, ...s.requests] }));
    setOpen(false); setNote('');
  };

  return (
    <Screen title="Kun uchun iltimos" onBack={onBack}>
      {requests.length === 0 ? (
        <Empty art="memo" title="Hozircha iltimoslar yo'q" text="Bola kelmasa, erta olib ketsangiz yoki boshqa odam olib ketsa, tarbiyachiga shu yerdan yozing." />
      ) : (
        <div className="flex flex-col gap-2.5">
          {requests.map((r) => {
            const t = TYPES.find((x) => x.key === r.type) ?? TYPES[4];
            const ok = r.status === 'accepted'; const no = r.status === 'rejected';
            return (
              <motion.div key={r.id} variants={item} initial="hidden" animate="show" layout className="flex items-center gap-3 rounded-[22px] bg-white p-3 shadow-soft">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-[16px] bg-tint-lavender"><Emoji3D name={t.art} size={34} /></span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[15px] font-extrabold">{t.label}</span>
                  <span className="block truncate text-[12.5px] font-semibold text-mute">{dayMonth(new Date(r.date + 'T00:00'))}{r.note ? ` · ${r.note}` : ''}</span>
                  {r.reply && <span className="mt-1 block text-[12.5px] font-bold text-solid-purple">Tarbiyachi: {r.reply}</span>}
                </span>
                <span className={`flex shrink-0 items-center gap-1 rounded-full px-2 py-1 text-[11.5px] font-extrabold ${ok ? 'bg-tint-mint text-solid-green' : no ? 'bg-tint-pink text-brand' : 'bg-tint-yellow text-[#B98500]'}`}>
                  {ok ? <CheckCircle2 size={13} /> : no ? <XCircle size={13} /> : <Clock3 size={13} />}{ok ? 'Qabul qilindi' : no ? 'Rad etildi' : 'Ko’rib chiqilmoqda'}
                </span>
              </motion.div>
            );
          })}
        </div>
      )}
      <Item className="mt-6"><Button full onClick={() => setOpen(true)}>Iltimos yuborish</Button></Item>

      <Sheet open={open} onClose={() => setOpen(false)} title="Yangi iltimos">
        <form onSubmit={submit} className="flex flex-col gap-4">
          <div>
            <div className="mb-2 text-[14px] font-extrabold">Turi</div>
            <div className="flex flex-wrap gap-2">
              {TYPES.map((t) => (
                <button type="button" key={t.key} onClick={() => setType(t.key)}
                  className={`rounded-full px-3.5 py-2 text-[14px] font-bold transition-colors ${type === t.key ? 'bg-brand text-white' : 'bg-bg text-ink'}`}>{t.label}</button>
              ))}
            </div>
          </div>
          <label className="block">
            <span className="mb-2 block text-[14px] font-extrabold">Sana</span>
            <input type="date" value={date} min={iso(new Date())} max={iso(addDays(new Date(), 60))} onChange={(e) => setDate(e.target.value)} required
              className="h-[52px] w-full rounded-[16px] bg-bg px-4 text-[16px] font-bold outline-none focus:ring-2 focus:ring-brand/40" />
          </label>
          <label className="block">
            <span className="mb-2 block text-[14px] font-extrabold">Izoh</span>
            <textarea value={note} onChange={(e) => setNote(e.target.value)} rows={3} placeholder="Masalan: 15:00 da buvisi olib ketadi"
              className="w-full resize-none rounded-[16px] bg-bg px-4 py-3 text-[16px] font-semibold outline-none placeholder:text-mute focus:ring-2 focus:ring-brand/40" />
          </label>
          {err && <p className="text-[13px] font-bold text-brand">{err}</p>}
          <Button full disabled={busy}>{busy ? 'Yuborilmoqda…' : 'Yuborish'}</Button>
        </form>
      </Sheet>
    </Screen>
  );
}
