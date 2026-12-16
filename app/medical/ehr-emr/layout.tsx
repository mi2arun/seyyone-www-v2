import React from 'react'
import { buildPageMetadata } from '@/lib/seo'

export const metadata = buildPageMetadata({
  title: 'EHR & EMR Data Management Services | Clinical Chart Support',
  description: 'Back-office EHR/EMR data entry, document indexing, lab reconciliation, referral workflows, and chart abstracting inside Epic, Athenahealth, eClinicalWorks, and more.',
  path: '/medical/ehr-emr',
  keywords: 'ehr data management, emr back office support, clinical chart abstracting',
})

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
