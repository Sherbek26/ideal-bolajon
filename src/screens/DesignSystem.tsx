'use client';
import { motion } from 'framer-motion';
import { ChevronLeft, Star, CalendarDays, Soup, ListChecks, AlarmClock, Images, HeartPulse, Megaphone, Gamepad2, BookOpenCheck, HandHeart } from 'lucide-react';
import { Emoji3D } from '@/components/Emoji3D';
import { Button, Chip, CountBadge, IconBadge, Progress, Tile, item, list } from '@/components/ui';

const base = [
  { name: 'Fon', hex: '#FBF5FA', dark: false },
  { name: 'Aksent', hex: '#E8174A', dark: true },
  { name: 'Matn', hex: '#2B2233', dark: true },
  { name: 'Ikkinchi matn', hex: '#9A8FA3', dark: true }
];
const tints = [
  { name: 'Pushti', hex: '#FCE4EE' }, { name: 'Lavanda', hex: '#EEE6FD' }, { name: 'Yalpiz', hex: '#E3F6EC' },
  { name: 'Shaftoli', hex: '#FFEFE2' }, { name: 'Och sariq', hex: '#FFF6DA' }, { name: 'Havo rang', hex: '#E5F1FF' }
];
const icons = [
  { i: CalendarDays, c: 'red' }, { i: HandHeart, c: 'purple' }, { i: ListChecks, c: 'green' },
  { i: BookOpenCheck, c: 'orange' }, { i: HeartPulse, c: 'blue' }, { i: Gamepad2, c: 'yellow' }
] as const;
const arts = ['calendar', 'bowl', 'alarm', 'clipboard', 'camera', 'heart', 'megaphone', 'puzzle', 'book', 'star', 'bell', 'teddy'];

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <motion.section variants={item} className="mt-6">
      <h2 className="mb-2.5 px-1 text-[17px] font-extrabold">{title}</h2>
      {children}
    </motion.section>
  );
}

export function DesignSystem({ onBack }: { onBack: () => void }) {
  return (
    <div className="pb-32">
      <div className="sticky top-0 z-20 flex items-center gap-2 bg-bg/80 px-3 pb-2 pt-[max(14px,env(safe-area-inset-top))] backdrop-blur-xl">
        <motion.button whileTap={{ scale: 0.9 }} onClick={onBack} aria-label="Orqaga"
          className="grid h-11 w-11 place-items-center rounded-full bg-white shadow-soft">
          <ChevronLeft size={24} strokeWidth={2.4} />
        </motion.button>
        <h1 className="text-[20px] font-extrabold">Dizayn tizimi</h1>
      </div>

      <motion.div variants={list} initial="hidden" animate="show" className="px-4">
        <Section title="Asosiy ranglar">
          <div className="grid grid-cols-4 gap-2">
            {base.map((c) => (
              <div key={c.hex} className="overflow-hidden rounded-[18px] bg-white shadow-soft">
                <div className="h-14" style={{ background: c.hex, boxShadow: c.hex === '#FBF5FA' ? 'inset 0 0 0 1px #F0E3EE' : undefined }} />
                <div className="p-2"><div className="text-[11.5px] font-extrabold leading-tight">{c.name}</div><div className="text-[10.5px] font-bold text-mute">{c.hex}</div></div>
              </div>
            ))}
          </div>
          <div className="mt-2 h-14 rounded-[18px] bg-[linear-gradient(165deg,#F9C9E4,#E9D9FB)] p-2.5 text-[11.5px] font-extrabold text-ink/70 shadow-soft">
            Header gradienti · #F9C9E4 → #E9D9FB
          </div>
        </Section>

        <Section title="Karta fonlari">
          <div className="grid grid-cols-3 gap-2">
            {tints.map((c) => (
              <div key={c.hex} className="rounded-[18px] p-3 shadow-soft" style={{ background: c.hex }}>
                <div className="text-[13px] font-extrabold">{c.name}</div>
                <div className="text-[11px] font-bold text-mute">{c.hex}</div>
              </div>
            ))}
          </div>
        </Section>

        <Section title="Shrift: Nunito">
          <div className="rounded-[24px] bg-white p-4 shadow-soft">
            <div className="text-[28px] font-extrabold leading-tight">Sarlavha 800</div>
            <div className="text-[20px] font-bold">Kichik sarlavha 700</div>
            <div className="mt-1 text-[16px] font-medium">Asosiy matn 500 — farzandingizning bog&apos;chadagi kuni.</div>
            <div className="text-[13px] font-semibold text-mute">Ikkinchi darajali matn · 13px</div>
          </div>
        </Section>

        <Section title="Kvadrat ikonkalar · radius 10px">
          <div className="flex flex-wrap gap-3 rounded-[24px] bg-white p-4 shadow-soft">
            {icons.map(({ i, c }) => <IconBadge key={c} icon={i} color={c} size={40} />)}
          </div>
        </Section>

        <Section title="3D illyustratsiyalar">
          <div className="grid grid-cols-4 gap-2 rounded-[24px] bg-white p-3 shadow-soft">
            {arts.map((a) => <div key={a} className="grid place-items-center py-1.5"><Emoji3D name={a} size={54} /></div>)}
          </div>
        </Section>

        <Section title="Tugmalar">
          <div className="flex flex-col gap-2.5 rounded-[24px] bg-white p-4 shadow-soft">
            <Button full>▶ Boshlash</Button>
            <div className="grid grid-cols-2 gap-2.5"><Button variant="soft">Bekor qilish</Button><Button variant="ghost">Batafsil</Button></div>
          </div>
        </Section>

        <Section title="Chip, badge, progress">
          <div className="flex flex-col gap-3 rounded-[24px] bg-[linear-gradient(165deg,#F9C9E4,#E9D9FB)] p-4 shadow-soft">
            <div className="flex flex-wrap items-center gap-2">
              <Chip icon={<Star size={13} className="text-brand" fill="currentColor" strokeWidth={0} />}>Quyoshcha guruhi</Chip>
              <span className="rounded-full bg-brand px-2 py-0.5 text-[11.5px] font-extrabold text-white">1 kun qoldi</span>
              <span className="rounded-full bg-white px-2 py-0.5 text-[11.5px] font-extrabold text-brand">• Hozir</span>
              <span className="relative h-9 w-9 rounded-full bg-white/80"><CountBadge n={3} /></span>
            </div>
            <Progress value={3} total={5} />
          </div>
        </Section>

        <Section title="Kartalar · radius 26px, yumshoq soya">
          <motion.div variants={list} className="grid grid-cols-2 gap-3">
            <Tile tone="pink" icon={CalendarDays} iconColor="red" title="Bugun" art="calendar">Mashg&apos;ulotlar: 15</Tile>
            <Tile tone="lavender" icon={Soup} iconColor="purple" title="Ovqatlanish" art="bowl">Sutli bo&apos;tqa</Tile>
            <Tile tone="mint" icon={ListChecks} iconColor="green" title="Odatlar" art="clipboard">0/1</Tile>
            <Tile tone="peach" icon={Images} iconColor="orange" title="Albom" art="camera">Rasmlar: 398</Tile>
            <Tile tone="yellow" icon={Gamepad2} iconColor="yellow" title="O'yinlar" art="puzzle">6 ta o&apos;yin</Tile>
            <Tile tone="sky" icon={HeartPulse} iconColor="blue" title="Salomatlik" art="heart">Bo&apos;yi, vazni</Tile>
            <Tile tone="lavender" icon={Megaphone} iconColor="purple" title="E'lonlar" art="megaphone">Olimpiada</Tile>
            <Tile tone="pink" icon={AlarmClock} iconColor="red" title="To'lov" art="alarm">Muddat</Tile>
          </motion.div>
          <p className="mt-3 px-1 text-[13px] font-semibold text-mute">Kartani bosib ko&apos;ring: biroz kichrayadi (scale .97). Sahifalar o&apos;ngdan suzib kiradi, ro&apos;yxatlar ketma-ket paydo bo&apos;ladi.</p>
        </Section>
      </motion.div>
    </div>
  );
}
