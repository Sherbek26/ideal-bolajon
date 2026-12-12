# Ideal Bolajon — ota-onalar ilovasi (namuna)

Bog‘cha ota-onalari uchun telefon ilovasi (PWA) va xodimlar uchun admin panel.
Hozircha **namuna**: ma’lumotlar o‘ylab topilgan va faqat brauzerda saqlanadi. Server (Supabase) keyin ulanadi.

## Manzillar
- `/` — ota-onalar ilovasi. Namuna uchun: login `dilnoza`, parol `1234` yoki «Demo kirish».
- `/admin/` — xodimlar paneli. Namuna uchun «Tarbiyachi» yoki «Rahbar» tugmasi (yoki login `nodira` / `rahbar`, parol `1234`).

Ota-onalar email yoki SMSsiz kiradi: login va vaqtinchalik parolni bog‘cha rahbari admin panelda beradi.

## Ishga tushirish
```bash
npm ci
npm run dev        # http://localhost:3000
```

## GitHub Pages
`.github/workflows/pages.yml` har bir `main` ga yuklashda statik saytni yig‘adi.
Ishlashi uchun: **Settings → Pages → Source: GitHub Actions**.
Bepul GitHub akkauntida Pages faqat ochiq (public) repoda ishlaydi.

## Texnologiyalar
Next.js 15, React 19, Tailwind CSS, Framer Motion, lucide-react.
3D illyustratsiyalar: Microsoft Fluent Emoji (MIT litsenziyasi).
