'use client';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Play, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Item, Overlay, Screen } from '@/components/screen';
import { Emoji3D } from '@/components/Emoji3D';
import { item, tap } from '@/components/ui';
import { folders as demoFolders, type Folder, type Media } from '@/lib/demo';
import { useStore } from '@/lib/store';
import { dayLong } from '@/lib/dates';
import { Empty } from '@/components/screen';
import { loadPhotos, OY, useLiveQuery } from '@/lib/liveApi';

/** Surat o'rnidagi illyustratsiya (haqiqiy rasmlar admin paneldan yuklanadi) */
function Thumb({ m, big }: { m: Media; big?: boolean }) {
  if (m.src) return <img src={m.src} alt={m.caption} className="h-full w-full object-cover" draggable={false} />;
  return (
    <span className="relative grid h-full w-full place-items-center overflow-hidden" style={{ background: m.bg }}>
      <span className="absolute -left-4 -top-6 h-20 w-20 rounded-full bg-white/30 blur-xl" />
      <Emoji3D name={m.art} size={big ? 180 : 54} />
      {m.video && (
        <span className="absolute bottom-1.5 right-1.5 flex items-center gap-0.5 rounded-full bg-black/45 px-1.5 py-0.5 text-[10.5px] font-extrabold text-white backdrop-blur">
          <Play size={9} fill="currentColor" />{m.video}
        </span>
      )}
    </span>
  );
}

/** Admin paneldan yuklangan suratlar "Yangi" papkasi bo'lib eng tepada chiqadi */
const NONE: never[] = [];
/** Haqiqiy saytda: bazadagi rasmlar oy bo'yicha papkalarga, kun bo'yicha guruhlarga bo'linadi */
function liveFolders(photos: { id: string; url: string; caption: string; at: string }[]): Folder[] {
  const byMonth = new Map<string, typeof photos>();
  for (const p of photos) { const k = p.at.slice(0, 7); byMonth.set(k, [...(byMonth.get(k) ?? []), p]); }
  return [...byMonth].map(([k, list]) => {
    const days = new Map<string, Media[]>();
    for (const p of list) { const d = new Date(p.at).toDateString(); days.set(d, [...(days.get(d) ?? []), { id: p.id, art: 'photo', bg: '#EEE6FD', caption: p.caption || 'Bog‘chadan rasm', src: p.url }]); }
    const [y, m] = k.split('-').map(Number);
    return { id: k, title: `${OY[m - 1]} ${y}`, count: list.length, days: [...days].map(([d, items]) => ({ date: new Date(d), items })) };
  });
}
function useFolders(): { folders: Folder[]; live: boolean; ready: boolean } {
  const lq = useLiveQuery(loadPhotos);
  const demo = useDemoFolders();
  if (lq.live) return { folders: liveFolders(lq.data ?? []), live: true, ready: lq.data !== null };
  return { folders: demo, live: false, ready: true };
}
function useDemoFolders(): Folder[] {
  const ups = useStore((s) => s.uploads ?? NONE);
  if (!ups.length) return demoFolders;
  const items: Media[] = ups.map((u) => ({ id: u.id, art: 'photo', bg: '#EEE6FD', caption: u.caption || 'Yangi surat', src: u.src }));
  return [{ id: 'new', title: 'Yangi yuklangan', count: ups.length, days: [{ date: new Date(ups[0].created), items }] }, ...demoFolders];
}

export function AlbumFolders({ onBack, go }: { onBack: () => void; go: (p: string) => void }) {
  const { folders, live, ready } = useFolders();
  return (
    <Screen title="Albom" onBack={onBack}>
      {live && ready && !folders.length && <Empty art="camera" title="Hozircha rasm yo'q" text="Tarbiyachi guruhdan rasm yuklasa, shu yerda chiqadi." />}
      <div className="grid grid-cols-2 gap-3">
        {folders.map((f) => {
          const cover = f.days[0].items;
          return (
            <motion.button key={f.id} variants={item} whileTap={tap} onClick={() => go(`album/${f.id}`)} className="text-left">
              <span className="grid aspect-square grid-cols-2 grid-rows-2 gap-0.5 overflow-hidden rounded-[24px] shadow-soft">
                <span className="row-span-2"><Thumb m={cover[0]} /></span>
                <span><Thumb m={cover[1] ?? cover[0]} /></span>
                <span><Thumb m={cover[2] ?? cover[0]} /></span>
              </span>
              <span className="mt-2 block px-1 text-[15px] font-extrabold">{f.title}</span>
              <span className="block px-1 text-[12.5px] font-bold text-mute">{f.count} ta rasm</span>
            </motion.button>
          );
        })}
      </div>
      {!live && <Item className="mt-4 px-1 text-[12px] font-semibold text-mute">Namuna: suratlar o&apos;rnida illyustratsiyalar, haqiqiylari admin paneldan yuklanadi.</Item>}
    </Screen>
  );
}

export function AlbumFolder({ id, onBack }: { id: string; onBack: () => void }) {
  const { folders } = useFolders();
  const f = folders.find((x) => x.id === id) ?? folders[0];
  const [open, setOpen] = useState<number | null>(null);
  if (!f) return <Screen title="Albom" onBack={onBack}><Empty art="camera" title="Rasmlar yuklanmoqda…" /></Screen>;
  const flat = f.days.flatMap((d) => d.items);
  return (
    <Screen title={f.title} onBack={onBack}>
      {f.days.map((d) => (
        <Item key={d.date.toISOString()} className="mb-4">
          <div className="mb-2 px-1 text-[14.5px] font-extrabold first-letter:uppercase">{dayLong(d.date)}</div>
          <div className="grid grid-cols-3 gap-1.5">
            {d.items.map((m) => (
              <motion.button key={m.id} whileTap={{ scale: 0.95 }} onClick={() => setOpen(flat.indexOf(m))}
                className="aspect-square overflow-hidden rounded-[16px]"><Thumb m={m} /></motion.button>
            ))}
          </div>
        </Item>
      ))}
      <Viewer items={flat} index={open} onClose={() => setOpen(null)} />
    </Screen>
  );
}

function Viewer({ items, index, onClose }: { items: Media[]; index: number | null; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const [cur, setCur] = useState(0);
  useEffect(() => {
    if (index == null) return;
    setCur(index);
    requestAnimationFrame(() => { const el = ref.current; if (el) el.scrollTo({ left: index * el.clientWidth }); });
  }, [index]);
  useEffect(() => {
    if (index == null) return;
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); };
    window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k);
  });
  const step = (n: number) => { const el = ref.current; if (el) el.scrollTo({ left: (cur + n) * el.clientWidth, behavior: 'smooth' }); };
  return (
    <Overlay><AnimatePresence>
      {index != null && (
        <motion.div className="pointer-events-auto absolute inset-0 z-[70] flex flex-col bg-[#1E1724]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="flex items-center justify-between px-4 pb-2 pt-[max(14px,env(safe-area-inset-top))] text-white">
            <span className="text-[14px] font-bold text-white/70">{cur + 1} / {items.length}</span>
            <button onClick={onClose} aria-label="Yopish" className="grid h-11 w-11 place-items-center rounded-full bg-white/15"><X size={22} /></button>
          </div>
          <div ref={ref} onScroll={(e) => { const el = e.currentTarget; setCur(Math.round(el.scrollLeft / el.clientWidth)); }}
            className="no-scrollbar flex flex-1 snap-x snap-mandatory overflow-x-auto">
            {items.map((m) => (
              <div key={m.id} className="flex w-full shrink-0 snap-center items-center justify-center px-3">
                <div className="aspect-[3/4] w-full overflow-hidden rounded-[28px]"><Thumb m={m} big /></div>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between gap-3 px-4 pb-[max(20px,env(safe-area-inset-bottom))] pt-3 text-white">
            <button onClick={() => step(-1)} aria-label="Oldingi" className="grid h-11 w-11 place-items-center rounded-full bg-white/15"><ChevronLeft /></button>
            <span className="flex-1 text-center text-[14.5px] font-bold">{items[cur]?.caption}</span>
            <button onClick={() => step(1)} aria-label="Keyingi" className="grid h-11 w-11 place-items-center rounded-full bg-white/15"><ChevronRight /></button>
          </div>
        </motion.div>
      )}
    </AnimatePresence></Overlay>
  );
}
