'use client';
// Xodimlar panelining jonli bo'limlari: xabarlar, iltimoslar, albom, e'lonlar, bolaning kuni, salomatlik, to'lovlar, menyu
import { Check, ImagePlus, Loader2, Send, Trash2, X } from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Emoji3D } from '@/components/Emoji3D';
import { errText, sb, type Child, type Group, type Profile } from '@/lib/supa';
import { dayKey, MEALS, shrink } from '@/lib/meals';
import { Btn, Card, Field, H2, inputCls, Pill, toast } from './kit';

const db = () => sb('admin');
type Kid = Child & { parent: Pick<Profile, 'id' | 'full_name' | 'phone'> | null };
export type Scope = { me: Profile; groups: Group[]; kids: Kid[] };

/** Tarbiyachi faqat o'z guruhini, rahbar hammasini ko'radi */
export function scopeOf(me: Profile, groups: Group[], kids: Kid[]): Scope {
  if (me.role === 'rahbar') return { me, groups, kids };
  return { me, groups: groups.filter((g) => g.id === me.group_id), kids: kids.filter((k) => k.group_id && k.group_id === me.group_id) };
}
const today = () => dayKey(new Date());
const som = (n: number) => n.toLocaleString('ru-RU').replace(/\s|,/g, ' ');
const when = (iso: string) => {
  const d = new Date(iso); const t = `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  return dayKey(d) === today() ? t : `${String(d.getDate()).padStart(2, '0')}.${String(d.getMonth() + 1).padStart(2, '0')} ${t}`;
};
const NoKids = () => <Card><p className="py-6 text-center text-[14px] font-bold text-mute">Sizga hali guruh biriktirilmagan yoki guruhda bola yo‘q. Rahbar guruh biriktirgach, bu yerda chiqadi.</p></Card>;
const Spin = () => <div className="flex justify-center py-10"><Loader2 className="animate-spin text-brand" /></div>;

export function GroupPick({ s, value, onChange, all }: { s: Scope; value: string; onChange: (v: string) => void; all?: string }) {
  if (s.me.role !== 'rahbar' && !all) return null;
  return (
    <select value={value} onChange={(e) => onChange(e.target.value)} className={`${inputCls} !w-auto`}>
      {all && <option value="">{all}</option>}
      {s.groups.map((g) => <option key={g.id} value={g.id}>{g.name}</option>)}
    </select>
  );
}
function useGroup(s: Scope) {
  const [g, setG] = useState(s.me.role === 'rahbar' ? (s.groups[0]?.id ?? '') : (s.me.group_id ?? ''));
  return [g, setG] as const;
}

/* ═════════ Xabarlar ═════════ */
type Msg = { id: string; child_id: string; body: string; created_at: string; sender_id: string | null };
export function ChatAdmin({ s }: { s: Scope }) {
  const [msgs, setMsgs] = useState<Msg[] | null>(null);
  const [sel, setSel] = useState<string | null>(null);
  const [q, setQ] = useState('');
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);
  const end = useRef<HTMLDivElement>(null);
  const ids = useMemo(() => s.kids.map((k) => k.id), [s.kids]);
  const load = useCallback(async () => {
    if (!ids.length) { setMsgs([]); return; }
    const { data, error } = await db().from('messages').select('id, child_id, body, created_at, sender_id').in('child_id', ids).order('created_at', { ascending: false }).limit(800);
    if (error) toast(errText(error)); else setMsgs(data as Msg[]);
  }, [ids]);
  useEffect(() => { load(); const t = setInterval(() => { if (document.visibilityState === 'visible') load(); }, 10000); return () => clearInterval(t); }, [load]);
  const thread = useMemo(() => (msgs ?? []).filter((m) => m.child_id === sel).slice().reverse(), [msgs, sel]);
  useEffect(() => { end.current?.scrollIntoView({ block: 'end' }); }, [thread.length, sel]);
  if (!s.kids.length) return <NoKids />;
  if (!msgs) return <Spin />;
  const last = new Map<string, Msg>(); for (const m of msgs) if (!last.has(m.child_id)) last.set(m.child_id, m);
  const waits = (k: Kid) => { const m = last.get(k.id); return !!m && !!k.parent && m.sender_id === k.parent.id; };
  const list = s.kids.filter((k) => !q || `${k.full_name} ${k.parent?.full_name ?? ''}`.toLowerCase().includes(q.toLowerCase()))
    .sort((a, b) => Number(waits(b)) - Number(waits(a)) || (last.get(b.id)?.created_at ?? '').localeCompare(last.get(a.id)?.created_at ?? ''));
  const kid = s.kids.find((k) => k.id === sel);
  const send = async (e: React.FormEvent) => {
    e.preventDefault(); const t = text.trim(); if (!t || !kid) return;
    setBusy(true);
    const { error } = await db().from('messages').insert({ child_id: kid.id, sender_id: s.me.id, body: t.slice(0, 2000) });
    setBusy(false);
    if (error) return toast(errText(error));
    setText(''); load();
  };
  return (
    <div className="grid gap-4 lg:grid-cols-[320px_1fr]">
      <Card className={`!p-3 ${sel ? 'hidden lg:block' : ''}`}>
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Bola yoki ota-ona ismi…" className={`${inputCls} mb-2`} />
        <div className="flex max-h-[65vh] flex-col gap-1 overflow-y-auto">
          {list.map((k) => {
            const m = last.get(k.id);
            return (
              <button key={k.id} onClick={() => setSel(k.id)} className={`flex items-center gap-2.5 rounded-[14px] p-2 text-left ${sel === k.id ? 'bg-brand-soft' : 'hover:bg-bg'}`}>
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[12px] bg-bg"><Emoji3D name={k.art ?? 'boy'} size={28} /></span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[14px] font-extrabold">{k.full_name}</span>
                  <span className="block truncate text-[12px] font-semibold text-mute">{m ? m.body : (k.parent?.full_name ?? 'Ota-ona logini yo‘q')}</span>
                </span>
                {waits(k) ? <Pill tone="red">Javob kutmoqda</Pill> : m ? <span className="text-[11px] font-bold text-mute">{when(m.created_at)}</span> : null}
              </button>
            );
          })}
        </div>
      </Card>
      <Card className={`flex min-h-[60vh] flex-col !p-0 ${sel ? '' : 'hidden lg:flex'}`}>
        {!kid ? <p className="m-auto p-6 text-[14px] font-bold text-mute">Chapdan bolani tanlang: uning ota-onasi bilan yozishmalar shu yerda chiqadi.</p> : (<>
          <div className="flex items-center gap-2.5 border-b border-bg p-3">
            <button onClick={() => setSel(null)} className="grid h-9 w-9 place-items-center rounded-full bg-bg lg:hidden" aria-label="Orqaga"><X size={17} /></button>
            <span className="min-w-0"><span className="block truncate text-[15px] font-extrabold">{kid.parent?.full_name ?? 'Ota-ona'}</span><span className="block truncate text-[12px] font-bold text-mute">{kid.full_name}{kid.parent?.phone ? ` · ${kid.parent.phone}` : ''}</span></span>
          </div>
          <div className="flex max-h-[55vh] flex-1 flex-col gap-2 overflow-y-auto p-3">
            {!thread.length && <p className="m-auto text-[13.5px] font-bold text-mute">Hali xabar yo‘q. Birinchi bo‘lib yozing.</p>}
            {thread.map((m) => {
              const mine = m.sender_id !== kid.parent?.id;
              return (
                <div key={m.id} className={`flex ${mine ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[78%] whitespace-pre-wrap rounded-[18px] px-3 py-2 text-[14.5px] font-semibold ${mine ? 'rounded-br-[6px] bg-brand text-white' : 'rounded-bl-[6px] bg-bg'}`}>
                    {m.body}<span className={`ml-2 text-[11px] font-bold ${mine ? 'text-white/70' : 'text-mute'}`}>{when(m.created_at)}</span>
                  </div>
                </div>
              );
            })}
            <div ref={end} />
          </div>
          {kid.parent ? (
            <form onSubmit={send} className="flex gap-2 border-t border-bg p-3">
              <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Ota-onaga xabar…" className={inputCls} />
              <Btn type="submit" disabled={busy || !text.trim()}><Send size={17} /></Btn>
            </form>
          ) : <p className="border-t border-bg p-3 text-[13px] font-bold text-mute">Bu bolaning ota-onasiga hali login ochilmagan.</p>}
        </>)}
      </Card>
    </div>
  );
}

/* ═════════ Iltimoslar ═════════ */
const REQ: Record<string, string> = { absent: 'Bola kelmaydi', early: 'Erta olib ketadi', 'other-person': 'Boshqa odam olib ketadi', food: 'Ovqat bo‘yicha', other: 'Boshqa' };
type Req = { id: string; child_id: string; type: string; day: string | null; note: string | null; status: 'pending' | 'accepted' | 'rejected'; reply: string | null; created_at: string };
export function RequestsAdmin({ s, onCount }: { s: Scope; onCount?: (n: number) => void }) {
  const [rows, setRows] = useState<Req[] | null>(null);
  const [tab, setTab] = useState<'pending' | 'all'>('pending');
  const [reply, setReply] = useState<Record<string, string>>({});
  const ids = useMemo(() => s.kids.map((k) => k.id), [s.kids]);
  const load = useCallback(async () => {
    if (!ids.length) { setRows([]); return; }
    const { data, error } = await db().from('requests').select('*').in('child_id', ids).order('created_at', { ascending: false }).limit(300);
    if (error) toast(errText(error)); else { setRows(data as Req[]); onCount?.((data as Req[]).filter((r) => r.status === 'pending').length); }
  }, [ids, onCount]);
  useEffect(() => { load(); }, [load]);
  if (!s.kids.length) return <NoKids />;
  if (!rows) return <Spin />;
  const kid = (id: string) => s.kids.find((k) => k.id === id);
  const shown = rows.filter((r) => tab === 'all' || r.status === 'pending');
  const answer = async (r: Req, status: 'accepted' | 'rejected') => {
    const { error } = await db().from('requests').update({ status, reply: reply[r.id]?.trim() || null }).eq('id', r.id);
    if (error) return toast(errText(error));
    toast(status === 'accepted' ? 'Qabul qilindi' : 'Rad etildi'); load();
  };
  return (
    <div className="flex flex-col gap-3">
      <div className="flex gap-2">
        {(['pending', 'all'] as const).map((t) => <Btn key={t} small variant={tab === t ? 'primary' : 'ghost'} onClick={() => setTab(t)}>{t === 'pending' ? `Yangi (${rows.filter((r) => r.status === 'pending').length})` : 'Hammasi'}</Btn>)}
      </div>
      {!shown.length && <Card><p className="py-6 text-center text-[14px] font-bold text-mute">{tab === 'pending' ? 'Yangi iltimos yo‘q.' : 'Hali iltimos kelmagan.'}</p></Card>}
      {shown.map((r) => {
        const k = kid(r.child_id);
        return (
          <Card key={r.id} className="!p-4">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="min-w-0">
                <div className="text-[15.5px] font-extrabold">{REQ[r.type] ?? r.type}{r.day ? ` · ${r.day.split('-').reverse().join('.')}` : ''}</div>
                <div className="text-[13px] font-bold text-mute">{k?.full_name ?? '—'} · {k?.parent?.full_name ?? ''} · {when(r.created_at)}</div>
                {r.note && <p className="mt-1.5 text-[14px] font-semibold">{r.note}</p>}
                {r.reply && r.status !== 'pending' && <p className="mt-1 text-[13px] font-bold text-solid-purple">Javob: {r.reply}</p>}
              </div>
              {r.status === 'pending' ? <Pill tone="yellow">Ko‘rib chiqilmoqda</Pill> : r.status === 'accepted' ? <Pill tone="green">Qabul qilingan</Pill> : <Pill tone="red">Rad etilgan</Pill>}
            </div>
            {r.status === 'pending' && (
              <div className="mt-3 flex flex-wrap gap-2">
                <input value={reply[r.id] ?? ''} onChange={(e) => setReply({ ...reply, [r.id]: e.target.value })} placeholder="Javob (ixtiyoriy)" className={`${inputCls} min-w-[200px] flex-1`} />
                <Btn small onClick={() => answer(r, 'accepted')}><Check size={15} />Qabul qilish</Btn>
                <Btn small variant="danger" onClick={() => answer(r, 'rejected')}><X size={15} />Rad etish</Btn>
              </div>
            )}
          </Card>
        );
      })}
    </div>
  );
}

/* ═════════ Albom ═════════ */
type Photo = { id: string; path: string; caption: string | null; group_id: string | null; created_at: string; url?: string };
export function AlbumAdmin({ s }: { s: Scope }) {
  const [g, setG] = useGroup(s);
  const [caption, setCaption] = useState('');
  const [onlyTagged, setOnlyTagged] = useState(false);
  const [tags, setTags] = useState<string[]>([]);
  const [busy, setBusy] = useState('');
  const [list, setList] = useState<Photo[] | null>(null);
  const file = useRef<HTMLInputElement>(null);
  const kids = s.kids.filter((k) => k.group_id === g);
  const load = useCallback(async () => {
    let q = db().from('photos').select('id, path, caption, group_id, created_at').order('created_at', { ascending: false }).limit(60);
    if (s.me.role !== 'rahbar') q = q.eq('group_id', s.me.group_id ?? '00000000-0000-0000-0000-000000000000');
    const { data, error } = await q;
    if (error) return toast(errText(error));
    const rows = (data ?? []) as Photo[];
    const { data: signed } = rows.length ? await db().storage.from('photos').createSignedUrls(rows.map((r) => r.path), 3600) : { data: [] };
    const urls = new Map((signed ?? []).map((x) => [x.path, x.signedUrl]));
    setList(rows.map((r) => ({ ...r, url: urls.get(r.path) ?? undefined })));
  }, [s.me]);
  useEffect(() => { load(); }, [load]);
  if (!s.groups.length) return <NoKids />;
  const upload = async (files: FileList | null) => {
    if (!files?.length) return;
    if (!g) return toast('Guruhni tanlang');
    if (onlyTagged && !tags.length) return toast('Kamida bitta bolani belgilang');
    let ok = 0;
    for (const [i, f] of Array.from(files).entries()) {
      setBusy(`${i + 1} / ${files.length} yuklanmoqda…`);
      try {
        const blob = await shrink(f, 1600);
        const path = `album/${g}/${today()}/${crypto.randomUUID()}.jpg`;
        const up = await db().storage.from('photos').upload(path, blob, { contentType: 'image/jpeg' });
        if (up.error) throw up.error;
        const { data: row, error } = await db().from('photos').insert({ path, caption: caption.trim() || null, group_id: onlyTagged ? null : g, created_by: s.me.id }).select('id').single();
        if (error) { await db().storage.from('photos').remove([path]); throw error; }
        if (tags.length) { const r = await db().from('photo_children').insert(tags.map((c) => ({ photo_id: row.id, child_id: c }))); if (r.error) throw r.error; }
        ok++;
      } catch (e) { toast(errText(e)); }
    }
    setBusy(''); if (file.current) file.current.value = '';
    if (ok) { toast(`${ok} ta rasm albomga qo‘shildi`); setCaption(''); setTags([]); load(); }
  };
  const del = async (p: Photo) => {
    if (!confirm('Rasm albomdan o‘chirilsinmi?')) return;
    const { error } = await db().from('photos').delete().eq('id', p.id);
    if (error) return toast(errText(error));
    await db().storage.from('photos').remove([p.path]); load();
  };
  const gname = (id: string | null) => s.groups.find((x) => x.id === id)?.name ?? 'Belgilangan bolalar';
  return (
    <div className="flex flex-col gap-4">
      <Card>
        <H2>Rasm yuklash</H2>
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap gap-2"><GroupPick s={s} value={g} onChange={(v) => { setG(v); setTags([]); }} /></div>
          <Field label="Izoh (masalan: Rasm chizish mashg‘uloti)"><input value={caption} onChange={(e) => setCaption(e.target.value)} className={inputCls} maxLength={200} /></Field>
          <div className="flex flex-wrap gap-2">
            <Btn small variant={!onlyTagged ? 'primary' : 'ghost'} onClick={() => setOnlyTagged(false)}>Butun guruh ota-onalari ko‘radi</Btn>
            <Btn small variant={onlyTagged ? 'primary' : 'ghost'} onClick={() => setOnlyTagged(true)}>Faqat belgilangan bolalar ota-onalari</Btn>
          </div>
          {kids.length > 0 && (
            <div>
              <div className="mb-1.5 text-[13px] font-extrabold text-mute">Rasmdagi bolalar {onlyTagged ? '(majburiy)' : '(ixtiyoriy)'}</div>
              <div className="flex flex-wrap gap-1.5">
                {kids.map((k) => { const on = tags.includes(k.id); return (
                  <button key={k.id} onClick={() => setTags(on ? tags.filter((x) => x !== k.id) : [...tags, k.id])}
                    className={`rounded-full px-3 py-1.5 text-[13px] font-bold ${on ? 'bg-brand text-white' : 'bg-bg'}`}>{k.full_name}</button>
                ); })}
              </div>
            </div>
          )}
          <input ref={file} type="file" accept="image/*" multiple className="hidden" onChange={(e) => upload(e.target.files)} />
          <div><Btn onClick={() => file.current?.click()} disabled={!!busy}>{busy ? <><Loader2 size={17} className="animate-spin" />{busy}</> : <><ImagePlus size={18} />Rasmlarni tanlash</>}</Btn></div>
        </div>
      </Card>
      <Card>
        <H2>Oxirgi rasmlar</H2>
        {!list ? <Spin /> : !list.length ? <p className="py-4 text-[14px] font-bold text-mute">Hali rasm yuklanmagan.</p> : (
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4">
            {list.map((p) => (
              <div key={p.id} className="relative overflow-hidden rounded-[16px] bg-bg">
                {p.url ? <img src={p.url} alt="" className="aspect-square w-full object-cover" /> : <div className="aspect-square" />}
                <div className="p-2 text-[12px] font-bold"><div className="truncate">{p.caption || 'Izohsiz'}</div><div className="truncate text-mute">{gname(p.group_id)} · {when(p.created_at)}</div></div>
                <button onClick={() => del(p)} aria-label="O‘chirish" className="absolute right-1.5 top-1.5 grid h-8 w-8 place-items-center rounded-full bg-white/90 text-brand"><Trash2 size={15} /></button>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}

/* ═════════ E'lonlar ═════════ */
const TAGS = ['E’lon', 'Tadbir', 'Bayram', 'Tibbiyot', 'Muhim'];
type PostRow = { id: string; title: string; body: string | null; tag: string | null; group_id: string | null; created_at: string };
export function PostsAdmin({ s }: { s: Scope }) {
  const boss = s.me.role === 'rahbar';
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [tag, setTag] = useState(TAGS[0]);
  const [g, setG] = useState(boss ? '' : (s.me.group_id ?? ''));
  const [rows, setRows] = useState<PostRow[] | null>(null);
  const [busy, setBusy] = useState(false);
  const load = useCallback(async () => {
    let q = db().from('posts').select('*').order('created_at', { ascending: false }).limit(60);
    if (!boss) q = q.or(`group_id.is.null,group_id.eq.${s.me.group_id ?? '00000000-0000-0000-0000-000000000000'}`);
    const { data, error } = await q;
    if (error) toast(errText(error)); else setRows(data as PostRow[]);
  }, [boss, s.me.group_id]);
  useEffect(() => { load(); }, [load]);
  if (!boss && !s.me.group_id) return <NoKids />;
  const add = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return toast('Sarlavhani yozing');
    setBusy(true);
    const { error } = await db().from('posts').insert({ title: title.trim(), body: body.trim() || null, tag, group_id: g || null, created_by: s.me.id });
    setBusy(false);
    if (error) return toast(errText(error));
    toast('E’lon ota-onalarga chiqdi'); setTitle(''); setBody(''); load();
  };
  const del = async (p: PostRow) => {
    if (!confirm('E’lon o‘chirilsinmi?')) return;
    const { error } = await db().from('posts').delete().eq('id', p.id);
    if (error) toast(errText(error)); else load();
  };
  return (
    <div className="flex flex-col gap-4">
      <Card>
        <H2>Yangi e’lon</H2>
        <form onSubmit={add} className="flex flex-col gap-3">
          <Field label="Sarlavha"><input value={title} onChange={(e) => setTitle(e.target.value)} className={inputCls} maxLength={120} placeholder="Masalan: Yangi yil ertaligi, 26-dekabr 10:00" /></Field>
          <Field label="Matn"><textarea value={body} onChange={(e) => setBody(e.target.value)} rows={4} maxLength={2000} className={`${inputCls} !h-auto py-2.5`} placeholder="Sana, vaqt, joy va nima olib kelish kerakligi" /></Field>
          <div className="flex flex-wrap gap-2">
            {TAGS.map((t) => <Btn key={t} small variant={tag === t ? 'primary' : 'ghost'} onClick={() => setTag(t)}>{t}</Btn>)}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[13px] font-extrabold text-mute">Kimga:</span>
            {boss ? <GroupPick s={s} value={g} onChange={setG} all="Barcha ota-onalar" /> : (
              <span className="text-[14px] font-bold">{s.groups[0]?.name ?? 'Guruhingiz'} ota-onalari</span>
            )}
          </div>
          <div><Btn type="submit" disabled={busy}>{busy ? 'Yuborilmoqda…' : 'E’lon qilish'}</Btn></div>
        </form>
      </Card>
      <Card>
        <H2>E’lonlar</H2>
        {!rows ? <Spin /> : !rows.length ? <p className="py-4 text-[14px] font-bold text-mute">Hali e’lon yo‘q.</p> : (
          <div className="flex flex-col gap-2">
            {rows.map((p) => (
              <div key={p.id} className="flex items-start gap-3 rounded-[16px] bg-bg p-3">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2"><Pill tone="purple">{p.tag ?? 'E’lon'}</Pill><span className="text-[12px] font-bold text-mute">{s.groups.find((x) => x.id === p.group_id)?.name ?? (p.group_id ? 'Guruh' : 'Hamma uchun')} · {when(p.created_at)}</span></div>
                  <div className="mt-1 text-[15px] font-extrabold">{p.title}</div>
                  {p.body && <p className="mt-0.5 whitespace-pre-wrap text-[13.5px] font-semibold text-ink/75">{p.body}</p>}
                </div>
                {(boss || p.group_id) && <button onClick={() => del(p)} aria-label="O‘chirish" className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white text-brand"><Trash2 size={15} /></button>}
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}

/* ═════════ Bolaning kuni (davomat, uyqu, ovqat, kayfiyat) ═════════ */
export const SLEEP = ['Yaxshi uxladi', 'Kam uxladi', 'Uxlamadi'];
export const MEAL = ['To‘liq yedi', 'Yarmini yedi', 'Yemadi'];
export const MOOD = ['Quvnoq', 'Tinch', 'Xafa', 'Charchagan'];
type DayRow = { present: boolean | null; sleep: string; meal: string; mood: string; note: string };
export function DayAdmin({ s }: { s: Scope }) {
  const [g, setG] = useGroup(s);
  const [day, setDay] = useState(today());
  const [rows, setRows] = useState<Record<string, DayRow> | null>(null);
  const kids = s.kids.filter((k) => k.group_id === g);
  const ids = useMemo(() => kids.map((k) => k.id), [kids]);
  const key = ids.join(',');
  const load = useCallback(async () => {
    if (!ids.length) { setRows({}); return; }
    setRows(null);
    const [a, l] = await Promise.all([
      db().from('attendance').select('child_id, present').eq('day', day).in('child_id', ids),
      db().from('day_logs').select('child_id, sleep, meal, mood, note').eq('day', day).in('child_id', ids)
    ]);
    if (a.error || l.error) toast(errText(a.error || l.error));
    const r: Record<string, DayRow> = {};
    for (const id of ids) r[id] = { present: null, sleep: '', meal: '', mood: '', note: '' };
    for (const x of a.data ?? []) r[x.child_id].present = x.present;
    for (const x of l.data ?? []) Object.assign(r[x.child_id], { sleep: x.sleep ?? '', meal: x.meal ?? '', mood: x.mood ?? '', note: x.note ?? '' });
    setRows(r);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, day]);
  useEffect(() => { load(); }, [load]);
  if (!s.kids.length) return <NoKids />;
  const setPresent = async (ids2: string[], present: boolean) => {
    const { error } = await db().from('attendance').upsert(ids2.map((child_id) => ({ child_id, day, present })), { onConflict: 'child_id,day' });
    if (error) return toast(errText(error));
    setRows((r) => { const n = { ...r }; for (const id of ids2) n[id] = { ...n[id], present }; return n; });
  };
  const setLog = async (id: string, patch: Partial<DayRow>) => {
    const cur = { ...rows![id], ...patch };
    setRows((r) => ({ ...r, [id]: cur }));
    const { error } = await db().from('day_logs').upsert({ child_id: id, day, sleep: cur.sleep || null, meal: cur.meal || null, mood: cur.mood || null, note: cur.note || null, updated_by: s.me.id }, { onConflict: 'child_id,day' });
    if (error) toast(errText(error));
  };
  const came = rows ? Object.values(rows).filter((r) => r.present).length : 0;
  const Choice = ({ id, field, opts }: { id: string; field: 'sleep' | 'meal' | 'mood'; opts: string[] }) => (
    <select value={rows![id][field]} onChange={(e) => setLog(id, { [field]: e.target.value })} className="h-9 rounded-[12px] bg-bg px-2 text-[13px] font-bold outline-none">
      <option value="">{field === 'sleep' ? 'Uyqu' : field === 'meal' ? 'Ovqat' : 'Kayfiyat'}</option>
      {opts.map((o) => <option key={o}>{o}</option>)}
    </select>
  );
  return (
    <div className="flex flex-col gap-4">
      <Card className="!p-4">
        <div className="flex flex-wrap items-center gap-2">
          <GroupPick s={s} value={g} onChange={setG} />
          <input type="date" value={day} max={today()} onChange={(e) => setDay(e.target.value || today())} className={`${inputCls} !w-auto`} />
          <Pill tone="green">Keldi: {came} / {kids.length}</Pill>
          <Btn small variant="soft" onClick={() => setPresent(ids, true)} disabled={!ids.length}>Hammasi keldi</Btn>
        </div>
        <p className="mt-2 text-[12.5px] font-semibold text-mute">Belgilaganingiz darhol saqlanadi va ota-ona ilovasida «Kun tartibi» bo‘limida ko‘rinadi.</p>
      </Card>
      {!rows ? <Spin /> : !kids.length ? <Card><p className="py-4 text-center text-[14px] font-bold text-mute">Bu guruhda bola yo‘q.</p></Card> : (
        <div className="flex flex-col gap-2">
          {kids.map((k) => { const r = rows[k.id]; return (
            <Card key={k.id} className="!p-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="flex min-w-[180px] flex-1 items-center gap-2"><Emoji3D name={k.art ?? 'boy'} size={28} /><span className="truncate text-[14.5px] font-extrabold">{k.full_name}</span></span>
                <Btn small variant={r.present === true ? 'primary' : 'ghost'} onClick={() => setPresent([k.id], true)}>Keldi</Btn>
                <Btn small variant={r.present === false ? 'danger' : 'ghost'} onClick={() => setPresent([k.id], false)}>Kelmadi</Btn>
              </div>
              {r.present !== false && (
                <div className="mt-2 flex flex-wrap gap-1.5">
                  <Choice id={k.id} field="sleep" opts={SLEEP} /><Choice id={k.id} field="meal" opts={MEAL} /><Choice id={k.id} field="mood" opts={MOOD} />
                  <input defaultValue={r.note} onBlur={(e) => { if (e.target.value !== r.note) setLog(k.id, { note: e.target.value.slice(0, 300) }); }} placeholder="Izoh (ixtiyoriy)" className="h-9 min-w-[160px] flex-1 rounded-[12px] bg-bg px-3 text-[13px] font-semibold outline-none" />
                </div>
              )}
            </Card>
          ); })}
        </div>
      )}
    </div>
  );
}

/* ═════════ Salomatlik ═════════ */
type H = { id: string; measured_on: string; height: number | null; weight: number | null; note: string | null };
export function HealthAdmin({ s }: { s: Scope }) {
  const [g, setG] = useGroup(s);
  const kids = s.kids.filter((k) => k.group_id === g);
  const [kid, setKid] = useState('');
  const [rows, setRows] = useState<H[] | null>(null);
  const [f, setF] = useState({ day: today(), height: '', weight: '', note: '' });
  useEffect(() => { setKid((cur) => (kids.some((k) => k.id === cur) ? cur : kids[0]?.id ?? '')); }, [kids]);
  const load = useCallback(async () => {
    if (!kid) { setRows([]); return; }
    const { data, error } = await db().from('health').select('*').eq('child_id', kid).order('measured_on', { ascending: false });
    if (error) toast(errText(error)); else setRows(data as H[]);
  }, [kid]);
  useEffect(() => { load(); }, [load]);
  if (!s.kids.length) return <NoKids />;
  const num = (v: string) => { const n = parseFloat(v.replace(',', '.')); return Number.isFinite(n) ? n : null; };
  const add = async (e: React.FormEvent) => {
    e.preventDefault();
    const height = num(f.height), weight = num(f.weight);
    if (height == null && weight == null && !f.note.trim()) return toast('Bo‘y, vazn yoki izohni yozing');
    if ((height != null && (height < 40 || height > 200)) || (weight != null && (weight < 5 || weight > 80))) return toast('Raqamlarni tekshiring: bo‘y sm da, vazn kg da');
    const { error } = await db().from('health').insert({ child_id: kid, measured_on: f.day, height, weight, note: f.note.trim() || null });
    if (error) return toast(errText(error));
    toast('Saqlandi'); setF({ day: today(), height: '', weight: '', note: '' }); load();
  };
  const del = async (h: H) => { if (!confirm('Yozuv o‘chirilsinmi?')) return; const { error } = await db().from('health').delete().eq('id', h.id); if (error) toast(errText(error)); else load(); };
  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_1fr]">
      <Card>
        <H2>O‘lchov yoki ko‘rik qo‘shish</H2>
        <form onSubmit={add} className="flex flex-col gap-3">
          <div className="flex flex-wrap gap-2"><GroupPick s={s} value={g} onChange={setG} />
            <select value={kid} onChange={(e) => setKid(e.target.value)} className={`${inputCls} !w-auto min-w-[200px] flex-1`}>{kids.map((k) => <option key={k.id} value={k.id}>{k.full_name}</option>)}</select>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <Field label="Sana"><input type="date" value={f.day} max={today()} onChange={(e) => setF({ ...f, day: e.target.value })} className={inputCls} /></Field>
            <Field label="Bo‘yi, sm"><input inputMode="decimal" value={f.height} onChange={(e) => setF({ ...f, height: e.target.value })} className={inputCls} placeholder="110,5" /></Field>
            <Field label="Vazni, kg"><input inputMode="decimal" value={f.weight} onChange={(e) => setF({ ...f, weight: e.target.value })} className={inputCls} placeholder="19,2" /></Field>
          </div>
          <Field label="Izoh (masalan: Pediatr ko‘rigi, sog‘lom)"><input value={f.note} onChange={(e) => setF({ ...f, note: e.target.value })} className={inputCls} maxLength={300} /></Field>
          <div><Btn type="submit" disabled={!kid}>Saqlash</Btn></div>
        </form>
      </Card>
      <Card>
        <H2>Yozuvlar</H2>
        {!rows ? <Spin /> : !rows.length ? <p className="py-4 text-[14px] font-bold text-mute">Bu bola uchun hali yozuv yo‘q.</p> : (
          <div className="flex flex-col gap-1.5">
            {rows.map((h) => (
              <div key={h.id} className="flex items-center gap-3 rounded-[14px] bg-bg p-2.5">
                <span className="w-[86px] text-[13px] font-extrabold">{h.measured_on.split('-').reverse().join('.')}</span>
                <span className="min-w-0 flex-1 text-[13.5px] font-bold">{[h.height != null && `${h.height} sm`, h.weight != null && `${h.weight} kg`].filter(Boolean).join(' · ')}{h.note ? <span className="block truncate font-semibold text-mute">{h.note}</span> : null}</span>
                <button onClick={() => del(h)} aria-label="O‘chirish" className="grid h-8 w-8 place-items-center rounded-full bg-white text-brand"><Trash2 size={15} /></button>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}

/* ═════════ To'lovlar (rahbar) ═════════ */
type Pay = { id?: string; child_id: string; month: string; amount: number; paid: boolean };
const thisMonth = () => today().slice(0, 7);
export function PaymentsAdmin({ s }: { s: Scope }) {
  const [month, setMonth] = useState(thisMonth());
  const [g, setG] = useState('');
  const [rows, setRows] = useState<Record<string, Pay> | null>(null);
  const [def, setDef] = useState('500000');
  const kids = s.kids.filter((k) => !g || k.group_id === g);
  const load = useCallback(async () => {
    setRows(null);
    const { data, error } = await db().from('payments').select('*').eq('month', month);
    if (error) toast(errText(error));
    const r: Record<string, Pay> = {}; for (const p of (data ?? []) as Pay[]) r[p.child_id] = { ...p, amount: Number(p.amount) };
    setRows(r);
  }, [month]);
  useEffect(() => { load(); }, [load]);
  if (!s.kids.length) return <NoKids />;
  const save = async (list: Pay[]) => {
    const { error } = await db().from('payments').upsert(list.map(({ child_id, month: m, amount, paid }) => ({ child_id, month: m, amount, paid })), { onConflict: 'child_id,month' });
    if (error) { toast(errText(error)); return false; }
    setRows((r) => { const n = { ...r }; for (const p of list) n[p.child_id] = p; return n; }); return true;
  };
  const amountOf = (v: string) => Math.max(0, Math.round(Number(v.replace(/\s/g, '')) || 0));
  const fill = async () => {
    const a = amountOf(def); if (!a) return toast('Summani yozing');
    const list = kids.filter((k) => !rows?.[k.id]).map((k) => ({ child_id: k.id, month, amount: a, paid: false }));
    if (!list.length) return toast('Bu oy uchun hammaga summa qo‘yilgan');
    if (await save(list)) toast(`${list.length} ta bolaga summa qo‘yildi`);
  };
  const fillAll = async () => {
    const a = amountOf(def); if (!a) return toast('Summani yozing');
    if (!confirm(`${kids.length} ta bolaning shu oydagi summasi ${som(a)} so‘m qilinsinmi? To‘langan belgisi o‘zgarmaydi.`)) return;
    const list = kids.map((k) => ({ child_id: k.id, month, amount: a, paid: rows?.[k.id]?.paid ?? false }));
    if (await save(list)) toast(`${list.length} ta bolaga ${som(a)} so‘m qo‘yildi`);
  };
  const paidN = kids.filter((k) => rows?.[k.id]?.paid).length;
  return (
    <div className="flex flex-col gap-4">
      <Card className="!p-4">
        <div className="flex flex-wrap items-center gap-2">
          <input type="month" value={month} onChange={(e) => setMonth(e.target.value || thisMonth())} className={`${inputCls} !w-auto`} />
          <GroupPick s={s} value={g} onChange={setG} all="Barcha guruhlar" />
          <Pill tone="green">To‘lagan: {paidN} / {kids.length}</Pill>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <input inputMode="numeric" value={def} onChange={(e) => setDef(e.target.value)} placeholder="Oylik summa, so‘m" className={`${inputCls} !w-[200px]`} />
          <Btn small variant="soft" onClick={fill}>Summasi yo‘qlarga qo‘yish</Btn>
          <Btn small variant="ghost" onClick={fillAll}>Hammasiga shu summani qo‘yish</Btn>
        </div>
        <p className="mt-2 text-[12.5px] font-semibold text-mute">Ota-ona ilovasining «To‘lov» bo‘limida shu oy summasi va to‘langan-to‘lanmagani chiqadi.</p>
      </Card>
      {!rows ? <Spin /> : (
        <Card className="!p-3">
          <div className="flex flex-col gap-1">
            {kids.map((k) => { const p = rows[k.id]; return (
              <div key={k.id} className="flex flex-wrap items-center gap-2 rounded-[14px] p-2 hover:bg-bg">
                <span className="min-w-[180px] flex-1 truncate text-[14px] font-extrabold">{k.full_name}</span>
                <input key={`${month}-${p?.amount ?? ''}`} inputMode="numeric" defaultValue={p?.amount ? String(p.amount) : ''} placeholder="summa"
                  onBlur={(e) => { const a = amountOf(e.target.value); if (a !== (p?.amount ?? 0)) save([{ child_id: k.id, month, amount: a, paid: p?.paid ?? false }]); }}
                  className="h-9 w-[130px] rounded-[12px] bg-bg px-3 text-right text-[13.5px] font-bold outline-none" />
                <Btn small variant={p?.paid ? 'primary' : 'ghost'} onClick={() => save([{ child_id: k.id, month, amount: p?.amount ?? 0, paid: !p?.paid }])}>{p?.paid ? <><Check size={15} />To‘landi</> : 'To‘lanmagan'}</Btn>
              </div>
            ); })}
          </div>
        </Card>
      )}
    </div>
  );
}

/* ═════════ Menyu ═════════ */
export function MenuAdmin() {
  const [day, setDay] = useState(today());
  const [m, setM] = useState<Record<string, string> | null>(null);
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    let off = false; setM(null);
    db().from('menu').select('meals').eq('day', day).maybeSingle().then(({ data }) => { if (!off) setM((data?.meals as Record<string, string>) ?? {}); });
    return () => { off = true; };
  }, [day]);
  const save = async () => {
    setBusy(true);
    const meals = Object.fromEntries(MEALS.map((k) => [k, (m?.[k] ?? '').trim()]));
    const { error } = await db().from('menu').upsert({ day, meals }, { onConflict: 'day' });
    setBusy(false);
    toast(error ? errText(error) : 'Menyu saqlandi');
  };
  return (
    <Card>
      <H2 right={<input type="date" value={day} onChange={(e) => setDay(e.target.value || today())} className={`${inputCls} !w-auto`} />}>Kunlik menyu</H2>
      {!m ? <Spin /> : (
        <div className="flex flex-col gap-3">
          {MEALS.map((k) => <Field key={k} label={k}><input value={m[k] ?? ''} onChange={(e) => setM({ ...m, [k]: e.target.value })} className={inputCls} maxLength={120} placeholder="Taom nomi" /></Field>)}
          <p className="text-[12.5px] font-semibold text-mute">Bo‘sh qoldirilgan kunlarda ota-onalar ilovasida odatiy ikki haftalik menyu chiqadi.</p>
          <div><Btn onClick={save} disabled={busy}>{busy ? 'Saqlanmoqda…' : 'Saqlash'}</Btn></div>
        </div>
      )}
    </Card>
  );
}

/* ═════════ Shikoyat va takliflar (faqat rahbar) ═════════ */
type Fb = { id: string; kind: string; body: string; seen: boolean; created_at: string; child_id: string | null; parent_id: string | null };
export function FeedbackAdmin({ s }: { s: Scope }) {
  const [rows, setRows] = useState<Fb[] | null>(null);
  const [tab, setTab] = useState<string>('');
  const load = useCallback(async () => {
    const { data, error } = await db().from('feedback').select('*').order('created_at', { ascending: false }).limit(300);
    if (error) toast(errText(error)); else setRows(data as Fb[]);
  }, []);
  useEffect(() => { load(); }, [load]);
  if (s.me.role !== 'rahbar') return <Card><p className="py-6 text-center text-[14px] font-bold text-mute">Bu bo‘limni faqat rahbar ko‘radi.</p></Card>;
  if (!rows) return <Spin />;
  const kid = (id: string | null) => s.kids.find((k) => k.id === id);
  const shown = rows.filter((r) => !tab || r.kind === tab);
  const mark = async (r: Fb) => {
    const { error } = await db().from('feedback').update({ seen: !r.seen }).eq('id', r.id);
    if (error) return toast(errText(error)); load();
  };
  const tone: Record<string, 'red' | 'green' | 'yellow'> = { Shikoyat: 'red', Rahmat: 'green', Taklif: 'yellow' };
  return (
    <div className="flex flex-col gap-3">
      <p className="text-[13.5px] font-bold text-mute">Ota-onalarning shikoyat, taklif va rahmatlarini faqat siz ko‘rasiz. Tarbiyachilarga bu bo‘lim ko‘rinmaydi.</p>
      <div className="flex flex-wrap gap-2">
        {['', 'Shikoyat', 'Taklif', 'Rahmat'].map((t) => <Btn key={t || 'all'} small variant={tab === t ? 'primary' : 'ghost'} onClick={() => setTab(t)}>{t || 'Hammasi'} ({rows.filter((r) => !t || r.kind === t).length})</Btn>)}
      </div>
      {!shown.length && <Card><p className="py-6 text-center text-[14px] font-bold text-mute">Hozircha yozilmagan.</p></Card>}
      {shown.map((r) => {
        const k = kid(r.child_id);
        return (
          <Card key={r.id} className={`!p-4 ${r.seen ? 'opacity-70' : ''}`}>
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2"><Pill tone={tone[r.kind] ?? 'yellow'}>{r.kind}</Pill><span className="text-[12.5px] font-bold text-mute">{when(r.created_at)}</span></div>
                <div className="mt-1 text-[13px] font-bold text-mute">{k?.parent?.full_name ?? 'Ota-ona'}{k ? ` · ${k.full_name}` : ''}{k?.parent?.phone ? ` · ${k.parent.phone}` : ''}</div>
                <p className="mt-1.5 whitespace-pre-wrap text-[14.5px] font-semibold">{r.body}</p>
              </div>
              <Btn small variant={r.seen ? 'ghost' : 'primary'} onClick={() => mark(r)}><Check size={15} />{r.seen ? 'O‘qilgan' : 'O‘qidim'}</Btn>
            </div>
          </Card>
        );
      })}
    </div>
  );
}

/** Yon menyudagi raqamlar: javob kutayotgan xabarlar, yangi iltimoslar, o'qilmagan shikoyatlar */
export function useAdminCounts(s: Scope) {
  const [c, setC] = useState<{ chat: number; requests: number; feedback: number }>({ chat: 0, requests: 0, feedback: 0 });
  const ids = useMemo(() => s.kids.map((k) => k.id), [s.kids]);
  const boss = s.me.role === 'rahbar';
  const load = useCallback(async () => {
    if (!ids.length) { setC({ chat: 0, requests: 0, feedback: 0 }); return; }
    const [m, r, f] = await Promise.all([
      db().from('messages').select('child_id, sender_id, created_at').in('child_id', ids).order('created_at', { ascending: false }).limit(800),
      db().from('requests').select('id', { count: 'exact', head: true }).in('child_id', ids).eq('status', 'pending'),
      boss ? db().from('feedback').select('id', { count: 'exact', head: true }).eq('seen', false) : Promise.resolve({ count: 0 })
    ]);
    const last = new Map<string, string | null>();
    for (const x of (m.data ?? []) as { child_id: string; sender_id: string | null }[]) if (!last.has(x.child_id)) last.set(x.child_id, x.sender_id);
    const chat = s.kids.filter((k) => k.parent && last.get(k.id) === k.parent.id).length;
    setC({ chat, requests: r.count ?? 0, feedback: (f as { count: number | null }).count ?? 0 });
  }, [ids, boss, s.kids]);
  useEffect(() => { load(); const t = setInterval(() => { if (document.visibilityState === 'visible') load(); }, 20000); return () => clearInterval(t); }, [load]);
  return c;
}
