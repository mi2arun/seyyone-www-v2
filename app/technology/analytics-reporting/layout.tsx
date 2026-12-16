import React from 'react'
import { buildPageMetadata } from '@/lib/seo'

export const metadata = buildPageMetadata({
  title: 'Business Intelligence & Data Analytics Solutions | Seyyone',
  description: 'Interactive Power BI/Tableau dashboards, ETL data warehousing, and real-time operational KPI reporting across clinical and business data.',
  path: '/technology/analytics-reporting',
  keywords: 'data analytics reporting, business intelligence dashboards, etl data pipelines',
})

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
