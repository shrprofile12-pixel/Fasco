import React from 'react'
import { prisma } from '@/lib/prisma'
import DealsClient from '@/components/Deals/DealsClient'

export const dynamic = 'force-dynamic'

export default async function DealsPage() {
  const dealProducts = await prisma.product.findMany({
    where: { isDealOfMonth: true },
    orderBy: { createdAt: 'desc' },
  })

  return <DealsClient products={dealProducts} />
}