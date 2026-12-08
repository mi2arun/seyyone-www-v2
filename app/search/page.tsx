'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Fuse from 'fuse.js';
import { searchIndex, SearchDocument } from '@/lib/search-data';
import Link from 'next/link';
import { Search as SearchIcon, ArrowRight, FileText, ChevronRight } from 'lucide-react';
import Navigation from '@/components/Navigation';

function SearchContent() {
  const searchParams = useSearchParams();
  const query = searchParams.get('q') || '';
  const [results, setResults] = useState<SearchDocument[]>([]);

  useEffect(() => {
    if (query) {
      const fuse = new Fuse(searchIndex, {
        keys: ['title', 'snippet', 'category'],
        threshold: 0.3,
        includeMatches: true,
      });
      const searchResults = fuse.search(query).map(res => res.item);
      setResults(searchResults);
    } else {
      setResults([]);
    }
  }, [query]);

  return (
    <div className="container max-w-4xl mx-auto px-4">
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-100 dark:text-gray-100 mb-4">
          Search Results
        </h1>
        <div className="flex items-center text-gray-600 dark:text-gray-400 dark:text-gray-400">
          <SearchIcon className="h-5 w-5 mr-2" />
          <span>Showing results for <strong className="text-gray-900 dark:text-gray-100 dark:text-gray-200">&quot;{query}&quot;</strong></span>
        </div>
      </div>

      {results.length > 0 ? (
        <div className="bg-white dark:bg-gray-900 dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 dark:border-gray-800 overflow-hidden transition-colors">
          <ul className="divide-y divide-gray-100 dark:divide-gray-800">
            {results.map((result) => (
              <li key={result.id} className="group hover:bg-gray-50 dark:bg-gray-950 dark:hover:bg-gray-800/50 transition-colors">
                <Link href={result.url} className="block p-6">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center space-x-2 mb-2">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-100 text-primary-800 dark:bg-primary-900/30 dark:text-primary-300">
                          {result.category}
                        </span>
                      </div>
                      <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 dark:text-gray-100 mb-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                        {result.title}
                      </h2>
                      <p className="text-gray-600 dark:text-gray-400 dark:text-gray-400">
                        {result.snippet}
                      </p>
                    </div>
                    <div className="hidden sm:flex items-center justify-center w-10 h-10 rounded-full bg-gray-50 dark:bg-gray-950 dark:bg-gray-800 group-hover:bg-primary-50 dark:group-hover:bg-primary-900/50 transition-colors mt-2">
                      <ArrowRight className="h-5 w-5 text-gray-400 group-hover:text-primary-600 dark:group-hover:text-primary-400" />
                    </div>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <div className="bg-white dark:bg-gray-900 dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 dark:border-gray-800 p-12 text-center transition-colors">
          <div className="mx-auto w-20 h-20 bg-gray-50 dark:bg-gray-950 dark:bg-gray-800 rounded-full flex items-center justify-center mb-6">
            <SearchIcon className="h-10 w-10 text-gray-400 dark:text-gray-500" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 dark:text-gray-100 mb-2">No results found</h2>
          <p className="text-gray-600 dark:text-gray-400 dark:text-gray-400 max-w-md mx-auto mb-8">
            We couldn&apos;t find anything matching &quot;{query}&quot;. Try checking your spelling or using more general terms.
          </p>
          <div className="grid sm:grid-cols-2 gap-4 max-w-lg mx-auto">
            <Link href="/medical" className="flex items-center p-4 rounded-xl border border-gray-200 dark:border-gray-700 dark:border-gray-700 hover:border-primary-500 dark:hover:border-primary-500 transition-colors">
              <FileText className="h-6 w-6 text-primary-500 mr-3" />
              <div className="text-left">
                <div className="font-semibold text-gray-900 dark:text-gray-100 dark:text-gray-100">Medical Services</div>
                <div className="text-sm text-gray-500 dark:text-gray-400 dark:text-gray-400">Browse healthcare solutions</div>
              </div>
              <ChevronRight className="h-5 w-5 text-gray-400 ml-auto" />
            </Link>
            <Link href="/technology" className="flex items-center p-4 rounded-xl border border-gray-200 dark:border-gray-700 dark:border-gray-700 hover:border-primary-500 dark:hover:border-primary-500 transition-colors">
              <FileText className="h-6 w-6 text-primary-500 mr-3" />
              <div className="text-left">
                <div className="font-semibold text-gray-900 dark:text-gray-100 dark:text-gray-100">Technology</div>
                <div className="text-sm text-gray-500 dark:text-gray-400 dark:text-gray-400">Software & IT solutions</div>
              </div>
              <ChevronRight className="h-5 w-5 text-gray-400 ml-auto" />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

export default function SearchResultsPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 dark:bg-gray-950 transition-colors duration-300">
      <Navigation />
      
      <main className="pt-32 pb-20">
        <Suspense fallback={<div className="container max-w-4xl mx-auto px-4 py-12 text-center text-gray-500 dark:text-gray-400">Loading search results...</div>}>
          <SearchContent />
        </Suspense>
      </main>
    </div>
  );
}
