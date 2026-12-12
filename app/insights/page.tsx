'use client'

import { useState, useEffect, Suspense } from 'react'
import Navigation from '@/components/Navigation'

import Footer from '@/components/Footer'
import { motion, AnimatePresence } from 'framer-motion'
import { BookOpen, FileText, FileCheck, Award, Calendar, ArrowRight, X, Maximize2 } from 'lucide-react'
import { BlogAuthorLogo } from '@/components/insights/BlogBrandEnhancements'
import ProtectedBlogImage from '@/components/insights/ProtectedBlogImage'
import Link from 'next/link'
import { useSearchParams, useRouter } from 'next/navigation'
import { insightPosts } from '@/lib/insights/insight-data'

function InsightsContent() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [previewInsight, setPreviewInsight] = useState<string | null>(null)
  const searchParams = useSearchParams()
  const router = useRouter()

  // Handle hash-based category filtering from navigation dropdown
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '')
      if (hash && ['blogs', 'articles', 'case-studies', 'white-papers'].includes(hash)) {
        setActiveCategory(hash)
      } else if (!hash) {
        setActiveCategory('all')
      }
    }

    // Set initial category and handle same-page navigation
    handleHashChange()

    window.addEventListener('hashchange', handleHashChange)
    window.addEventListener('popstate', handleHashChange)

    return () => {
      window.removeEventListener('hashchange', handleHashChange)
      window.removeEventListener('popstate', handleHashChange)
    }
  }, [searchParams])

  const categories = [
    { id: 'all', name: 'All Insights', icon: BookOpen },
    { id: 'blogs', name: 'Blogs', icon: FileText },
    { id: 'articles', name: 'Articles', icon: FileCheck },
    { id: 'case-studies', name: 'Case Studies', icon: Award },
    { id: 'white-papers', name: 'White Papers', icon: FileText }
  ]

  const filteredInsights = activeCategory === 'all'
    ? insightPosts
    : insightPosts.filter(insight => insight.category === activeCategory)

  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      blogs: 'from-blue-500 to-blue-600',
      articles: 'from-purple-500 to-purple-600',
      'case-studies': 'from-red-500 to-red-600',
      'white-papers': 'from-emerald-500 to-emerald-600'
    }
    return colors[category] || 'from-gray-500 to-gray-600'
  }

  return (
    <>
      <Navigation />
      <main>
        {/* Hero Section */}
        <section className="relative pt-36 pb-20 overflow-hidden bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-950 dark:to-gray-900">
          {/* Office Background */}
          <div className="absolute inset-0 transition-colors duration-300">
            <div className="absolute inset-0 bg-gradient-to-b from-gray-100 to-gray-200 dark:from-gray-900 dark:to-gray-950" />
            <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-gray-300 via-gray-250 dark:from-gray-800 dark:via-gray-900 to-transparent opacity-50" />
            <div className="absolute left-0 top-20 w-96 h-96 bg-gradient-to-br from-sky-100 to-blue-50 dark:from-blue-900/20 dark:to-sky-900/10 opacity-30 transform skew-y-12 dark:opacity-10">
              <div className="grid grid-cols-3 gap-4 p-4">
                {[...Array(9)].map((_, i) => (
                  <div key={i} className="bg-white dark:bg-gray-800/30 h-24 rounded transition-colors duration-300" />
                ))}
              </div>
            </div>
            <div className="absolute left-0 top-0 w-1/2 h-full bg-gradient-to-r from-yellow-50/20 dark:from-purple-900/10 via-transparent to-transparent" />
          </div>

          <div className="container relative z-10">
            <motion.div
              className="max-w-4xl mx-auto text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.div
                className="inline-flex items-center px-6 py-3 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm text-blue-700 dark:text-blue-400 transition-colors duration-300 rounded-full text-sm font-semibold mb-4 shadow-lg"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring" }}
              >
                <BookOpen size={18} className="mr-2" />
                Knowledge Center
              </motion.div>

              <h1 className="text-4xl md:text-6xl font-bold mb-6 text-gray-900 dark:text-gray-100 transition-colors duration-300">
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent transition-all duration-300">
                  Insights
                </span>
                <br />
                &amp; Resources
              </h1>

              <div className="max-w-3xl mx-auto bg-white/60 dark:bg-gray-900/60 backdrop-blur-sm p-6 rounded-2xl shadow-xl mb-8">
                <p className="text-xl text-gray-700 dark:text-gray-300 leading-relaxed">
                  Explore our collection of blogs, articles, and case studies
                  covering healthcare KPO and technology solutions.
                </p>
              </div>

              {/* Category Navigation */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.5 }}
                className="flex flex-wrap justify-center gap-2"
              >
                {categories.map((category) => {
                  const IconComponent = category.icon
                  return (
                    <button
                      key={category.id}
                      onClick={() => {
                        setActiveCategory(category.id)
                        if (category.id === 'all') {
                          router.push('/insights')
                        } else {
                          router.push(`/insights#${category.id}`)
                        }
                      }}
                      className={`flex items-center space-x-1.5 px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 shadow-md ${activeCategory === category.id
                        ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white scale-105'
                        : 'bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-950 hover:shadow-lg'
                        }`}
                    >
                      <IconComponent size={14} />
                      <span>{category.name}</span>
                    </button>
                  )
                })}
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Insights Grid */}
        <section className="pt-8 pb-20 bg-gray-50 dark:bg-gray-950">
          <div className="container">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
              >
                {filteredInsights.length > 0 ? (
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredInsights.map((insight, index) => (
                      <motion.article
                        key={insight.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: Math.min(index, 5) * 0.06, duration: 0.45 }}
                        className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 group flex flex-col"
                      >
                        {/* Image */}
                        <div 
                          className={`relative h-48 bg-gradient-to-br ${getCategoryColor(insight.category)} overflow-hidden cursor-pointer group/image`}
                          onClick={() => setPreviewInsight(insight.id)}
                        >
                          {insight.image ? (
                            <ProtectedBlogImage
                              src={insight.image}
                              alt={insight.imageAlt || insight.title}
                              title={insight.imageTitle || insight.title}
                              variant="thumb"
                              priority={index < 6}
                              className="w-full h-full"
                              imgClassName="w-full h-full object-cover transition-transform duration-500 group-hover/image:scale-110"
                            />
                          ) : (
                            <div className="absolute inset-0 flex items-center justify-center">
                              <BookOpen className="text-white/50" size={64} />
                            </div>
                          )}
                          {/* Quick View Overlay */}
                          <div className="absolute inset-0 z-[3] bg-black/40 opacity-0 group-hover/image:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                            <div className="bg-white/20 backdrop-blur-md text-white px-4 py-2 rounded-full font-medium flex items-center space-x-2">
                              <Maximize2 size={16} />
                              <span>Quick View</span>
                            </div>
                          </div>
                          {/* Category Badge */}
                          <div className="absolute top-4 left-4 z-[2]">
                            <span className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm text-gray-900 dark:text-gray-100 px-3 py-1 rounded-full text-xs font-semibold uppercase">
                              {insight.category.replace('-', ' ')}
                            </span>
                          </div>
                        </div>

                        {/* Content */}
                        <div className="p-6 flex-grow flex flex-col">
                          <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400 mb-4">
                            <div className="flex items-center space-x-1">
                              <Calendar size={14} />
                              <span>{insight.date}</span>
                            </div>
                            <span>•</span>
                            <span>{insight.readTime}</span>
                          </div>

                          <Link href={`/insights/${insight.id}`} className="block">
                            <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-3 group-hover:text-blue-600 transition-colors duration-300 cursor-pointer">
                              {insight.title}
                            </h3>
                          </Link>

                          <p className="text-gray-600 dark:text-gray-400 mb-4 leading-relaxed line-clamp-3 transition-colors duration-300">
                            {insight.excerpt}
                          </p>

                          <div className="mt-auto flex items-center justify-between">
                            <BlogAuthorLogo author={insight.author} variant="card" />

                            <Link
                              href={`/insights/${insight.id}`}
                              className="group/btn flex items-center space-x-2 text-blue-600 font-semibold hover:text-blue-700 transition-colors dark:text-blue-400 dark:hover:text-blue-300"
                            >
                              <span>Read More</span>
                              <ArrowRight
                                size={16}
                                className="transition-transform group-hover/btn:translate-x-1"
                              />
                            </Link>
                          </div>
                        </div>
                      </motion.article>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-20 bg-white dark:bg-gray-900 rounded-3xl border border-gray-200/60 p-8 shadow-sm dark:border-gray-700">
                    <BookOpen className="mx-auto text-blue-500/80 mb-6 animate-pulse" size={64} />
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2 transition-colors duration-300">Content coming soon</h3>
                    <p className="text-gray-500 dark:text-gray-400 max-w-md mx-auto">We are currently curating and producing high-quality {activeCategory === 'white-papers' ? 'white papers' : activeCategory === 'case-studies' ? 'case studies' : activeCategory === 'articles' ? 'articles' : activeCategory} for you. Check back soon!</p>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="max-w-4xl mx-auto text-center text-white"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Want to Learn More?
              </h2>
              <p className="text-xl text-blue-100 mb-8">
                Subscribe to our newsletter to receive the latest insights, articles, and updates
                directly in your inbox.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/contact"
                  className="bg-white dark:bg-gray-900 text-blue-600 px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 transition-colors shadow-lg inline-flex items-center justify-center space-x-2 dark:text-blue-400"
                >
                  <span>Contact Us</span>
                  <ArrowRight size={20} />
                </Link>
                <Link
                  href="/about"
                  className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold hover:bg-white hover:text-blue-600 transition-colors inline-flex items-center justify-center space-x-2"
                >
                  <span>About Seyyone</span>
                </Link>
              </div>
            </motion.div>
          </div>
        </section>


      </main>

      {/* Quick View Modal */}
      <AnimatePresence>
        {previewInsight && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center px-4 py-6 bg-black/60 backdrop-blur-sm"
            onClick={() => setPreviewInsight(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 20, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl w-full max-w-5xl h-[85vh] flex flex-col overflow-hidden relative"
              onClick={e => e.stopPropagation()}
            >
              <div className="flex items-center justify-between p-4 border-b border-gray-100 dark:border-gray-800 bg-gray-50/80 dark:bg-gray-950/80 backdrop-blur-md shrink-0">
                <div className="flex items-center space-x-3">
                  <BookOpen className="text-blue-600 dark:text-blue-400" size={20} />
                  <span className="font-semibold text-gray-900 dark:text-gray-100 transition-colors duration-300">Quick Preview</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Link 
                    href={`/insights/${previewInsight}`}
                    className="text-sm font-medium text-blue-600 hover:text-blue-700 bg-blue-50 dark:bg-blue-900/30 px-4 py-2 rounded-lg transition-colors flex items-center space-x-2 mr-2 dark:text-blue-400 dark:hover:text-blue-300"
                  >
                    <span>Read Full Page</span>
                    <ArrowRight size={14} />
                  </Link>
                  <button
                    onClick={() => setPreviewInsight(null)}
                    className="p-2 text-gray-500 dark:text-gray-400 hover:text-red-500 hover:bg-red-50 dark:bg-red-900/30 rounded-full transition-colors"
                  >
                    <X size={20} />
                  </button>
                </div>
              </div>
              <div className="flex-grow bg-white dark:bg-gray-900 relative">
                {/* Loader while iframe loads */}
                <div className="absolute inset-0 flex items-center justify-center bg-gray-50 dark:bg-gray-950">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                </div>
                <iframe 
                  src={`/insights/${previewInsight}?modal=true`} 
                  className="w-full h-full relative z-10 border-0 bg-white dark:bg-gray-900"
                  title="Blog Preview"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </>
  )
}

export default function InsightsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading insights...</div>}>
      <InsightsContent />
    </Suspense>
  )
}
