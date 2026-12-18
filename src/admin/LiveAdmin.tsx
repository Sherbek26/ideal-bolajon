'use client';
// Haqiqiy xodimlar paneli: Supabase bazasi bilan ishlaydi
import { AnimatePresence, motion } from 'framer-motion';
import { Baby, BookOpenCheck, MessageSquareHeart, CalendarCheck, Clapperboard, Check, HeartPulse, Images, Megaphone, MessageCircle, NotebookPen, Soup, UtensilsCrossed, Wallet, Copy, Download, KeyRound, LayoutGrid, Loader2, Lock, Pencil, Plus, Search, Trash2, UserPlus, Users, X } from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Emoji3D } from '@/components/Emoji3D';
import { errText, loginEmail, loginFrom, sb, tempPassword, type Child, type Group, type Profile } from '@/lib/supa';
import { AdminShell, AuthCard, type NavItem } from './AdminShell';
import { Btn, Card, Field, H2, inputCls, Pill, toast } from './kit';
import { MealsAdmin, ReelsAdmin } from './ContentAdmin';
import { MethodAdmin } from './MethodAdmin';
import { AlbumAdmin, ChatAdmin, DayAdmin, FeedbackAdmin, HealthAdmin, MenuAdmin, PaymentsAdmin, PostsAdmin, RequestsAdmin, scopeOf, useAdminCounts } from './LiveSections';

const db = () => sb('admin');
const ARTS = ['boy', 'teddy', 'car', 'sunflower', 'rocket', 'balloon', 'ball', 'rainbow', 'robot', 'star', 'cat', 'palette', 'dog', 'sun', 'puzzle', 'strawberry', 'globe', 'heart'];
const randomArt = () => ARTS[Math.floor(Math.random() * ARTS.length)];
const ROLE_LABEL: Record<string, string> = { rahbar: 'Rahbar', tarbiyachi: 'Tarbiyachi', 'ota-ona': 'Ota-ona' };

type Phase = 'loading' | 'bootstrap' | 'login' | 'in' | 'offline';

export function LiveAdmin({ onDemo }: { onDemo: () => void }) {
  const [phase, setPhase] = useState<Phase>('loading');
  const [me, setMe] = useState<Profile | null>(null);
  const [msg, setMsg] = useState('');

  const check = useCallback(async () => {
    try {
      const { data: { session } } = await db().auth.getSession();
      if (session) {
        const { data: p } = await db().from('profiles').select('*').eq('id', session.user.id).maybeSingle();
        if (p && (p.role === 'rahbar' || p.role === 'tarbiyachi') && p.active) { setMe(p as Profile); setPhase('in'); return; }
        await db().auth.signOut();
        setMsg(p && !p.active ? 'Akkauntingiz o‘chirilgan. Rahbarga murojaat qiling.' : 'Bu panel faqat xodimlar uchun. Ota-onalar ilovaga kiradi.');
      }
      const { data: need, error } = await db().rpc('needs_bootstrap');
      if (error) throw error;
      setPhase(need ? 'bootstrap' : 'login');
    } catch { setPhase('offline'); }
  }, []);
  useEffect(() => { check(); }, [check]);

  if (phase === 'loading') return <AuthCard title="Xodimlar kirishi" sub="Yuklanmoqda…"><div className="mt-6 flex justify-center"><Loader2 className="animate-spin text-brand" /></div></AuthCard>;
  if (phase === 'offline') return (
    <AuthCard title="Ulanib bo‘lmadi" sub="Ideal Bolajon boshqaruv paneli">
      <p className="mt-5 text-[14px] font-bold text-mute">Bazaga ulanib bo‘lmadi. Internetni tekshirib, qaytadan urinib ko‘ring.</p>
      <div className="mt-4 flex gap-2"><Btn onClick={() => { setPhase('loading'); check(); }}>Qayta urinish</Btn><Btn variant="ghost" onClick={onDemo}>Namunani ko‘rish</Btn></div>
    </AuthCard>
  );
  if (phase === 'bootstrap') return <Bootstrap onDone={check} />;
  if (phase === 'login' || !me) return <LoginForm msg={msg} onDone={() => { setMsg(''); check(); }} onDemo={onDemo} />;
  return <Panel me={me} onOut={async () => { await db().auth.signOut(); setMe(null); setPhase('login'); }} />;
}

/* ── Birinchi rahbar ─────────────────────── */
function Bootstrap({ onDone }: { onDone: () => void }) {
  const [name, setName] = useState('');
  const [login, setLogin] = useState('');
  const [p1, setP1] = useState('');
  const [p2, setP2] = useState('');
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); setErr('');
    const l = login.trim().toLowerCase();
    if (!name.trim()) return setErr('Ism-familiyangizni yozing');
    if (!/^[a-z0-9._-]{3,32}$/.test(l)) return setErr('Login 3–32 ta kichik lotin harf, raqam, nuqta yoki chiziqchadan iborat bo‘lsin');
    if (p1.length < 8) return setErr('Parol kamida 8 belgi bo‘lsin');
    if (p1 !== p2) return setErr('Parollar bir xil emas');
    setBusy(true);
    const { error } = await db().rpc('bootstrap_rahbar', { p_login: l, p_password: p1, p_full_name: name.trim() });
    if (error) { setBusy(false); return setErr(errText(error)); }
    const { error: e2 } = await db().auth.signInWithPassword({ email: loginEmail(l), password: p1 });
    setBusy(false);
    if (e2) return setErr(`Akkaunt yaratildi, lekin kirib bo‘lmadi: ${errText(e2)}`);
    onDone();
  };
  return (
    <AuthCard art="teacher3" title="Birinchi rahbar" sub="Panelni ishga tushirish">
      <p className="mt-4 rounded-[16px] bg-bg p-3 text-[13px] font-bold leading-relaxed text-mute">Bu sahifa faqat bir marta chiqadi. Rahbar akkauntini yarating: keyin xodimlar va ota-onalar loginlarini shu akkauntdan ochasiz.</p>
      <form onSubmit={submit} className="mt-4 flex flex-col gap-3">
        <Field label="Ism-familiya"><input value={name} onChange={(e) => setName(e.target.value)} className={inputCls} placeholder="Familiya Ism" /></Field>
        <Field label="Login"><input value={login} onChange={(e) => setLogin(e.target.value)} className={inputCls} placeholder="masalan, rahbar" autoCapitalize="none" autoComplete="username" /></Field>
        <Field label="Parol (kamida 8 belgi)"><input value={p1} onChange={(e) => setP1(e.target.value)} type="password" className={inputCls} autoComplete="new-password" /></Field>
        <Field label="Parolni takrorlang"><input value={p2} onChange={(e) => setP2(e.target.value)} type="password" className={inputCls} autoComplete="new-password" /></Field>
        {err && <p className="text-[13px] font-bold text-brand">{err}</p>}
        <Btn type="submit" disabled={busy}>{busy ? 'Yaratilmoqda…' : 'Rahbar akkauntini yaratish'}</Btn>
      </form>
    </AuthCard>
  );
}

/* ── Kirish ──────────────────────────────── */
function LoginForm({ msg, onDone, onDemo }: { msg: string; onDone: () => void; onDemo: () => void }) {
  const [login, setLogin] = useState('');
  const [pass, setPass] = useState('');
  const [err, setErr] = useState(msg);
  const [busy, setBusy] = useState(false);
  useEffect(() => setErr(msg), [msg]);
  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); setErr('');
    if (!login.trim() || !pass) return setErr('Login va parolni yozing');
    setBusy(true);
    const { error } = await db().auth.signInWithPassword({ email: loginEmail(login), password: pass });
    setBusy(false);
    if (error) return setErr(errText(error));
    onDone();
  };
  return (
    <AuthCard title="Xodimlar kirishi" sub="Ideal Bolajon boshqaruv paneli">
      <form onSubmit={submit} className="mt-6 flex flex-col gap-3.5">
        <Field label="Login"><input value={login} onChange={(e) => setLogin(e.target.value)} className={inputCls} autoCapitalize="none" autoComplete="username" /></Field>
        <Field label="Parol"><input value={pass} onChange={(e) => setPass(e.target.value)} type="password" className={inputCls} autoComplete="current-password" /></Field>
        {err && <p className="text-[13px] font-bold text-brand">{err}</p>}
        <Btn type="submit" disabled={busy}>{busy ? 'Kirilmoqda…' : 'Kirish'}</Btn>
      </form>
      <div className="mt-5 flex gap-2.5 rounded-[18px] bg-bg p-3.5 text-[12.5px] font-bold leading-relaxed text-mute">
        <Lock size={17} className="mt-0.5 shrink-0 text-solid-purple" />
        Loginni faqat bog‘cha rahbari ochib beradi. Parolni unutsangiz, rahbardan yangisini so‘rang.
      </div>
      <button onClick={onDemo} className="mt-3 w-full text-center text-[13.5px] font-extrabold text-solid-purple">Namunani ko‘rish</button>
    </AuthCard>
  );
}

/* ── Ma'lumotlar ─────────────────────────── */
type ChildRow = Child & { parent: Pick<Profile, 'id' | 'login' | 'full_name' | 'phone' | 'active'> | null };
function useData() {
  const [groups, setGroups] = useState<Group[]>([]);
  const [children, setChildren] = useState<ChildRow[]>([]);
  const [people, setPeople] = useState<Profile[]>([]);
  const [loading, setLoading] = useState(true);
  const reload = useCallback(async () => {
    const [g, c, p] = await Promise.all([
      db().from('groups').select('*').order('name'),
      db().from('children').select('*, parent:profiles(id, login, full_name, phone, active)').order('full_name'),
      db().from('profiles').select('*').order('full_name')
    ]);
    if (g.error || c.error || p.error) toast(errText(g.error || c.error || p.error));
    setGroups((g.data ?? []) as Group[]); setChildren((c.data ?? []) as ChildRow[]); setPeople((p.data ?? []) as Profile[]);
    setLoading(false);
  }, []);
  useEffect(() => { reload(); }, [reload]);
  return { groups, children, people, loading, reload };
}
type Data = ReturnType<typeof useData>;

/* ── Panel ───────────────────────────────── */
type Key = 'dash' | 'chat' | 'requests' | 'feedback' | 'album' | 'day' | 'health' | 'posts' | 'menu' | 'pay' | 'kids' | 'staff' | 'meals' | 'reels' | 'method' | 'me';
function Panel({ me, onOut }: { me: Profile; onOut: () => void }) {
  const boss = me.role === 'rahbar';
  const data = useData();
  const s = useMemo(() => scopeOf(me, data.groups, data.children), [me, data.groups, data.children]);
  const cnt = useAdminCounts(s);
  const list: NavItem<Key>[] = [
    { key: 'dash', label: 'Bosh sahifa', icon: LayoutGrid },
    { key: 'chat', label: 'Xabarlar', icon: MessageCircle, badge: cnt.chat },
    { key: 'requests', label: 'Iltimoslar', icon: NotebookPen, badge: cnt.requests },
    ...(boss ? [{ key: 'feedback' as Key, label: 'Shikoyat va takliflar', icon: MessageSquareHeart, badge: cnt.feedback }] : []),
    { key: 'album', label: 'Albomga yuklash', icon: Images },
    { key: 'day', label: 'Bolaning kuni', icon: CalendarCheck },
    { key: 'health', label: 'Salomatlik', icon: HeartPulse },
    { key: 'posts', label: 'E’lonlar', icon: Megaphone },
    { key: 'menu', label: 'Menyu', icon: UtensilsCrossed },
    { key: 'meals', label: 'Ovqat rasmlari', icon: Soup },
    ...(boss ? [{ key: 'pay' as Key, label: 'To‘lovlar', icon: Wallet }, { key: 'kids' as Key, label: 'Bolalar va guruhlar', icon: Baby }, { key: 'staff' as Key, label: 'Xodimlar', icon: Users }] : []),
    { key: 'reels', label: 'Reels videolari', icon: Clapperboard },
    { key: 'method', label: 'Metodika', icon: BookOpenCheck },
    { key: 'me', label: 'Parolim', icon: KeyRound }
  ];
  const [sec, setSec] = useState<Key>('dash');
  const cur = list.find((x) => x.key === sec) ?? list[0];
  const myGroup = data.groups.find((g) => g.id === me.group_id);
  const body = () => {
    switch (cur.key) {
      case 'dash': return <Dash me={me} data={data} go={setSec} />;
      case 'chat': return <ChatAdmin s={s} />;
      case 'requests': return <RequestsAdmin s={s} />;
      case 'feedback': return boss ? <FeedbackAdmin s={s} /> : null;
      case 'album': return <AlbumAdmin s={s} />;
      case 'day': return <DayAdmin s={s} />;
      case 'health': return <HealthAdmin s={s} />;
      case 'posts': return <PostsAdmin s={s} />;
      case 'menu': return <MenuAdmin />;
      case 'pay': return <PaymentsAdmin s={s} />;
      case 'kids': return <Kids data={data} />;
      case 'staff': return <StaffLive me={me} data={data} />;
      case 'meals': return <MealsAdmin s={s} />;
      case 'reels': return <ReelsAdmin />;
      case 'method': return <MethodAdmin />;
      default: return <MyPassword />;
    }
  };
  return (
    <AdminShell me={{ name: me.full_name, role: ROLE_LABEL[me.role], art: boss ? 'teacher3' : 'teacher' }}
      badge={boss ? 'Rahbar: barcha bo‘limlar' : `Tarbiyachi${myGroup ? `: ${myGroup.name}` : ''}`}
      list={list} cur={cur} onSelect={setSec} onOut={onOut}>
      {data.loading ? <div className="flex justify-center py-16"><Loader2 className="animate-spin text-brand" /></div> : body()}
    </AdminShell>
  );
}

function Stat({ art, n, label }: { art: string; n: number; label: string }) {
  return <Card className="flex items-center gap-3 !p-4"><Emoji3D name={art} size={44} /><span><span className="block text-[24px] font-extrabold leading-none">{n}</span><span className="text-[13px] font-bold text-mute">{label}</span></span></Card>;
}

function Dash({ me, data, go }: { me: Profile; data: Data; go: (k: Key) => void }) {
  const boss = me.role === 'rahbar';
  const parents = data.people.filter((p) => p.role === 'ota-ona').length;
  const staff = data.people.filter((p) => p.role !== 'ota-ona').length;
  const mine = data.children.filter((c) => c.group_id && c.group_id === me.group_id);
  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat art="school" n={data.groups.length} label="Guruh" /><Stat art="boy" n={data.children.length} label="Bola" />
        <Stat art="heart" n={parents} label="Ota-ona logini" /><Stat art="teacher" n={staff} label="Xodim" />
      </div>
      {boss && <PendingPasswords data={data} />}
      {boss ? (
        <Card>
          <H2>Boshlash uchun</H2>
          <ol className="flex flex-col gap-2.5 text-[14.5px] font-bold">
            {[
              ['Guruhlarni qo‘shing', data.groups.length > 0, 'kids'],
              ['Bolalar ro‘yxatini kiriting (ro‘yxatni bir yo‘la joylash mumkin)', data.children.length > 0, 'kids'],
              ['Tarbiyachilarga login oching', staff > 1, 'staff'],
              ['Login va parollarni ota-onalarga bering', false, 'kids']
            ].map(([t, done, to], i) => (
              <li key={i}><button onClick={() => go(to as Key)} className="flex w-full items-center gap-3 rounded-[16px] bg-bg p-3 text-left">
                <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-[13px] font-extrabold ${done ? 'bg-solid-green text-white' : 'bg-white text-mute'}`}>{done ? <Check size={15} /> : i + 1}</span>{t as string}
              </button></li>
            ))}
          </ol>
        </Card>
      ) : (
        <Card>
          <H2>Guruhingiz bolalari</H2>
          {mine.length ? <div className="grid gap-1.5 sm:grid-cols-2">{mine.map((c) => (
            <div key={c.id} className="flex items-center gap-3 rounded-[16px] p-2"><span className="grid h-10 w-10 place-items-center rounded-[12px] bg-bg"><Emoji3D name={c.art ?? 'boy'} size={28} /></span>
              <span className="min-w-0"><span className="block truncate text-[14px] font-extrabold">{c.full_name}</span><span className="block truncate text-[12.5px] font-semibold text-mute">{c.parent?.full_name ?? '—'} {c.parent?.phone ? `· ${c.parent.phone}` : ''}</span></span></div>
          ))}</div> : <p className="py-4 text-[14px] font-bold text-mute">Sizga hali guruh biriktirilmagan yoki guruhda bola yo‘q.</p>}
          <div className="mt-4 flex flex-wrap gap-2">
            <Btn small variant="soft" onClick={() => go('day')}>Bugungi davomat</Btn>
            <Btn small variant="soft" onClick={() => go('requests')}>Iltimoslar</Btn>
            <Btn small variant="soft" onClick={() => go('chat')}>Ota-onalar bilan chat</Btn>
            <Btn small variant="soft" onClick={() => go('album')}>Albomga rasm</Btn>
          </div>
        </Card>
      )}
    </div>
  );
}

/** Ro'yxatdan baza orqali yaratilgan, hali paroli berilmagan akkauntlar: bir tugma bilan hammasiga parol */
function PendingPasswords({ data }: { data: Data }) {
  const { people, children, groups, reload } = data;
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(0);
  const [creds, setCreds] = useState<Cred[] | null>(null);
  const pending = people.filter((p) => p.pass_issued === false && p.role !== 'rahbar');
  const gname = (id: string | null) => groups.find((x) => x.id === id)?.name ?? '';
  if (!pending.length && !creds) return null;
  const run = async () => {
    setBusy(true); setDone(0);
    const out: Cred[] = []; const bad: string[] = [];
    const order = [...pending].sort((a, b) => (a.role === b.role ? 0 : a.role === 'tarbiyachi' ? -1 : 1));
    for (const p of order) {
      const pass = tempPassword();
      const { error } = await db().rpc('admin_set_password', { p_user: p.id, p_password: pass });
      if (error) bad.push(`${p.full_name}: ${errText(error)}`);
      else if (p.role === 'tarbiyachi') out.push({ name: p.full_name, who: `Tarbiyachi${p.group_id ? ` · ${gname(p.group_id)}` : ''}`, login: p.login, pass });
      else {
        const kids = children.filter((c) => c.parent_id === p.id);
        out.push({ name: p.full_name, who: kids.length ? kids.map((c) => `${c.full_name}${c.group_id ? ` · ${gname(c.group_id)}` : ''}`).join(', ') : 'Ota-ona', login: p.login, pass });
      }
      setDone((n) => n + 1);
    }
    setBusy(false);
    if (bad.length) toast(`${bad.length} ta akkauntga parol berilmadi, qayta bosing`);
    setCreds(out); reload();
  };
  return (
    <>
      {pending.length > 0 && (
        <Card>
          <H2>Parollarni yaratish</H2>
          <p className="text-[14px] font-bold leading-relaxed text-mute">{pending.length} ta akkaunt (ota-onalar va tarbiyachilar) ro‘yxatdan yaratildi, lekin hali paroli yo‘q. Tugmani bossangiz, hammasiga parol shu yerda yaratiladi va Excel’ga yuklab olasiz. Parollarni faqat siz ko‘rasiz.</p>
          <div className="mt-3"><Btn onClick={run} disabled={busy}><KeyRound size={16} />{busy ? `Yaratilmoqda… ${done}/${pending.length}` : `${pending.length} ta akkauntga parol yaratish`}</Btn></div>
        </Card>
      )}
      {creds && <Creds list={creds} onClose={() => setCreds(null)} />}
    </>
  );
}

/* ── Parollarni ko'rsatish oynasi ────────── */
type Cred = { name: string; who: string; login: string; pass: string };
function Creds({ list, onClose: close }: { list: Cred[]; onClose: () => void }) {
  const [saved, setSaved] = useState(list.length <= 3);
  const [warn, setWarn] = useState(false);
  const onClose = () => (saved || warn ? close() : setWarn(true));
  const text = list.map((c) => `${c.name}\t${c.who}\tlogin: ${c.login}\tparol: ${c.pass}`).join('\n');
  const copy = async () => { try { await navigator.clipboard.writeText(text); setSaved(true); toast('Nusxa olindi'); } catch { toast('Nusxa olib bo‘lmadi'); } };
  const csv = () => {
    const rows = [['Ism', 'Kim uchun', 'Login', 'Parol'], ...list.map((c) => [c.name, c.who, c.login, c.pass])]
      .map((r) => r.map((x) => `"${String(x).replace(/"/g, '""')}"`).join(',')).join('\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob(['﻿' + rows], { type: 'text/csv;charset=utf-8' }));
    a.download = 'ideal-bolajon-loginlar.csv'; a.click(); URL.revokeObjectURL(a.href); setSaved(true);
  };
  return (
    <Modal title="Login va parollar" onClose={onClose}>
      <p className="rounded-[14px] bg-tint-yellow p-3 text-[13px] font-bold leading-relaxed text-[#8A6400]">Parollarni faqat hozir ko‘rasiz. Ularni ota-onalarga yoki xodimlarga bering. Yo‘qolsa, “Parol berish” bilan yangisini yarating.</p>
      <div className="mt-3 max-h-[50vh] overflow-y-auto rounded-[14px] border border-[#EFE6F0]">
        {list.map((c, i) => (
          <div key={i} className="flex flex-wrap items-center gap-x-3 gap-y-0.5 border-b border-[#F4EEF4] px-3 py-2.5 last:border-0">
            <span className="min-w-0 flex-1 text-[14px] font-extrabold">{c.name}<span className="block text-[12px] font-bold text-mute">{c.who}</span></span>
            <span className="text-[13.5px] font-semibold">login: <b>{c.login}</b></span>
            <span className="text-[13.5px] font-semibold">parol: <b className="text-solid-green">{c.pass}</b></span>
          </div>
        ))}
      </div>
      {warn && !saved && <p className="mt-3 rounded-[14px] bg-tint-pink p-3 text-[13px] font-bold text-brand">{list.length} ta parol hali saqlanmadi. Yopsangiz, ularni qayta ko‘rib bo‘lmaydi. Avval “Excel uchun yuklab olish”ni bosing yoki yana “Yopish”ni bosing.</p>}
      <div className="mt-4 flex flex-wrap gap-2"><Btn onClick={copy}><Copy size={16} />Nusxa olish</Btn><Btn variant="soft" onClick={csv}><Download size={16} />Excel uchun yuklab olish</Btn><Btn variant="ghost" onClick={onClose}>Yopish</Btn></div>
    </Modal>
  );
}

function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: React.ReactNode }) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[150] grid place-items-center bg-ink/30 p-4 backdrop-blur-sm" onClick={onClose}>
      <motion.div initial={{ y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 24, opacity: 0 }} onClick={(e) => e.stopPropagation()}
        className="max-h-[92dvh] w-full max-w-[620px] overflow-y-auto rounded-[26px] bg-white p-5 shadow-lift">
        <div className="mb-3 flex items-center justify-between"><h3 className="text-[19px] font-extrabold">{title}</h3><button onClick={onClose} aria-label="Yopish" className="grid h-9 w-9 place-items-center rounded-full bg-bg"><X size={18} /></button></div>
        {children}
      </motion.div>
    </motion.div>
  );
}

/** Ota-ona akkauntini yaratadi va parolini qaytaradi */
async function createParent(full_name: string, phone: string, taken: Set<string>, nameForLogin: string) {
  const login = loginFrom(nameForLogin, taken);
  const pass = tempPassword();
  const { data: id, error } = await db().rpc('admin_create_user', { p_login: login, p_password: pass, p_full_name: full_name, p_role: 'ota-ona', p_phone: phone || null, p_group: null });
  if (error) throw error;
  return { id: id as string, login, pass };
}

/* ── Bolalar va guruhlar ─────────────────── */
function Kids({ data }: { data: Data }) {
  const { groups, children, people, reload } = data;
  const [g, setG] = useState<string>('all');
  const [q, setQ] = useState('');
  const [creds, setCreds] = useState<Cred[] | null>(null);
  const [adding, setAdding] = useState(false);
  const [bulk, setBulk] = useState(false);
  const [edit, setEdit] = useState<ChildRow | null>(null);
  const [newGroup, setNewGroup] = useState(false);
  const [sure, setSure] = useState<string | null>(null);
  const [busy, setBusy] = useState<string | null>(null);

  const shown = children.filter((c) => (g === 'all' || (g === 'none' ? !c.group_id : c.group_id === g))
    && `${c.full_name} ${c.parent?.full_name ?? ''} ${c.parent?.login ?? ''}`.toLowerCase().includes(q.toLowerCase()));
  const count = (id: string) => children.filter((c) => c.group_id === id).length;
  const gname = (id: string | null) => groups.find((x) => x.id === id)?.name ?? 'Guruhsiz';

  const resetPass = async (c: ChildRow) => {
    if (!c.parent) return;
    setBusy(c.id);
    const pass = tempPassword();
    const { error } = await db().rpc('admin_set_password', { p_user: c.parent.id, p_password: pass });
    setBusy(null);
    if (error) return toast(errText(error));
    setCreds([{ name: c.parent.full_name, who: `${c.full_name}ning ota-onasi`, login: c.parent.login, pass }]);
  };
  const remove = async (c: ChildRow) => {
    setBusy(c.id);
    const { error } = await db().from('children').delete().eq('id', c.id);
    if (!error && c.parent && !children.some((x) => x.id !== c.id && x.parent_id === c.parent_id)) {
      const r = await db().rpc('admin_delete_user', { p_user: c.parent.id });
      if (r.error) toast(errText(r.error));
    }
    setBusy(null); setSure(null);
    if (error) return toast(errText(error));
    toast('Bola ro‘yxatdan chiqarildi'); reload();
  };
  const delGroup = async (id: string) => {
    if (count(id)) return toast('Avval guruhdagi bolalarni boshqa guruhga o‘tkazing');
    const { error } = await db().from('groups').delete().eq('id', id);
    if (error) return toast(errText(error));
    setG('all'); toast('Guruh o‘chirildi'); reload();
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
        {[{ id: 'all', name: 'Hammasi', n: children.length }, ...groups.map((x) => ({ id: x.id, name: x.name, n: count(x.id) })), ...(children.some((c) => !c.group_id) ? [{ id: 'none', name: 'Guruhsiz', n: children.filter((c) => !c.group_id).length }] : [])].map((x) => (
          <button key={x.id} onClick={() => setG(x.id)} className={`shrink-0 rounded-full px-4 py-2 text-[13.5px] font-extrabold ${g === x.id ? 'bg-brand text-white' : 'bg-white text-ink/80 shadow-soft'}`}>{x.name} <span className="opacity-60">{x.n}</span></button>
        ))}
        <button onClick={() => setNewGroup(true)} className="flex shrink-0 items-center gap-1 rounded-full bg-brand-soft px-4 py-2 text-[13.5px] font-extrabold text-brand"><Plus size={15} />Guruh</button>
      </div>

      <Card>
        <H2 right={<div className="flex flex-wrap gap-2">
          {g !== 'all' && g !== 'none' && !count(g) && <Btn small variant="ghost" onClick={() => delGroup(g)}><Trash2 size={15} />Guruhni o‘chirish</Btn>}
          <Btn small variant="soft" onClick={() => setBulk(true)}><Users size={15} />Ro‘yxatni joylash</Btn>
          <Btn small onClick={() => setAdding(true)} disabled={!groups.length}><UserPlus size={15} />Bola qo‘shish</Btn>
        </div>}>{g === 'all' ? 'Barcha bolalar' : g === 'none' ? 'Guruhsiz' : gname(g)}</H2>
        {!groups.length && <p className="mb-3 rounded-[14px] bg-bg p-3 text-[13.5px] font-bold text-mute">Avval “+ Guruh” tugmasi bilan guruh qo‘shing.</p>}
        <div className="mb-3 flex items-center gap-2 rounded-[14px] bg-bg px-3"><Search size={17} className="text-mute" /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Bola, ota-ona yoki login bo‘yicha qidirish" className="h-10 flex-1 bg-transparent text-[14.5px] font-semibold outline-none" /></div>
        {shown.length === 0 ? <p className="py-8 text-center text-[14px] font-bold text-mute">Hozircha bola yo‘q.</p> : (
          <div className="flex flex-col">
            {shown.map((c) => (
              <div key={c.id} className="flex flex-wrap items-center gap-3 border-b border-[#F4EEF4] py-2.5 last:border-0">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[12px] bg-bg"><Emoji3D name={c.art ?? 'boy'} size={28} /></span>
                <span className="min-w-[180px] flex-1">
                  <span className="block text-[14.5px] font-extrabold">{c.full_name} {g === 'all' && <span className="ml-1 text-[12px] font-bold text-mute">· {gname(c.group_id)}</span>}</span>
                  <span className="block text-[12.5px] font-semibold text-mute">{c.parent ? <>{c.parent.full_name}{c.parent.phone ? ` · ${c.parent.phone}` : ''} · login: <b className="text-ink">{c.parent.login}</b></> : 'Ota-ona akkaunti yo‘q'}</span>
                </span>
                <span className="flex shrink-0 items-center gap-1.5">
                  {c.parent && <button disabled={busy === c.id} onClick={() => resetPass(c)} className="rounded-full bg-brand-soft px-3 py-1.5 text-[12.5px] font-extrabold text-brand disabled:opacity-40">Parol berish</button>}
                  <button onClick={() => setEdit(c)} aria-label="Tahrirlash" className="grid h-8 w-8 place-items-center rounded-full bg-bg"><Pencil size={15} /></button>
                  {sure === c.id
                    ? <button disabled={busy === c.id} onClick={() => remove(c)} className="rounded-full bg-brand px-3 py-1.5 text-[12.5px] font-extrabold text-white">Rostdan chiqarish</button>
                    : <button onClick={() => setSure(c.id)} aria-label="Ro‘yxatdan chiqarish" className="grid h-8 w-8 place-items-center rounded-full bg-tint-pink text-brand"><Trash2 size={15} /></button>}
                </span>
              </div>
            ))}
          </div>
        )}
        <p className="mt-3 text-[12.5px] font-semibold text-mute">Bolani chiqarsangiz, uning ota-onasi logini ham o‘chadi (agar bog‘chada boshqa farzandi bo‘lmasa).</p>
      </Card>

      <AnimatePresence>
        {newGroup && <GroupForm onClose={() => setNewGroup(false)} onDone={(id) => { setNewGroup(false); setG(id); reload(); }} />}
        {adding && <ChildForm groups={groups} people={people} defGroup={g !== 'all' && g !== 'none' ? g : groups[0]?.id} onClose={() => setAdding(false)} onDone={(c) => { setAdding(false); reload(); if (c) setCreds(c); }} />}
        {edit && <EditChild c={edit} groups={groups} onClose={() => setEdit(null)} onDone={() => { setEdit(null); reload(); }} />}
        {bulk && <BulkImport groups={groups} people={people} kids={children} defGroup={g !== 'all' && g !== 'none' ? g : groups[0]?.id} onClose={() => setBulk(false)} onDone={(c) => { setBulk(false); reload(); if (c.length) setCreds(c); }} />}
        {creds && <Creds list={creds} onClose={() => setCreds(null)} />}
      </AnimatePresence>
    </div>
  );
}

function GroupForm({ onClose, onDone }: { onClose: () => void; onDone: (id: string) => void }) {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [busy, setBusy] = useState(false);
  const save = async (e: React.FormEvent) => {
    e.preventDefault(); if (!name.trim()) return;
    setBusy(true);
    const { data, error } = await db().from('groups').insert({ name: name.trim(), age: age.trim() || null }).select('id').single();
    setBusy(false);
    if (error) return toast(errText(error));
    toast('Guruh qo‘shildi'); onDone(data.id);
  };
  return (
    <Modal title="Yangi guruh" onClose={onClose}>
      <form onSubmit={save} className="flex flex-col gap-3">
        <Field label="Guruh nomi"><input autoFocus value={name} onChange={(e) => setName(e.target.value)} className={inputCls} placeholder="masalan, Quyoshcha guruhi" /></Field>
        <Field label="Yosh (ixtiyoriy)"><input value={age} onChange={(e) => setAge(e.target.value)} className={inputCls} placeholder="masalan, 5–6 yosh" /></Field>
        <Btn type="submit" disabled={busy || !name.trim()}>Qo‘shish</Btn>
      </form>
    </Modal>
  );
}

const GroupSelect = ({ groups, value, onChange }: { groups: Group[]; value: string; onChange: (v: string) => void }) => (
  <select value={value} onChange={(e) => onChange(e.target.value)} className={inputCls}>
    {groups.map((g) => <option key={g.id} value={g.id}>{g.name}</option>)}
  </select>
);

function ChildForm({ groups, people, defGroup, onClose, onDone }: { groups: Group[]; people: Profile[]; defGroup?: string; onClose: () => void; onDone: (c: Cred[] | null) => void }) {
  const parents = people.filter((p) => p.role === 'ota-ona');
  const [name, setName] = useState('');
  const [birth, setBirth] = useState('');
  const [group, setGroup] = useState(defGroup ?? '');
  const [mode, setMode] = useState<'new' | 'old'>('new');
  const [pName, setPName] = useState('');
  const [phone, setPhone] = useState('');
  const [oldId, setOldId] = useState(parents[0]?.id ?? '');
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const save = async (e: React.FormEvent) => {
    e.preventDefault(); setErr('');
    if (!name.trim()) return setErr('Bolaning ism-familiyasini yozing');
    if (mode === 'new' && !pName.trim()) return setErr('Ota-onaning ism-familiyasini yozing');
    setBusy(true);
    try {
      let parentId = oldId; let cred: Cred | null = null;
      if (mode === 'new') {
        const p = await createParent(pName.trim(), phone.trim(), new Set(people.map((x) => x.login)), pName);
        parentId = p.id; cred = { name: pName.trim(), who: `${name.trim()}ning ota-onasi`, login: p.login, pass: p.pass };
      }
      const { error } = await db().from('children').insert({ full_name: name.trim(), birth_date: birth || null, group_id: group || null, parent_id: parentId || null, art: randomArt() });
      if (error) throw error;
      toast('Bola qo‘shildi');
      onDone(cred ? [cred] : null);
    } catch (x) { setErr(errText(x)); setBusy(false); }
  };
  return (
    <Modal title="Bola qo‘shish" onClose={onClose}>
      <form onSubmit={save} className="flex flex-col gap-3">
        <Field label="Bolaning ism-familiyasi"><input autoFocus value={name} onChange={(e) => setName(e.target.value)} className={inputCls} placeholder="Familiya Ism" /></Field>
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="Guruh"><GroupSelect groups={groups} value={group} onChange={setGroup} /></Field>
          <Field label="Tug‘ilgan sana (ixtiyoriy)"><input type="date" value={birth} onChange={(e) => setBirth(e.target.value)} className={inputCls} /></Field>
        </div>
        <div className="mt-1 flex gap-2">
          <button type="button" onClick={() => setMode('new')} className={`rounded-full px-3.5 py-2 text-[13px] font-extrabold ${mode === 'new' ? 'bg-brand text-white' : 'bg-bg'}`}>Yangi ota-ona</button>
          {parents.length > 0 && <button type="button" onClick={() => setMode('old')} className={`rounded-full px-3.5 py-2 text-[13px] font-extrabold ${mode === 'old' ? 'bg-brand text-white' : 'bg-bg'}`}>Akasi/opasi bor (mavjud ota-ona)</button>}
        </div>
        {mode === 'new' ? (
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Ota-onaning ism-familiyasi"><input value={pName} onChange={(e) => setPName(e.target.value)} className={inputCls} placeholder="Familiya Ism" /></Field>
            <Field label="Telefon (ixtiyoriy)"><input value={phone} onChange={(e) => setPhone(e.target.value)} className={inputCls} placeholder="+998 __ ___ __ __" inputMode="tel" /></Field>
          </div>
        ) : (
          <Field label="Ota-ona"><select value={oldId} onChange={(e) => setOldId(e.target.value)} className={inputCls}>{parents.map((p) => <option key={p.id} value={p.id}>{p.full_name} ({p.login})</option>)}</select></Field>
        )}
        {mode === 'new' && <p className="text-[12.5px] font-semibold text-mute">Login avtomatik yaratiladi, vaqtinchalik parol saqlagandan keyin ko‘rsatiladi.</p>}
        {err && <p className="text-[13px] font-bold text-brand">{err}</p>}
        <Btn type="submit" disabled={busy}>{busy ? 'Saqlanmoqda…' : 'Saqlash'}</Btn>
      </form>
    </Modal>
  );
}

function EditChild({ c, groups, onClose, onDone }: { c: ChildRow; groups: Group[]; onClose: () => void; onDone: () => void }) {
  const [name, setName] = useState(c.full_name);
  const [birth, setBirth] = useState(c.birth_date ?? '');
  const [group, setGroup] = useState(c.group_id ?? groups[0]?.id ?? '');
  const [pName, setPName] = useState(c.parent?.full_name ?? '');
  const [phone, setPhone] = useState(c.parent?.phone ?? '');
  const [busy, setBusy] = useState(false);
  const save = async (e: React.FormEvent) => {
    e.preventDefault(); if (!name.trim()) return;
    setBusy(true);
    const { error } = await db().from('children').update({ full_name: name.trim(), birth_date: birth || null, group_id: group || null }).eq('id', c.id);
    let e2 = null;
    if (!error && c.parent && (pName.trim() !== c.parent.full_name || phone.trim() !== (c.parent.phone ?? ''))) {
      e2 = (await db().rpc('admin_update_user', { p_user: c.parent.id, p_full_name: pName.trim() || c.parent.full_name, p_phone: phone.trim() || null, p_group: null, p_active: c.parent.active })).error;
    }
    setBusy(false);
    if (error || e2) return toast(errText(error || e2));
    toast('Saqlandi'); onDone();
  };
  return (
    <Modal title="Tahrirlash" onClose={onClose}>
      <form onSubmit={save} className="flex flex-col gap-3">
        <Field label="Bolaning ism-familiyasi"><input value={name} onChange={(e) => setName(e.target.value)} className={inputCls} /></Field>
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="Guruh"><GroupSelect groups={groups} value={group} onChange={setGroup} /></Field>
          <Field label="Tug‘ilgan sana"><input type="date" value={birth} onChange={(e) => setBirth(e.target.value)} className={inputCls} /></Field>
        </div>
        {c.parent && <div className="grid gap-3 sm:grid-cols-2">
          <Field label="Ota-ona"><input value={pName} onChange={(e) => setPName(e.target.value)} className={inputCls} /></Field>
          <Field label="Telefon"><input value={phone} onChange={(e) => setPhone(e.target.value)} className={inputCls} inputMode="tel" /></Field>
        </div>}
        <Btn type="submit" disabled={busy}>{busy ? 'Saqlanmoqda…' : 'Saqlash'}</Btn>
      </form>
    </Modal>
  );
}

/** Ro'yxatni bir yo'la joylash.
 *  Oddiy: har qatorda "Bola; Ota-ona; Telefon; Tug'ilgan sana" (tanlangan guruhga).
 *  Bir nechta guruh: "# Guruh nomi" qatori guruhni boshlaydi (yo'q bo'lsa ochiladi),
 *  "Ustoz: F.I.Sh" qatori shu guruhga tarbiyachi login ochadi. Qayta joylansa, bor bolalar takrorlanmaydi. */
type ImportRow = { kind: 'group'; name: string } | { kind: 'teacher'; name: string; group: string } | { kind: 'kid'; name: string; parent: string; phone: string; birth: string | null; group: string };
const DATE_RE = /^(\d{4})-(\d{2})-(\d{2})$/;
function parseImport(text: string, defGroupName: string): ImportRow[] {
  const out: ImportRow[] = []; let g = defGroupName;
  for (const raw of text.split('\n')) {
    const l = raw.trim(); if (!l) continue;
    if (l.startsWith('#')) { g = l.replace(/^#+/, '').trim(); if (g) out.push({ kind: 'group', name: g }); continue; }
    const t = l.match(/^(ustoz|ustozi|tarbiyachi)\s*:+\s*(.+)$/i);
    if (t) { out.push({ kind: 'teacher', name: t[2].trim(), group: g }); continue; }
    const cells = l.split(/\t|;|\|/).map((x) => x.trim());
    const birth = cells.find((c) => DATE_RE.test(c)) ?? null;
    const [name, parent = '', phone = ''] = cells.filter((c) => c !== birth);
    if (name) out.push({ kind: 'kid', name, parent, phone, birth, group: g });
  }
  return out;
}
const same = (a: string, b: string) => a.trim().toLowerCase().replace(/\s+/g, ' ') === b.trim().toLowerCase().replace(/\s+/g, ' ');

function BulkImport({ groups, people, kids, defGroup, onClose, onDone }: { groups: Group[]; people: Profile[]; kids: ChildRow[]; defGroup?: string; onClose: () => void; onDone: (c: Cred[]) => void }) {
  const [group, setGroup] = useState(defGroup ?? '');
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(0);
  const [errs, setErrs] = useState<string[]>([]);
  const defName = groups.find((x) => x.id === group)?.name ?? '';
  const rows = useMemo(() => parseImport(text, defName), [text, defName]);
  const nKids = rows.filter((r) => r.kind === 'kid').length;
  const nGroups = rows.filter((r) => r.kind === 'group').length;
  const nTeachers = rows.filter((r) => r.kind === 'teacher').length;
  const run = async () => {
    setBusy(true); setErrs([]); setDone(0);
    const taken = new Set(people.map((p) => p.login));
    const gIds = new Map<string, string>(); groups.forEach((x) => gIds.set(x.name.trim().toLowerCase(), x.id));
    const gid = async (name: string) => {
      if (!name) return null;
      const k = name.trim().toLowerCase();
      if (!gIds.has(k)) {
        const { data, error } = await db().from('groups').insert({ name: name.trim() }).select('id').single();
        if (error) throw error;
        gIds.set(k, (data as { id: string }).id);
      }
      return gIds.get(k)!;
    };
    const known = new Map<string, string>(); // ota-ona (ism + telefon) -> id
    people.filter((p) => p.role === 'ota-ona').forEach((p) => known.set(`${p.full_name.toLowerCase()}|${(p.phone ?? '').replace(/\D/g, '')}`, p.id));
    const existing = kids.map((c) => ({ name: c.full_name, group: c.group_id }));
    const creds: Cred[] = []; const bad: string[] = []; let added = 0; let skipped = 0;
    for (const r of rows) {
      try {
        if (r.kind === 'group') { await gid(r.name); }
        else if (r.kind === 'teacher') {
          const g = await gid(r.group);
          if (people.some((p) => p.role === 'tarbiyachi' && same(p.full_name, r.name))) { skipped++; }
          else {
            const login = loginFrom(r.name, taken); const pass = tempPassword();
            const { error } = await db().rpc('admin_create_user', { p_login: login, p_password: pass, p_full_name: r.name, p_role: 'tarbiyachi', p_phone: null, p_group: g });
            if (error) throw error;
            creds.push({ name: r.name, who: `Tarbiyachi${r.group ? ` · ${r.group}` : ''}`, login, pass });
          }
        } else {
          const g = await gid(r.group);
          if (existing.some((c) => c.group === g && same(c.name, r.name))) { skipped++; }
          else {
            const pName = r.parent || `${r.name} (ota-onasi)`;
            const key = `${pName.toLowerCase()}|${r.phone.replace(/\D/g, '')}`;
            let pid = known.get(key);
            if (!pid) {
              const p = await createParent(pName, r.phone, taken, r.parent || r.name);
              pid = p.id; known.set(key, pid);
              creds.push({ name: pName, who: `${r.name}ning ota-onasi${r.group ? ` · ${r.group}` : ''}`, login: p.login, pass: p.pass });
            }
            const { error } = await db().from('children').insert({ full_name: r.name, birth_date: r.birth, group_id: g, parent_id: pid, art: randomArt() });
            if (error) throw error;
            existing.push({ name: r.name, group: g }); added++;
          }
        }
      } catch (x) { bad.push(`${r.name}: ${errText(x)}`); }
      setDone((n) => n + 1);
    }
    setBusy(false);
    const msg = `${added} ta bola qo‘shildi${skipped ? `, ${skipped} tasi avval bor edi` : ''}`;
    if (bad.length) { setErrs(bad); toast(`${msg}. ${bad.length} ta xato, pastda ko‘ring`); if (creds.length) onDone(creds); }
    else { toast(msg); onDone(creds); }
  };
  return (
    <Modal title="Ro‘yxatni joylash" onClose={busy ? () => {} : onClose}>
      <p className="text-[13.5px] font-bold leading-relaxed text-mute">Har bir qatorga bitta bola: <b className="text-ink">Bola F.I.Sh; Ota-ona F.I.Sh; Telefon; Tug‘ilgan sana</b> (ota-ona, telefon va sana bo‘sh qolsa ham bo‘ladi). Bir nechta guruhni birdan joylash uchun guruh oldidan <b className="text-ink"># Guruh nomi</b>, tarbiyachi uchun <b className="text-ink">Ustoz: F.I.Sh</b> qatorini yozing. Qayta joylasangiz, bor bolalar takrorlanmaydi.</p>
      <div className="mt-3 flex flex-col gap-3">
        {nGroups === 0 && <Field label="Qaysi guruhga"><GroupSelect groups={groups} value={group} onChange={setGroup} /></Field>}
        <textarea value={text} onChange={(e) => setText(e.target.value)} rows={9} placeholder={'# Quyoshcha\nUstoz: Karimova Nodira\nAliyev Muhammadali; Aliyeva Dilnoza; +998 90 123 45 67; 2021-03-14\nKarimova Sofiya'}
          className="w-full rounded-[14px] border border-[#EFE6F0] bg-bg p-3 text-[14px] font-semibold outline-none focus:border-brand" />
        {rows.length > 0 && <p className="text-[13px] font-bold">{nKids} ta bola{nGroups ? `, ${nGroups} ta guruh` : ''}{nTeachers ? `, ${nTeachers} ta tarbiyachi` : ''} topildi{busy && ` · ${done}/${rows.length} tayyor`}</p>}
        {errs.length > 0 && <div className="max-h-40 overflow-auto rounded-[14px] bg-tint-pink p-3 text-[13px] font-bold text-brand">{errs.map((e, i) => <div key={i}>{e}</div>)}</div>}
        <Btn onClick={run} disabled={busy || !rows.length}>{busy ? 'Qo‘shilmoqda…' : `Qo‘shish va loginlarni yaratish`}</Btn>
      </div>
    </Modal>
  );
}

/* ── Xodimlar ─────────────────────────────── */
function StaffLive({ me, data }: { me: Profile; data: Data }) {
  const { groups, people, reload } = data;
  const staff = people.filter((p) => p.role !== 'ota-ona');
  const [creds, setCreds] = useState<Cred[] | null>(null);
  const [name, setName] = useState('');
  const [role, setRole] = useState<'tarbiyachi' | 'rahbar'>('tarbiyachi');
  const [group, setGroup] = useState('');
  const [phone, setPhone] = useState('');
  const [busy, setBusy] = useState(false);
  const [sure, setSure] = useState<string | null>(null);

  const add = async (e: React.FormEvent) => {
    e.preventDefault(); if (!name.trim()) return;
    setBusy(true);
    const login = loginFrom(name, new Set(people.map((p) => p.login)));
    const pass = tempPassword();
    const { error } = await db().rpc('admin_create_user', { p_login: login, p_password: pass, p_full_name: name.trim(), p_role: role, p_phone: phone.trim() || null, p_group: role === 'tarbiyachi' && group ? group : null });
    setBusy(false);
    if (error) return toast(errText(error));
    setCreds([{ name: name.trim(), who: ROLE_LABEL[role], login, pass }]); setName(''); setPhone(''); reload();
  };
  const update = async (p: Profile, patch: Partial<Profile>) => {
    const n = { ...p, ...patch };
    const { error } = await db().rpc('admin_update_user', { p_user: p.id, p_full_name: n.full_name, p_phone: n.phone, p_group: n.group_id, p_active: n.active });
    if (error) return toast(errText(error));
    toast('Saqlandi'); reload();
  };
  const reset = async (p: Profile) => {
    const pass = tempPassword();
    const { error } = await db().rpc('admin_set_password', { p_user: p.id, p_password: pass });
    if (error) return toast(errText(error));
    setCreds([{ name: p.full_name, who: ROLE_LABEL[p.role], login: p.login, pass }]);
  };
  const del = async (p: Profile) => {
    const { error } = await db().rpc('admin_delete_user', { p_user: p.id });
    setSure(null);
    if (error) return toast(errText(error));
    toast('Xodim o‘chirildi'); reload();
  };

  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_340px]">
      <Card>
        <H2>Xodimlar ({staff.length})</H2>
        <div className="flex flex-col">
          {staff.map((p) => (
            <div key={p.id} className="flex flex-wrap items-center gap-3 border-b border-[#F4EEF4] py-2.5 last:border-0">
              <Emoji3D name={p.role === 'rahbar' ? 'teacher3' : 'teacher'} size={38} />
              <span className="min-w-[160px] flex-1">
                <span className="block text-[14.5px] font-extrabold">{p.full_name} {p.id === me.id && <Pill tone="purple">Siz</Pill>} {!p.active && <Pill tone="gray">O‘chirilgan</Pill>}</span>
                <span className="block text-[12.5px] font-semibold text-mute">{ROLE_LABEL[p.role]} · login: <b className="text-ink">{p.login}</b>{p.phone ? ` · ${p.phone}` : ''}</span>
              </span>
              {p.role === 'tarbiyachi' && (
                <select value={p.group_id ?? ''} onChange={(e) => update(p, { group_id: e.target.value || null })} className="h-9 rounded-full bg-bg px-3 text-[13px] font-bold outline-none">
                  <option value="">Guruhsiz</option>{groups.map((g) => <option key={g.id} value={g.id}>{g.name}</option>)}
                </select>
              )}
              {p.id !== me.id && (
                <span className="flex items-center gap-1.5">
                  <button onClick={() => reset(p)} className="rounded-full bg-brand-soft px-3 py-1.5 text-[12.5px] font-extrabold text-brand">Parol berish</button>
                  <button onClick={() => update(p, { active: !p.active })} className="rounded-full bg-bg px-3 py-1.5 text-[12.5px] font-extrabold">{p.active ? 'To‘xtatish' : 'Yoqish'}</button>
                  {sure === p.id ? <button onClick={() => del(p)} className="rounded-full bg-brand px-3 py-1.5 text-[12.5px] font-extrabold text-white">Rostdan o‘chirish</button>
                    : <button onClick={() => setSure(p.id)} aria-label="O‘chirish" className="grid h-8 w-8 place-items-center rounded-full bg-tint-pink text-brand"><Trash2 size={15} /></button>}
                </span>
              )}
            </div>
          ))}
        </div>
      </Card>
      <Card>
        <H2>Xodim qo‘shish</H2>
        <form onSubmit={add} className="flex flex-col gap-3">
          <Field label="Ism-familiya"><input value={name} onChange={(e) => setName(e.target.value)} className={inputCls} placeholder="Familiya Ism" /></Field>
          <Field label="Lavozim"><select value={role} onChange={(e) => setRole(e.target.value as 'tarbiyachi' | 'rahbar')} className={inputCls}><option value="tarbiyachi">Tarbiyachi</option><option value="rahbar">Rahbar (hamma huquq)</option></select></Field>
          {role === 'tarbiyachi' && <Field label="Guruhi"><select value={group} onChange={(e) => setGroup(e.target.value)} className={inputCls}><option value="">Keyin tanlayman</option>{groups.map((g) => <option key={g.id} value={g.id}>{g.name}</option>)}</select></Field>}
          <Field label="Telefon (ixtiyoriy)"><input value={phone} onChange={(e) => setPhone(e.target.value)} className={inputCls} inputMode="tel" /></Field>
          <Btn type="submit" disabled={busy || !name.trim()}><UserPlus size={16} />{busy ? 'Yaratilmoqda…' : 'Login yaratish'}</Btn>
        </form>
        <p className="mt-3 text-[12.5px] font-semibold text-mute">“To‘xtatish” xodimning kirishini vaqtincha yopadi, “Parol berish” eski parolni bekor qiladi.</p>
      </Card>
      <AnimatePresence>{creds && <Creds list={creds} onClose={() => setCreds(null)} />}</AnimatePresence>
    </div>
  );
}

/* ── O'z parolini o'zgartirish ───────────── */
function MyPassword() {
  const [p1, setP1] = useState('');
  const [p2, setP2] = useState('');
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const save = async (e: React.FormEvent) => {
    e.preventDefault(); setErr('');
    if (p1.length < 8) return setErr('Parol kamida 8 belgi bo‘lsin');
    if (p1 !== p2) return setErr('Parollar bir xil emas');
    setBusy(true);
    const { error } = await db().auth.updateUser({ password: p1 });
    setBusy(false);
    if (error) return setErr(errText(error));
    setP1(''); setP2(''); toast('Parol o‘zgartirildi');
  };
  return (
    <Card className="max-w-[460px]">
      <H2>Parolni o‘zgartirish</H2>
      <form onSubmit={save} className="flex flex-col gap-3">
        <Field label="Yangi parol"><input type="password" value={p1} onChange={(e) => setP1(e.target.value)} className={inputCls} autoComplete="new-password" /></Field>
        <Field label="Yangi parolni takrorlang"><input type="password" value={p2} onChange={(e) => setP2(e.target.value)} className={inputCls} autoComplete="new-password" /></Field>
        {err && <p className="text-[13px] font-bold text-brand">{err}</p>}
        <Btn type="submit" disabled={busy}>Saqlash</Btn>
      </form>
    </Card>
  );
}
