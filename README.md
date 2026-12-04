# FASCO — Storefront & Admin Dashboard

**Live Preview:** [https://fasco-i799.vercel.app/](https://fasco-i799.vercel.app/)

An e-commerce storefront and admin management application built with **Next.js (App Router)**, **Prisma**, **Neon PostgreSQL**, and **NextAuth**.

## Tech Stack

- **Framework:** Next.js (App Router), React
- **Database & ORM:** Prisma with Neon PostgreSQL (`@neondatabase/serverless`, `@prisma/adapter-neon`)
- **Authentication:** NextAuth (`@auth/prisma-adapter`)
- **URL State & Filtering:** `nuqs`
- **UI & Styling:** Tailwind CSS, Lucide React, React Icons, Recharts, Embla Carousel / Swiper
- **Deployment:** Vercel

## Key Features & Routes

- **Storefront Pages:** `/` (home), `/Shop` and `/products` (catalog & filtering), `/products/[slug]` (product details & `ProductContent` / `AddToCart`), `/new-arrival` (`NewArrivals`), and `/deals`
- **Filterable Shopping Experience:** `ShopFilters` with URL-synced query parameters via `nuqs`
- **Admin Dashboard:** Store management views and data visualizations backed by Prisma models

## Getting Started

### 1. Install Dependencies

```bash
npm install
