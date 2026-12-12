import { createRoot } from 'react-dom/client';
import { useState } from 'react';
import { AppShell } from '@/components/AppShell';
import { AdminApp } from '@/admin/AdminApp';

/** Faqat namunada: ota-ona ilovasi va admin panel orasida almashish.
 *  Haqiqiy saytda bular alohida manzillar: / va /admin */
function PreviewRoot() {
  const [mode, setMode] = useState<'app' | 'admin'>(() => (typeof location !== 'undefined' && location.hash === '#admin' ? 'admin' : 'app'));
  const other = mode === 'app' ? 'admin' : 'app';
  const label = (m: string) => (m === 'app' ? 'Ota-ona ilovasi' : 'Admin panel');
  return (
    <>
      {mode === 'app' ? <AppShell /> : <AdminApp />}
      <div className="fixed left-5 top-5 z-[300] hidden rounded-full bg-white/85 p-1 shadow-lift backdrop-blur-xl lg:flex">
        <span className="px-3 py-2 text-[12px] font-extrabold text-mute">Namuna:</span>
        {(['app', 'admin'] as const).map((m) => (
          <button key={m} onClick={() => setMode(m)} className={`rounded-full px-4 py-2 text-[13.5px] font-extrabold ${mode === m ? 'bg-brand text-white' : 'text-ink'}`}>{label(m)}</button>
        ))}
      </div>
      <button onClick={() => setMode(other)} aria-label={label(other)}
        className="fixed right-0 top-1/2 z-[300] -translate-y-1/2 rounded-l-[14px] bg-ink/80 px-1.5 py-3 text-[11.5px] font-extrabold text-white shadow-lift backdrop-blur lg:hidden"
        style={{ writingMode: 'vertical-rl' }}>{label(other)}</button>
    </>
  );
}
createRoot(document.getElementById('root')!).render(<PreviewRoot />);
