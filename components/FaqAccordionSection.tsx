'use client'

import { useState } from 'react'

export interface FaqItem {
  question: string
  answer: string
}

interface FaqAccordionSectionProps {
  faqs: FaqItem[]
}

/**
 * Client-side interactive FAQ accordion that renders all answers cleanly in initial SSR HTML
 * while avoiding Server Component VDOM serialization inside RSC payloads.
 */
export default function FaqAccordionSection({ faqs }: FaqAccordionSectionProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  if (!faqs || faqs.length === 0) return null

  return (
    <section
      aria-label="Frequently Asked Questions"
      className="py-20 bg-gray-50 dark:bg-gray-950 border-t border-gray-200 dark:border-gray-800"
    >
      <div className="container">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-6">
              Frequently Asked{' '}
              <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                Questions
              </span>
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((item, index) => {
              const isOpen = openFaq === index
              return (
                <div
                  key={index}
                  className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-700 overflow-hidden transition-all duration-300 hover:border-blue-300 hover:shadow-md"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    className="w-full px-6 sm:px-8 py-5 sm:py-6 flex items-center justify-between text-left"
                  >
                    <span className="text-base sm:text-lg font-bold text-gray-900 dark:text-gray-100 pr-4">
                      {item.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`flex-shrink-0 w-7 h-7 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center text-xl font-normal leading-none transition-transform duration-300 ${
                        isOpen ? 'rotate-45' : ''
                      }`}
                    >
                      +
                    </span>
                  </button>
                  <div
                    className={`grid transition-all duration-300 ease-in-out ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="px-6 sm:px-8 pb-6 sm:pb-8 text-base text-gray-600 dark:text-gray-400 leading-relaxed border-t border-gray-100 dark:border-gray-800 pt-5 sm:pt-6">
                        {item.answer}
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
