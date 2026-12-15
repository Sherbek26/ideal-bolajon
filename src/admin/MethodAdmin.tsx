'use client';
// Tarbiyachilar uchun: 8 ta mashg'ulot bo'yicha metodika va yillik reja (chop etsa bo'ladi)
import { Printer } from 'lucide-react';
import { useState } from 'react';
import { Emoji3D } from '@/components/Emoji3D';
import { nowInPlan } from '@/screens/Lessons';
import { subjects, type Subject } from '@/lib/subjects';
import { Btn, Card, H2, Pill } from './kit';

const esc = (t: string) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');

function printSubject(s: Subject) {
  const w = window.open('', '_blank'); if (!w) return;
  const li = (a: string[]) => `<ul>${a.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`;
  w.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>${esc(s.title)}: metodika</title>
<style>body{font-family:system-ui,sans-serif;margin:28px;color:#222;font-size:13px}h1{margin:0 0 4px}h2{margin:18px 0 6px;font-size:16px}table{border-collapse:collapse;width:100%}td,th{border:1px solid #ccc;padding:5px 7px;vertical-align:top;text-align:left}th{background:#f3f3f3}.cols{display:flex;gap:24px}.cols>div{flex:1}</style></head><body>
<h1>${esc(s.title)}</h1><div>Ideal Bolajon bog‘chasi · ${esc(s.perWeek)} · ${esc(s.length)}</div>
<p>${esc(s.about)}</p>
<div class="cols"><div><h2>Maqsad: 3–5 yosh</h2>${li(s.goals.kichik)}</div><div><h2>Maqsad: 5–7 yosh</h2>${li(s.goals.katta)}</div></div>
<h2>Dars tuzilishi</h2><table><tr><th>Bosqich</th><th>Vaqt</th><th>Nima qilinadi</th></tr>${s.lesson.map((l) => `<tr><td>${esc(l.step)}</td><td>${esc(l.min)}</td><td>${esc(l.what)}</td></tr>`).join('')}</table>
<h2>Yillik reja</h2><table><tr><th>Oy</th><th>Mavzu</th><th>1-hafta</th><th>2-hafta</th><th>3-hafta</th><th>4-hafta</th></tr>${s.plan.map((m) => `<tr><td>${m.m}</td><td><b>${esc(m.topic)}</b></td>${m.weeks.map((x) => `<td>${esc(x)}</td>`).join('')}</tr>`).join('')}</table>
<div class="cols"><div><h2>Kerakli jihozlar</h2>${li(s.tools)}</div><div><h2>Ota-onalarga tavsiya</h2>${li(s.home)}</div></div>
<script>window.onload=()=>window.print()</script></body></html>`);
  w.document.close();
}

export function MethodAdmin() {
  const [id, setId] = useState(subjects[0].id);
  const s = subjects.find((x) => x.id === id)!;
  const now = nowInPlan();
  return (
    <div className="flex flex-col gap-4">
      <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
        {subjects.map((x) => (
          <button key={x.id} onClick={() => setId(x.id)} className={`flex shrink-0 items-center gap-2 rounded-full py-1.5 pl-1.5 pr-4 text-[14px] font-extrabold ${x.id === id ? 'bg-ink text-white' : 'bg-white shadow-soft'}`}>
            <span className="grid h-8 w-8 place-items-center rounded-full" style={{ background: x.tint }}><Emoji3D name={x.art} size={24} /></span>{x.title}
          </button>
        ))}
      </div>

      <Card>
        <H2 right={<Btn small variant="soft" onClick={() => printSubject(s)}><Printer size={16} />Chop etish</Btn>}>{s.title}</H2>
        <p className="text-[14px] font-semibold leading-relaxed text-ink/75">{s.about}</p>
        <div className="mt-3 flex flex-wrap gap-2"><Pill tone="purple">{s.perWeek}</Pill><Pill tone="gray">{s.length}</Pill></div>
        <div className="mt-4 rounded-[18px] p-4" style={{ background: s.tint }}>
          <div className="text-[13px] font-extrabold" style={{ color: s.color }}>Shu hafta · {s.plan[now.idx].m}, {now.week + 1}-hafta</div>
          <div className="mt-1 text-[18px] font-extrabold">{s.plan[now.idx].weeks[now.week]}</div>
          <div className="text-[13px] font-bold text-ink/60">Oy mavzusi: {s.plan[now.idx].topic}</div>
        </div>
      </Card>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card><H2>Maqsad: 3–5 yosh</H2><ul className="flex flex-col gap-1.5">{s.goals.kichik.map((g) => <li key={g} className="text-[14px] font-semibold">• {g}</li>)}</ul></Card>
        <Card><H2>Maqsad: 5–7 yosh</H2><ul className="flex flex-col gap-1.5">{s.goals.katta.map((g) => <li key={g} className="text-[14px] font-semibold">• {g}</li>)}</ul></Card>
      </div>

      <Card>
        <H2>Dars tuzilishi</H2>
        <div className="flex flex-col divide-y divide-[#F3ECF3]">
          {s.lesson.map((l, i) => (
            <div key={i} className="flex gap-4 py-2.5"><span className="w-16 shrink-0 text-[13px] font-extrabold" style={{ color: s.color }}>{l.min}</span><span><span className="block text-[14.5px] font-extrabold">{l.step}</span><span className="block text-[13.5px] font-semibold text-ink/65">{l.what}</span></span></div>
          ))}
        </div>
      </Card>

      <Card>
        <H2>Yillik reja</H2>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] border-separate border-spacing-0 text-left text-[13px]">
            <thead><tr className="text-mute">{['Oy', 'Mavzu', '1-hafta', '2-hafta', '3-hafta', '4-hafta'].map((h) => <th key={h} className="border-b border-[#F3ECF3] px-2 py-2 font-extrabold">{h}</th>)}</tr></thead>
            <tbody>
              {s.plan.map((m, i) => (
                <tr key={m.m} className={i === now.idx ? 'bg-bg' : ''}>
                  <td className="border-b border-[#F3ECF3] px-2 py-2 font-extrabold">{m.m}</td>
                  <td className="border-b border-[#F3ECF3] px-2 py-2 font-extrabold" style={{ color: s.color }}>{m.topic}</td>
                  {m.weeks.map((w, k) => <td key={k} className={`border-b border-[#F3ECF3] px-2 py-2 font-semibold ${i === now.idx && k === now.week ? 'rounded-[8px] bg-white font-extrabold ring-2 ring-brand' : ''}`}>{w}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card><H2>Kerakli jihozlar</H2><ul className="flex flex-col gap-1.5">{s.tools.map((g) => <li key={g} className="text-[14px] font-semibold">• {g}</li>)}</ul></Card>
        <Card><H2>Ota-onalarga tavsiya</H2><ul className="flex flex-col gap-1.5">{s.home.map((g) => <li key={g} className="text-[14px] font-semibold">• {g}</li>)}</ul><p className="mt-3 text-[12.5px] font-bold text-mute">Bu tavsiyalar ota-onalar ilovasida «Mashg‘ulotlar» bo‘limida ham bor.</p></Card>
      </div>
    </div>
  );
}
