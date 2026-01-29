# Mary Collection - Foundation

## Overview
Mary Collection is a Next.js website for home luxury textiles and accessories brand. This is the Phase 1 foundation setup.

## Tech Stack
- **Framework**: Next.js (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **i18n**: next-intl (uz, ru, en)

## Project Structure
```
/app
  /[locale]
    /(public)     - Public pages (home, catalog, products, contact)
    /(admin)      - Admin panel (future)
    /(export)     - Export section pages
/components       - Reusable UI components
/lib              - Utilities and helpers
/config           - Global configuration (brand.ts)
/types            - TypeScript type definitions
/i18n             - Internationalization setup
/messages         - Translation files (uz.json, ru.json, en.json)
```

## Key Files
- `config/brand.ts` - Brand information (name, phone, email, address)
- `i18n/routing.ts` - Locale routing configuration
- `middleware.ts` - i18n middleware for locale detection
- `components/LanguageSwitcher.tsx` - Language switching component

## Available Pages
- Home: `/[locale]/`
- Catalog: `/[locale]/catalog`
- Pastel: `/[locale]/pastel`
- Spa: `/[locale]/spa`
- Barber: `/[locale]/barber`
- Accessories: `/[locale]/accessories`
- Bulk Order: `/[locale]/bulk-order`
- Contact: `/[locale]/contact`
- Export: `/[locale]/export`, `/[locale]/export/catalog`, `/[locale]/export/contact`

## Scripts
- `npm run dev` - Development server on port 5000
- `npm run build` - Production build
- `npm run start` - Production server on port 5000
- `npm run lint` - ESLint check

## Supported Languages
- `uz` - Uzbek (default)
- `ru` - Russian
- `en` - English
