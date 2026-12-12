'use client';
import { AnimatePresence, motion } from 'framer-motion';
import { Baby, CalendarCheck, CreditCard, Images, LayoutGrid, LogOut, Megaphone, MessageCircle, NotebookPen, ShieldCheck, Soup, Users, HeartPulse, Lock } from 'lucide-react';
import { useState } from 'react';
import { Emoji3D } from '@/components/Emoji3D';
import { staffUsers, type Role } from '@/lib/adminDemo';
import { Btn, Field, inputCls, Toaster } from './kit';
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
  const [role, setRole] = useState<Role | null>(null);
  const [sec, setSec] = useState<SectionKey>('dash');
  if (!role) return <Login onLogin={(r) => { setRole(r); setSec('dash'); }} />;
  const me = staffUsers[role];
  const list = SECTIONS.filter((s) => !s.only || s.only === role);
  const cur = list.find((s) => s.key === sec) ?? list[0];
  const view = {
    dash: <Dashboard role={role} go={setSec} />, chat: <Inbox />, requests: <RequestsAdmin />, album: <AlbumUpload />, day: <DayLog />,
    health: <HealthLog />, posts: <Announcements />, menu: <MenuEditor />, pay: <Payments />, kids: <KidsGroups />, staff: <Staff />
  }[cur.key];

  return (
    <div className="min-h-[100dvh] bg-bg lg:flex">
      {/* Yon panel (kompyuter) */}
      <aside className="sticky top-0 hidden h-[100dvh] w-[264px] shrink-0 flex-col border-r border-white bg-white/70 p-4 backdrop-blur-xl lg:flex">
        <div className="mb-5 flex items-center gap-2.5 px-2">
          <span className="grid h-11 w-11 place-items-center rounded-[14px] bg-[linear-gradient(135deg,#F9C9E4,#E9D9FB)]"><Emoji3D name="sun" size={30} /></span>
          <span><span className="block text-[16px] font-extrabold leading-tight">Ideal Bolajon</span><span className="block text-[12px] font-bold text-mute">Xodimlar paneli</span></span>
        </div>
        <nav className="no-scrollbar flex flex-1 flex-col gap-1 overflow-y-auto">
          {list.map((s) => {
            const on = s.key === cur.key;
            return (
              <button key={s.key} onClick={() => setSec(s.key)} className={`relative flex h-11 items-center gap-3 rounded-[14px] px-3 text-left text-[14.5px] font-extrabold transition-colors ${on ? 'text-brand' : 'text-ink/75 hover:bg-white'}`}>
                {on && <motion.span layoutId="adm-nav" className="absolute inset-0 rounded-[14px] bg-brand-soft" transition={{ type: 'spring', stiffness: 420, damping: 36 }} />}
                <s.icon size={19} className="relative" /><span className="relative">{s.label}</span>
              </button>
            );
          })}
        </nav>
        <Me me={me} onOut={() => setRole(null)} />
      </aside>

      <main className="min-w-0 flex-1">
        {/* Telefon uchun yuqori panel */}
        <div className="sticky top-0 z-30 border-b border-white bg-bg/85 backdrop-blur-xl lg:hidden">
          <div className="flex items-center gap-2.5 px-4 pb-2 pt-[max(12px,env(safe-area-inset-top))]">
            <Emoji3D name={me.art} size={36} />
            <span className="min-w-0 flex-1"><span className="block truncate text-[15px] font-extrabold">{me.name}</span><span className="block text-[12px] font-bold text-mute">{me.role}</span></span>
            <button onClick={() => setRole(null)} aria-label="Chiqish" className="grid h-10 w-10 place-items-center rounded-full bg-white shadow-soft"><LogOut size={18} /></button>
          </div>
          <div className="no-scrollbar flex gap-1.5 overflow-x-auto px-3 pb-2.5">
            {list.map((s) => (
              <button key={s.key} onClick={() => setSec(s.key)} className={`flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-2 text-[13.5px] font-extrabold ${s.key === cur.key ? 'bg-brand text-white' : 'bg-white text-ink/80 shadow-soft'}`}>
                <s.icon size={16} />{s.label}
              </button>
            ))}
          </div>
        </div>
        <div className="mx-auto max-w-[1120px] px-4 pb-16 pt-5 lg:px-8 lg:pt-8">
          <div className="mb-5 hidden items-center justify-between lg:flex">
            <h1 className="text-[28px] font-extrabold">{cur.label}</h1>
            <span className="flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[12.5px] font-extrabold text-solid-purple shadow-soft"><ShieldCheck size={15} />{role === 'rahbar' ? 'Rahbar: barcha bo‘limlar' : `Tarbiyachi: faqat ${me.group}`}</span>
          </div>
          <h1 className="mb-4 text-[24px] font-extrabold lg:hidden">{cur.label}</h1>
          <AnimatePresence mode="wait">
            <motion.div key={cur.key} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -12 }} transition={{ duration: 0.22 }}>{view}</motion.div>
          </AnimatePresence>
        </div>
      </main>
      <Toaster />
    </div>
  );
}

function Me({ me, onOut }: { me: (typeof staffUsers)[Role]; onOut: () => void }) {
  return (
    <div className="mt-3 flex items-center gap-2.5 rounded-[18px] bg-white p-2.5 shadow-soft">
      <Emoji3D name={me.art} size={38} />
      <span className="min-w-0 flex-1"><span className="block truncate text-[14px] font-extrabold">{me.name}</span><span className="block truncate text-[12px] font-bold text-mute">{me.role}</span></span>
      <button onClick={onOut} aria-label="Chiqish" className="grid h-9 w-9 place-items-center rounded-full bg-bg"><LogOut size={17} /></button>
    </div>
  );
}

function Login({ onLogin }: { onLogin: (r: Role) => void }) {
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
      </motion.div>
    </div>
  );
}
