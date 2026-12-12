'use client';
import { motion } from 'framer-motion';
import { Heart, MessageCircle, Send, Volume2 } from 'lucide-react';
import { Emoji3D } from '@/components/Emoji3D';
import { reels } from '@/lib/content';
import { setState, useStore } from '@/lib/store';

export function Reels() {
  const likes = useStore((s) => s.likes);
  return (
    <div className="no-scrollbar absolute inset-0 z-10 snap-y snap-mandatory overflow-y-auto bg-black">
      {reels.map((r, i) => {
        const liked = likes.includes(r.id);
        return (
          <section key={r.id} className="relative h-full w-full snap-start snap-always overflow-hidden" style={{ background: `linear-gradient(160deg, ${r.bg[0]}, ${r.bg[1]})` }}>
            {/* Jonli sahna o'rniga harakatlanuvchi illyustratsiya */}
            {r.art.map((a, k) => (
              <motion.div key={a} className="absolute" style={{ left: `${[12, 52, 30][k]}%`, top: `${[16, 30, 52][k]}%` }}
                animate={{ y: [0, -22, 0], rotate: [0, k % 2 ? 8 : -8, 0] }} transition={{ repeat: Infinity, duration: 3 + k, ease: 'easeInOut', delay: k * 0.4 }}>
                <Emoji3D name={a} size={[120, 150, 110][k]} />
              </motion.div>
            ))}
            <div className="absolute inset-x-0 top-0 flex items-center justify-between px-5 pt-[max(18px,env(safe-area-inset-top))] text-white">
              <span className="text-[22px] font-extrabold drop-shadow">Reels</span>
              <span className="rounded-full bg-black/20 px-3 py-1 text-[12.5px] font-bold backdrop-blur">{i + 1}/{reels.length}</span>
            </div>
            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/55 to-transparent" />
            <div className="absolute bottom-[112px] left-4 right-20 text-white">
              <div className="flex items-center gap-2"><span className="grid h-9 w-9 place-items-center rounded-full bg-white/90"><Emoji3D name="teacher" size={28} /></span>
                <span className="text-[15px] font-extrabold">{r.by}</span><span className="text-[13px] font-bold opacity-80">· {r.group}</span></div>
              <div className="mt-2 text-[17px] font-extrabold leading-snug">{r.title}</div>
              <div className="mt-1.5 flex items-center gap-1.5 text-[12.5px] font-bold opacity-80"><Volume2 size={14} />Ideal Bolajon · original ovoz</div>
            </div>
            <div className="absolute bottom-[120px] right-3 flex flex-col items-center gap-5 text-white">
              <motion.button whileTap={{ scale: 0.8 }} aria-label="Yoqdi" onClick={() => setState((s) => ({ ...s, likes: liked ? s.likes.filter((x) => x !== r.id) : [...s.likes, r.id] }))} className="flex flex-col items-center">
                <motion.span animate={liked ? { scale: [1, 1.35, 1] } : {}} className="grid h-12 w-12 place-items-center rounded-full bg-black/25 backdrop-blur">
                  <Heart size={26} fill={liked ? '#E8174A' : 'none'} color={liked ? '#E8174A' : '#fff'} />
                </motion.span>
                <span className="mt-1 text-[12.5px] font-extrabold">{r.likes + (liked ? 1 : 0)}</span>
              </motion.button>
              <div className="flex flex-col items-center"><span className="grid h-12 w-12 place-items-center rounded-full bg-black/25 backdrop-blur"><MessageCircle size={24} /></span><span className="mt-1 text-[12.5px] font-extrabold">{r.comments}</span></div>
              <div className="flex flex-col items-center"><span className="grid h-12 w-12 place-items-center rounded-full bg-black/25 backdrop-blur"><Send size={22} /></span><span className="mt-1 text-[12.5px] font-extrabold">Ulashish</span></div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
