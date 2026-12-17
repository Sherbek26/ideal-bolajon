import './globals.css';
import type { Metadata, Viewport } from 'next';

export const metadata: Metadata = {
  title: 'Ideal Bolajon',
  description: 'Ideal Bolajon bog’chasi ota-onalar ilovasi'
};
export const viewport: Viewport = {
  width: 'device-width', initialScale: 1, viewportFit: 'cover', themeColor: '#F9C9E4'
};

const TG_BOOT = `(function(){try{var h=location.hash+location.search,ss=window.sessionStorage;
var on=/tgWebApp(Data|Platform|Version)/.test(h)||!!(ss&&ss.getItem('__telegram__initParams'));
if(!on)return;window.__TG=true;document.documentElement.classList.add('tg');
var s=document.createElement('script');s.src='https://telegram.org/js/telegram-web-app.js?59';document.head.appendChild(s);}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uz" suppressHydrationWarning>
      <head>
        {/* Telegram Mini App: Telegram ichida ochilsa (manzilda tgWebApp... bo'ladi) Telegram skriptini yuklaydi.
            Oddiy brauzerda hech narsa yuklanmaydi. */}
        <script dangerouslySetInnerHTML={{ __html: TG_BOOT }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Nunito:wght@500;600;700;800;900&family=Patrick+Hand&family=Luckiest+Guy&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
