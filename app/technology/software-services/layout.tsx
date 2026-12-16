import React from 'react'
import { buildPageMetadata } from '@/lib/seo'

export const metadata = buildPageMetadata({
  title: 'Custom Software & Web Application Development | Seyyone',
  description: 'Full-stack React, Next.js, Node.js, Python, and .NET engineering for healthcare workflows, API integrations, and scalable enterprise platforms.',
  path: '/technology/software-services',
  keywords: 'custom software development, web application engineering, healthcare api integration',
})

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
