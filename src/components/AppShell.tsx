'use client';
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { BottomNav, type TabKey } from './BottomNav';
import { Home } from '@/screens/Home';
import { Placeholder } from '@/screens/Placeholder';
import { DesignSystem } from '@/screens/DesignSystem';
import { Today } from '@/screens/Today';
import { Menu } from '@/screens/Menu';
import { AlbumFolder, AlbumFolders } from '@/screens/Album';
import { Requests } from '@/screens/Requests';
import { Events } from '@/screens/Events';
import { Payment } from '@/screens/Payment';
import { Health } from '@/screens/Health';
import { Habits } from '@/screens/Habits';
import { ChildInfo, Feedback, GroupInfo, Profile, SettingsScreen, Teachers } from '@/screens/Profile';
import { Chat, Notifications } from '@/screens/Inbox';
import { Quiz, Study } from '@/screens/Study';
import { GamePlay, GamesList } from '@/screens/Games';
import { Library, Reader } from '@/screens/Library';
import { Reels } from '@/screens/Reels';
import { LessonDetail, LessonsList } from '@/screens/Lessons';
import { PracticeScreen } from '@/screens/Practice';
import { Assistant } from '@/screens/Assistant';
import { ParentLogin } from '@/screens/ParentLogin';
import { useStore } from '@/lib/store';
import { startLive, useLive } from '@/lib/live';
import { initTelegram, syncBackButton, whenTelegram } from '@/lib/tg';

const slide = {
  initial: { x: '100%' },
  animate: { x: 0, transition: { type: 'spring' as const, stiffness: 380, damping: 38 } },
  exit: { x: '100%', transition: { duration: 0.24, ease: [0.4, 0, 1, 1] as const } }
};

type Nav = { go: (p: string) => void; back: () => void };
function renderPage(key: string, { go, back }: Nav) {
  const [root, arg] = key.split('/');
  switch (root) {
    case 'dizayn': return <DesignSystem onBack={back} />;
    case 'today': return <Today onBack={back} />;
    case 'food': return <Menu onBack={back} />;
    case 'album': return arg ? <AlbumFolder id={arg} onBack={back} /> : <AlbumFolders onBack={back} go={go} />;
    case 'request': return <Requests onBack={back} />;
    case 'events': return <Events onBack={back} />;
    case 'payment': return <Payment onBack={back} />;
    case 'health': return <Health onBack={back} />;
    case 'habits': return <Habits onBack={back} />;
    case 'notifications': return <Notifications onBack={back} go={go} />;
    case 'chat': return <Chat onBack={back} />;
    case 'study': return arg === 'quiz' ? <Quiz onBack={back} /> : <Study onBack={back} go={go} />;
    case 'games': return arg ? <GamePlay id={arg} onBack={back} /> : <GamesList onBack={back} go={go} />;
    case 'book': return <Reader id={arg} onBack={back} />;
    case 'lessons': return arg ? <LessonDetail id={arg} onBack={back} go={go} /> : <LessonsList onBack={back} go={go} />;
    case 'practice': return <PracticeScreen kind={arg} onBack={back} />;
    case 'profile':
      if (arg === 'child') return <ChildInfo onBack={back} />;
      if (arg === 'group') return <GroupInfo onBack={back} />;
      if (arg === 'teachers') return <Teachers onBack={back} />;
      if (arg === 'settings') return <SettingsScreen onBack={back} />;
      if (arg === 'feedback') return <Feedback onBack={back} />;
      return <Placeholder page="profile" onBack={back} />;
    default: return <Placeholder page={root} onBack={back} />;
  }
}

/** Telefon kengligidagi ilova qobig'i: tablar + o'ngdan suzib kiradigan sahifalar to'plami */
export function AppShell() {
  const demoIn = useStore((s) => s.parentIn);
  const live = useLive();
  useEffect(() => { startLive(); initTelegram(); }, []);
  if (live.status === 'loading' && !demoIn) return <PhoneFrame><div className="grid h-full place-items-center"><span className="h-10 w-10 animate-spin rounded-full border-4 border-brand-soft border-t-brand" /></div></PhoneFrame>;
  if (!(demoIn || live.status === 'in')) return <PhoneFrame><div className="no-scrollbar h-full overflow-y-auto"><ParentLogin /></div></PhoneFrame>;
  return <SignedIn />;
}

function PhoneFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-[100dvh] w-full sm:py-6">
      <div id="phone" className="relative mx-auto h-[100dvh] w-full max-w-phone overflow-hidden bg-bg sm:h-[min(860px,calc(100dvh-48px))] sm:rounded-[44px] sm:shadow-[0_30px_80px_rgba(120,60,110,.25)] sm:ring-[10px] sm:ring-white">
        {children}
        <div id="phone-overlay" className="pointer-events-none absolute inset-0 z-[100]" />
      </div>
    </div>
  );
}

function SignedIn() {
  const [tab, setTab] = useState<TabKey>('home');
  const [stack, setStack] = useState<string[]>([]);

  useEffect(() => {
    const h = window.location.hash.replace('#', '');
    if (h === 'dizayn') setStack(['dizayn']);
  }, []);

  const go = (p: string) => setStack((s) => [...s, p]);
  const back = () => setStack((s) => s.slice(0, -1));
  const nav = { go, back };

  // Telegram ichida: tepadagi "orqaga" tugmasi ichki sahifani yopadi, boshqa tabda bo'lsa bosh sahifaga qaytaradi
  const [tgReady, setTgReady] = useState(false);
  useEffect(() => { whenTelegram(() => setTgReady(true)); }, []);
  useEffect(() => {
    if (!tgReady) return;
    const canBack = stack.length > 0 || tab !== 'home';
    return syncBackButton(canBack, () => { if (stack.length) back(); else setTab('home'); });
  }, [tgReady, stack.length, tab]);

  const tabView = tab === 'home' ? <Home open={go} /> : tab === 'profile' ? <Profile go={go} />
    : tab === 'library' ? <Library go={go} /> : tab === 'reels' ? <Reels /> : <Assistant />;

  return (
    <div className="min-h-[100dvh] w-full sm:py-6">
      <div id="phone" className="relative mx-auto h-[100dvh] w-full max-w-phone overflow-hidden bg-bg sm:h-[min(860px,calc(100dvh-48px))] sm:rounded-[44px] sm:shadow-[0_30px_80px_rgba(120,60,110,.25)] sm:ring-[10px] sm:ring-white">
        <div className="no-scrollbar h-full overflow-y-auto overscroll-contain">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={tab} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}>
              {tabView}
            </motion.div>
          </AnimatePresence>
        </div>
        <BottomNav active={tab} onChange={(t) => { setTab(t); setStack([]); }} />

        <AnimatePresence initial={false}>
          {stack.map((p, i) => (
            <motion.div key={`${i}:${p}`} {...slide} style={{ zIndex: 40 + i }}
              className="no-scrollbar absolute inset-0 overflow-y-auto overscroll-contain bg-bg shadow-[-20px_0_40px_rgba(120,60,110,.12)]">
              {renderPage(p, nav)}
            </motion.div>
          ))}
        </AnimatePresence>
        <div id="phone-overlay" className="pointer-events-none absolute inset-0 z-[100]" />
      </div>
    </div>
  );
}
