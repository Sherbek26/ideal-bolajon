'use client';
// Supabase ulanishi. Kalitlar bo'lmasa (masalan, namuna sahifasida) ilova namuna rejimida ishlaydi.
import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const URL = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const KEY = process.env.NEXT_PUBLIC_SUPABASE_KEY || '';
export const LIVE = !!(URL && KEY);

const made: Record<string, SupabaseClient> = {};
/** Ota-ona ilovasi va xodimlar paneli alohida sessiya saqlaydi, bir-biriga aralashmaydi */
export function sb(kind: 'parent' | 'admin'): SupabaseClient {
  if (!LIVE) throw new Error('Supabase ulanmagan');
  return (made[kind] ??= createClient(URL, KEY, { auth: { storageKey: `ideal-bolajon-${kind}`, persistSession: true, autoRefreshToken: true } }));
}

/** Login ichkarida shu ko'rinishdagi email sifatida saqlanadi (haqiqiy pochta emas) */
export const loginEmail = (login: string) => `${login.trim().toLowerCase()}@ideal-bolajon.local`;

export type Role = 'rahbar' | 'tarbiyachi' | 'ota-ona';
export type Profile = { id: string; login: string; full_name: string; role: Role; phone: string | null; group_id: string | null; active: boolean; pass_issued?: boolean };
export type Group = { id: string; name: string; age: string | null };
export type Child = { id: string; full_name: string; birth_date: string | null; group_id: string | null; parent_id: string | null; art: string | null };

/** Xatolarni o'zbekcha qilib qaytaradi */
export function errText(e: unknown): string {
  const m = (e as { message?: string })?.message ?? String(e);
  if (/Invalid login credentials/i.test(m)) return 'Login yoki parol noto‘g‘ri';
  if (/Failed to fetch|NetworkError|network/i.test(m)) return 'Internetga ulanib bo‘lmadi. Qaytadan urinib ko‘ring';
  if (/Password should be at least/i.test(m)) return 'Parol juda qisqa';
  if (/same_password|should be different/i.test(m)) return 'Yangi parol eskisidan farq qilishi kerak';
  return m;
}

/** Ism-familiyadan login yasaydi: "Aliyeva Dilnoza" -> "dilnoza.aliyeva" */
const CYR: Record<string, string> = { а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ё: 'yo', ж: 'j', з: 'z', и: 'i', й: 'y', к: 'k', л: 'l', м: 'm', н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u', ф: 'f', х: 'x', ц: 's', ч: 'ch', ш: 'sh', щ: 'sh', ъ: '', ы: 'i', ь: '', э: 'e', ю: 'yu', я: 'ya', ў: 'o', қ: 'q', ғ: 'g', ҳ: 'h' };
export function loginFrom(name: string, taken: Set<string>): string {
  const clean = name.toLowerCase().split('').map((c) => CYR[c] ?? c).join('')
    .normalize('NFKD').replace(/[̀-ͯ]/g, '').replace(/[‘’ʻʼ'`]/g, '').replace(/[^a-z0-9\s-]/g, ' ');
  const w = clean.split(/\s+/).filter(Boolean);
  let base = (w.length >= 2 ? `${w[1]}.${w[0]}` : w[0] || 'foydalanuvchi').slice(0, 28);
  if (base.length < 3) base = `${base}bola`;
  let login = base; let n = 2;
  while (taken.has(login)) login = `${base}${n++}`;
  taken.add(login);
  return login;
}

/** Vaqtinchalik parol: 8 belgi, adashtiradigan belgilarsiz (0/O, 1/l yo'q) */
export function tempPassword(): string {
  const abc = 'abcdefghjkmnpqrstuvwxyz23456789';
  const r = new Uint32Array(8); crypto.getRandomValues(r);
  return Array.from(r, (x) => abc[x % abc.length]).join('');
}
