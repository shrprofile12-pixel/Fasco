import React from 'react'
import { prisma } from '@/lib/prisma'
import ShopNav from '../Shop/ShopNav'
import ShopHeader from '@/components/Shop/ShopHeader'
import ShopFilters from '@/components/Shop/ShopFilters'
import ProductCard from '@/components/Shop/ProductCard'
import Advertisement from '@/components/Advertisement'
import TrustBadges from '@/components/TrustBadges'
import InstagramStrip from '@/components/InstagramStick'
import NewsLetter from '@/components/NewsLetter'
import Footer from '@/components/Footer'

export const dynamic = 'force-dynamic'

const page = async () => {
  const products = await prisma.product.findMany({
    orderBy: { createdAt: 'desc' },
  })

  return (
    <>
      <ShopNav />
      <ShopHeader title="Fashion" />

      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-2">
        <div className="flex flex-col gap-22 lg:flex-row lg:items-start">
          {/* Left Sidebar Filters */}
          <ShopFilters />

          {/* Right Product Grid */}
          <section aria-label="Products" className="flex-1">
            {products.length === 0 ? (
              <div className="rounded-xl border border-dashed border-neutral-300 p-12 text-center">
                <p className="text-base font-medium text-neutral-800">
                  Abhi koi product store mein maujood nahi hai.
                </p>
                <p className="mt-1 text-sm text-neutral-500">
                  Admin panel se products add karein to yahan nazar aayenge.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </section>
        </div>
      </main>

      <Advertisement />
      <TrustBadges />
      <InstagramStrip />
      <NewsLetter />
      <Footer />
    </>
  )
}

export default page