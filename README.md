# GoPetrol

Premium mobile-first full-stack web app for on-demand petrol and diesel delivery. The demo includes customer and delivery partner experiences in one Next.js codebase with role-based routes, mock APIs, Prisma schema, and production-oriented deployment notes.

## Stack

- Next.js 15 App Router + TypeScript
- Tailwind CSS + shadcn-style primitives
- Lucide icons + Framer Motion
- TanStack Query + Zustand
- Next.js API routes for mock backend
- Prisma + PostgreSQL schema and seed data
- Ready to swap mock maps for Leaflet or Mapbox
- Ready to connect Stripe, Razorpay, Socket.io, or Supabase Realtime

## Folder Structure

```txt
app/
  api/
    auth/otp/route.ts
    orders/route.ts
    orders/[id]/route.ts
    payments/checkout/route.ts
  customer/page.tsx
  partner/page.tsx
  globals.css
  layout.tsx
  page.tsx
components/
  ui/
    badge.tsx
    button.tsx
    card.tsx
    chip.tsx
  app-shell.tsx
  auth-panel.tsx
  brand.tsx
  customer-app.tsx
  mock-map.tsx
  partner-app.tsx
  payment-modal.tsx
  providers.tsx
lib/
  data.ts
  prisma.ts
  store.ts
  types.ts
  utils.ts
prisma/
  schema.prisma
  seed.ts
public/
```

## Local Setup

```bash
npm install
copy .env.example .env
npm run dev
```

Open `http://localhost:3000`. The demo starts at `/customer`; use the top role switcher to view `/partner`.

## Database Setup

Create a PostgreSQL database locally or through Supabase, Railway, Neon, or Render. Then set `DATABASE_URL` in `.env`.

```bash
npm run prisma:generate
npm run prisma:migrate
npm run prisma:seed
```

The current UI uses beautiful mock data so it runs even before a database is connected. Prisma is ready for persistence.

## Mock APIs

- `POST /api/auth/otp` returns demo OTP `123456`
- `GET /api/orders` returns available and historic mock orders
- `POST /api/orders` creates a simulated order response
- `GET /api/orders/:id` returns one order
- `PATCH /api/orders/:id` simulates accept, route, and delivered state updates
- `POST /api/payments/checkout` simulates Razorpay or Stripe checkout success

## Vercel Deployment

1. Push this project to GitHub.
2. Create a Vercel project and import the repo.
3. Add environment variables:
   - `DATABASE_URL`
   - `NEXTAUTH_SECRET`
   - `NEXTAUTH_URL=https://your-vercel-domain.vercel.app`
   - `NEXT_PUBLIC_APP_URL=https://your-vercel-domain.vercel.app`
4. Set build command to `npm run build`.
5. Deploy.
6. Run Prisma migrations from your machine or CI:

```bash
npx prisma migrate deploy
npx prisma db seed
```

## Supabase PostgreSQL

1. Create a Supabase project.
2. Copy the pooled PostgreSQL connection string.
3. Add it as `DATABASE_URL` in Vercel.
4. Run:

```bash
npx prisma migrate deploy
```

Supabase Realtime can replace polling or mock state later by subscribing to order status updates.

## Render / Railway Backend Option

This version uses Next.js API routes for simplicity. If you split the backend later:

1. Create an Express service on Render or Railway.
2. Move API route logic into Express controllers.
3. Keep Prisma schema unchanged.
4. Add Socket.io to broadcast `order.accepted`, `order.location`, and `order.delivered`.
5. Set `NEXT_PUBLIC_API_URL` in Vercel to the backend URL.

## Product Notes

Customer flow includes OTP login, order map, petrol/diesel selector, litre slider, address/ETA, COD/online payment, tracking, and history.

Partner flow includes OTP login, available order dashboard, accept/decline, route map, delivery proof upload area, mark delivered, earnings chart, and wallet summary.
