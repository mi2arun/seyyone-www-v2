import type { Metadata } from 'next'

interface PageSeoOptions {
  title: string
  description: string
  path: string
  keywords?: string
  robots?: Metadata['robots']
}

/**
 * Generates consistent, unique route-level metadata with self-referencing canonicals,
 * OpenGraph, and Twitter card fields.
 */
export function buildPageMetadata({
  title,
  description,
  path,
  keywords,
  robots,
}: PageSeoOptions): Metadata {
  return {
    title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: {
      canonical: path,
    },
    ...(robots ? { robots } : {}),
    openGraph: {
      title,
      description,
      url: path,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  }
}
