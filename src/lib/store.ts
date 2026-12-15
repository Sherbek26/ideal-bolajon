'use client';
// Kichik global holat: brauzerda (localStorage) saqlanadi. Keyin Supabase bilan almashadi.
import { useSyncExternalStore } from 'react';
import { LIVE } from './supa';

export type RequestItem = { id: string; type: string; date: string; note: string; status: 'pending' | 'accepted' | 'rejected'; created: number; reply?: string };
/** Admin paneldan yuklangan surat (namunada brauzerda saqlanadi) */
export type Upload = { id: string; src: string; caption: string; kids: string[]; created: number };
export type Post = { id: string; title: string; text: string; tag: string; created: number };
type State = {
  requests: RequestItem[];
  habits: Record<string, string[]>; // sana -> bajarilgan odatlar
  streak: number;
  likes: string[];
  lang: 'uz' | 'ru';
  notif: { events: boolean; album: boolean; payment: boolean };
  chat: { id: number; me: boolean; text: string; time: string }[];
  uploads: Upload[];
  posts: Post[];
  parentIn: boolean; // ota-ona ilovaga kirganmi (namuna)
  gameStars: number; // o'yinlarda yig'ilgan yulduzlar
  stickers: string[]; // har 5 yulduzga bitta stiker
};
const KEY = 'ideal-bolajon:v1';
const initial: State = { requests: [], habits: {}, streak: 4, likes: [], lang: 'uz', notif: { events: true, album: true, payment: true }, chat: [], uploads: [], posts: [], parentIn: false, gameStars: 0, stickers: [] };

let state: State = initial;
try {
  const raw = typeof localStorage !== 'undefined' ? localStorage.getItem(KEY) : null;
  if (raw) state = { ...initial, ...JSON.parse(raw) };
} catch { /* localStorage yo'q bo'lishi mumkin */ }
// Haqiqiy saytda namunaga kirish faqat shu ochilishda amal qiladi: har safar login sahifasi chiqadi
if (LIVE) state = { ...state, parentIn: false };

const subs = new Set<() => void>();
export function setState(fn: (s: State) => State) {
  state = fn(state);
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* */ }
  subs.forEach((f) => f());
}
export function useStore<T>(pick: (s: State) => T): T {
  return useSyncExternalStore(
    (cb) => { subs.add(cb); return () => { subs.delete(cb); }; },
    () => pick(state), () => pick(initial)
  );
}
export const todayKey = () => new Date().toDateString();
