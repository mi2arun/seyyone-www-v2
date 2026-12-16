import React from 'react'
import { buildPageMetadata } from '@/lib/seo'

export const metadata = buildPageMetadata({
  title: 'Enterprise Technology & Software Engineering Services | Seyyone',
  description: 'Custom software development, AWS/Azure cloud migration, healthcare AI/ML pipelines, mobile apps, dedicated IT talent, hardware infra, and analytics.',
  path: '/technology',
  keywords: 'seyonne technology services, healthcare software development, enterprise it outsourcing',
})

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
