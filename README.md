# Love Ski Gudauri

Marketing and booking site for a private ski school in Gudauri. Frontend only: Next.js (App Router), React, plain CSS. Every page is static.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Where things live

| What | File |
| --- | --- |
| All text, in English, Georgian, Russian and Hebrew (right to left) | `lib/i18n.ts` |
| Prices, phone, the WhatsApp message | `lib/lesson.ts` |
| Privacy Policy and Terms of Service | `lib/legal.ts` |
| Colours, type and layout | `app/globals.css` |
| Loader (wordmark and skier) and how long it stays | `components/Loader.tsx` |
| Photos | `public/img` |
| Title, text and picture shown when a page is shared | `meta` in `lib/i18n.ts`, `lib/share.ts`, `public/og` |

## How booking works

The form builds a message and opens it in WhatsApp. Nothing is stored or sent by the site itself. The draft stays in the browser tab's `sessionStorage`.

## Outside services

The visitor's browser asks `api.met.no` (MET Norway) for the forecast. If that fails, the page says so and everything else keeps working.

## Photos

From Unsplash, under the Unsplash License. Credit is not required by it. Photographers: Vruyr Martirosyan, tekla mgeladze, Albert Canite, Kseniia Rastvorova, Tamta Gotsadze, Pariwat Srisuwan, Egor Myznik, boris misevic, Greg Rosenke. The hero, gallery and social image show Gudauri; the two lesson photos (`lineup.jpg`, `kid.jpg`) are stock and should be replaced with the school's own.
