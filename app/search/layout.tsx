import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Search Seyyone | Healthcare KPO & Technology Services',
  description:
    'Search across Seyyone healthcare back-office services, custom technology solutions, medical documentation insights, and career openings.',
  alternates: {
    canonical: '/search',
  },
  robots: {
    index: false,
    follow: true,
  },
}

export default function SearchLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
