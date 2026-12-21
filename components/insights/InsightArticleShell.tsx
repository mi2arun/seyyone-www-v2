'use client'

import Link from 'next/link'
import { Calendar, Tag, BookOpen } from 'lucide-react'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import FaqAccordionSection, { FaqItem } from '@/components/FaqAccordionSection'
import { BlogAuthorLogo } from '@/components/insights/BlogBrandEnhancements'
import ProtectedBlogImage from '@/components/insights/ProtectedBlogImage'

export interface InsightPostSummary {
  id: string
  category: string
  title: string
  author: string
  date: string
  readTime: string
  image: string
  imageAlt?: string
  imageTitle?: string
}

export interface InsightPostLink {
  id: string
  title: string
}

export interface RelatedInsightCard {
  id: string
  title: string
  readTime: string
  image: string
  imageAlt?: string
  imageTitle?: string
}

interface InsightArticleShellProps {
  post: InsightPostSummary
  articleHtml: string
  extractedFaqs: FaqItem[]
  prevPost: InsightPostLink | null
  nextPost: InsightPostLink | null
  relatedPosts: RelatedInsightCard[]
  isModal: boolean
}

const POPULAR_TOPICS = [
  { name: 'Medical Billing', href: '/medical/medical-billing' },
  { name: 'EHR / EMR', href: '/medical/ehr-emr' },
  { name: 'Medical Scribe', href: '/medical/medical-scribe' },
  { name: 'Transcription', href: '/medical/medical-transcription' },
  { name: 'Record Summarization', href: '/medical/medical-record-summarization' },
  { name: 'Peer Review', href: '/medical/peer-review-summary' },
  { name: 'AI & ML Solutions', href: '/technology/ai-ml-solutions' },
  { name: 'HIPAA Compliance', href: '/hipaa-compliance' },
]

export default function InsightArticleShell({
  post,
  articleHtml,
  extractedFaqs,
  prevPost,
  nextPost,
  relatedPosts,
  isModal,
}: InsightArticleShellProps) {
  const prevNextNav = !isModal && (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
      {prevPost ? (
        <Link
          href={`/insights/${prevPost.id}`}
          className="group flex flex-col w-full sm:w-1/2 p-4 rounded-2xl hover:bg-white dark:hover:bg-gray-900 hover:shadow-md border border-gray-100 dark:border-gray-800 hover:border-blue-100 transition-all bg-gray-50/50 dark:bg-gray-950/50"
        >
          <span className="text-xs text-gray-500 dark:text-gray-400 mb-1 flex items-center uppercase tracking-wider font-semibold">
            <span aria-hidden="true" className="mr-1 transition-transform group-hover:-translate-x-1">←</span> Previous Post
          </span>
          <span className="font-bold text-gray-900 dark:text-gray-100 line-clamp-1 group-hover:text-blue-600 transition-colors">
            {prevPost.title}
          </span>
        </Link>
      ) : (
        <div className="w-full sm:w-1/2 p-4" />
      )}

      {nextPost ? (
        <Link
          href={`/insights/${nextPost.id}`}
          className="group flex flex-col items-end text-right w-full sm:w-1/2 p-4 rounded-2xl hover:bg-white dark:hover:bg-gray-900 hover:shadow-md border border-gray-100 dark:border-gray-800 hover:border-blue-100 transition-all bg-gray-50/50 dark:bg-gray-950/50"
        >
          <span className="text-xs text-gray-500 dark:text-gray-400 mb-1 flex items-center uppercase tracking-wider font-semibold">
            Next Post <span aria-hidden="true" className="ml-1 transition-transform group-hover:translate-x-1">→</span>
          </span>
          <span className="font-bold text-gray-900 dark:text-gray-100 line-clamp-1 group-hover:text-blue-600 transition-colors">
            {nextPost.title}
          </span>
        </Link>
      ) : (
        <div className="w-full sm:w-1/2 p-4" />
      )}
    </div>
  )

  return (
    <>
      {!isModal && <Navigation />}
      <main className={`${isModal ? 'py-6' : 'pt-24 pb-20'} bg-gray-50 dark:bg-gray-950`}>
        {/* Hero / Header */}
        <div className="bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800">
          <div className="container py-12">
            <div className="max-w-4xl mx-auto">
              {!isModal && (
                <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 mb-8">
                  <Link href="/" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                    Home
                  </Link>
                  <span aria-hidden="true" className="text-gray-400">/</span>
                  <Link
                    href="/insights"
                    className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    Insights
                  </Link>
                </div>
              )}
              <div className="flex items-center space-x-2 mb-6">
                <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider dark:bg-blue-900/40 dark:text-blue-300">
                  {post.category.replace('-', ' ')}
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-gray-100 mb-8 leading-tight">
                {post.title}
              </h1>
              <div className="flex flex-wrap items-center gap-6 text-gray-600 dark:text-gray-400 pb-4">
                <BlogAuthorLogo author={post.author} variant="detail" />
                <div className="flex items-center">
                  <Calendar className="w-5 h-5 mr-2 text-blue-600 dark:text-blue-400" />
                  <span>{post.date}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Cover Image */}
        {post.image && (
          <div className="container py-8">
            <div className="max-w-4xl mx-auto">
              <div className="overflow-hidden rounded-3xl shadow-lg bg-white dark:bg-gray-900">
                <ProtectedBlogImage
                  src={post.image}
                  alt={post.imageAlt || post.title}
                  title={post.imageTitle || post.title}
                  variant="full"
                  priority={true}
                  imgClassName="w-full h-auto block"
                />
              </div>
            </div>
          </div>
        )}

        {/* Content Section with Sidebar */}
        <div className="container py-8">
          <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-12">
            {/* Main Article */}
            <div className="lg:w-2/3 flex flex-col gap-8">
              <article
                className="bg-white dark:bg-gray-900 p-8 md:p-12 rounded-3xl shadow-xl blog-content max-w-none"
                dangerouslySetInnerHTML={{ __html: articleHtml }}
              />
              {prevNextNav}
            </div>

            {/* Sidebar */}
            <aside className="lg:w-1/3 space-y-8 sticky top-28 self-start">
              <div className="bg-white dark:bg-gray-900 p-6 rounded-3xl shadow-md border border-gray-100 dark:border-gray-800">
                <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-4 flex items-center">
                  <Tag className="w-5 h-5 mr-2 text-blue-600 dark:text-blue-400" />
                  Explore Topics
                </h3>
                <div className="flex flex-wrap gap-2">
                  {POPULAR_TOPICS.map((tag) => (
                    <Link
                      key={tag.name}
                      href={tag.href}
                      target={isModal ? '_parent' : '_self'}
                      className="bg-gray-50 dark:bg-gray-950 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 px-3 py-1.5 rounded-lg text-sm hover:bg-blue-50 dark:bg-blue-900/30 hover:text-blue-700 hover:border-blue-200 transition-colors"
                    >
                      {tag.name}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="bg-white dark:bg-gray-900 p-6 rounded-3xl shadow-md border border-gray-100 dark:border-gray-800">
                <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-4 flex items-center">
                  <BookOpen className="w-5 h-5 mr-2 text-blue-600 dark:text-blue-400" />
                  Related Reads
                </h3>
                <div className="space-y-6">
                  {relatedPosts.map((rp) => (
                    <div key={rp.id} className="group">
                      <Link
                        href={`/insights/${rp.id}`}
                        target={isModal ? '_parent' : '_self'}
                        className="block"
                      >
                        {rp.image && (
                          <div className="w-full h-32 rounded-xl overflow-hidden mb-3">
                            <ProtectedBlogImage
                              src={rp.image}
                              alt={rp.imageAlt || rp.title}
                              title={rp.imageTitle || rp.title}
                              variant="thumb"
                              priority={false}
                              className="w-full h-full"
                              imgClassName="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                          </div>
                        )}
                        <h4 className="font-bold text-gray-900 dark:text-gray-100 group-hover:text-blue-600 transition-colors line-clamp-2 text-sm mb-1">
                          {rp.title}
                        </h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{rp.readTime}</p>
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>

        {/* Dedicated FAQ Section */}
        <FaqAccordionSection faqs={extractedFaqs} />
      </main>
      {!isModal && <Footer />}
    </>
  )
}
