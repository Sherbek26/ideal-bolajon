'use client';
import { AnimatePresence, motion } from 'framer-motion';
import { Bell, Check, Copy, ImagePlus, Search, SendHorizontal, Trash2, UploadCloud, UserPlus, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Emoji3D } from '@/components/Emoji3D';
import { chatSeed, menuFor, scheduleFor } from '@/lib/demo';
import { dayLong, menuWeek, weekDays, KUNLAR } from '@/lib/dates';
import { setState, useStore, type Upload } from '@/lib/store';
import { groups, kids, REQ_TYPES, seedRequests, staff as staffSeed, threads as threadSeed, type AdminRequest, type Role } from '@/lib/adminDemo';
import { Btn, Card, Field, H2, hhmm, inputCls, Pill, toast } from './kit';
import type { SectionKey } from './AdminApp';

const NONE: never[] = [];
const ME_KID = kids[0];

/* ── Bosh sahifa ───────────────────────────── */
export function Dashboard({ role, go }: { role: Role; go: (s: SectionKey) => void }) {
  const [present, setPresent] = useState<Record<string, boolean>>(() => Object.fromEntries(kids.map((k) => [k.id, k.present])));
  const reqs = useStore((s) => s.requests);
  const chat = useStore((s) => s.chat);
  const pendingReq = seedRequests.filter((r) => r.status === 'pending').length + reqs.filter((r) => r.status === 'pending').length;
  const unread = threadSeed.reduce((a, t) => a + t.unread, 0) + (chat.length && chat[chat.length - 1].me ? 1 : 0);
  const came = Object.values(present).filter(Boolean).length;
  const due = kids.filter((k) => k.pay !== 'paid').length;
  const stats = [
    { t: 'Bugun keldi', v: `${came}/${kids.length}`, art: 'boy', bg: 'bg-tint-mint', to: 'dash' as SectionKey },
    { t: 'Javobsiz xabar', v: unread, art: 'chat', bg: 'bg-tint-lavender', to: 'chat' as SectionKey },
    { t: 'Kutilayotgan iltimos', v: pendingReq, art: 'memo', bg: 'bg-tint-yellow', to: 'requests' as SectionKey },
    role === 'rahbar' ? { t: 'To‘lov kutilmoqda', v: due, art: 'money', bg: 'bg-tint-pink', to: 'pay' as SectionKey } : { t: 'Bugun yuklash', v: 'Albom', art: 'camera', bg: 'bg-tint-peach', to: 'album' as SectionKey }
  ];
  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map((s) => (
          <motion.button key={s.t} whileTap={{ scale: 0.97 }} onClick={() => go(s.to)} className={`relative h-[118px] overflow-hidden rounded-[24px] p-4 text-left shadow-soft ${s.bg}`}>
            <span className="block text-[13px] font-extrabold text-ink/60">{s.t}</span>
            <span className="mt-1 block text-[30px] font-black">{s.v}</span>
            <Emoji3D name={s.art} size={62} className="absolute -bottom-1 right-1" />
          </motion.button>
        ))}
      </div>
      <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
        <Card>
          <H2 right={<Pill tone="green">{came} ta keldi</Pill>}>Davomat · Quyoshcha guruhi</H2>
          <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
            {kids.map((k) => (
              <button key={k.id} onClick={() => setPresent((p) => ({ ...p, [k.id]: !p[k.id] }))} className="flex items-center gap-2.5 rounded-[16px] p-2 text-left hover:bg-bg">
                <span className="grid h-9 w-9 place-items-center rounded-[12px] bg-bg"><Emoji3D name={k.art} size={26} /></span>
                <span className="min-w-0 flex-1 truncate text-[14px] font-bold">{k.name}</span>
                <span className={`grid h-7 w-7 place-items-center rounded-full transition-colors ${present[k.id] ? 'bg-solid-green text-white' : 'bg-bg text-mute'}`}>{present[k.id] ? <Check size={16} strokeWidth={3} /> : <X size={14} />}</span>
              </button>
            ))}
          </div>
          <p className="mt-3 text-[12.5px] font-semibold text-mute">Belgilangan davomat ota-onaga «Bolam bog‘chaga yetib keldi» bildirishnomasi bo‘lib boradi.</p>
        </Card>
        <Card>
          <H2>Tezkor amallar</H2>
          <div className="flex flex-col gap-2.5">
            {[
              { t: 'Albomga rasm yuklash', s: 'Bugungi mashg‘ulotlardan', art: 'camera', to: 'album' },
              { t: 'Xabarlarga javob berish', s: `${unread} ta ota-ona kutmoqda`, art: 'chat', to: 'chat' },
              { t: 'Iltimoslarni ko‘rish', s: `${pendingReq} ta yangi`, art: 'memo', to: 'requests' },
              { t: 'Kun tartibini belgilash', s: 'Qaysi mashg‘ulot o‘tdi', art: 'calendar', to: 'day' }
            ].map((a) => (
              <motion.button key={a.t} whileTap={{ scale: 0.98 }} onClick={() => go(a.to as SectionKey)} className="flex items-center gap-3 rounded-[18px] bg-bg p-3 text-left">
                <Emoji3D name={a.art} size={40} /><span><span className="block text-[14.5px] font-extrabold">{a.t}</span><span className="block text-[12.5px] font-bold text-mute">{a.s}</span></span>
              </motion.button>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

/* ── Xabarlar ──────────────────────────────── */
type Msg = { me: boolean; text: string; time: string };
export function Inbox() {
  const live = useStore((s) => s.chat);
  // Dilnoza opa bilan suhbat ota-ona ilovasidagi chat bilan bir xil: bu yerdan yozilgan javob ilovada chiqadi
  const dilnoza: Msg[] = [...chatSeed, ...live].map((m) => ({ me: !m.me, text: m.text, time: m.time }));
  const [others, setOthers] = useState(threadSeed);
  const list = [{ kidId: ME_KID.id, parent: ME_KID.parent, kid: ME_KID.name, msgs: dilnoza, unread: dilnoza.length && !dilnoza[dilnoza.length - 1].me ? 1 : 0 }, ...others];
  const [sel, setSel] = useState<string | null>(null);
  const [q, setQ] = useState('');
  const [text, setText] = useState('');
  const cur = list.find((t) => t.kidId === sel);
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => { end.current?.scrollIntoView({ block: 'end' }); }, [cur?.msgs.length, sel]);
  const send = (e: React.FormEvent) => {
    e.preventDefault(); const t = text.trim(); if (!t || !cur) return;
    if (cur.kidId === ME_KID.id) setState((s) => ({ ...s, chat: [...s.chat, { id: Date.now(), me: false, text: t, time: hhmm() }] }));
    else setOthers((o) => o.map((x) => (x.kidId === cur.kidId ? { ...x, unread: 0, msgs: [...x.msgs, { me: true, text: t, time: hhmm() }] } : x)));
    setText(''); toast('Javob ota-onaga yuborildi');
  };
  const open = (id: string) => { setSel(id); setOthers((o) => o.map((x) => (x.kidId === id ? { ...x, unread: 0 } : x))); };
  const quick = ['Rahmat, ma’lumot uchun!', 'Ha, tushlikni to‘liq yedi 😊', 'Albomga rasmlar yukladik', 'Ertaga sport kiyimi kerak'];
  return (
    <div className="grid gap-4 lg:grid-cols-[340px_1fr]">
      <Card className={`!p-3 ${sel ? 'hidden lg:block' : ''}`}>
        <div className="mb-2 flex items-center gap-2 rounded-[14px] bg-bg px-3"><Search size={17} className="text-mute" /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Ota-ona yoki bola" className="h-10 flex-1 bg-transparent text-[14.5px] font-semibold outline-none" /></div>
        {list.filter((t) => (t.parent + t.kid).toLowerCase().includes(q.toLowerCase())).map((t) => {
          const last = t.msgs[t.msgs.length - 1];
          return (
            <button key={t.kidId} onClick={() => open(t.kidId)} className={`flex w-full items-center gap-3 rounded-[16px] p-2.5 text-left ${sel === t.kidId ? 'bg-brand-soft' : 'hover:bg-bg'}`}>
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-tint-lavender"><Emoji3D name={kids.find((k) => k.id === t.kidId)?.art ?? 'boy'} size={30} /></span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center justify-between gap-2"><span className="truncate text-[14.5px] font-extrabold">{t.parent}</span><span className="text-[11.5px] font-bold text-mute">{last?.time}</span></span>
                <span className="block truncate text-[12.5px] font-semibold text-mute">{t.kid} · {last?.me ? 'Siz: ' : ''}{last?.text}</span>
              </span>
              {t.unread > 0 && <span className="grid h-5 min-w-5 place-items-center rounded-full bg-brand px-1 text-[11px] font-black text-white">{t.unread}</span>}
            </button>
          );
        })}
      </Card>
      <Card className={`flex min-h-[520px] flex-col !p-0 ${sel ? '' : 'hidden lg:flex'}`}>
        {cur ? (
          <>
            <div className="flex items-center gap-3 border-b border-[#F3ECF3] p-4">
              <button onClick={() => setSel(null)} className="grid h-9 w-9 place-items-center rounded-full bg-bg lg:hidden" aria-label="Orqaga"><X size={17} /></button>
              <span><span className="block text-[16px] font-extrabold">{cur.parent}</span><span className="block text-[12.5px] font-bold text-mute">{cur.kid}ning ota-onasi</span></span>
            </div>
            <div className="flex max-h-[460px] flex-1 flex-col gap-2 overflow-y-auto p-4">
              {cur.msgs.map((m, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className={`flex ${m.me ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[78%] rounded-[20px] px-3.5 py-2.5 text-[14.5px] font-semibold leading-snug ${m.me ? 'rounded-br-[6px] bg-brand text-white' : 'rounded-bl-[6px] bg-bg'}`}>
                    {m.text}<span className={`ml-2 text-[11px] font-bold ${m.me ? 'text-white/70' : 'text-mute'}`}>{m.time}</span>
                  </div>
                </motion.div>
              ))}
              <div ref={end} />
            </div>
            <div className="no-scrollbar flex gap-1.5 overflow-x-auto px-4 pb-2">
              {quick.map((x) => <button key={x} onClick={() => setText(x)} className="shrink-0 rounded-full bg-bg px-3 py-1.5 text-[12.5px] font-bold">{x}</button>)}
            </div>
            <form onSubmit={send} className="m-3 mt-1 flex items-center gap-2 rounded-full bg-bg p-1.5 pl-4">
              <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Javob yozing…" className="min-w-0 flex-1 bg-transparent text-[15px] font-semibold outline-none" />
              <button aria-label="Yuborish" className="grid h-10 w-10 place-items-center rounded-full bg-brand text-white"><SendHorizontal size={18} /></button>
            </form>
          </>
        ) : (
          <div className="flex flex-1 flex-col items-center justify-center p-8 text-center"><Emoji3D name="mailbox" size={110} /><p className="mt-3 text-[15px] font-bold text-mute">Chapdan suhbatni tanlang</p></div>
        )}
      </Card>
    </div>
  );
}

/* ── Iltimoslar ───────────────────────────── */
export function RequestsAdmin() {
  const live = useStore((s) => s.requests);
  const [seed, setSeed] = useState<AdminRequest[]>(seedRequests);
  const [replies, setReplies] = useState<Record<string, string>>({});
  const all: (AdminRequest & { live?: boolean })[] = [...live.map((r) => ({ ...r, kid: ME_KID.name, parent: ME_KID.parent, live: true })), ...seed];
  const decide = (r: AdminRequest & { live?: boolean }, status: 'accepted' | 'rejected') => {
    const reply = (replies[r.id] || '').trim() || undefined;
    if (r.live) setState((s) => ({ ...s, requests: s.requests.map((x) => (x.id === r.id ? { ...x, status, reply } : x)) }));
    else setSeed((s) => s.map((x) => (x.id === r.id ? { ...x, status, reply } : x)));
    toast(status === 'accepted' ? 'Qabul qilindi, ota-onaga xabar ketdi' : 'Rad etildi, ota-onaga xabar ketdi');
  };
  return (
    <div className="flex flex-col gap-3">
      {all.length === 0 && <Card>Hozircha iltimoslar yo‘q.</Card>}
      {all.map((r) => {
        const t = REQ_TYPES[r.type] ?? REQ_TYPES.other;
        return (
          <Card key={r.id} className="!p-4">
            <div className="flex flex-wrap items-start gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-[16px] bg-tint-lavender"><Emoji3D name={t.art} size={34} /></span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2"><span className="text-[16px] font-extrabold">{t.label}</span>
                  {r.status === 'pending' ? <Pill tone="yellow">Yangi</Pill> : r.status === 'accepted' ? <Pill tone="green">Qabul qilindi</Pill> : <Pill tone="red">Rad etildi</Pill>}
                  {r.live && <Pill tone="purple">Ilovadan hozir keldi</Pill>}</div>
                <div className="mt-0.5 text-[13.5px] font-bold text-mute">{r.kid} · {r.parent} · {dayLong(new Date(r.date + 'T00:00'))}</div>
                {r.note && <div className="mt-2 rounded-[14px] bg-bg px-3 py-2 text-[14px] font-semibold">«{r.note}»</div>}
                {r.reply && <div className="mt-2 text-[13.5px] font-bold text-solid-purple">Javobingiz: {r.reply}</div>}
              </div>
            </div>
            {r.status === 'pending' && (
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <input value={replies[r.id] ?? ''} onChange={(e) => setReplies((x) => ({ ...x, [r.id]: e.target.value }))} placeholder="Izoh (ixtiyoriy)" className={`${inputCls} !h-10 min-w-[200px] flex-1`} />
                <Btn small variant="danger" onClick={() => decide(r, 'rejected')}>Rad etish</Btn>
                <Btn small onClick={() => decide(r, 'accepted')}><Check size={16} />Qabul qilish</Btn>
              </div>
            )}
          </Card>
        );
      })}
    </div>
  );
}

/* ── Albomga yuklash ──────────────────────── */
function shrink(file: File): Promise<string> {
  return new Promise((res) => {
    const fr = new FileReader();
    fr.onload = () => {
      const url = String(fr.result); const img = new Image();
      img.onload = () => {
        try {
          const k = Math.min(1, 900 / Math.max(img.width, img.height)); const c = document.createElement('canvas');
          c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
          c.getContext('2d')!.drawImage(img, 0, 0, c.width, c.height); res(c.toDataURL('image/jpeg', 0.78));
        } catch { res(url); }
      };
      img.onerror = () => res(url); img.src = url;
    };
    fr.onerror = () => res(''); fr.readAsDataURL(file);
  });
}
function Photo({ src, alt }: { src: string; alt: string }) {
  const [bad, setBad] = useState(!src);
  return bad ? <span className="grid h-full w-full place-items-center bg-tint-lavender"><Emoji3D name="photo" size={44} /></span>
    : <img src={src} alt={alt} onError={() => setBad(true)} className="h-full w-full object-cover" draggable={false} />;
}
export function AlbumUpload() {
  const uploads = useStore((s) => s.uploads ?? NONE);
  const [files, setFiles] = useState<{ name: string; src: string }[]>([]);
  const [caption, setCaption] = useState('');
  const [tagged, setTagged] = useState<string[]>([]);
  const [busy, setBusy] = useState(0);
  const [drag, setDrag] = useState(false);
  const pick = async (list: FileList | null) => {
    if (!list) return;
    const arr = Array.from(list).filter((f) => f.type.startsWith('image/')).slice(0, 12 - files.length);
    const out = await Promise.all(arr.map(async (f) => ({ name: f.name, src: await shrink(f) })));
    setFiles((x) => [...x, ...out]);
  };
  const publish = () => {
    if (!files.length) return;
    setBusy(1);
    const t0 = Date.now();
    const tick = () => { const p = Math.min(100, ((Date.now() - t0) / 1400) * 100); setBusy(p || 1); if (p < 100) requestAnimationFrame(tick); else done(); };
    const done = () => {
      const now = Date.now();
      const items: Upload[] = files.map((f, i) => ({ id: `u${now}-${i}`, src: f.src, caption: caption.trim(), kids: tagged, created: now }));
      try { setState((s) => ({ ...s, uploads: [...items, ...(s.uploads ?? [])].slice(0, 24) })); }
      catch { toast('Brauzer xotirasi to‘ldi, kamroq rasm tanlang'); }
      setFiles([]); setCaption(''); setTagged([]); setBusy(0);
      toast(`${items.length} ta rasm albomga qo‘shildi, ota-onalarga bildirishnoma ketdi`);
    };
    requestAnimationFrame(tick);
  };
  return (
    <div className="grid gap-4 lg:grid-cols-[1.2fr_1fr]">
      <Card>
        <H2>Yangi rasmlar</H2>
        <label onDragOver={(e) => { e.preventDefault(); setDrag(true); }} onDragLeave={() => setDrag(false)} onDrop={(e) => { e.preventDefault(); setDrag(false); pick(e.dataTransfer.files); }}
          className={`flex cursor-pointer flex-col items-center justify-center rounded-[22px] border-2 border-dashed p-6 text-center transition-colors ${drag ? 'border-brand bg-brand-soft' : 'border-[#E9DDEB] bg-bg'}`}>
          <input type="file" accept="image/*" multiple className="hidden" onChange={(e) => { pick(e.target.files); e.target.value = ''; }} />
          <motion.span animate={{ y: [0, -6, 0] }} transition={{ repeat: Infinity, duration: 2.4 }} className="grid h-14 w-14 place-items-center rounded-full bg-white text-brand shadow-soft"><UploadCloud size={28} /></motion.span>
          <span className="mt-3 text-[16px] font-extrabold">Rasm tanlang yoki shu yerga tashlang</span>
          <span className="mt-1 text-[13px] font-bold text-mute">Telefonda kamera yoki galereyadan, 12 tagacha</span>
        </label>
        {files.length > 0 && (
          <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-4">
            {files.map((f, i) => (
              <motion.div key={i} initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="relative aspect-square overflow-hidden rounded-[16px]">
                <Photo src={f.src} alt={f.name} />
                <button onClick={() => setFiles((x) => x.filter((_, j) => j !== i))} aria-label="Olib tashlash" className="absolute right-1.5 top-1.5 grid h-7 w-7 place-items-center rounded-full bg-black/45 text-white"><X size={15} /></button>
              </motion.div>
            ))}
          </div>
        )}
        <div className="mt-4 flex flex-col gap-3">
          <Field label="Izoh"><input value={caption} onChange={(e) => setCaption(e.target.value)} className={inputCls} placeholder="Masalan: «Transport tarixi» loyihasi" /></Field>
          <div>
            <div className="mb-1.5 flex items-center justify-between"><span className="text-[13px] font-extrabold text-mute">Rasmdagi bolalar</span>
              <button onClick={() => setTagged(tagged.length === kids.length ? [] : kids.map((k) => k.id))} className="text-[12.5px] font-extrabold text-brand">{tagged.length === kids.length ? 'Tozalash' : 'Butun guruh'}</button></div>
            <div className="flex flex-wrap gap-1.5">
              {kids.map((k) => { const on = tagged.includes(k.id); return (
                <button key={k.id} onClick={() => setTagged((t) => (on ? t.filter((x) => x !== k.id) : [...t, k.id]))} className={`rounded-full px-3 py-1.5 text-[12.5px] font-bold transition-colors ${on ? 'bg-brand text-white' : 'bg-bg'}`}>{k.name.split(' ')[1]}</button>
              ); })}
            </div>
            <p className="mt-2 text-[12px] font-semibold text-mute">Belgilangan bolalarning ota-onalari rasmni o‘z ilovasida ko‘radi.</p>
          </div>
          {busy > 0 ? (
            <div className="h-11 overflow-hidden rounded-full bg-bg"><motion.div className="flex h-full items-center justify-center rounded-full bg-[linear-gradient(90deg,#8B5CF6,#E8174A)] text-[13px] font-extrabold text-white" style={{ width: `${busy}%` }}>{Math.round(busy)}%</motion.div></div>
          ) : <Btn onClick={publish} disabled={!files.length}><ImagePlus size={18} />Albomga yuklash{files.length ? ` (${files.length})` : ''}</Btn>}
        </div>
      </Card>
      <Card>
        <H2 right={<Pill tone="purple">{uploads.length} ta</Pill>}>Yuklanganlar</H2>
        {uploads.length === 0 ? (
          <div className="flex flex-col items-center py-8 text-center"><Emoji3D name="camera" size={96} /><p className="mt-2 text-[14px] font-bold text-mute">Yuklangan rasmlar shu yerda va ota-onalar ilovasidagi «Albom»da chiqadi.</p></div>
        ) : (
          <div className="grid grid-cols-3 gap-2">
            {uploads.map((u) => (
              <div key={u.id} className="group relative aspect-square overflow-hidden rounded-[16px]">
                <Photo src={u.src} alt={u.caption} />
                <button onClick={() => setState((s) => ({ ...s, uploads: s.uploads.filter((x) => x.id !== u.id) }))} aria-label="O‘chirish" className="absolute right-1.5 top-1.5 grid h-7 w-7 place-items-center rounded-full bg-black/45 text-white"><Trash2 size={14} /></button>
              </div>
            ))}
          </div>
        )}
        <p className="mt-4 text-[12px] font-semibold text-mute">Namunada rasmlar faqat shu brauzerda saqlanadi. Haqiqiy versiyada ular serverga yuklanadi.</p>
      </Card>
    </div>
  );
}

/* ── Kun tartibi ──────────────────────────── */
export function DayLog() {
  const days = weekDays();
  const [d, setD] = useState(() => days.find((x) => x.toDateString() === new Date().toDateString()) ?? days[0]);
  const slots = scheduleFor(d);
  const [done, setDone] = useState<Record<string, boolean>>({});
  const [notes, setNotes] = useState<Record<string, string>>({});
  const k = (i: number) => `${d.toDateString()}-${i}`;
  return (
    <Card>
      <div className="no-scrollbar -mx-1 mb-4 flex gap-1.5 overflow-x-auto px-1">
        {days.map((x) => (
          <button key={x.toISOString()} onClick={() => setD(x)} className={`shrink-0 rounded-full px-4 py-2 text-[13.5px] font-extrabold ${x.toDateString() === d.toDateString() ? 'bg-brand text-white' : 'bg-bg'}`}>{KUNLAR[x.getDay()]}, {x.getDate()}</button>
        ))}
      </div>
      <div className="flex flex-col gap-1.5">
        {slots.map((s, i) => (
          <div key={i} className={`flex flex-wrap items-center gap-3 rounded-[16px] p-2.5 ${done[k(i)] ? 'bg-tint-mint/60' : 'hover:bg-bg'}`}>
            <button onClick={() => setDone((x) => ({ ...x, [k(i)]: !x[k(i)] }))} aria-label="O‘tdi" className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border-2 ${done[k(i)] ? 'border-solid-green bg-solid-green text-white' : 'border-[#E3D8E6]'}`}>{done[k(i)] && <Check size={16} strokeWidth={3} />}</button>
            <span className="w-[92px] shrink-0 text-[13px] font-extrabold text-mute">{s.from}–{s.to}</span>
            <span className="min-w-[140px] flex-1 text-[14.5px] font-extrabold">{s.title}</span>
            <input value={notes[k(i)] ?? ''} onChange={(e) => setNotes((x) => ({ ...x, [k(i)]: e.target.value }))} placeholder="Izoh: masalan, ochiq havoda o‘tdi" className={`${inputCls} !h-9 min-w-[180px] flex-[1.2] text-[13.5px]`} />
          </div>
        ))}
      </div>
      <div className="mt-4 flex justify-end"><Btn onClick={() => toast('Kun tartibi saqlandi, ota-onalar «Bugun» bo‘limida ko‘radi')}>Saqlash</Btn></div>
    </Card>
  );
}

/* ── Odat va salomatlik ───────────────────── */
const HABITS = ['Tushlikni yedi', 'Uxladi', 'Qo‘lini yuvdi', 'Faol o‘ynadi'];
export function HealthLog() {
  const [h, setH] = useState<Record<string, string[]>>(() => Object.fromEntries(kids.map((k, i) => [k.id, HABITS.filter((_, j) => (i + j) % 3 !== 0)])));
  const [m, setM] = useState(() => Object.fromEntries(kids.map((k) => [k.id, { h: String(k.height), w: String(k.weight) }])));
  return (
    <Card className="!p-0">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] text-left">
          <thead><tr className="text-[12.5px] font-extrabold text-mute">
            <th className="px-5 py-3">Bola</th>{HABITS.map((x) => <th key={x} className="px-2 py-3 text-center">{x}</th>)}<th className="px-2 py-3">Bo‘y, sm</th><th className="px-2 py-3">Vazn, kg</th>
          </tr></thead>
          <tbody>
            {kids.map((k) => (
              <tr key={k.id} className="border-t border-[#F3ECF3]">
                <td className="px-5 py-2"><span className="flex items-center gap-2 text-[14px] font-bold"><Emoji3D name={k.art} size={26} />{k.name}</span></td>
                {HABITS.map((x) => { const on = h[k.id]?.includes(x); return (
                  <td key={x} className="px-2 py-2 text-center"><button onClick={() => setH((s) => ({ ...s, [k.id]: on ? s[k.id].filter((y) => y !== x) : [...(s[k.id] || []), x] }))}
                    className={`mx-auto grid h-8 w-8 place-items-center rounded-full ${on ? 'bg-solid-green text-white' : 'bg-bg text-transparent'}`}><Check size={15} strokeWidth={3} /></button></td>
                ); })}
                <td className="px-2 py-2"><input value={m[k.id].h} onChange={(e) => setM((s) => ({ ...s, [k.id]: { ...s[k.id], h: e.target.value } }))} inputMode="decimal" className={`${inputCls} !h-9 w-20`} /></td>
                <td className="px-2 py-2"><input value={m[k.id].w} onChange={(e) => setM((s) => ({ ...s, [k.id]: { ...s[k.id], w: e.target.value } }))} inputMode="decimal" className={`${inputCls} !h-9 w-20`} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex items-center justify-between gap-3 border-t border-[#F3ECF3] p-4">
        <span className="text-[12.5px] font-semibold text-mute">Bo‘y va vazn oyiga bir marta, odatlar har kuni belgilanadi.</span>
        <Btn onClick={() => toast('Saqlandi, ota-onalar «Odatlar» va «Salomatlik»da ko‘radi')}>Saqlash</Btn>
      </div>
    </Card>
  );
}

/* ── E'lonlar (rahbar) ────────────────────── */
export function Announcements() {
  const posts = useStore((s) => s.posts ?? NONE);
  const [title, setTitle] = useState('');
  const [text, setText] = useState('');
  const [tag, setTag] = useState('E’lon');
  const [to, setTo] = useState('all');
  const submit = (e: React.FormEvent) => {
    e.preventDefault(); if (!title.trim()) return;
    setState((s) => ({ ...s, posts: [{ id: `p${Date.now()}`, title: title.trim(), text: text.trim(), tag, created: Date.now() }, ...(s.posts ?? [])] }));
    setTitle(''); setText(''); toast('E’lon joylandi, ota-onalarga bildirishnoma ketdi');
  };
  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_1fr]">
      <Card>
        <H2>Yangi e’lon</H2>
        <form onSubmit={submit} className="flex flex-col gap-3">
          <div className="flex flex-wrap gap-1.5">{['E’lon', 'Bayram', 'Tibbiyot', 'Olimpiada'].map((t) => <button type="button" key={t} onClick={() => setTag(t)} className={`rounded-full px-3.5 py-2 text-[13px] font-extrabold ${tag === t ? 'bg-brand text-white' : 'bg-bg'}`}>{t}</button>)}</div>
          <Field label="Sarlavha"><input value={title} onChange={(e) => setTitle(e.target.value)} className={inputCls} placeholder="Masalan: Ertaga suratga olish kuni" /></Field>
          <Field label="Matn"><textarea value={text} onChange={(e) => setText(e.target.value)} rows={4} className={`${inputCls} !h-auto py-3`} placeholder="Ota-onalar nimani bilishi kerak?" /></Field>
          <Field label="Kimga"><select value={to} onChange={(e) => setTo(e.target.value)} className={inputCls}><option value="all">Hamma guruhlar</option>{groups.map((g) => <option key={g.id} value={g.id}>{g.name}</option>)}</select></Field>
          <Btn type="submit" disabled={!title.trim()}><Bell size={17} />Joylash va xabar berish</Btn>
        </form>
      </Card>
      <Card>
        <H2>Joylanganlar</H2>
        <div className="flex flex-col gap-2.5">
          {posts.map((p) => (
            <div key={p.id} className="flex items-start gap-3 rounded-[18px] bg-bg p-3">
              <Emoji3D name="megaphone" size={36} />
              <div className="min-w-0 flex-1"><div className="flex items-center gap-2"><span className="text-[15px] font-extrabold">{p.title}</span><Pill tone="purple">{p.tag}</Pill></div>{p.text && <div className="mt-0.5 text-[13.5px] font-semibold text-mute">{p.text}</div>}</div>
              <button onClick={() => setState((s) => ({ ...s, posts: s.posts.filter((x) => x.id !== p.id) }))} aria-label="O‘chirish" className="grid h-8 w-8 place-items-center rounded-full bg-white"><Trash2 size={15} /></button>
            </div>
          ))}
          {[{ t: 'Ingliz tili olimpiadasi', s: '9 kundan keyin, 16:00' }, { t: 'Yangi yil ertaligi', s: '26-dekabr, 10:00' }].map((p) => (
            <div key={p.t} className="flex items-center gap-3 rounded-[18px] bg-bg p-3"><Emoji3D name="balloon" size={36} /><span><span className="block text-[15px] font-extrabold">{p.t}</span><span className="block text-[12.5px] font-bold text-mute">{p.s}</span></span></div>
          ))}
        </div>
      </Card>
    </div>
  );
}

/* ── Menyu (rahbar) ───────────────────────── */
export function MenuEditor() {
  const days = weekDays();
  const wk = menuWeek(new Date());
  const [week, setWeek] = useState(wk);
  const base = useMemo(() => days.map((d) => menuFor(d, week)), [week]); // eslint-disable-line react-hooks/exhaustive-deps
  const [edit, setEdit] = useState<Record<string, string>>({});
  const key = (di: number, mi: number) => `${week}-${di}-${mi}`;
  return (
    <Card className="!p-0">
      <div className="flex flex-wrap items-center justify-between gap-3 p-5 pb-3">
        <div className="flex gap-1.5">{[1, 2].map((w) => <button key={w} onClick={() => setWeek(w)} className={`rounded-full px-4 py-2 text-[13.5px] font-extrabold ${week === w ? 'bg-brand text-white' : 'bg-bg'}`}>{w}-hafta{w === wk ? ' (joriy)' : ''}</button>)}</div>
        <span className="text-[12.5px] font-bold text-mute">Katakni bosib taomni o‘zgartiring</span>
      </div>
      <div className="overflow-x-auto px-2 pb-2">
        <table className="w-full min-w-[820px] text-left">
          <thead><tr className="text-[12.5px] font-extrabold text-mute"><th className="px-3 py-2">Kun</th>{base[0].map((m) => <th key={m.key} className="px-2 py-2">{m.title}</th>)}</tr></thead>
          <tbody>{base.map((row, di) => (
            <tr key={di} className="border-t border-[#F3ECF3] align-top">
              <td className="px-3 py-2 text-[14px] font-extrabold">{KUNLAR[days[di].getDay()]}</td>
              {row.map((m, mi) => (
                <td key={mi} className="px-1.5 py-1.5"><textarea rows={2} value={edit[key(di, mi)] ?? m.dish} onChange={(e) => setEdit((x) => ({ ...x, [key(di, mi)]: e.target.value }))}
                  className="w-full resize-none rounded-[12px] bg-bg px-2.5 py-2 text-[13px] font-semibold leading-snug outline-none focus:ring-2 focus:ring-brand" /></td>
              ))}
            </tr>
          ))}</tbody>
        </table>
      </div>
      <div className="flex justify-end border-t border-[#F3ECF3] p-4"><Btn onClick={() => toast('Menyu saqlandi, ota-onalar «Ovqatlanish»da ko‘radi')}>Saqlash</Btn></div>
    </Card>
  );
}

/* ── To'lovlar (rahbar) ───────────────────── */
export function Payments() {
  const [f, setF] = useState<'all' | 'paid' | 'due' | 'late'>('all');
  const [sent, setSent] = useState<string[]>([]);
  const counts = { paid: kids.filter((k) => k.pay === 'paid').length, due: kids.filter((k) => k.pay === 'due').length, late: kids.filter((k) => k.pay === 'late').length };
  const label = { paid: 'To‘landi', due: 'Kutilmoqda', late: 'Kechikdi' } as const;
  const tone = { paid: 'green', due: 'yellow', late: 'red' } as const;
  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-3 gap-3">
        {(['paid', 'due', 'late'] as const).map((k) => (
          <Card key={k} className={`!p-4 ${k === 'paid' ? 'bg-tint-mint' : k === 'due' ? 'bg-tint-yellow' : 'bg-tint-pink'}`}>
            <div className="text-[13px] font-extrabold text-ink/60">{label[k]}</div><div className="text-[28px] font-black">{counts[k]}</div>
            <div className="text-[12.5px] font-bold text-ink/55">{(counts[k] * 1.85).toFixed(2).replace('.', ',')} mln so‘m</div>
          </Card>
        ))}
      </div>
      <Card className="!p-0">
        <div className="flex flex-wrap gap-1.5 p-4">{(['all', 'paid', 'due', 'late'] as const).map((k) => <button key={k} onClick={() => setF(k)} className={`rounded-full px-3.5 py-2 text-[13px] font-extrabold ${f === k ? 'bg-brand text-white' : 'bg-bg'}`}>{k === 'all' ? 'Hammasi' : label[k]}</button>)}</div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left">
            <thead><tr className="text-[12.5px] font-extrabold text-mute"><th className="px-5 py-2">Bola</th><th className="px-2 py-2">Ota-ona</th><th className="px-2 py-2">Summa</th><th className="px-2 py-2">Holat</th><th className="px-2 py-2" /></tr></thead>
            <tbody>{kids.filter((k) => f === 'all' || k.pay === f).map((k) => (
              <tr key={k.id} className="border-t border-[#F3ECF3]">
                <td className="px-5 py-2.5 text-[14px] font-bold">{k.name}</td><td className="px-2 py-2.5 text-[13.5px] font-semibold text-mute">{k.parent}</td>
                <td className="px-2 py-2.5 text-[14px] font-extrabold">1 850 000</td><td className="px-2 py-2.5"><Pill tone={tone[k.pay]}>{label[k.pay]}</Pill></td>
                <td className="px-3 py-2.5 text-right">{k.pay !== 'paid' && (sent.includes(k.id) ? <Pill tone="gray">Eslatildi</Pill> : <Btn small variant="soft" onClick={() => { setSent((s) => [...s, k.id]); toast(`${k.parent}ga eslatma yuborildi`); }}>Eslatish</Btn>)}</td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

/* ── Bolalar va guruhlar (rahbar) ─────────── */
export function KidsGroups() {
  const [g, setG] = useState(groups[0].id);
  const [q, setQ] = useState('');
  const [pw, setPw] = useState<Record<string, string>>({});
  const newPass = (id: string) => setPw((x) => ({ ...x, [id]: String(100000 + Math.floor(Math.random() * 900000)) }));
  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {groups.map((x) => (
          <motion.button key={x.id} whileTap={{ scale: 0.97 }} onClick={() => setG(x.id)} className={`rounded-[22px] p-4 text-left shadow-soft ring-2 ${g === x.id ? 'ring-brand' : 'ring-transparent'}`} style={{ background: x.color }}>
            <div className="text-[15.5px] font-extrabold">{x.name}</div><div className="text-[12.5px] font-bold text-ink/55">{x.age} · {x.kids} bola</div><div className="mt-2 text-[12.5px] font-bold">{x.teacher}</div>
          </motion.button>
        ))}
      </div>
      <Card>
        <H2 right={<Btn small variant="soft" onClick={() => toast('Namunada yangi bola qo‘shilmaydi')}><UserPlus size={15} />Bola qo‘shish</Btn>}>{groups.find((x) => x.id === g)?.name}</H2>
        <div className="mb-3 flex items-center gap-2 rounded-[14px] bg-bg px-3"><Search size={17} className="text-mute" /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Qidirish" className="h-10 flex-1 bg-transparent text-[14.5px] font-semibold outline-none" /></div>
        {g === 'quyosh' ? (
          <div className="grid gap-1.5 sm:grid-cols-2">{kids.filter((k) => (k.name + k.parent).toLowerCase().includes(q.toLowerCase())).map((k) => (
            <div key={k.id} className="flex items-center gap-3 rounded-[16px] p-2 hover:bg-bg">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[12px] bg-bg"><Emoji3D name={k.art} size={28} /></span>
              <span className="min-w-0 flex-1"><span className="block truncate text-[14px] font-extrabold">{k.name}</span>
                <span className="block truncate text-[12.5px] font-semibold text-mute">{k.parent} · login: <b className="text-ink">{k.login}</b>{pw[k.id] && <> · parol: <b className="text-solid-green">{pw[k.id]}</b></>}</span></span>
              <button onClick={() => newPass(k.id)} className="shrink-0 rounded-full bg-brand-soft px-3 py-1.5 text-[12px] font-extrabold text-brand">{pw[k.id] ? 'Yangilash' : 'Parol berish'}</button>
            </div>
          ))}</div>
        ) : <p className="py-6 text-center text-[14px] font-bold text-mute">Namunada faqat Quyoshcha guruhi bolalari ko‘rsatilgan.</p>}
        <p className="mt-3 text-[12.5px] font-semibold text-mute">Ota-onalar email yoki SMSsiz, shu login va vaqtinchalik parol bilan kiradi. Birinchi kirishda parolni o‘zgartiradi.</p>
      </Card>
    </div>
  );
}

/* ── Xodimlar (rahbar) ────────────────────── */
export function Staff() {
  const [list, setList] = useState(staffSeed);
  const [name, setName] = useState('');
  const [role, setRole] = useState('Tarbiyachi');
  const [group, setGroup] = useState('Quyoshcha');
  const [made, setMade] = useState<{ login: string; pass: string } | null>(null);
  const add = (e: React.FormEvent) => {
    e.preventDefault(); if (!name.trim()) return;
    const login = name.trim().split(/\s+/).pop()!.toLowerCase().replace(/[^a-z]/g, '') || 'xodim';
    const pass = String(100000 + Math.floor(Math.random() * 900000));
    setList((l) => [...l, { name: name.trim(), role, group, login, art: 'teacher2' }]);
    setMade({ login, pass }); setName('');
  };
  return (
    <div className="grid gap-4 lg:grid-cols-[1.3fr_1fr]">
      <Card>
        <H2>Xodimlar</H2>
        <div className="flex flex-col gap-1.5">{list.map((s) => (
          <div key={s.login + s.name} className="flex flex-wrap items-center gap-3 rounded-[16px] p-2 hover:bg-bg">
            <Emoji3D name={s.art} size={38} />
            <span className="min-w-0 flex-1"><span className="block text-[14.5px] font-extrabold">{s.name}</span><span className="block text-[12.5px] font-semibold text-mute">{s.role} · {s.group}</span></span>
            <Pill tone={s.role === 'Rahbar' ? 'purple' : 'gray'}>login: {s.login}</Pill>
          </div>
        ))}</div>
      </Card>
      <Card>
        <H2>Xodim qo‘shish</H2>
        <form onSubmit={add} className="flex flex-col gap-3">
          <Field label="F.I.Sh."><input value={name} onChange={(e) => setName(e.target.value)} className={inputCls} placeholder="Masalan: Aliyeva Shahzoda" /></Field>
          <Field label="Lavozim"><select value={role} onChange={(e) => setRole(e.target.value)} className={inputCls}>{['Tarbiyachi', 'Tarbiyachi yordamchisi', 'Ingliz tili o‘qituvchisi', 'Jismoniy tarbiya', 'Hamshira'].map((r) => <option key={r}>{r}</option>)}</select></Field>
          <Field label="Guruh"><select value={group} onChange={(e) => setGroup(e.target.value)} className={inputCls}>{groups.map((g) => <option key={g.id}>{g.name.replace(' guruhi', '')}</option>)}<option>Hamma guruhlar</option></select></Field>
          <Btn type="submit" disabled={!name.trim()}><UserPlus size={17} />Login yaratish</Btn>
        </form>
        <AnimatePresence>{made && (
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-4 rounded-[18px] bg-tint-mint p-4">
            <div className="text-[14px] font-extrabold">Login tayyor</div>
            <div className="mt-1 text-[13.5px] font-semibold">Login: <b>{made.login}</b> · Vaqtinchalik parol: <b>{made.pass}</b></div>
            <div className="mt-1 text-[12.5px] font-semibold text-ink/60">Xodim birinchi kirishda parolni o‘zgartiradi. Bu namunaviy ma’lumot.</div>
            <button onClick={() => { try { navigator.clipboard?.writeText(`Login: ${made.login}, parol: ${made.pass}`); } catch { /* */ } toast('Nusxa olindi'); }} className="mt-2 inline-flex items-center gap-1.5 text-[13px] font-extrabold text-solid-green"><Copy size={14} />Nusxa olish</button>
          </motion.div>
        )}</AnimatePresence>
        <p className="mt-4 text-[12.5px] font-semibold text-mute">Tarbiyachi faqat o‘z guruhini ko‘radi. To‘lov, menyu va xodimlar bo‘limlari faqat rahbarda.</p>
      </Card>
    </div>
  );
}
