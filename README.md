# Nexa Store

Store for my desktop and mobile applications. Built with React, TypeScript, Vite and Tailwind CSS.

Published listings include **NexaMart POS 1.4.0** and **Restaurant POS 2.0.0**, alongside other apps in development.

## Screenshots

### Light mode

![Nexa Store home page](docs/screenshots/home.png)

![Nexa Store apps catalogue](docs/screenshots/apps.png)

![Nexa Store app detail page](docs/screenshots/app-detail.png)

### Dark mode

![Nexa Store home page in dark mode](docs/screenshots/home-dark.png)

![Nexa Store apps catalogue in dark mode](docs/screenshots/apps-dark.png)

![Nexa Store app detail page in dark mode](docs/screenshots/app-detail-dark.png)

## What is inside

| Route | Purpose |
| --- | --- |
| `/` | Featured app, product highlights, categories, coming soon |
| `/apps` | Catalogue with platform/category/availability filters, search and sort |
| `/apps/nexamart-pos` | NexaMart POS listing with screenshot gallery, tabs, requirements, builds and reviews |
| `/apps/restaurant-pos` | Restaurant POS listing with screenshots, requirements, build and reviews |
| `/downloads` | Published builds, hashes, install guide and verification command |
| `/search` | Full text results |
| `/about` | Store principles and support |

## Run locally

```powershell
cd nexa-store
npm install
npm run dev
```

To verify the production bundle:

```powershell
npm run build
npm run preview
```

## Features

- Microsoft Store inspired layout and navigation
- Phone and Desktop platform grouping
- Light theme by default with dark mode toggle
- Direct app downloads with published SHA-256 hashes
- Local browser-only reviews and follows (`localStorage`)
- Static deployment ready (`vercel.json` and `public/_redirects` included)

## Published app assets

**NexaMart POS** assets in `public/`:

- `public/downloads/NexaMartPOS-1.4.0-win-x64-portable.zip` - self-contained release.
- `public/downloads/NexaMartPOS-1.4.0-win-x64-dev.zip` - framework-dependent build (no local `Data` folder). Needs .NET 10 Desktop Runtime.
- `public/downloads/NexaMartPOS-project-report.pdf` - project report.
- `public/screenshots/` - NexaMart POS screenshots.

**Restaurant POS** assets in `public/`:

- `public/downloads/RestaurantPOS-2.0.0-win-x64-dev.zip` - framework-dependent Release build (no local `Data` folder). Needs .NET 10 Desktop Runtime.
- `public/screenshots/restaurant/` - Restaurant POS screenshots.

## Adding another app

1. Add a record to `apps` in `src/data/apps.ts`.
2. Add an icon case in `src/components/AppIcon.tsx` or use the fallback icon.
3. Add screenshots in `public/screenshots/` and archives in `public/downloads/`.
4. Add build records and SHA-256 hashes. Published apps get a Get button automatically.

```powershell
Get-FileHash .\public\downloads\YourApp.zip -Algorithm SHA256
```

## Deploy

The build output is static.

```powershell
npm run build
```

Upload `dist/` to any static host, or connect the repository to Vercel or Netlify.

## Notes

- No em dashes in UI copy.
- Dark mode follows the toggle in the header, not the operating system.
- Ratings start empty. There are no seeded or invented reviews.
