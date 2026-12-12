import type { MetadataRoute } from 'next'
import { insightPosts } from '@/lib/insights/insight-data'
import { activeJobPositions } from '@/lib/career/job-data'

const BASE_URL = 'https://seyyone.com'

function safeDate(dateStr: string | undefined, fallback: Date): Date {
  if (!dateStr) return fallback
  const parsed = new Date(dateStr)
  return Number.isNaN(parsed.getTime()) ? fallback : parsed
}

export default function sitemap(): MetadataRoute.Sitemap {
  const defaultLastMod = new Date('2026-12-12T00:00:00.000Z')

  const staticRoutes: Array<{ path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'] }> = [
    { path: '', priority: 1.0, changeFrequency: 'weekly' },
    { path: '/about', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/about/life-at-seyyone', priority: 0.7, changeFrequency: 'monthly' },
    { path: '/about/testimonials', priority: 0.7, changeFrequency: 'monthly' },
    { path: '/medical', priority: 0.9, changeFrequency: 'weekly' },
    { path: '/medical/medical-transcription', priority: 0.9, changeFrequency: 'weekly' },
    { path: '/medical/medical-scribe', priority: 0.9, changeFrequency: 'weekly' },
    { path: '/medical/medical-billing', priority: 0.9, changeFrequency: 'weekly' },
    { path: '/medical/medical-record-summarization', priority: 0.9, changeFrequency: 'weekly' },
    { path: '/medical/peer-review-summary', priority: 0.9, changeFrequency: 'weekly' },
    { path: '/medical/aps-summary', priority: 0.9, changeFrequency: 'weekly' },
    { path: '/medical/ehr-emr', priority: 0.9, changeFrequency: 'weekly' },
    { path: '/technology', priority: 0.9, changeFrequency: 'weekly' },
    { path: '/technology/software-services', priority: 0.8, changeFrequency: 'weekly' },
    { path: '/technology/cloud-solutions', priority: 0.8, changeFrequency: 'weekly' },
    { path: '/technology/ai-ml-solutions', priority: 0.8, changeFrequency: 'weekly' },
    { path: '/technology/mobile-solutions', priority: 0.8, changeFrequency: 'weekly' },
    { path: '/technology/talent-management', priority: 0.8, changeFrequency: 'weekly' },
    { path: '/technology/remote-hardware-infra', priority: 0.8, changeFrequency: 'weekly' },
    { path: '/technology/analytics-reporting', priority: 0.8, changeFrequency: 'weekly' },
    { path: '/insights', priority: 0.9, changeFrequency: 'weekly' },
    { path: '/careers', priority: 0.8, changeFrequency: 'weekly' },
    { path: '/contact', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/faq', priority: 0.7, changeFrequency: 'monthly' },
    { path: '/hipaa-compliance', priority: 0.6, changeFrequency: 'yearly' },
    { path: '/privacy-policy', priority: 0.5, changeFrequency: 'yearly' },
  ]

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${BASE_URL}${route.path}`,
    lastModified: defaultLastMod,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }))

  const insightEntries: MetadataRoute.Sitemap = insightPosts.map((post) => ({
    url: `${BASE_URL}/insights/${post.id}`,
    lastModified: safeDate(post.date, defaultLastMod),
    changeFrequency: 'monthly',
    priority: 0.7,
  }))

  const activeJobEntries: MetadataRoute.Sitemap = activeJobPositions.map((job) => ({
    url: `${BASE_URL}/careers/jobs/${job.id}`,
    lastModified: safeDate(job.postedDate, defaultLastMod),
    changeFrequency: 'weekly',
    priority: 0.7,
  }))

  return [...staticEntries, ...insightEntries, ...activeJobEntries]
}
