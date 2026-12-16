'use client'

import React, { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import Fuse from 'fuse.js'
import { SearchDocument } from '@/lib/search-data'
import searchIndexGenerated from '@/lib/search-index-generated.json'
import Link from 'next/link'
import { Search as SearchIcon, ArrowRight, FileText, ChevronRight } from 'lucide-react'

const searchIndex = searchIndexGenerated as SearchDocument[]

export default function SearchResultsClient() {
  const searchParams = useSearchParams()
  const query = searchParams.get('q') || ''
  const [results, setResults] = useState<SearchDocument[]>([])

  useEffect(() => {
    if (query) {
      const fuse = new Fuse(searchIndex, {
        keys: ['title', 'snippet', 'category', 'content'],
        threshold: 0.3,
        includeMatches: true,
        ignoreLocation: true,
      })
      setResults(fuse.search(query).map((res) => res.item))
    } else {
      setResults([])
    }
  }, [query])

  return (
    <>
      <div className="flex items-center text-gray-600 dark:text-gray-400 mb-8">
        <SearchIcon className="h-5 w-5 mr-2" />
        {query ? (
          <span>
            Showing results for{' '}
            <strong className="text-gray-900 dark:text-gray-100">&quot;{query}&quot;</strong>
          </span>
        ) : (
          <span>Enter a keyword in the header search bar (Ctrl+K) or explore our core service directories below.</span>
        )}
      </div>

      {results.length > 0 ? (
        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden transition-colors mb-12">
          <ul className="divide-y divide-gray-100 dark:divide-gray-800">
            {results.map((result) => (
              <li key={result.id} className="group hover:bg-gray-50 dark:hover:bg-gray-950/70 transition-colors">
                <Link href={result.url} className="block p-6">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center space-x-2 mb-2">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-100 text-primary-800 dark:bg-primary-900/30 dark:text-primary-300">
                          {result.category}
                        </span>
                      </div>
                      <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                        {result.title}
                      </h2>
                      <p className="text-gray-600 dark:text-gray-400">{result.snippet}</p>
                    </div>
                    <div className="hidden sm:flex items-center justify-center w-10 h-10 rounded-full bg-gray-50 dark:bg-gray-800 group-hover:bg-primary-50 dark:group-hover:bg-primary-900/50 transition-colors mt-2">
                      <ArrowRight className="h-5 w-5 text-gray-400 group-hover:text-primary-600 dark:group-hover:text-primary-400" />
                    </div>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ) : query ? (
        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 p-10 text-center transition-colors mb-12">
          <div className="mx-auto w-16 h-16 bg-gray-50 dark:bg-gray-800 rounded-full flex items-center justify-center mb-4">
            <SearchIcon className="h-8 w-8 text-gray-400 dark:text-gray-500" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">No results found</h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-md mx-auto">
            We couldn&apos;t find anything matching &quot;{query}&quot;. Try checking your spelling or browse our service hubs below.
          </p>
        </div>
      ) : null}

      <div className="grid sm:grid-cols-2 gap-4 max-w-2xl">
        <Link
          href="/medical"
          className="flex items-center p-4 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 hover:border-primary-500 transition-colors"
        >
          <FileText className="h-6 w-6 text-primary-500 mr-3 shrink-0" />
          <div className="text-left">
            <div className="font-semibold text-gray-900 dark:text-gray-100">Medical Services</div>
            <div className="text-sm text-gray-500 dark:text-gray-400">Browse HIPAA-compliant healthcare KPO</div>
          </div>
          <ChevronRight className="h-5 w-5 text-gray-400 ml-auto" />
        </Link>
        <Link
          href="/technology"
          className="flex items-center p-4 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 hover:border-primary-500 transition-colors"
        >
          <FileText className="h-6 w-6 text-primary-500 mr-3 shrink-0" />
          <div className="text-left">
            <div className="font-semibold text-gray-900 dark:text-gray-100">Technology Solutions</div>
            <div className="text-sm text-gray-500 dark:text-gray-400">Software, cloud &amp; AI engineering</div>
          </div>
          <ChevronRight className="h-5 w-5 text-gray-400 ml-auto" />
        </Link>
      </div>
    </>
  )
}
