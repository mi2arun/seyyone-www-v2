import React from 'react'
import { buildPageMetadata } from '@/lib/seo'

export const metadata = buildPageMetadata({
  title: 'Cloud Migration & Managed DevOps Solutions | AWS, Azure & GCP',
  description: 'Secure, HIPAA-ready cloud architecture, containerized deployments, automated CI/CD, and 24/7 cloud infrastructure monitoring.',
  path: '/technology/cloud-solutions',
  keywords: 'cloud solutions, aws azure cloud migration, hipaa cloud devops',
})

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
