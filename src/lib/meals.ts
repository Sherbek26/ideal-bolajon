import type { SupabaseClient } from '@supabase/supabase-js';

export const MEALS = ['Nonushta', 'Lanch', 'Tushlik', 'Kechki choy'] as const;
export type MealPhoto = { id: string; day: string; meal: string; path: string; caption: string | null; group_id: string | null; group: string; url?: string };

/** Mahalliy sana: 2026-12-15 */
export const dayKey = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

export async function loadMealPhotos(c: SupabaseClient, day: string): Promise<MealPhoto[]> {
  const { data: rows, error } = await c.from('meal_photos').select('id,day,meal,path,caption,group_id,groups(name)').eq('day', day).order('created_at');
  if (error || !rows?.length) return [];
  const data = (rows as unknown as (Omit<MealPhoto, 'group' | 'url'> & { groups: { name: string } | null })[])
    .map(({ groups, ...p }) => ({ ...p, group: groups?.name ?? 'Hamma guruhlar' }));
  const { data: signed } = await c.storage.from('photos').createSignedUrls(data.map((p) => p.path), 3600);
  const urls = new Map((signed ?? []).map((s) => [s.path, s.signedUrl]));
  return data.map((p) => ({ ...p, url: urls.get(p.path) ?? undefined }));
}

/** Rasmni telefonda kichraytirib JPEG qilish (taxminan 1280px) */
export async function shrink(file: File, max = 1280): Promise<Blob> {
  const bmp = await createImageBitmap(file);
  const k = Math.min(1, max / Math.max(bmp.width, bmp.height));
  const cv = document.createElement('canvas');
  cv.width = Math.round(bmp.width * k); cv.height = Math.round(bmp.height * k);
  cv.getContext('2d')!.drawImage(bmp, 0, 0, cv.width, cv.height);
  return await new Promise((res, rej) => cv.toBlob((b) => (b ? res(b) : rej(new Error('Rasmni o‘qib bo‘lmadi'))), 'image/jpeg', 0.82));
}
