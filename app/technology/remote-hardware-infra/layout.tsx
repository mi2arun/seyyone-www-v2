import React from 'react'
import { buildPageMetadata } from '@/lib/seo'

export const metadata = buildPageMetadata({
  title: 'Managed IT Infrastructure & 24/7 Helpdesk Support | Seyyone',
  description: 'Proactive endpoint monitoring, network security hardening, server administration, and remote technical support built for zero downtime.',
  path: '/technology/remote-hardware-infra',
  keywords: 'remote infrastructure management, managed it helpdesk, endpoint security',
})

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
