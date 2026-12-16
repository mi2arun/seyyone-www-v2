import React from 'react'
import { buildPageMetadata } from '@/lib/seo'

export const metadata = buildPageMetadata({
  title: 'iOS, Android & Cross-Platform Mobile App Development | Seyyone',
  description: 'Native Swift/Kotlin and React Native/Flutter mobile applications built for patient engagement, field teams, and secure HIPAA APIs.',
  path: '/technology/mobile-solutions',
  keywords: 'mobile app development, healthcare mobile apps, react native flutter development',
})

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
