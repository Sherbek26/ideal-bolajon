'use client';
// Xodimlar uchun: ovqat rasmlari va Reels manbalari
import { Camera, EyeOff, Loader2, Plus, Trash2, Youtube } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Emoji3D } from '@/components/Emoji3D';
import { dayKey, loadMealPhotos, MEALS, shrink, type MealPhoto } from '@/lib/meals';
import { errText, sb } from '@/lib/supa';
import { Btn, Card, Field, H2, inputCls, Pill, toast } from './kit';
import { GroupPick, type Scope } from './LiveSections';

const db = () => sb('admin');

/* ── Ovqat rasmlari ───────────────────────── */
export function MealsAdmin({ s }: { s: Scope }) {
  const boss = s.me.role === 'rahbar';
  const [g, setG] = useState(boss ? '' : (s.me.group_id ?? ''));
  const gName = (id: string | null) => (id ? s.groups.find((x) => x.id === id)?.name ?? 'Guruh' : 'Hamma guruhlar');
  const [day, setDay] = useState(dayKey(new Date()));
  const [meal, setMeal] = useState<string>(MEALS[0]);
  const [caption, setCaption] = useState('');
  const [list, setList] = useState<MealPhoto[] | null>(null);
  const [busy, setBusy] = useState(false);
  const file = useRef<HTMLInputElement>(null);

  const load = useCallback(async () => { setList(null); setList(await loadMealPhotos(db(), day)); }, [day]);
  useEffect(() => { load(); }, [load]);

  const upload = async (files: FileList | null) => {
    if (!files?.length) return;
    setBusy(true);
    try {
      for (const f of Array.from(files)) {
        const blob = await shrink(f);
        const path = `meals/${day}/${crypto.randomUUID()}.jpg`;
        const up = await db().storage.from('photos').upload(path, blob, { contentType: 'image/jpeg' });
        if (up.error) throw up.error;
        const ins = await db().from('meal_photos').insert({ day, meal, path, caption: caption.trim() || null, group_id: g || null });
        if (ins.error) { await db().storage.from('photos').remove([path]); throw ins.error; }
      }
      toast('Rasm qo‘shildi, ota-onalar menyuda ko‘radi');
      setCaption('');
      await load();
    } catch (e) { toast(errText(e)); } finally { setBusy(false); if (file.current) file.current.value = ''; }
  };

  const del = async (p: MealPhoto) => {
    if (!confirm('Bu rasm o‘chirilsinmi?')) return;
    const r = await db().from('meal_photos').delete().eq('id', p.id);
    if (r.error) return toast(errText(r.error));
    await db().storage.from('photos').remove([p.path]);
    toast('O‘chirildi'); load();
  };

  return (
    <div className="flex flex-col gap-4">
      <Card>
        <H2>Ovqat rasmini qo‘shish</H2>
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="Sana"><input type="date" value={day} onChange={(e) => setDay(e.target.value)} className={inputCls} /></Field>
          <Field label="Taom vaqti">
            <select value={meal} onChange={(e) => setMeal(e.target.value)} className={inputCls}>{MEALS.map((m) => <option key={m}>{m}</option>)}</select>
          </Field>
          <Field label="Qaysi guruh uchun">
            {boss ? <GroupPick s={s} value={g} onChange={setG} all="Hamma guruhlar" /> : <div className={`${inputCls} flex items-center font-extrabold`}>{gName(g || null)}</div>}
          </Field>
          <div><Field label="Izoh (ixtiyoriy)"><input value={caption} onChange={(e) => setCaption(e.target.value)} placeholder="Masalan: sutli guruch bo‘tqa" className={inputCls} /></Field></div>
        </div>
        <input ref={file} type="file" accept="image/*" multiple capture="environment" className="hidden" onChange={(e) => upload(e.target.files)} />
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <Btn onClick={() => file.current?.click()} disabled={busy}>{busy ? <Loader2 size={18} className="animate-spin" /> : <Camera size={18} />}Rasm olish yoki tanlash</Btn>
          <span className="text-[13px] font-bold text-mute">Faqat taom rasmi. Bolalar yuzi tushmasin.</span>
        </div>
      </Card>
      <Card>
        <H2 right={<Pill tone="gray">{day}</Pill>}>Shu kungi rasmlar</H2>
        {list === null ? <div className="flex justify-center py-8"><Loader2 className="animate-spin text-brand" /></div>
          : list.length === 0 ? <div className="flex flex-col items-center py-6 text-center"><Emoji3D name="bowl" size={64} /><p className="mt-2 text-[14px] font-bold text-mute">Hali rasm yo‘q</p></div>
            : <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {list.map((p) => (
                <div key={p.id} className="overflow-hidden rounded-[18px] bg-bg">
                  {p.url ? <img src={p.url} alt="" className="aspect-square w-full object-cover" /> : <div className="aspect-square" />}
                  <div className="flex items-center justify-between gap-2 p-2.5">
                    <span className="min-w-0"><span className="block text-[13px] font-extrabold">{p.meal}</span><span className="block truncate text-[12px] font-bold text-solid-purple">{gName(p.group_id)}</span>{p.caption && <span className="block truncate text-[12px] font-semibold text-mute">{p.caption}</span>}</span>
                    <button onClick={() => del(p)} aria-label="O‘chirish" className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-tint-pink text-brand"><Trash2 size={15} /></button>
                  </div>
                </div>
              ))}
            </div>}
      </Card>
    </div>
  );
}

/* ── Reels manbalari ──────────────────────── */
type Ch = { id: string; channel: string; name: string; lang: string; active: boolean };
type Vid = { video_id: string; title: string | null; channel: string | null; lang: string; kind: 'pin' | 'hide' };
const LANG = { uz: 'O‘zbekcha', ru: 'Ruscha', en: 'Inglizcha' } as Record<string, string>;
const videoId = (s: string) => s.trim().match(/(?:v=|youtu\.be\/|shorts\/|embed\/|live\/)([\w-]{11})/)?.[1] ?? (/^[\w-]{11}$/.test(s.trim()) ? s.trim() : null);
const channelRef = (s: string) => { const t = s.trim(); return t.match(/channel\/(UC[\w-]{22})/)?.[1] ?? t.match(/(@[\w.\-]+)/)?.[1] ?? (/^UC[\w-]{22}$/.test(t) ? t : null); };

export function ReelsAdmin() {
  const [chs, setChs] = useState<Ch[] | null>(null);
  const [vids, setVids] = useState<Vid[]>([]);
  const [chUrl, setChUrl] = useState(''); const [chName, setChName] = useState(''); const [chLang, setChLang] = useState('uz');
  const [vUrl, setVUrl] = useState(''); const [vTitle, setVTitle] = useState(''); const [vLang, setVLang] = useState('uz');

  const load = useCallback(async () => {
    const [a, b] = await Promise.all([
      db().from('reels_channels').select('id,channel,name,lang,active').order('created_at'),
      db().from('reels_videos').select('video_id,title,channel,lang,kind').order('created_at', { ascending: false })
    ]);
    if (a.error) toast(errText(a.error));
    setChs((a.data as Ch[]) ?? []); setVids((b.data as Vid[]) ?? []);
  }, []);
  useEffect(() => { load(); }, [load]);

  const addCh = async () => {
    const ref = channelRef(chUrl);
    if (!ref || !chName.trim()) return toast('Kanal havolasi (@nomi) va nomini yozing');
    const r = await db().from('reels_channels').insert({ channel: ref, name: chName.trim(), lang: chLang, expect: null });
    if (r.error) return toast(errText(r.error));
    setChUrl(''); setChName(''); toast('Kanal qo‘shildi, ertaga ertalabdan videolari chiqadi'); load();
  };
  const toggle = async (c: Ch) => { const r = await db().from('reels_channels').update({ active: !c.active }).eq('id', c.id); if (r.error) toast(errText(r.error)); load(); };
  const delCh = async (c: Ch) => { if (!confirm(`${c.name} kanali o‘chirilsinmi?`)) return; const r = await db().from('reels_channels').delete().eq('id', c.id); if (r.error) toast(errText(r.error)); load(); };

  const addVideo = async (kind: 'pin' | 'hide') => {
    const id = videoId(vUrl);
    if (!id) return toast('YouTube video havolasini qo‘ying');
    const r = await db().from('reels_videos').upsert({ video_id: id, title: vTitle.trim() || null, lang: vLang, kind, channel: null });
    if (r.error) return toast(errText(r.error));
    setVUrl(''); setVTitle('');
    toast(kind === 'pin' ? 'Video Reels’ga qo‘shildi' : 'Video Reels’dan yashirildi'); load();
  };
  const delVid = async (v: Vid) => { const r = await db().from('reels_videos').delete().eq('video_id', v.video_id); if (r.error) toast(errText(r.error)); load(); };

  return (
    <div className="flex flex-col gap-4">
      <Card className="bg-tint-mint">
        <div className="flex items-start gap-3"><Emoji3D name="tv" size={48} />
          <p className="text-[14px] font-bold leading-relaxed">Reels har kuni ertalab 05:30 da yangilanadi. U yerga faqat bu ro‘yxatdagi bolalar kanallari va vazirlik multfilmlari chiqadi. Yashirgan videongiz ota-onalarda darhol yo‘qoladi.</p></div>
      </Card>
      <Card>
        <H2>Bitta video</H2>
        <div className="grid gap-3 sm:grid-cols-[2fr_1fr_1fr]">
          <Field label="YouTube havolasi"><input value={vUrl} onChange={(e) => setVUrl(e.target.value)} placeholder="https://youtube.com/watch?v=..." className={inputCls} /></Field>
          <Field label="Nomi (ixtiyoriy)"><input value={vTitle} onChange={(e) => setVTitle(e.target.value)} className={inputCls} /></Field>
          <Field label="Tili"><select value={vLang} onChange={(e) => setVLang(e.target.value)} className={inputCls}>{Object.entries(LANG).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></Field>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <Btn onClick={() => addVideo('pin')}><Plus size={17} />Reels’ga qo‘shish</Btn>
          <Btn variant="danger" onClick={() => addVideo('hide')}><EyeOff size={17} />Yashirish</Btn>
        </div>
        {vids.length > 0 && (
          <div className="mt-4 divide-y divide-[#F3ECF3]">
            {vids.map((v) => (
              <div key={v.video_id} className="flex items-center gap-3 py-2.5">
                <img src={`https://i.ytimg.com/vi/${v.video_id}/default.jpg`} alt="" className="h-10 w-14 rounded-[8px] object-cover" />
                <span className="min-w-0 flex-1 truncate text-[14px] font-bold">{v.title || v.video_id}</span>
                <Pill tone={v.kind === 'pin' ? 'green' : 'red'}>{v.kind === 'pin' ? 'Qo‘shilgan' : 'Yashirilgan'}</Pill>
                <button onClick={() => delVid(v)} aria-label="Bekor qilish" className="grid h-8 w-8 place-items-center rounded-full bg-bg text-mute"><Trash2 size={15} /></button>
              </div>
            ))}
          </div>
        )}
      </Card>
      <Card>
        <H2>Qo‘shimcha kanallar</H2>
        <p className="mb-3 text-[13px] font-bold text-mute">Faqat bolalar uchun rasmiy kanal qo‘shing. Bloger kanallarini qo‘shmang.</p>
        <div className="grid gap-3 sm:grid-cols-[2fr_1.5fr_1fr]">
          <Field label="Kanal havolasi"><input value={chUrl} onChange={(e) => setChUrl(e.target.value)} placeholder="https://youtube.com/@kanal" className={inputCls} /></Field>
          <Field label="Nomi"><input value={chName} onChange={(e) => setChName(e.target.value)} className={inputCls} /></Field>
          <Field label="Tili"><select value={chLang} onChange={(e) => setChLang(e.target.value)} className={inputCls}>{Object.entries(LANG).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></Field>
        </div>
        <div className="mt-4"><Btn onClick={addCh}><Youtube size={17} />Kanal qo‘shish</Btn></div>
        {chs === null ? <div className="flex justify-center py-6"><Loader2 className="animate-spin text-brand" /></div> : chs.length > 0 && (
          <div className="mt-4 divide-y divide-[#F3ECF3]">
            {chs.map((c) => (
              <div key={c.id} className="flex items-center gap-3 py-2.5">
                <span className="min-w-0 flex-1"><span className="block truncate text-[14px] font-extrabold">{c.name}</span><span className="block truncate text-[12px] font-semibold text-mute">{c.channel} · {LANG[c.lang]}</span></span>
                <Btn small variant={c.active ? 'soft' : 'ghost'} onClick={() => toggle(c)}>{c.active ? 'Yoqilgan' : 'O‘chirilgan'}</Btn>
                <button onClick={() => delCh(c)} aria-label="O‘chirish" className="grid h-8 w-8 place-items-center rounded-full bg-tint-pink text-brand"><Trash2 size={15} /></button>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
