import React from 'react'
import { buildPageMetadata } from '@/lib/seo'

export const metadata = buildPageMetadata({
  title: 'AI, Machine Learning & Clinical NLP Solutions | Seyyone',
  description: 'Production LLM workflows, RAG knowledge pipelines, predictive healthcare analytics, and document automation tailored to enterprise security.',
  path: '/technology/ai-ml-solutions',
  keywords: 'healthcare ai ml solutions, clinical nlp, llm automation, rag engineering',
})

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
