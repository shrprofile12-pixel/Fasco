import React from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getProductBySlug, SHOP_PRODUCTS } from '@/data/shopProduct'
import ProductGallery from '@/components/Shop/ProductGallery'
import ProductContent from '@/components/Shop/ProductContent'
import ShopNav from '../../Shop/ShopNav'
import Footer from '@/components/Footer'
import Advertisement from '@/components/Advertisement'
import TrustBadges from '@/components/TrustBadges'
import InstagramStrip from '@/components/InstagramStick'
import NewsLetter from '@/components/NewsLetter'

interface PageProps {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return SHOP_PRODUCTS.map((item) => ({
    slug: item.slug,
  }))
}

export default async function ProductSlugPage({ params }: PageProps) {
  const { slug } = await params
  const product = getProductBySlug(slug)

  if (!product) {
    notFound()
  }

  return (
    <>
      <ShopNav />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        <nav aria-label="Breadcrumb" className="mb-6 text-xs text-[#8A8A8A]">
          <Link href="/" className="hover:text-black">
            Home
          </Link>
          <span className="mx-2">/</span>
          <Link href="/shop" className="hover:text-black">
            Shop
          </Link>
          <span className="mx-2">/</span>
          <span className="text-black">{product.title}</span>
        </nav>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-0">
          <ProductGallery product={product} className="lg:col-span-6" />
          <ProductContent product={product} className="lg:col-span-6" />
        </div>
      </main>
<Advertisement/>
      <TrustBadges/>
      <InstagramStrip/>
      <NewsLetter/>
      
      <Footer />
    </>
  )
}