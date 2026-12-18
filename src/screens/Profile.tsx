'use client';
import { motion } from 'framer-motion';
import { Baby, Users, GraduationCap, Settings, MessageSquareWarning, LogOut, Palette, Globe, BellRing, KeyRound } from 'lucide-react';
import { useState } from 'react';
import { Item, KV, PinkIcon, Row, Screen, Sheet, Switch } from '@/components/screen';
import { Emoji3D } from '@/components/Emoji3D';
import { Button, Chip, item } from '@/components/ui';
import { child, groupInfo, teachers } from '@/lib/demo';
import { useIsLive, useLiveQuery } from '@/lib/liveApi';
import { liveKid } from '@/lib/live';
import { sb } from '@/lib/supa';
import { setState, useStore } from '@/lib/store';
import { changePassword, parentSignOut, useLive } from '@/lib/live';

export function Profile({ go }: { go: (p: string) => void }) {
  const [out, setOut] = useState(false);
  return (
    <div className="relative pb-32">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[260px] overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(165deg,#F9C9E4,#E9D9FB)]" />
        <div className="absolute -left-10 top-16 h-40 w-40 rounded-full bg-white/50 blur-3xl" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-bg" />
      </div>
      <motion.div variants={{ show: { transition: { staggerChildren: 0.05 } } }} initial="hidden" animate="show" className="relative px-4 pt-[max(28px,env(safe-area-inset-top))]">
        <motion.div variants={item} className="flex flex-col items-center pt-4 text-center">
          <div className="grid h-[96px] w-[96px] place-items-center rounded-full bg-gradient-to-br from-white to-[#FFE6F1] shadow-lift ring-4 ring-white"><Emoji3D name={child.avatar} size={78} /></div>
          <h1 className="mt-3 text-[22px] font-extrabold">{child.fullName}</h1>
          <div className="mt-1.5"><Chip>{child.group} · {child.age}</Chip></div>
        </motion.div>
        <div className="mt-6 flex flex-col gap-2">
          <Row icon={<PinkIcon><Baby size={21} /></PinkIcon>} title="Bola ma'lumotlari" onClick={() => go('profile/child')} />
          <Row icon={<PinkIcon><Users size={21} /></PinkIcon>} title="Guruh haqida" onClick={() => go('profile/group')} />
          <Row icon={<PinkIcon><GraduationCap size={21} /></PinkIcon>} title="Tarbiyachilar" onClick={() => go('profile/teachers')} />
          <Row icon={<PinkIcon><Settings size={21} /></PinkIcon>} title="Sozlamalar" sub="Til, bildirishnomalar" onClick={() => go('profile/settings')} />
          <Row icon={<PinkIcon><MessageSquareWarning size={21} /></PinkIcon>} title="Shikoyat va takliflar" onClick={() => go('profile/feedback')} />
          <Row icon={<PinkIcon><Palette size={21} /></PinkIcon>} title="Dizayn tizimi" sub="Ranglar, shrift, kartalar" onClick={() => go('dizayn')} />
          <Row icon={<PinkIcon><LogOut size={21} /></PinkIcon>} title="Chiqish" danger onClick={() => setOut(true)} />
        </div>
      </motion.div>
      <Sheet open={out} onClose={() => setOut(false)} title="Chiqmoqchimisiz?">
        <p className="text-[15px] font-semibold text-mute">Qayta kirish uchun bog&apos;cha bergan login va parolingiz kerak bo&apos;ladi.</p>
        <div className="mt-5 grid grid-cols-2 gap-2.5"><Button variant="soft" onClick={() => setOut(false)}>Qolish</Button><Button onClick={() => { setOut(false); parentSignOut(); }}>Chiqish</Button></div>
      </Sheet>
    </div>
  );
}

export function ChildInfo({ onBack }: { onBack: () => void }) {
  return (
    <Screen title="Bola ma'lumotlari" onBack={onBack}>
      <Item className="rounded-[26px] bg-white px-4 py-1 shadow-soft">
        <KV k="Ism-familiya" v={child.fullName} /><KV k="Tug'ilgan sana" v={child.birth} /><KV k="Guruh" v={`${child.group}, ${child.age}`} />
        <KV k="Filial" v={child.branch} /><KV k="Bog'chaga kelgan" v={child.since} /><KV k="Allergiya" v={child.allergies} />
      </Item>
      <Item className="mb-2 mt-6 px-1 text-[17px] font-extrabold">Ota-ona</Item>
      <Item className="rounded-[26px] bg-white px-4 py-1 shadow-soft"><KV k="Ism" v={child.parent} /><KV k="Telefon" v={child.phone} /><KV k="Manzil" v={child.address} /></Item>
      <Item className="mt-2 px-1 text-[12px] font-semibold text-mute">Namuna ma&apos;lumotlari.</Item>
    </Screen>
  );
}

export function GroupInfo({ onBack }: { onBack: () => void }) {
  if (useIsLive()) return (
    <Screen title="Guruh haqida" onBack={onBack}>
      <Item className="relative overflow-hidden rounded-[28px] bg-[linear-gradient(140deg,#FFF6DA,#FFEFE2)] p-5 shadow-soft">
        <div className="text-[22px] font-extrabold">{child.group}</div>
        {child.age && <div className="text-[14px] font-bold text-ink/60">{child.age}</div>}
        <Emoji3D name="sun" size={100} className="absolute -right-3 -top-3" />
      </Item>
      <Item className="mt-3 rounded-[26px] bg-white px-4 py-1 shadow-soft"><KV k="Bog‘cha" v="Ideal Bolajon" /></Item>
    </Screen>
  );
  return (
    <Screen title="Guruh haqida" onBack={onBack}>
      <Item className="relative overflow-hidden rounded-[28px] bg-[linear-gradient(140deg,#FFF6DA,#FFEFE2)] p-5 shadow-soft">
        <div className="text-[22px] font-extrabold">{groupInfo.name}</div>
        <div className="text-[14px] font-bold text-ink/60">{groupInfo.age} · {groupInfo.kids} nafar bola</div>
        <Emoji3D name="sun" size={100} className="absolute -right-3 -top-3" />
      </Item>
      <Item className="mt-3 rounded-[26px] bg-white px-4 py-1 shadow-soft">
        <KV k="Xona" v={groupInfo.room} /><KV k="Ish vaqti" v={groupInfo.hours} /><KV k="Filial" v={groupInfo.branch} /><KV k="Manzil" v={groupInfo.address} />
      </Item>
    </Screen>
  );
}

export function Teachers({ onBack }: { onBack: () => void }) {
  const lq = useLiveQuery(async () => {
    if (!liveKid.groupId) return [] as { id: string; full_name: string }[];
    const { data } = await sb('parent').from('profiles').select('id, full_name').eq('role', 'tarbiyachi').eq('group_id', liveKid.groupId).eq('active', true);
    return (data ?? []) as { id: string; full_name: string }[];
  });
  if (lq.live) return (
    <Screen title="Tarbiyachilar" onBack={onBack}>
      {lq.data && !lq.data.length && <p className="px-2 py-8 text-center text-[14px] font-bold text-mute">Guruhga hali tarbiyachi biriktirilmagan.</p>}
      <div className="grid grid-cols-2 gap-3">
        {(lq.data ?? []).map((t, i) => (
          <motion.div key={t.id} variants={item} className={`flex flex-col items-center rounded-[26px] p-4 text-center shadow-soft ${['bg-tint-pink', 'bg-tint-lavender', 'bg-tint-sky', 'bg-tint-mint'][i % 4]}`}>
            <span className="grid h-20 w-20 place-items-center rounded-full bg-white shadow-soft"><Emoji3D name={['teacher', 'teacher2', 'teacher3'][i % 3]} size={60} /></span>
            <span className="mt-2.5 text-[15px] font-extrabold leading-tight">{t.full_name}</span>
            <span className="mt-0.5 text-[12.5px] font-bold text-ink/60">Tarbiyachi</span>
          </motion.div>
        ))}
      </div>
    </Screen>
  );
  return (
    <Screen title="Tarbiyachilar" onBack={onBack}>
      <div className="grid grid-cols-2 gap-3">
        {teachers.map((t, i) => (
          <motion.div key={t.name} variants={item} className={`flex flex-col items-center rounded-[26px] p-4 text-center shadow-soft ${['bg-tint-pink', 'bg-tint-lavender', 'bg-tint-sky', 'bg-tint-mint'][i % 4]}`}>
            <span className="grid h-20 w-20 place-items-center rounded-full bg-white shadow-soft"><Emoji3D name={t.art} size={60} /></span>
            <span className="mt-2.5 text-[15px] font-extrabold leading-tight">{t.name}</span>
            <span className="mt-0.5 text-[12.5px] font-bold text-ink/60">{t.role}</span>
            <span className="mt-1 text-[11.5px] font-semibold text-mute">{t.exp}</span>
          </motion.div>
        ))}
      </div>
    </Screen>
  );
}

function PasswordBox() {
  const [p1, setP1] = useState('');
  const [p2, setP2] = useState('');
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);
  const save = async (e: React.FormEvent) => {
    e.preventDefault(); setMsg('');
    if (p1.length < 6) return setMsg('Parol kamida 6 belgi bo‘lsin');
    if (p1 !== p2) return setMsg('Parollar bir xil emas');
    setBusy(true);
    const err = await changePassword(p1);
    setBusy(false);
    if (err) return setMsg(err);
    setP1(''); setP2(''); setMsg('Parol o‘zgartirildi ✓');
  };
  const box = 'h-12 w-full rounded-[16px] bg-bg px-4 text-[16px] font-semibold outline-none focus:ring-2 focus:ring-brand/40';
  return (
    <form onSubmit={save} className="flex flex-col gap-2.5 rounded-[26px] bg-white p-4 shadow-soft">
      <input type="password" value={p1} onChange={(e) => setP1(e.target.value)} placeholder="Yangi parol" autoComplete="new-password" className={box} />
      <input type="password" value={p2} onChange={(e) => setP2(e.target.value)} placeholder="Yangi parolni takrorlang" autoComplete="new-password" className={box} />
      {msg && <p className="px-1 text-[13.5px] font-bold text-brand">{msg}</p>}
      <Button full>{busy ? 'Saqlanmoqda…' : 'Parolni saqlash'}</Button>
    </form>
  );
}

export function SettingsScreen({ onBack }: { onBack: () => void }) {
  const live = useLive();
  const lang = useStore((s) => s.lang);
  const notif = useStore((s) => s.notif);
  const setN = (k: keyof typeof notif, v: boolean) => setState((s) => ({ ...s, notif: { ...s.notif, [k]: v } }));
  return (
    <Screen title="Sozlamalar" onBack={onBack}>
      <Item className="mb-2 flex items-center gap-2 px-1 text-[17px] font-extrabold"><Globe size={18} className="text-brand" />Til</Item>
      <Item className="grid grid-cols-2 gap-2">
        {([['uz', 'O’zbekcha'], ['ru', 'Русский']] as const).map(([k, l]) => (
          <button key={k} onClick={() => setState((s) => ({ ...s, lang: k }))}
            className={`h-[56px] rounded-[18px] text-[15.5px] font-extrabold shadow-soft transition-colors ${lang === k ? 'bg-brand text-white' : 'bg-white'}`}>{l}</button>
        ))}
      </Item>
      {lang === 'ru' && <Item className="mt-2 px-1 text-[12.5px] font-semibold text-mute">Ruscha tarjima barcha ekranlar tayyor bo&apos;lgach qo&apos;shiladi.</Item>}
      <Item className="mb-2 mt-6 flex items-center gap-2 px-1 text-[17px] font-extrabold"><BellRing size={18} className="text-brand" />Bildirishnomalar</Item>
      <Item className="rounded-[26px] bg-white px-4 py-1 shadow-soft">
        {([['events', 'Tadbirlar va e’lonlar'], ['album', 'Albomga yangi rasmlar'], ['payment', 'To’lov eslatmalari']] as const).map(([k, l]) => (
          <div key={k} className="flex items-center justify-between gap-3 border-b border-[#F3E8F1] py-3.5 last:border-0">
            <span className="text-[15px] font-bold">{l}</span><Switch on={notif[k]} onChange={(v) => setN(k, v)} label={l} />
          </div>
        ))}
      </Item>
      {live.status === 'in' && <>
        <Item className="mb-2 mt-6 flex items-center gap-2 px-1 text-[17px] font-extrabold"><KeyRound size={18} className="text-brand" />Parolni o‘zgartirish</Item>
        <Item><PasswordBox /></Item>
      </>}
    </Screen>
  );
}

export function Feedback({ onBack }: { onBack: () => void }) {
  const live = useIsLive();
  const [sent, setSent] = useState(false);
  const [kind, setKind] = useState('Taklif');
  const [body, setBody] = useState('');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); const t = body.trim(); if (!t || busy) return;
    if (!live) { setSent(true); setBody(''); return; }
    setBusy(true); setErr('');
    const { error } = await sb('parent').from('feedback').insert({ kind, body: t.slice(0, 2000), child_id: liveKid.id ?? null });
    setBusy(false);
    if (error) { setErr('Yuborib bo‘lmadi. Internetni tekshirib, qayta urinib ko‘ring.'); return; }
    setSent(true); setBody('');
  };
  return (
    <Screen title="Shikoyat va takliflar" onBack={onBack}>
      {sent ? (
        <Item className="flex flex-col items-center rounded-[28px] bg-white px-6 py-10 text-center shadow-soft">
          <Emoji3D name="envelope" size={110} />
          <div className="mt-3 text-[19px] font-extrabold">Rahmat, xabaringiz yuborildi</div>
          <p className="mt-1 text-[14.5px] font-semibold text-mute">Xabaringizni faqat bog‘cha rahbari o‘qiydi.</p>
          <div className="mt-5"><Button variant="soft" onClick={() => setSent(false)}>Yana yozish</Button></div>
        </Item>
      ) : (
        <Item>
          <form onSubmit={submit} className="flex flex-col gap-4 rounded-[28px] bg-white p-4 shadow-soft">
            <div className="flex gap-2">
              {['Taklif', 'Shikoyat', 'Rahmat'].map((k) => (
                <button type="button" key={k} onClick={() => setKind(k)} className={`flex-1 rounded-full py-2.5 text-[14px] font-extrabold ${kind === k ? 'bg-brand text-white' : 'bg-bg'}`}>{k}</button>
              ))}
            </div>
            <p className="-mt-1 text-[12.5px] font-bold text-mute">Buni faqat bog‘cha rahbari ko‘radi, tarbiyachilar ko‘rmaydi.</p>
            <textarea required rows={5} value={body} onChange={(e) => setBody(e.target.value)} maxLength={2000} placeholder="Fikringizni yozing…" className="w-full resize-none rounded-[16px] bg-bg px-4 py-3 text-[16px] font-semibold outline-none placeholder:text-mute focus:ring-2 focus:ring-brand/40" />
            {err && <p className="text-[13px] font-bold text-brand">{err}</p>}
            <Button full disabled={busy}>{busy ? 'Yuborilmoqda…' : 'Yuborish'}</Button>
          </form>
        </Item>
      )}
    </Screen>
  );
}
