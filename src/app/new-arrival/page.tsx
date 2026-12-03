import React from 'react'
import { prisma } from '@/lib/prisma'
import ShopNav from '../Shop/ShopNav'
import ShopHeader from '@/components/Shop/ShopHeader'
import NewArrivalsClient from '../../components/new-arrivals/NewArrivalsClient'
import Advertisement from '@/components/Advertisement'
import TrustBadges from '@/components/TrustBadges'
import InstagramStrip from '@/components/InstagramStick'
import NewsLetter from '@/components/NewsLetter'
import Footer from '@/components/Footer'

export const dynamic = 'force-dynamic'

const page = async () => {
  const featuredProducts = await prisma.product.findMany({
    where: { isFeatured: true },
    orderBy: { createdAt: 'desc' },
  })

  // Agar admin mein koi product isFeatured mark nahi hai to latest products fallback mein dikhenge
  const products =
    featuredProducts.length > 0
      ? featuredProducts
      : await prisma.product.findMany({
          orderBy: { createdAt: 'desc' },
        })

  return (
    <>
      <ShopNav />
      <ShopHeader title="New Arrival" />
      <NewArrivalsClient products={products} />
      <Advertisement />
      <TrustBadges />
      <InstagramStrip />
      <NewsLetter />
      <Footer />
    </>
  )
}

export default page