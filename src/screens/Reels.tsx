'use client';
import { motion } from 'framer-motion';
import { Heart, Play, ShieldCheck } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { ASSET_BASE } from '@/lib/asset';
import { LIVE, sb } from '@/lib/supa';
import { setState, useStore } from '@/lib/store';

/* Reels: faqat tanlangan rasmiy bolalar kanallari va vazirlik multfilmlari.
   Ro'yxat har kuni ertalab yangilanadi (scripts/fetch-reels.mjs), tartib ham har kuni almashadi. */

type Video = { id: string; title: string; channel: string; lang: string; short: boolean; pinned?: boolean; published?: string };
type Lang = 'all' | 'uz' | 'ru' | 'en';
const LANGS: { key: Lang; label: string }[] = [
  { key: 'all', label: 'Hammasi' }, { key: 'uz', label: 'O‘zbekcha' }, { key: 'ru', label: 'Ruscha' }, { key: 'en', label: 'Inglizcha' }
];

const today = () => new Date().toISOString().slice(0, 10);
function seeded(seed: string) {
  let h = 2166136261;
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => { h = Math.imul(h ^ (h >>> 15), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); return ((h ^= h >>> 16) >>> 0) / 4294967296; };
}
function dailyOrder(list: Video[]) {
  const r = seeded(today());
  const fresh = (v: Video) => (v.published && Date.now() - Date.parse(v.published) < 3 * 864e5 ? 1 : 0);
  return list.map((v) => ({ v, k: r() - fresh(v) })).sort((a, b) => a.k - b.k).map((x) => x.v);
}

export function Reels() {
  const likes = useStore((s) => s.likes);
  const [all, setAll] = useState<Video[] | null>(null);
  const [lang, setLang] = useState<Lang>('all');
  const [active, setActive] = useState(0);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let off = false;
    (async () => {
      let vids: Video[] = [];
      // Videolar ro'yxati har kuni GitHub'da yangilanadi; boshqa manzildagi sayt ham o'sha ro'yxatni oladi
      const sources = [process.env.NEXT_PUBLIC_REELS_URL, `${ASSET_BASE}reels.json`].filter(Boolean) as string[];
      for (const src of sources) {
        try {
          const r = await fetch(`${src}?d=${today()}`);
          if (!r.ok) continue;
          vids = (await r.json()).videos ?? [];
          if (vids.length) break;
        } catch { /* tarmoq yo'q, keyingisini sinaymiz */ }
      }
      if (LIVE) try {
        // Xodimlar yashirgan videolar darhol chiqmaydi, qo'shganlari darhol chiqadi.
        // Baza javob bermasa, videolar baribir ko'rinadi (8 soniyadan keyin kutmaymiz)
        const q = sb('parent').from('reels_videos').select('video_id,title,channel,lang,kind').abortSignal(AbortSignal.timeout(8000));
        const { data } = await q;
        if (data) {
          const hide = new Set(data.filter((d) => d.kind === 'hide').map((d) => d.video_id));
          const have = new Set(vids.map((v) => v.id));
          vids = vids.filter((v) => !hide.has(v.id));
          for (const d of data) if (d.kind === 'pin' && !have.has(d.video_id)) vids.push({ id: d.video_id, title: d.title || 'Video', channel: d.channel || 'Ideal Bolajon', lang: d.lang || 'uz', short: false, pinned: true });
        }
      } catch { /* baza ochilmadi: umumiy ro'yxat yetarli */ }
      if (!off) setAll(dailyOrder(vids));
    })();
    return () => { off = true; };
  }, []);

  // Faqat ro'yxatda bor tillar tugmasi chiqadi; bitta til bo'lsa tugmalar umuman chiqmaydi
  const shownLangs = useMemo(() => {
    const have = new Set((all ?? []).map((v) => v.lang));
    return have.size > 1 ? LANGS.filter((l) => l.key === 'all' || have.has(l.key)) : [];
  }, [all]);
  const list = useMemo(() => (all ?? []).filter((v) => lang === 'all' || v.lang === lang), [all, lang]);

  useEffect(() => {
    const root = box.current; if (!root) return;
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting && e.intersectionRatio > 0.6) setActive(Number((e.target as HTMLElement).dataset.i)); }), { root, threshold: [0.6] });
    root.querySelectorAll('[data-i]').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [list]);

  const pickLang = (l: Lang) => { setLang(l); setActive(0); box.current?.scrollTo({ top: 0 }); };

  return (
    <div className="absolute inset-0 z-10 bg-black">
      <div className="pointer-events-none absolute inset-x-0 top-0 z-20 px-4 pt-[max(14px,env(safe-area-inset-top))]">
        <div className="flex items-center justify-between text-white">
          <span className="text-[22px] font-extrabold drop-shadow">Reels</span>
          <span className="flex items-center gap-1 rounded-full bg-black/35 px-3 py-1 text-[12px] font-bold backdrop-blur"><ShieldCheck size={14} />Faqat bolalar uchun</span>
        </div>
        <div className="pointer-events-auto no-scrollbar mt-2 flex gap-2 overflow-x-auto">
          {shownLangs.map((l) => (
            <button key={l.key} onClick={() => pickLang(l.key)} className={`shrink-0 rounded-full px-3.5 py-1.5 text-[13px] font-extrabold backdrop-blur ${lang === l.key ? 'bg-white text-ink' : 'bg-black/35 text-white'}`}>{l.label}</button>
          ))}
        </div>
      </div>

      {all === null ? (
        <div className="grid h-full place-items-center text-[15px] font-bold text-white/70">Videolar yuklanmoqda…</div>
      ) : list.length === 0 ? (
        <div className="grid h-full place-items-center px-8 text-center text-[15px] font-bold text-white/70">Bu tilda hozircha video yo‘q. Boshqa tilni tanlang.</div>
      ) : (
        <div ref={box} className="no-scrollbar h-full snap-y snap-mandatory overflow-y-auto">
          {list.map((v, i) => {
            const liked = likes.includes(v.id);
            const on = i === active;
            return (
              <section key={v.id} data-i={i} className="relative flex h-full w-full snap-start snap-always items-center justify-center overflow-hidden">
                <img src={`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`} alt="" className="absolute inset-0 h-full w-full scale-110 object-cover opacity-40 blur-xl" />
                <div className={`relative z-10 w-full ${v.short ? 'h-full' : 'aspect-video'}`}>
                  {on ? (
                    <iframe title={v.title} className="h-full w-full" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen
                      src={`https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&playsinline=1&rel=0&modestbranding=1&iv_load_policy=3`} />
                  ) : (
                    <button onClick={() => setActive(i)} className="relative h-full w-full" aria-label="Ko‘rish">
                      <img src={`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`} alt="" loading="lazy" className="h-full w-full object-cover" />
                      <span className="absolute inset-0 grid place-items-center"><span className="grid h-16 w-16 place-items-center rounded-full bg-white/85"><Play size={30} className="ml-1 text-brand" fill="currentColor" /></span></span>
                    </button>
                  )}
                </div>
                <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-black/75 to-transparent px-4 pb-[104px] pt-16 text-white">
                  <div className="flex items-end gap-3">
                    <div className="flex-1">
                      <div className="text-[13px] font-bold opacity-85">{v.channel}{v.pinned ? ' · tavsiya' : ''}</div>
                      <div className="mt-1 line-clamp-2 text-[16px] font-extrabold leading-snug">{v.title}</div>
                    </div>
                    <motion.button whileTap={{ scale: 0.8 }} aria-label="Yoqdi" className="pointer-events-auto flex flex-col items-center"
                      onClick={() => setState((s) => ({ ...s, likes: liked ? s.likes.filter((x) => x !== v.id) : [...s.likes, v.id] }))}>
                      <motion.span animate={liked ? { scale: [1, 1.35, 1] } : {}} className="grid h-12 w-12 place-items-center rounded-full bg-black/30 backdrop-blur">
                        <Heart size={26} fill={liked ? '#E8174A' : 'none'} color={liked ? '#E8174A' : '#fff'} />
                      </motion.span>
                    </motion.button>
                  </div>
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
