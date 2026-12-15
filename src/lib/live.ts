'use client';
// Ota-onaning haqiqiy sessiyasi (Supabase). Kalitlar bo'lmasa hech narsa qilmaydi.
import { useSyncExternalStore } from 'react';
import { child } from './demo';
import { setState } from './store';
import { errText, LIVE, loginEmail, sb } from './supa';

type Live = { status: 'loading' | 'out' | 'in'; msg: string };
let live: Live = { status: LIVE ? 'loading' : 'out', msg: '' };
const subs = new Set<() => void>();
const set = (p: Partial<Live>) => { live = { ...live, ...p }; subs.forEach((f) => f()); };
export const useLive = () => useSyncExternalStore((cb) => { subs.add(cb); return () => { subs.delete(cb); }; }, () => live, () => live);

const demoChild = { ...child };
/** Kirgan ota-onaning farzandi (bazadagi id va guruh) */
export const liveKid: { id: string | null; groupId: string | null; parentId: string | null } = { id: null, groupId: null, parentId: null };
const db = () => sb('parent');

/** Profil va farzandni bazadan o'qib, ekranlardagi bola ma'lumotini almashtiradi */
async function load(): Promise<string | null> {
  const { data: { session } } = await db().auth.getSession();
  if (!session) return '';
  const { data: p } = await db().from('profiles').select('*').eq('id', session.user.id).maybeSingle();
  if (!p || p.role !== 'ota-ona') { await db().auth.signOut(); return 'Bu ilova ota-onalar uchun. Xodimlar boshqaruv paneliga kiradi.'; }
  if (!p.active) { await db().auth.signOut(); return 'Akkauntingiz to‘xtatilgan. Bog‘chaga murojaat qiling.'; }
  const { data: kids } = await db().from('children').select('*, group:groups(name, age)').eq('parent_id', p.id).order('created_at');
  const k = kids?.[0];
  Object.assign(liveKid, { id: k?.id ?? null, groupId: k?.group_id ?? null, parentId: p.id });
  const parts = (k?.full_name ?? '').split(/\s+/);
  const b = k?.birth_date ? k.birth_date.split('-').reverse().join('.') : '—';
  Object.assign(child, {
    fullName: k?.full_name ?? 'Farzandingiz', lastName: parts[0] ?? '', firstName: parts[1] ?? parts[0] ?? 'Farzandingiz',
    group: k?.group?.name ?? 'Guruh belgilanmagan', age: k?.group?.age ?? '', branch: 'Ideal Bolajon', avatar: k?.art ?? 'boy',
    birth: b, parent: p.full_name, phone: p.phone ?? '—', address: '—', allergies: '—', since: k?.created_at ? new Date(k.created_at).toLocaleDateString('ru-RU') : '—'
  });
  return null;
}

let started = false;
export function startLive() {
  if (!LIVE || started) return; started = true;
  load().then((m) => set(m === null ? { status: 'in', msg: '' } : { status: 'out', msg: m ?? '' })).catch(() => set({ status: 'out', msg: 'Internetga ulanib bo‘lmadi' }));
}

export async function parentSignIn(login: string, pass: string): Promise<string | null> {
  const { error } = await db().auth.signInWithPassword({ email: loginEmail(login), password: pass });
  if (error) return errText(error);
  try {
    const m = await load();
    if (m) return m;
  } catch (e) { return errText(e); }
  set({ status: 'in', msg: '' });
  return null;
}

export async function parentSignOut() {
  setState((s) => ({ ...s, parentIn: false }));
  Object.assign(child, demoChild);
  Object.assign(liveKid, { id: null, groupId: null, parentId: null });
  if (LIVE && live.status === 'in') { await db().auth.signOut(); set({ status: 'out', msg: '' }); }
}

export async function changePassword(p: string): Promise<string | null> {
  const { error } = await db().auth.updateUser({ password: p });
  return error ? errText(error) : null;
}
