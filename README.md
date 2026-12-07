# FASCO — Storefront & Admin Dashboard

**Live Preview:** [https://fasco-6x2f.vercel.app/](https://fasco-6x2f.vercel.app/)

An e-commerce storefront and admin management application built with **Next.js (App Router)**, **Prisma**, **Neon PostgreSQL**, **NextAuth**, **Stripe**, **Resend**, and **`nuqs`**.

## Tech Stack

- **Framework:** Next.js (App Router), React, TypeScript
- **Database & ORM:** Prisma with Neon PostgreSQL (`@neondatabase/serverless`, `@prisma/adapter-neon`)
- **Authentication:** NextAuth (`@auth/prisma-adapter`)
- **Payments:** Stripe (`stripe`, `@stripe/stripe-js`, `@stripe/react-stripe-js`)
- **Transactional Emails:** Resend (`resend`)
- **URL State & Filtering:** `nuqs`
- **UI & Styling:** Tailwind CSS, Lucide React, React Icons, Recharts, Embla Carousel / Swiper
- **Deployment:** Vercel

## Key Features & Routes

- **Storefront Pages:** `/` (home), `/Shop` and `/products` (catalog & filtering), `/products/[slug]` (product details & `ProductContent` / `AddToCart`), `/new-arrival` (`NewArrivals`), `/deals`, and `/checkout`
- **Filterable Shopping Experience:** `ShopFilters` with URL-synced query parameters via `nuqs`
- **Stripe Checkout & Webhooks:** Server-validated checkout (`/api/checkout/payment-intent`) and automated order/stock sync (`/api/webhooks/stripe`)
- **Email Verification & Notifications:** Account OTP verification and password resets powered by Resend
- **Admin Dashboard:** Store management views (`/admin`) and data visualizations backed by Prisma models

## Getting Started

### 1. Install Dependencies

npm install

### 2. Configure Environment Variables

Create a `.env` file in the root directory:

```env
DATABASE_URL=
AUTH_SECRET=
AUTH_URL=[https://fasco-6x2f.vercel.app](https://fasco-6x2f.vercel.app)
AUTH_GOOGLE_ID=
AUTH_GOOGLE_SECRET=
RESEND_API_KEY=
EMAIL_FROM=
STRIPE_SECRET_KEY=
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=
STRIPE_WEBHOOK_SECRET=
