import React from 'react'
import { buildPageMetadata } from '@/lib/seo'

export const metadata = buildPageMetadata({
  title: 'Medical Billing & RCM Services | End-to-End Claims Recovery',
  description: 'Full-cycle revenue cycle management including coding, charge entry, claims submission, AR follow-up, and denial management to maximize reimbursements.',
  path: '/medical/medical-billing',
  keywords: 'medical billing services, revenue cycle management, rcm denial management, ar calling',
})

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
