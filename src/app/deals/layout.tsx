import React from 'react'
import { NuqsAdapter } from 'nuqs/adapters/next/app'
import ShopNav from '../Shop/ShopNav'
import ShopHeader from '@/components/Shop/ShopHeader'

export default function DealsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <NuqsAdapter>
      <ShopNav />
      
      {children}
    </NuqsAdapter>
  )
}