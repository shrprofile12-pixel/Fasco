import React from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { prisma } from '@/lib/prisma'
import ProductGallery from '@/components/Shop/ProductGallery'
import ProductContent from '@/components/Shop/ProductContent'
import ShopNav from '../../Shop/ShopNav'
import Footer from '@/components/Footer'
import Advertisement from '@/components/Advertisement'
import TrustBadges from '@/components/TrustBadges'
import InstagramStrip from '@/components/InstagramStick'
import NewsLetter from '@/components/NewsLetter'

export const dynamic = 'force-dynamic'

interface PageProps {
  params: Promise<{ slug: string }>
}

export default async function ProductSlugPage({ params }: PageProps) {
  const { slug } = await params

  const product = await prisma.product.findUnique({
    where: { slug },
  })

  if (!product) {
    notFound()
  }

  return (
    <>
      <ShopNav />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        <nav aria-label="Breadcrumb" className="mb-6 text-xs text-[#8A8A8A]">
          <Link href="/" className="transition hover:text-black">
            Home
          </Link>
          <span className="mx-2">/</span>
          <Link href="/shop" className="transition hover:text-black">
            Shop
          </Link>
          <span className="mx-2">/</span>
          <span className="font-medium text-black">{product.title}</span>
        </nav>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
          <ProductGallery product={product} className="lg:col-span-6" />
          <ProductContent product={product} className="lg:col-span-6" />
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