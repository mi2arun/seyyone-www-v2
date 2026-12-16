import React from 'react'
import { buildPageMetadata } from '@/lib/seo'

export const metadata = buildPageMetadata({
  title: 'HIPAA Compliance & PHI Security Safeguards | Seyyone',
  description: "Discover Seyyone's physical, administrative, and technical HIPAA safeguards including biometric access, BAAs, VPN encryption, and zero local PHI retention.",
  path: '/hipaa-compliance',
  keywords: 'hipaa compliance, phi data security, business associate agreement, healthcare bpo security',
})

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
