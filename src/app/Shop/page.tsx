import React from 'react'
import ShopNav from '../Shop/ShopNav'
import ShopHeader from '@/components/Shop/ShopHeader'
import ShopFilters from '@/components/Shop/ShopFilters'
import ProductCard from '@/components/Shop/ProductCard'
import { SHOP_PRODUCTS } from '@/data/shopProduct'
import Advertisement from '@/components/Advertisement'
import TrustBadges from '@/components/TrustBadges'
import InstagramStrip from '@/components/InstagramStick'
import NewsLetter from '@/components/NewsLetter'
import Footer from '@/components/Footer'

const page = () => {
  return (
    <>
      <ShopNav />
      <ShopHeader />

      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-2 ">
        <div className="flex flex-col gap-22 lg:flex-row lg:items-start">
          {/* Left Sidebar Filters */}
          <ShopFilters />

          {/* Right Product Grid */}
          <section aria-label="Products" className="flex-1">
            <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {SHOP_PRODUCTS.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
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