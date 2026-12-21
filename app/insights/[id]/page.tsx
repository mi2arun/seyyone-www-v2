import type { Metadata } from 'next'
import { insightPosts } from '@/lib/insights/insight-data'
import InsightArticleShell from '@/components/insights/InsightArticleShell'
import { notFound } from 'next/navigation'

interface InsightPageProps {
  params: {
    id: string
  }
  searchParams: {
    modal?: string
  }
}

export async function generateStaticParams() {
  return insightPosts.map((post) => ({
    id: post.id,
  }))
}

export async function generateMetadata({ params }: InsightPageProps): Promise<Metadata> {
  const post = insightPosts.find((p) => p.id === params.id)
  if (!post) {
    return {
      title: 'Insight Not Found | Seyyone',
      robots: { index: false, follow: false },
    }
  }
  const cleanExcerpt = post.excerpt.replace(/\s+/g, ' ').trim()
  const description = cleanExcerpt.length > 158 ? `${cleanExcerpt.slice(0, 155).trimEnd()}...` : cleanExcerpt
  const title = post.title.length > 56 ? `${post.title} | Seyyone` : `${post.title} | Seyyone Insights`

  return {
    title,
    description,
    alternates: {
      canonical: `/insights/${post.id}`,
    },
    openGraph: {
      title: post.title,
      description,
      url: `/insights/${post.id}`,
      type: 'article',
      publishedTime: post.date,
      authors: [post.author || 'Seyyone'],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description,
    },
  }
}

export default function InsightPage({ params, searchParams }: InsightPageProps) {
  const postIndex = insightPosts.findIndex((p) => p.id === params.id)

  if (postIndex === -1) {
    notFound()
  }

  const post = insightPosts[postIndex]
  const isModal = searchParams?.modal === 'true'

  const prevPost =
    postIndex > 0 ? { id: insightPosts[postIndex - 1].id, title: insightPosts[postIndex - 1].title } : null
  const nextPost =
    postIndex < insightPosts.length - 1
      ? { id: insightPosts[postIndex + 1].id, title: insightPosts[postIndex + 1].title }
      : null

  const extractedFaqs: { question: string; answer: string }[] = Array.isArray(post.faqs) ? post.faqs : []
  const articleHtml = post.content.replace(/<h3>Frequently Asked Questions<\/h3>[\s\S]*?(?=<p><strong>|$)/i, '')

  if (extractedFaqs.length === 0) {
    const faqSectionMatch = post.content.match(/<h3>Frequently Asked Questions<\/h3>([\s\S]*)$/i)
    if (faqSectionMatch) {
      const qaRegex = /<h4>([\s\S]*?)<\/h4>\s*<p>([\s\S]*?)<\/p>/gi
      let qaMatch
      while ((qaMatch = qaRegex.exec(faqSectionMatch[1])) !== null) {
        const question = qaMatch[1].replace(/<[^>]+>/g, '').replace(/^\d+\.\s*/, '').trim()
        const answer = qaMatch[2].replace(/<[^>]+>/g, '').trim()
        if (question && answer) {
          extractedFaqs.push({ question, answer })
        }
      }
    }
  }

  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        headline: post.title,
        description: post.excerpt,
        datePublished: post.date,
        author: {
          '@type': 'Organization',
          name: post.author || 'Seyyone',
        },
        publisher: {
          '@type': 'Organization',
          name: 'Seyyone',
          url: 'https://seyyone.com',
          logo: {
            '@type': 'ImageObject',
            url: 'https://seyyone.com/logo-blue.png',
          },
        },
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': `https://seyyone.com/insights/${post.id}`,
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://seyyone.com' },
          { '@type': 'ListItem', position: 2, name: 'Insights', item: 'https://seyyone.com/insights' },
          { '@type': 'ListItem', position: 3, name: post.title, item: `https://seyyone.com/insights/${post.id}` },
        ],
      },
      ...(extractedFaqs.length > 0
        ? [
            {
              '@type': 'FAQPage',
              mainEntity: extractedFaqs.map((item) => ({
                '@type': 'Question',
                name: item.question,
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: item.answer,
                },
              })),
            },
          ]
        : []),
    ],
  }

  const rotatedPool = [
    ...insightPosts.slice(postIndex + 1),
    ...insightPosts.slice(0, postIndex),
  ]
  const sameCategory = rotatedPool.filter((p) => p.category === post.category)
  const otherCategory = rotatedPool.filter((p) => p.category !== post.category)
  const relatedPosts = [...sameCategory, ...otherCategory]
    .slice(0, 3)
    .map((p) => ({
      id: p.id,
      title: p.title,
      readTime: p.readTime,
      image: p.image,
      ...(p.imageAlt && p.imageAlt !== p.title ? { imageAlt: p.imageAlt } : {}),
      ...(p.imageTitle && p.imageTitle !== p.title ? { imageTitle: p.imageTitle } : {}),
    }))

  return (
    <>
      {!isModal && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaGraph) }}
        />
      )}
      <InsightArticleShell
        post={{
          id: post.id,
          category: post.category,
          title: post.title,
          author: post.author,
          date: post.date,
          readTime: post.readTime,
          image: post.image,
          ...(post.imageAlt && post.imageAlt !== post.title ? { imageAlt: post.imageAlt } : {}),
          ...(post.imageTitle && post.imageTitle !== post.title ? { imageTitle: post.imageTitle } : {}),
        }}
        articleHtml={articleHtml}
        extractedFaqs={extractedFaqs}
        prevPost={prevPost}
        nextPost={nextPost}
        relatedPosts={relatedPosts}
        isModal={isModal}
      />
    </>
  )
}
