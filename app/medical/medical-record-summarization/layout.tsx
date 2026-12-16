import React from 'react'
import { buildPageMetadata } from '@/lib/seo'

export const metadata = buildPageMetadata({
  title: 'Medical Record Summarization & IME Summaries | Seyyone',
  description: 'Chronological medical summaries, hyperlinked PDF indexing, and IME record analysis turning voluminous medical charts into clear legal and clinical intelligence.',
  path: '/medical/medical-record-summarization',
  keywords: 'medical record summarization, ime summary preparation, medical chronology services',
})

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
