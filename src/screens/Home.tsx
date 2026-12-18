'use client';
import { motion } from 'framer-motion';
import {
  Bell, MessageCircle, MapPin, Star, Plus, HandHeart, BookOpenCheck, CalendarDays,
  Soup, ListChecks, AlarmClock, Images, HeartPulse, Megaphone, Gamepad2
} from 'lucide-react';
import { Emoji3D } from '@/components/Emoji3D';
import { Chip, IconBadge, Progress, RoundButton, Tile, item, list, tap } from '@/components/ui';
import { child, counters, health, homeStudy, homeTiles as t } from '@/lib/demo';
import { loadHealth, loadPayments, loadPhotos, loadPosts, monthLabel, som, useLiveQuery, useUnread } from '@/lib/liveApi';
import { useHabitsToday } from '@/screens/Habits';
import { subjects } from '@/lib/subjects';
import { nowInPlan } from '@/screens/Lessons';
import { GAMES } from '@/screens/Games';


const albumThumbs = [
  { bg: 'linear-gradient(135deg,#FFD6E5,#FFB3CC)', art: 'palette' },
  { bg: 'linear-gradient(135deg,#D9F2FF,#B9E1FF)', art: 'ball' },
  { bg: 'linear-gradient(135deg,#FFF0C2,#FFDC85)', art: 'teddy' }
];

export function Home({ open }: { open: (t: string) => void }) {
  const habits = useHabitsToday();
  const last = health.measures[health.measures.length - 1];
  const lq = useLiveQuery(async () => {
    const [pay, h, posts, photos] = await Promise.all([loadPayments(), loadHealth(), loadPosts(), loadPhotos()]);
    return { due: pay.find((p) => !p.paid && p.amount > 0), anyPay: pay.length > 0, h: h.filter((x) => x.height != null || x.weight != null).pop(), post: posts[0], photos: photos.length };
  });
  const L = lq.live ? lq.data : null;
  const un = useUnread();
  return (
    <div className="relative pb-32">
      {/* Gradient + bulut fon */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[330px] overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(165deg,#F9C9E4_0%,#F3D0EE_45%,#E9D9FB_100%)]" />
        <div className="absolute -left-16 top-24 h-48 w-48 rounded-full bg-white/50 blur-3xl" />
        <div className="absolute -right-10 -top-10 h-56 w-56 rounded-full bg-[#FFDDF0]/80 blur-3xl" />
        <div className="absolute right-6 top-40 h-32 w-56 rounded-full bg-white/40 blur-2xl" />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-b from-transparent to-bg" />
      </div>

      <motion.div variants={list} initial="hidden" animate="show" className="relative px-4 pt-[max(18px,env(safe-area-inset-top))]">
        {/* Header */}
        <motion.header variants={item} className="flex items-start gap-3 pt-2">
          <div className="relative grid h-[62px] w-[62px] shrink-0 place-items-center rounded-full bg-gradient-to-br from-white to-[#FFE6F1] shadow-soft ring-[3px] ring-white">
            <Emoji3D name={child.avatar} size={50} />
          </div>
          <div className="flex-1 pt-0.5">
            <h1 className="text-[20px] font-extrabold leading-tight tracking-[-0.01em]">{child.fullName}</h1>
            <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1">
              <Chip icon={<Star size={13} className="text-brand" fill="currentColor" strokeWidth={0} />}>
                {child.group} {child.age}
              </Chip>
              <span className="inline-flex items-center gap-1 text-[12.5px] font-bold text-ink/55">
                <MapPin size={13} strokeWidth={2.4} />{child.branch}
              </span>
            </div>
          </div>
          <div className="flex shrink-0 gap-2">
            <RoundButton icon={Bell} badge={un.live ? un.notes : counters.notifications} label="Bildirishnomalar" onClick={() => open('notifications')} />
            <RoundButton icon={MessageCircle} badge={un.live ? un.chat : counters.chat} label="Chat" onClick={() => open('chat')} />
          </div>
        </motion.header>

        {/* Kun uchun iltimos */}
        <motion.button variants={item} whileTap={tap} onClick={() => open('request')}
          className="mt-5 flex w-full items-center gap-3 rounded-[22px] bg-tint-lavender/95 p-2.5 pr-3 text-left shadow-soft">
          <IconBadge icon={HandHeart} color="purple" />
          <span className="flex-1 text-[15px] font-extrabold">Kun uchun iltimos qoldiring</span>
          <span className="grid h-8 w-8 place-items-center rounded-full bg-white text-solid-purple shadow-soft">
            <Plus size={19} strokeWidth={2.8} />
          </span>
        </motion.button>

        {/* Uyda o'qiymiz */}
        <motion.button variants={item} whileTap={tap} onClick={() => open('study')}
          className="relative mt-3.5 w-full overflow-hidden rounded-[28px] bg-[linear-gradient(135deg,#FFE7D6_0%,#FFF3D2_100%)] p-4 text-left shadow-soft">
          <span className="absolute -right-6 -top-8 h-32 w-32 rounded-full bg-white/40 blur-2xl" />
          <span className="relative flex items-center gap-2.5">
            <IconBadge icon={BookOpenCheck} color="orange" />
            <span className="text-[18px] font-extrabold">{homeStudy.title}</span>
          </span>
          <span className="relative mt-3 block max-w-[64%] text-[13.5px] font-semibold leading-snug text-ink/70">
            <span className="font-extrabold text-ink">Bugun:</span> {homeStudy.today} «{homeStudy.topic}»
          </span>
          <span className="relative mt-3.5 block max-w-[58%]">
            <Progress value={homeStudy.done} total={homeStudy.total} color="#FF8A1F" />
            <span className="mt-1.5 block text-[12.5px] font-extrabold text-solid-orange">{homeStudy.done}/{homeStudy.total} bajarildi</span>
          </span>
          <Emoji3D name="book" size={118} className="absolute -bottom-3 right-1 rotate-[-8deg]" />
        </motion.button>

        {/* Bog'cha mashg'ulotlari */}
        <motion.div variants={item} className="mt-3.5 rounded-[28px] bg-white p-4 shadow-soft">
          <button onClick={() => open('lessons')} className="flex w-full items-center justify-between text-left">
            <span><span className="block text-[18px] font-extrabold">Mashg‘ulotlar</span><span className="block text-[13px] font-bold text-mute">Shu haftaning mavzulari va uy mashqlari</span></span>
            <span className="rounded-full bg-brand-soft px-3 py-1.5 text-[13px] font-extrabold text-brand">Hammasi</span>
          </button>
          <div className="no-scrollbar -mx-4 mt-3 flex gap-2.5 overflow-x-auto px-4 pb-1">
            {subjects.map((s) => (
              <motion.button key={s.id} whileTap={tap} onClick={() => open(`lessons/${s.id}`)} className="flex w-[92px] shrink-0 flex-col items-center rounded-[22px] p-2.5" style={{ background: s.tint }}>
                <Emoji3D name={s.art} size={50} />
                <span className="mt-1 text-center text-[12.5px] font-extrabold leading-tight">{s.short}</span>
                <span className="mt-0.5 line-clamp-2 text-center text-[10.5px] font-bold leading-tight text-ink/55">{s.plan[nowInPlan().idx].topic}</span>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* 2 ustunli to'r */}
        <div className="mt-3.5 grid grid-cols-2 gap-3">
          <Tile tone="pink" icon={CalendarDays} iconColor="red" title="Bugun" art="calendar" onClick={() => open('today')}>
            Mashg&apos;ulotlar: <b className="text-ink">{t.today.lessons}</b>
          </Tile>
          <Tile tone="lavender" icon={Soup} iconColor="purple" title="Ovqatlanish" art="bowl" onClick={() => open('food')}>
            <span className="line-clamp-2">{t.food.meal}</span>
          </Tile>
          <Tile tone="mint" icon={ListChecks} iconColor="green" title="Odatlar" art="clipboard" onClick={() => open('habits')}>
            <b className="text-[22px] font-extrabold leading-none text-solid-green">{habits.done.length}/{habits.total}</b>
          </Tile>
          <Tile tone="pink" icon={AlarmClock} iconColor="red" title="To'lov" art="alarm" onClick={() => open('payment')}>
            {lq.live ? (L?.due ? <>{monthLabel(L.due.month)}: <b className="text-ink">{som(L.due.amount)}</b></> : L?.anyPay ? 'Hammasi to‘langan' : 'Ma’lumot yo‘q') : (<>
            {t.payment.due} gacha
            <span className="mt-1.5 inline-flex rounded-full bg-brand px-2 py-0.5 text-[11.5px] font-extrabold text-white">
              {t.payment.daysLeft} kun qoldi
            </span></>)}
          </Tile>
          <Tile tone="peach" icon={Images} iconColor="orange" title="Albom" art="camera" artSize={64} onClick={() => open('album')}>
            Rasmlar: <b className="text-ink">{lq.live ? (L?.photos ?? 0) : t.album.photos}</b>
            <span className="mt-2 flex -space-x-2">
              {albumThumbs.map((p, i) => (
                <span key={i} className="grid h-9 w-9 place-items-center rounded-[11px] ring-2 ring-white" style={{ background: p.bg, transform: `rotate(${(i - 1) * 6}deg)` }}>
                  <Emoji3D name={p.art} size={22} />
                </span>
              ))}
            </span>
          </Tile>
          <Tile tone="sky" icon={HeartPulse} iconColor="blue" title="Salomatlik" art="heart" onClick={() => open('health')}>
            {lq.live ? (L?.h ? [L.h.height != null && `Bo‘yi ${L.h.height} sm`, L.h.weight != null && `vazni ${String(L.h.weight).replace('.', ',')} kg`].filter(Boolean).join(', ') : 'O‘lchovlar hali yo‘q')
              : <>Bo&apos;yi {last.height} sm, vazni {String(last.weight).replace('.', ',')} kg</>}
          </Tile>
          <Tile tone="lavender" icon={Megaphone} iconColor="purple" title="Tadbirlar va e'lonlar" art="megaphone" onClick={() => open('events')}>
            {lq.live ? (L?.post ? L.post.title : 'Hozircha e’lon yo‘q') : <>{t.event.title}, {t.event.when}</>}
          </Tile>
          <Tile tone="yellow" icon={Gamepad2} iconColor="yellow" title="O'yinlar" art="puzzle" onClick={() => open('games')}>
            <b className="text-ink">{GAMES.length}</b> ta o&apos;yin
          </Tile>
        </div>
      </motion.div>
    </div>
  );
}
