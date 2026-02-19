# Reusable Car Dealership Website Template

Next.js + TypeScript + Tailwind + Prisma (SQLite) template for reusable dealer websites.

## Features
- Public pages: Home, Inventory, Vehicle detail, About, Contact, Privacy, Terms
- Lead capture and DB storage
- Dealer-level configuration in `src/config/dealer.ts`
- Admin page (`/admin`) with create/edit/delete vehicles, CSV import, and lead list
- JSON-LD vehicle schema and dynamic sitemap
- Sample CSV in `public/sample-inventory.csv`

## Setup (Replit/local)
1. Copy envs:
   ```bash
   cp .env.example .env
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create DB and Prisma client:
   ```bash
   npx prisma migrate dev --name init
   ```
4. Seed sample data:
   ```bash
   npm run seed
   ```
5. Start app:
   ```bash
   npm run dev
   ```

## Required env vars
- `DATABASE_URL` (default SQLite `file:./dev.db`)
- `ADMIN_PASSWORD` for admin actions
- `NEXT_PUBLIC_BASE_URL` for sitemap and canonical URLs

## Reuse for a new dealer
1. Edit `src/config/dealer.ts` with new dealer details and brand color.
2. Replace logo and any static assets.
3. Upload inventory:
   - Via `/admin` CSV import (paste content)
   - Or place data in `public/sample-inventory.csv` format and import
4. Update SEO text in config defaults.

## CSV format
Header:
`make,model,trim,year,price,mileage,fuel,transmission,bodyType,engine,power,color,description,features,images,status`

- `features` separator: `|`
- `images` separator: `|`
- status: `available`, `reserved`, `sold`

## Email notifications
Lead notifications currently use a placeholder in `src/lib/notify.ts` and log to console in dev. Replace with your SMTP/provider integration.
