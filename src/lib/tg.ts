'use client';
// Telegram Mini App: sayt Telegram bot ichida ochilganda ishlaydi.
// Oddiy brauzerda bu fayldagi hamma narsa jim turadi (window.Telegram yo'q).

type BackBtn = { show(): void; hide(): void; onClick(f: () => void): void; offClick(f: () => void): void };
export type TgUser = { id: number; first_name: string; last_name?: string; username?: string; language_code?: string };
export type WebApp = {
  initData: string;
  initDataUnsafe: { user?: TgUser };
  version: string;
  platform: string;
  colorScheme: 'light' | 'dark';
  isVersionAtLeast(v: string): boolean;
  ready(): void;
  expand(): void;
  setHeaderColor(c: string): void;
  setBackgroundColor(c: string): void;
  setBottomBarColor?(c: string): void;
  disableVerticalSwipes?(): void;
  openLink(url: string): void;
  BackButton: BackBtn;
  HapticFeedback?: { impactOccurred(s: 'light' | 'medium'): void; selectionChanged(): void };
};

declare global { interface Window { Telegram?: { WebApp?: WebApp }; __TG?: boolean } }

/** Telegram ichida ochilganmi (layout'dagi kichik skript belgilaydi) */
export const inTelegram = () => typeof window !== 'undefined' && !!window.__TG;

/** Telegram WebApp obyekti; skript hali yuklanmagan bo'lsa yoki oddiy brauzer bo'lsa null */
export function tg(): WebApp | null {
  if (typeof window === 'undefined') return null;
  const w = window.Telegram?.WebApp;
  return w && w.initData !== undefined && w.platform !== 'unknown' ? w : null;
}

/** Skript yuklanguncha kutadi (ko'pi bilan 20 soniya) */
export function whenTelegram(cb: (w: WebApp) => void) {
  if (!inTelegram()) return;
  let n = 0;
  const t = setInterval(() => {
    const w = tg();
    if (w || ++n > 200) { clearInterval(t); if (w) cb(w); }
  }, 100);
}

const APP_BG = '#FBF5FA';
let done = false;
/** Bir marta: Telegram oynasini ilova ranglariga moslaydi va to'liq ochadi */
export function initTelegram() {
  if (done) return; done = true;
  whenTelegram((w) => {
    try {
      w.ready();
      w.expand();
      if (w.isVersionAtLeast('6.9')) w.setHeaderColor(APP_BG);
      if (w.isVersionAtLeast('6.1')) w.setBackgroundColor(APP_BG);
      if (w.isVersionAtLeast('7.10')) w.setBottomBarColor?.(APP_BG);
      // Pastga surganda ilova yopilib qolmasin (Reels va ro'yxatlar suriladi)
      if (w.isVersionAtLeast('7.7')) w.disableVerticalSwipes?.();
      document.documentElement.classList.add('tg', `tg-${w.colorScheme}`);
    } catch { /* eski Telegram versiyasi: oddiy rejimda qoladi */ }
  });
}

/** Telegram'ning tepadagi "orqaga" tugmasi: show=true bo'lsa ko'rinadi va onBack ni chaqiradi */
export function syncBackButton(show: boolean, onBack: () => void): () => void {
  const w = tg();
  if (!w || !w.isVersionAtLeast('6.1')) return () => {};
  const handler = () => { try { w.HapticFeedback?.impactOccurred('light'); } catch { /* */ } onBack(); };
  if (show) { w.BackButton.onClick(handler); w.BackButton.show(); } else w.BackButton.hide();
  return () => { w.BackButton.offClick(handler); };
}

/** Telegram foydalanuvchisi (faqat ko'rsatish uchun: tekshirilmagan ma'lumot, kirish uchun ishlatilmaydi) */
export const tgUser = (): TgUser | null => tg()?.initDataUnsafe?.user ?? null;
