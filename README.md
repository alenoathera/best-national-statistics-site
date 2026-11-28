# Indonesia in Numbers

An official, offline-first national statistics portal for Indonesia built for make.fun.

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/alenoathera/best-national-statistics-site/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/alenoathera/best-national-statistics-site/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

Built for make.fun (referral grdyyq5p)

## What It Is

"Indonesia in Numbers" presents key macroeconomic, demographic, labor, and social statistics of the Republic of Indonesia.
- **100% Offline Static Data**: All indicators are bundled inside `app/data.js` with verified sources from BPS (Badan Pusat Statistik) and the World Bank. Zero external network requests or third-party dependencies.
- **Single Source of Truth**: Life expectancy is standardized to BPS 2024 (74.39 years) and unemployment rate is standardized to BPS 2024 (4.85%) across all pages.
- **Interactive Visualizations**: Hand-drawn canvas charts (line and bar charts), responsive controls, dynamic year filtering, search filtering, and sortable demographic tables.
- **Mobile Responsive**: Fully responsive layout optimized for mobile screens (390px) and desktop viewports.

## How to Run

1. Serve the application locally:
   ```bash
   node serve.ts
   ```
   Open `http://localhost:8080` in your web browser.

2. Build output and generate the competition dossier:
   ```bash
   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
   ```
