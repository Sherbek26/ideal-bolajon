'use client';
import { motion } from 'framer-motion';
import { Baby, CalendarCheck, CreditCard, Images, LayoutGrid, Megaphone, MessageCircle, NotebookPen, Soup, Users, HeartPulse, Lock } from 'lucide-react';
import { useEffect, useState } from 'react';
import { initTelegram } from '@/lib/tg';
import { Emoji3D } from '@/components/Emoji3D';
import { staffUsers, type Role } from '@/lib/adminDemo';
import { Btn, Field, inputCls } from './kit';
import { AdminShell } from './AdminShell';
import { LiveAdmin } from './LiveAdmin';
import { LIVE } from '@/lib/supa';
import { AlbumUpload, Announcements, Dashboard, DayLog, HealthLog, Inbox, KidsGroups, MenuEditor, Payments, RequestsAdmin, Staff } from './sections';

export type SectionKey = 'dash' | 'chat' | 'requests' | 'album' | 'day' | 'health' | 'posts' | 'menu' | 'pay' | 'kids' | 'staff';
const SECTIONS: { key: SectionKey; label: string; icon: typeof LayoutGrid; only?: Role }[] = [
  { key: 'dash', label: 'Bosh sahifa', icon: LayoutGrid },
  { key: 'chat', label: 'Xabarlar', icon: MessageCircle },
  { key: 'requests', label: 'Iltimoslar', icon: NotebookPen },
  { key: 'album', label: 'Albomga yuklash', icon: Images },
  { key: 'day', label: 'Kun tartibi', icon: CalendarCheck },
  { key: 'health', label: 'Odat va salomatlik', icon: HeartPulse },
  { key: 'posts', label: 'E’lonlar', icon: Megaphone, only: 'rahbar' },
  { key: 'menu', label: 'Menyu', icon: Soup, only: 'rahbar' },
  { key: 'pay', label: 'To‘lovlar', icon: CreditCard, only: 'rahbar' },
  { key: 'kids', label: 'Bolalar va guruhlar', icon: Baby, only: 'rahbar' },
  { key: 'staff', label: 'Xodimlar', icon: Users, only: 'rahbar' }
];

export function AdminApp() {
  const [demo, setDemo] = useState(!LIVE);
  useEffect(() => { initTelegram(); }, []);
  if (!demo) return <LiveAdmin onDemo={() => setDemo(true)} />;
  return <DemoAdmin onReal={LIVE ? () => setDemo(false) : undefined} />;
}

function DemoAdmin({ onReal }: { onReal?: () => void }) {
  const [role, setRole] = useState<Role | null>(null);
  const [sec, setSec] = useState<SectionKey>('dash');
  if (!role) return <Login onLogin={(r) => { setRole(r); setSec('dash'); }} onReal={onReal} />;
  const me = staffUsers[role];
  const list = SECTIONS.filter((s) => !s.only || s.only === role);
  const cur = list.find((s) => s.key === sec) ?? list[0];
  const view = {
    dash: <Dashboard role={role} go={setSec} />, chat: <Inbox />, requests: <RequestsAdmin />, album: <AlbumUpload />, day: <DayLog />,
    health: <HealthLog />, posts: <Announcements />, menu: <MenuEditor />, pay: <Payments />, kids: <KidsGroups />, staff: <Staff />
  }[cur.key];
  const banner = onReal ? (
    <div className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-[18px] bg-tint-yellow px-4 py-3 text-[13.5px] font-bold text-[#8A6400]">
      Bu namuna: o‘zgarishlar haqiqiy bazaga yozilmaydi.
      <button onClick={onReal} className="rounded-full bg-white px-3.5 py-1.5 text-[13px] font-extrabold text-brand">Haqiqiy panelga qaytish</button>
    </div>
  ) : undefined;
  return (
    <AdminShell me={{ name: me.name, role: me.role, art: me.art }} badge={role === 'rahbar' ? 'Rahbar: barcha bo‘limlar' : `Tarbiyachi: faqat ${me.group}`}
      list={list} cur={cur} onSelect={setSec} onOut={() => setRole(null)} banner={banner}>{view}</AdminShell>
  );
}

function Login({ onLogin, onReal }: { onLogin: (r: Role) => void; onReal?: () => void }) {
  const [login, setLogin] = useState('');
  const [pass, setPass] = useState('');
  const [err, setErr] = useState('');
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const r = (Object.keys(staffUsers) as Role[]).find((k) => staffUsers[k].login === login.trim().toLowerCase());
    if (r && pass === '1234') onLogin(r); else setErr('Login yoki parol noto‘g‘ri. Namunada pastdagi tugmalardan foydalaning.');
  };
  return (
    <div className="relative grid min-h-[100dvh] place-items-center overflow-hidden bg-[linear-gradient(135deg,#F9C9E4,#E9D9FB)] p-4">
      <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-white/50 blur-3xl" />
      <div className="absolute -bottom-24 -right-10 h-80 w-80 rounded-full bg-white/40 blur-3xl" />
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="relative w-full max-w-[420px] rounded-[30px] bg-white/90 p-6 shadow-lift backdrop-blur-xl">
        <div className="flex items-center gap-3">
          <Emoji3D name="teacher" size={64} />
          <div><h1 className="text-[24px] font-extrabold leading-tight">Xodimlar kirishi</h1><p className="text-[13.5px] font-bold text-mute">Ideal Bolajon boshqaruv paneli</p></div>
        </div>
        <form onSubmit={submit} className="mt-6 flex flex-col gap-3.5">
          <Field label="Login"><input value={login} onChange={(e) => setLogin(e.target.value)} className={inputCls} placeholder="masalan, nodira" autoComplete="username" /></Field>
          <Field label="Parol"><input value={pass} onChange={(e) => setPass(e.target.value)} type="password" className={inputCls} placeholder="••••" autoComplete="current-password" /></Field>
          {err && <p className="text-[13px] font-bold text-brand">{err}</p>}
          <Btn type="submit">Kirish</Btn>
        </form>
        <div className="my-5 flex items-center gap-3 text-[12px] font-extrabold text-mute"><span className="h-px flex-1 bg-[#EFE6F0]" />Namuna uchun<span className="h-px flex-1 bg-[#EFE6F0]" /></div>
        <div className="grid grid-cols-2 gap-2.5">
          <Btn variant="soft" onClick={() => onLogin('tarbiyachi')}>Tarbiyachi</Btn>
          <Btn variant="soft" onClick={() => onLogin('rahbar')}>Rahbar</Btn>
        </div>
        <div className="mt-5 flex gap-2.5 rounded-[18px] bg-bg p-3.5 text-[12.5px] font-bold leading-relaxed text-mute">
          <Lock size={17} className="mt-0.5 shrink-0 text-solid-purple" />
          Loginni faqat bog‘cha rahbari ochib beradi. Ota-onalar akkaunti bu panelga kira olmaydi.
        </div>
        {onReal && <button onClick={onReal} className="mt-3 w-full text-center text-[13.5px] font-extrabold text-brand">Haqiqiy panelga qaytish</button>}
      </motion.div>
    </div>
  );
}
