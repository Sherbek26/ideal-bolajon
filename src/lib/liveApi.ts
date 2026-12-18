'use client';
// Ota-ona ilovasi uchun bazadagi haqiqiy ma'lumotlar (xabarlar, iltimoslar, albom, e'lonlar va h.k.)
import { useCallback, useEffect, useState } from 'react';
import { liveKid, useLive } from './live';
import { errText, sb } from './supa';

const db = () => sb('parent');
export const useIsLive = () => useLive().status === 'in';

/** Bazadan o'qish: live bo'lmasa null qaytaradi. every soniyada qayta o'qiydi (0 = yo'q) */
export function useLiveQuery<T>(fn: () => Promise<T>, deps: unknown[] = [], every = 0) {
  const on = useIsLive();
  const [data, setData] = useState<T | null>(null);
  const [err, setErr] = useState('');
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const run = useCallback(() => fn().then((d) => { setData(d); setErr(''); }).catch((e) => setErr(errText(e))), deps);
  useEffect(() => {
    if (!on) { setData(null); return; }
    run();
    if (!every) return;
    const t = setInterval(() => { if (document.visibilityState === 'visible') run(); }, every * 1000);
    return () => clearInterval(t);
  }, [on, run, every]);
  return { data, err, reload: run, live: on };
}

const must = <T,>(r: { data: T | null; error: unknown }): T => { if (r.error) throw r.error; return (r.data ?? []) as T; };
const hhmm = (iso: string) => { const d = new Date(iso); return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`; };

/* ── Chat ── */
export type ChatMsg = { id: string; me: boolean; text: string; time: string; at: string; who: string };
export async function loadChat(): Promise<ChatMsg[]> {
  if (!liveKid.id) return [];
  const rows = must(await db().from('messages').select('id, body, created_at, sender_id, sender:profiles(full_name)').eq('child_id', liveKid.id).order('created_at').limit(300)) as unknown as
    { id: string; body: string; created_at: string; sender_id: string; sender: { full_name: string } | null }[];
  return rows.map((m) => ({ id: m.id, me: m.sender_id === liveKid.parentId, text: m.body, time: hhmm(m.created_at), at: m.created_at, who: m.sender?.full_name ?? 'Tarbiyachi' }));
}
export async function sendChat(body: string) {
  if (!liveKid.id) throw new Error('Farzandingiz hali bog‘chaga biriktirilmagan');
  const { data: { user } } = await db().auth.getUser();
  const { error } = await db().from('messages').insert({ child_id: liveKid.id, sender_id: user?.id, body });
  if (error) throw error;
}

/* ── Iltimoslar ── */
export type LiveRequest = { id: string; type: string; date: string; note: string; status: 'pending' | 'accepted' | 'rejected'; reply?: string; created: number };
export async function loadRequests(): Promise<LiveRequest[]> {
  if (!liveKid.id) return [];
  const rows = must(await db().from('requests').select('*').eq('child_id', liveKid.id).order('created_at', { ascending: false }).limit(100)) as
    { id: string; type: string; day: string | null; note: string | null; status: LiveRequest['status']; reply: string | null; created_at: string }[];
  return rows.map((r) => ({ id: r.id, type: r.type, date: r.day ?? r.created_at.slice(0, 10), note: r.note ?? '', status: r.status, reply: r.reply ?? undefined, created: +new Date(r.created_at) }));
}
export async function sendRequest(type: string, day: string, note: string) {
  if (!liveKid.id) throw new Error('Farzandingiz hali bog‘chaga biriktirilmagan');
  const { data: { user } } = await db().auth.getUser();
  const { error } = await db().from('requests').insert({ child_id: liveKid.id, parent_id: user?.id, type, day, note: note || null });
  if (error) throw error;
}

/* ── Albom ── */
export type LivePhoto = { id: string; url: string; caption: string; at: string };
export async function loadPhotos(): Promise<LivePhoto[]> {
  const rows = must(await db().from('photos').select('id, path, caption, created_at').order('created_at', { ascending: false }).limit(300)) as { id: string; path: string; caption: string | null; created_at: string }[];
  if (!rows.length) return [];
  const { data: signed } = await db().storage.from('photos').createSignedUrls(rows.map((r) => r.path), 3600);
  const urls = new Map((signed ?? []).map((s) => [s.path, s.signedUrl]));
  return rows.filter((r) => urls.get(r.path)).map((r) => ({ id: r.id, url: urls.get(r.path)!, caption: r.caption ?? '', at: r.created_at }));
}

/* ── E'lonlar ── */
export type LivePost = { id: string; title: string; text: string; tag: string; at: string };
export async function loadPosts(): Promise<LivePost[]> {
  const rows = must(await db().from('posts').select('id, title, body, tag, created_at').order('created_at', { ascending: false }).limit(100)) as { id: string; title: string; body: string | null; tag: string | null; created_at: string }[];
  return rows.map((p) => ({ id: p.id, title: p.title, text: p.body ?? '', tag: p.tag ?? 'E’lon', at: p.created_at }));
}

/* ── Salomatlik ── */
export type LiveMeasure = { id: string; day: string; height: number | null; weight: number | null; note: string };
export async function loadHealth(): Promise<LiveMeasure[]> {
  if (!liveKid.id) return [];
  const rows = must(await db().from('health').select('*').eq('child_id', liveKid.id).order('measured_on')) as { id: string; measured_on: string; height: number | null; weight: number | null; note: string | null }[];
  return rows.map((h) => ({ id: h.id, day: h.measured_on, height: h.height == null ? null : Number(h.height), weight: h.weight == null ? null : Number(h.weight), note: h.note ?? '' }));
}

/* ── To'lovlar ── */
export type LivePay = { id: string; month: string; amount: number; paid: boolean };
export async function loadPayments(): Promise<LivePay[]> {
  if (!liveKid.id) return [];
  const rows = must(await db().from('payments').select('*').eq('child_id', liveKid.id).order('month', { ascending: false })) as { id: string; month: string; amount: number; paid: boolean }[];
  return rows.map((p) => ({ ...p, amount: Number(p.amount) }));
}

/* ── Bolaning kuni ── */
export type LiveDay = { present: boolean | null; sleep: string; meal: string; mood: string; note: string };
export async function loadDay(day: string): Promise<LiveDay | null> {
  if (!liveKid.id) return null;
  const [a, l] = await Promise.all([
    db().from('attendance').select('present').eq('child_id', liveKid.id).eq('day', day).maybeSingle(),
    db().from('day_logs').select('sleep, meal, mood, note').eq('child_id', liveKid.id).eq('day', day).maybeSingle()
  ]);
  if (!a.data && !l.data) return null;
  return { present: a.data ? a.data.present : null, sleep: l.data?.sleep ?? '', meal: l.data?.meal ?? '', mood: l.data?.mood ?? '', note: l.data?.note ?? '' };
}

/* ── Menyu ── */
export async function loadMenu(day: string): Promise<Record<string, string> | null> {
  const { data } = await db().from('menu').select('meals').eq('day', day).maybeSingle();
  const m = (data?.meals ?? null) as Record<string, string> | null;
  return m && Object.values(m).some((v) => v?.trim()) ? m : null;
}

export const som = (n: number) => n.toLocaleString('ru-RU').replace(/,/g, ' ');
export const OY = ['Yanvar', 'Fevral', 'Mart', 'Aprel', 'May', 'Iyun', 'Iyul', 'Avgust', 'Sentabr', 'Oktabr', 'Noyabr', 'Dekabr'];
export const monthLabel = (m: string) => { const [y, mm] = m.split('-').map(Number); return `${OY[mm - 1]} ${y}`; };
export const ago = (iso: string) => {
  const s = (Date.now() - +new Date(iso)) / 1000;
  if (s < 60) return 'Hozirgina'; if (s < 3600) return `${Math.floor(s / 60)} daqiqa oldin`; if (s < 86400) return `${Math.floor(s / 3600)} soat oldin`;
  const d = new Date(iso); return `${String(d.getDate()).padStart(2, '0')}.${String(d.getMonth() + 1).padStart(2, '0')}`;
};

/* ── Bildirishnomalar: bog'chadan kelgan hamma yangiliklar bir joyda ── */
export type LiveNote = { id: string; title: string; text: string; at: string; art: string; go?: string };
const REQ_NAME: Record<string, string> = { absent: 'Bola kelmaydi', early: 'Erta olib ketish', 'other-person': 'Boshqa odam olib ketadi', food: 'Ovqat bo‘yicha', other: 'Iltimos' };
export async function loadNotes(): Promise<LiveNote[]> {
  const kid = liveKid.id;
  const [msgs, reqs, posts, photos, meals, pays] = await Promise.all([
    kid ? db().from('messages').select('id, body, created_at, sender_id, sender:profiles(full_name)').eq('child_id', kid).order('created_at', { ascending: false }).limit(40) : null,
    kid ? db().from('requests').select('id, type, status, reply, created_at, answered_at').eq('child_id', kid).neq('status', 'pending').order('created_at', { ascending: false }).limit(20) : null,
    db().from('posts').select('id, title, body, tag, created_at').order('created_at', { ascending: false }).limit(30),
    db().from('photos').select('id, caption, created_at').order('created_at', { ascending: false }).limit(200),
    db().from('meal_photos').select('id, meal, day, created_at').order('created_at', { ascending: false }).limit(60),
    kid ? db().from('payments').select('id, month, amount, paid').eq('child_id', kid).eq('paid', false).gt('amount', 0) : null
  ]);
  const out: LiveNote[] = [];
  for (const m of (msgs?.data ?? []) as unknown as { id: string; body: string; created_at: string; sender_id: string; sender: { full_name: string } | null }[])
    if (m.sender_id !== liveKid.parentId) out.push({ id: `m-${m.id}`, title: `${m.sender?.full_name ?? 'Tarbiyachi'} xabar yozdi`, text: m.body, at: m.created_at, art: 'chat', go: 'chat' });
  for (const r of (reqs?.data ?? []) as { id: string; type: string; status: string; reply: string | null; created_at: string; answered_at: string | null }[])
    out.push({ id: `r-${r.id}`, title: `${REQ_NAME[r.type] ?? 'Iltimos'}: ${r.status === 'accepted' ? 'qabul qilindi' : 'rad etildi'}`, text: r.reply || 'Iltimosnomangizga javob berildi', at: r.answered_at ?? r.created_at, art: r.status === 'accepted' ? 'check' : 'memo', go: 'request' });
  for (const p of (posts.data ?? []) as { id: string; title: string; body: string | null; tag: string | null; created_at: string }[])
    out.push({ id: `p-${p.id}`, title: `${p.tag ?? 'E’lon'}: ${p.title}`, text: p.body ?? '', at: p.created_at, art: 'megaphone', go: 'events' });
  const byDay = new Map<string, { n: number; at: string; cap: string }>();
  for (const p of (photos.data ?? []) as { id: string; caption: string | null; created_at: string }[]) {
    const d = p.created_at.slice(0, 10); const x = byDay.get(d);
    if (x) x.n++; else byDay.set(d, { n: 1, at: p.created_at, cap: p.caption ?? '' });
  }
  for (const [d, x] of byDay) out.push({ id: `ph-${d}`, title: `Albomga ${x.n} ta rasm qo‘shildi`, text: x.cap || 'Yangi rasmlar', at: x.at, art: 'camera', go: 'album' });
  const mealDay = new Map<string, { meals: Set<string>; at: string }>();
  for (const m of (meals.data ?? []) as { id: string; meal: string; day: string; created_at: string }[]) {
    const x = mealDay.get(m.day); if (x) x.meals.add(m.meal); else mealDay.set(m.day, { meals: new Set([m.meal]), at: m.created_at });
  }
  for (const [d, x] of mealDay) out.push({ id: `mp-${d}`, title: 'Oshxonadan yangi rasm', text: [...x.meals].join(', '), at: x.at, art: 'soup', go: 'food' });
  for (const p of (pays?.data ?? []) as { id: string; month: string; amount: number }[])
    out.push({ id: `pay-${p.id}`, title: `${monthLabel(p.month.slice(0, 7))} uchun to‘lov`, text: `${som(Number(p.amount))} so‘m, hali to‘lanmagan`, at: `${p.month.slice(0, 7)}-01T08:00:00`, art: 'money', go: 'payment' });
  return out.sort((a, b) => b.at.localeCompare(a.at)).slice(0, 60);
}

/** O'qilmaganlar: oxirgi marta ochilgan vaqtni telefonda saqlaymiz */
const SEEN = (k: string) => `ib-seen-${k}-${liveKid.id ?? ''}`;
export const seenAt = (k: 'notes' | 'chat') => (typeof localStorage === 'undefined' ? '' : localStorage.getItem(SEEN(k)) ?? '');
export const markSeen = (k: 'notes' | 'chat') => { try { localStorage.setItem(SEEN(k), new Date().toISOString()); window.dispatchEvent(new Event('ib-seen')); } catch { /* */ } };
export function useUnread() {
  const q = useLiveQuery(loadNotes, [], 30);
  const [, bump] = useState(0);
  useEffect(() => { const f = () => bump((n) => n + 1); window.addEventListener('ib-seen', f); return () => window.removeEventListener('ib-seen', f); }, []);
  const notes = q.data ?? [];
  const sn = seenAt('notes'), sc = seenAt('chat');
  const norm = (iso: string) => new Date(iso).toISOString();
  return {
    live: q.live,
    notes: notes.filter((n) => !n.id.startsWith('pay-') && norm(n.at) > sn).length + notes.filter((n) => n.id.startsWith('pay-')).length,
    chat: notes.filter((n) => n.go === 'chat' && norm(n.at) > sc).length
  };
}
