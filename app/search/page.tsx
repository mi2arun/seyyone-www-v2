import React, { Suspense } from 'react'
import Link from 'next/link'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import SearchResultsClient from '@/components/search/SearchResultsClient'

export default function SearchResultsPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors duration-300 flex flex-col">
      <Navigation />

      <main className="pt-32 pb-20 flex-grow">
        <div className="container max-w-4xl mx-auto px-4">
          <div className="mb-4">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-100 mb-3">
              Search Seyyone
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Find healthcare KPO services, custom software solutions, clinical documentation guides, and open careers across our website.
            </p>
          </div>

          <Suspense
            fallback={
              <div className="py-6 text-gray-500 dark:text-gray-400">
                Loading search index...
              </div>
            }
          >
            <SearchResultsClient />
          </Suspense>

          <section aria-label="Popular Pages" className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
              Quick Directory Links
            </h2>
            <div className="flex flex-wrap gap-3 text-sm">
              {[
                { label: 'Medical Transcription', href: '/medical/medical-transcription' },
                { label: 'Virtual Medical Scribe', href: '/medical/medical-scribe' },
                { label: 'Medical Billing & RCM', href: '/medical/medical-billing' },
                { label: 'Medical Record Summarization', href: '/medical/medical-record-summarization' },
                { label: 'Peer Review Summary', href: '/medical/peer-review-summary' },
                { label: 'APS Summary', href: '/medical/aps-summary' },
                { label: 'EHR / EMR Management', href: '/medical/ehr-emr' },
                { label: 'Insights & Resources', href: '/insights' },
                { label: 'Careers at Seyyone', href: '/careers' },
                { label: 'Contact Us', href: '/contact' },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="px-3.5 py-2 rounded-lg bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:border-blue-500 transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  )
}
