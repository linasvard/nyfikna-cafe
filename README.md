# Nyfikna Café

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Playwright](https://img.shields.io/badge/Playwright-2EAD33?style=for-the-badge)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

![Skärmbild av Nyfikna Cafés webbplats](nyfikna-app/public/screenshots/screenshot-readme.jpg)

[**🔗 Demo**](https://nyfikna-cafe.vercel.app/)

En webbplats för det påhittade caféet Nyfikna. Här kan gästen se menyn med
priser och allergener, läsa om caféet, hitta öppettider och adress samt testa
att anmäla sig till ett nyhetsbrev (demo, inget sparas).

Byggt med React, TypeScript, Vite och Tailwind CSS. E2E-testerna är skrivna i
Playwright.

## Kom igång

```bash
cd nyfikna-app
npm install
npm run dev
```

Sidan öppnas på http://localhost:5173.

## Tester

Kör från `nyfikna-app`:

```bash
npx playwright install   # bara första gången
npx playwright test
```

Testerna ligger i `nyfikna-app/e2e` och körs i Chromium, Firefox och WebKit.
