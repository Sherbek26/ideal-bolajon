'use client';
import { motion } from 'framer-motion';
import { Eye, EyeOff, Lock, User } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Emoji3D } from '@/components/Emoji3D';
import { Button } from '@/components/ui';
import { setState } from '@/lib/store';
import { LIVE } from '@/lib/supa';
import { parentSignIn, useLive } from '@/lib/live';
import { tgUser, whenTelegram } from '@/lib/tg';

/** Ota-onalar kirishi: login va parolni bog'cha rahbari beradi (email va SMS shart emas) */
export function ParentLogin() {
  const [login, setLogin] = useState('');
  const [pass, setPass] = useState('');
  const [show, setShow] = useState(false);
  const { msg } = useLive();
  const [err, setErr] = useState(msg);
  const [busy, setBusy] = useState(false);
  // Telegram ichida ochilsa, ota-onani ismi bilan kutib oladi (faqat salomlashish uchun)
  const [tgName, setTgName] = useState('');
  useEffect(() => { whenTelegram(() => setTgName(tgUser()?.first_name ?? '')); }, []);
  const enter = () => setState((s) => ({ ...s, parentIn: true }));
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!LIVE) {
      if (login.trim().toLowerCase() === 'dilnoza' && pass === '1234') enter();
      else setErr('Login yoki parol noto‘g‘ri. Namunada: dilnoza / 1234');
      return;
    }
    if (!login.trim() || !pass) return setErr('Login va parolni yozing');
    setBusy(true);
    const m = await parentSignIn(login, pass);
    setBusy(false);
    if (m) setErr(m);
  };
  const box = 'flex h-14 items-center gap-3 rounded-[18px] bg-white px-4 shadow-soft focus-within:ring-2 focus-within:ring-brand';
  return (
    <div className="relative flex min-h-full flex-col overflow-hidden bg-[linear-gradient(180deg,#F9C9E4_0%,#E9D9FB_42%,#FBF5FA_70%)] px-5 pb-8 pt-[max(28px,env(safe-area-inset-top))]">
      <div className="absolute -left-16 -top-16 h-56 w-56 rounded-full bg-white/50 blur-3xl" />
      <div className="absolute -right-10 top-32 h-40 w-40 rounded-full bg-white/40 blur-2xl" />
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="relative flex flex-col items-center pt-6 text-center">
        <motion.div animate={{ y: [0, -10, 0], rotate: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}><Emoji3D name="teddy" size={132} /></motion.div>
        <h1 className="mt-3 text-[30px] font-extrabold leading-tight">Ideal Bolajon</h1>
        <p className="mt-1 text-[15px] font-bold text-ink/60">{tgName ? `Assalomu alaykum, ${tgName}! ` : ''}Farzandingizning bog‘chadagi kuni bir joyda</p>
      </motion.div>
      <motion.form onSubmit={submit} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }} className="relative mt-8 flex flex-col gap-3">
        <label className={box}><User size={20} className="text-mute" />
          <input value={login} onChange={(e) => { setLogin(e.target.value); setErr(''); }} placeholder="Login" autoComplete="username" autoCapitalize="none" className="h-full flex-1 bg-transparent text-[16px] font-semibold outline-none placeholder:text-mute" /></label>
        <label className={box}><Lock size={20} className="text-mute" />
          <input value={pass} onChange={(e) => { setPass(e.target.value); setErr(''); }} type={show ? 'text' : 'password'} placeholder="Parol" autoComplete="current-password" className="h-full flex-1 bg-transparent text-[16px] font-semibold outline-none placeholder:text-mute" />
          <button type="button" onClick={() => setShow((x) => !x)} aria-label={show ? 'Parolni yashirish' : 'Parolni ko‘rsatish'} className="text-mute">{show ? <EyeOff size={20} /> : <Eye size={20} />}</button></label>
        {err && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1, x: [0, -6, 6, 0] }} className="px-1 text-[13.5px] font-bold text-brand">{err}</motion.p>}
        <Button full>{busy ? 'Kirilmoqda…' : 'Kirish'}</Button>
        <button type="button" onClick={enter} className="h-12 rounded-full bg-white/70 text-[15px] font-extrabold text-solid-purple backdrop-blur">{LIVE ? 'Namunani ko‘rish' : 'Demo kirish'}</button>
      </motion.form>
      <div className="relative mt-auto pt-8 text-center text-[13px] font-semibold leading-relaxed text-mute">
        Login va parolni bog‘cha beradi.<br />Unutgan bo‘lsangiz, tarbiyachiga murojaat qiling.
      </div>
    </div>
  );
}
