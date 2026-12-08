'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Search, X, ChevronRight } from 'lucide-react';
import { useRouter } from 'next/navigation';
import Fuse from 'fuse.js';
import { SearchDocument } from '@/lib/search-data';
import searchIndexGenerated from '@/lib/search-index-generated.json';
import { motion, AnimatePresence } from 'framer-motion';

const searchIndex = searchIndexGenerated as SearchDocument[];

export function GlobalSearch() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchDocument[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  // Initialize Fuse.js
  const fuse = React.useMemo(() => new Fuse(searchIndex, {
    keys: ['title', 'snippet', 'category', 'content'],
    threshold: 0.3, // Fuzzy matching
    includeMatches: true,
    ignoreLocation: true,
  }), []);

  // Debounced Search
  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      if (query.trim()) {
        const searchResults = fuse.search(query).map(result => result.item);
        setResults(searchResults.slice(0, 5)); // Limit to 5 results in dropdown
        setIsOpen(true);
      } else {
        setResults([]);
        setIsOpen(false);
      }
      setSelectedIndex(-1);
    }, 300);

    return () => clearTimeout(delayDebounceFn);
  }, [query, fuse]);

  // Handle outside click and Ctrl+K
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    
    function handleGlobalKeyDown(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        inputRef.current?.focus();
        setIsOpen(true);
      }
    }
    
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleGlobalKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleGlobalKeyDown);
    };
  }, []);

  const handleSelect = useCallback((item: SearchDocument) => {
    router.push(item.url);
    setIsOpen(false);
    setQuery('');
  }, [router]);

  // Handle keyboard navigation
  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (!isOpen) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex(prev => (prev < results.length - 1 ? prev + 1 : prev));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex(prev => (prev > -1 ? prev - 1 : -1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (selectedIndex >= 0 && selectedIndex < results.length) {
        handleSelect(results[selectedIndex]);
      } else if (query.trim()) {
        // Go to search page if hit enter on input
        router.push(`/search?q=${encodeURIComponent(query)}`);
        setIsOpen(false);
      }
    } else if (e.key === 'Escape') {
      setIsOpen(false);
    }
  }, [isOpen, results, selectedIndex, query, router, handleSelect]);

  return (
    <div ref={wrapperRef} className="relative w-48 sm:w-56 lg:w-64 ml-auto z-50">
      <div className="relative flex items-center">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search className="h-4 w-4 text-gray-400 dark:text-gray-500" />
        </div>
        <input
          ref={inputRef}
          type="text"
          className="block w-full pl-10 pr-24 py-2 border border-gray-200 dark:border-gray-700 rounded-full leading-5 bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 sm:text-sm transition-colors"
          placeholder="Search Seyyone..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          onFocus={() => query.trim() && setIsOpen(true)}
          role="combobox"
          aria-expanded={isOpen}
          aria-controls="search-results"
          aria-activedescendant={selectedIndex >= 0 ? `result-${selectedIndex}` : undefined}
        />
        {!query && (
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
            <span className="hidden sm:inline-flex items-center justify-center px-2 py-0.5 border border-gray-200 dark:border-gray-700 rounded text-xs font-medium text-gray-400 dark:text-gray-500 bg-white dark:bg-gray-900">
              Ctrl + K
            </span>
          </div>
        )}
        {query && (
          <button
            className="absolute inset-y-0 right-0 pr-3 flex items-center"
            onClick={() => {
              setQuery('');
              setIsOpen(false);
              inputRef.current?.focus();
            }}
          >
            <X className="h-4 w-4 text-gray-400 hover:text-gray-600 dark:text-gray-400 dark:hover:text-gray-300" />
          </button>
        )}
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="absolute mt-2 w-full bg-white dark:bg-gray-900 dark:bg-gray-800 rounded-xl shadow-lg border border-gray-100 dark:border-gray-800 dark:border-gray-700 overflow-hidden"
            id="search-results"
            role="listbox"
          >
            {results.length > 0 ? (
              <ul>
                {results.map((result, index) => (
                  <li
                    key={result.id}
                    id={`result-${index}`}
                    role="option"
                    aria-selected={selectedIndex === index}
                    className={`cursor-pointer px-4 py-3 border-b border-gray-50 dark:border-gray-800 dark:border-gray-700/50 last:border-0 transition-colors ${
                      selectedIndex === index ? 'bg-primary-50 dark:bg-gray-700' : 'hover:bg-gray-50 dark:bg-gray-950 dark:hover:bg-gray-750'
                    }`}
                    onClick={() => handleSelect(result)}
                  >
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <span className="text-xs font-semibold uppercase tracking-wider text-primary-600 dark:text-primary-400 mb-1 block">
                          {result.category}
                        </span>
                        <h4 className="text-sm font-medium text-gray-900 dark:text-gray-100 dark:text-gray-100">
                          {result.title}
                        </h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400 dark:text-gray-400 mt-1 line-clamp-1">
                          {result.snippet}
                        </p>
                      </div>
                      <ChevronRight className="h-4 w-4 text-gray-400 flex-shrink-0 mt-2" />
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="px-4 py-8 text-center">
                <Search className="h-8 w-8 text-gray-300 dark:text-gray-600 mx-auto mb-2" />
                <p className="text-sm text-gray-500 dark:text-gray-400 dark:text-gray-400">No results found for &quot;{query}&quot;</p>
                <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">Try checking for typos or using different terms.</p>
              </div>
            )}
            
            {results.length > 0 && (
              <div className="bg-gray-50 dark:bg-gray-950 dark:bg-gray-900 px-4 py-2 border-t border-gray-100 dark:border-gray-800 dark:border-gray-700">
                <button 
                  onClick={() => {
                    router.push(`/search?q=${encodeURIComponent(query)}`);
                    setIsOpen(false);
                  }}
                  className="text-xs font-medium text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 w-full text-center flex items-center justify-center"
                >
                  View all results
                  <ArrowRight className="h-3 w-3 ml-1" />
                </button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ArrowRight(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}
