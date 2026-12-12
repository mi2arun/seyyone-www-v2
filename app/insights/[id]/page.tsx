import { insightPosts } from '@/lib/insights/insight-data'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import FaqAccordionSection from '@/components/FaqAccordionSection'
import { BlogAuthorLogo } from '@/components/insights/BlogBrandEnhancements'
import ProtectedBlogImage from '@/components/insights/ProtectedBlogImage'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight, Calendar, Tag, BookOpen } from 'lucide-react'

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

export default function InsightPage({ params, searchParams }: InsightPageProps) {
    const postIndex = insightPosts.findIndex((p) => p.id === params.id)
    
    if (postIndex === -1) {
        notFound()
    }

    const post = insightPosts[postIndex]
    const isModal = searchParams?.modal === 'true'

    const prevPost = postIndex > 0 ? insightPosts[postIndex - 1] : null;
    const nextPost = postIndex < insightPosts.length - 1 ? insightPosts[postIndex + 1] : null;

    // Separate FAQs from blog article content so FAQs only render in the dedicated FAQ accordion section
    const extractedFaqs: { question: string; answer: string }[] = Array.isArray(post.faqs) ? post.faqs : [];
    const articleHtml = post.content.replace(/<h3>Frequently Asked Questions<\/h3>[\s\S]*?(?=<p><strong>|$)/i, '');

    if (extractedFaqs.length === 0) {
        const faqSectionMatch = post.content.match(/<h3>Frequently Asked Questions<\/h3>([\s\S]*)$/i);
        if (faqSectionMatch) {
            const qaRegex = /<h4>([\s\S]*?)<\/h4>\s*<p>([\s\S]*?)<\/p>/gi;
            let qaMatch;
            while ((qaMatch = qaRegex.exec(faqSectionMatch[1])) !== null) {
                const question = qaMatch[1].replace(/<[^>]+>/g, '').replace(/^\d+\.\s*/, '').trim();
                const answer = qaMatch[2].replace(/<[^>]+>/g, '').trim();
                if (question && answer) {
                    extractedFaqs.push({ question, answer });
                }
            }
        }
    }

    const breadcrumbSchema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://seyyone.com" },
            { "@type": "ListItem", "position": 2, "name": "Insights", "item": "https://seyyone.com/insights" },
            { "@type": "ListItem", "position": 3, "name": post.title, "item": `https://seyyone.com/insights/${post.id}` }
        ]
    };

    const faqSchema = extractedFaqs.length > 0 ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": extractedFaqs.map(item => ({
            "@type": "Question",
            "name": item.question,
            "acceptedAnswer": {
                "@type": "Answer",
                "text": item.answer
            }
        }))
    } : null;

    // Get more related posts (balanced number to match average content height)
    const relatedPosts = [...insightPosts].filter(p => p.id !== post.id).sort((a,b) => (a.category === post.category ? -1 : 1)).slice(0, 4);

    const popularTags = [
        { name: 'Medical Billing', href: '/medical/medical-billing' },
        { name: 'EHR/EMR', href: '/medical/ehr-emr' },
        { name: 'AI Solutions', href: '/technology/ai-ml-solutions' },
        { name: 'Software Services', href: '/technology/software-services' },
        { name: 'Transcription', href: '/medical/medical-transcription' },
        { name: 'Medical Scribe', href: '/medical/medical-scribe' },
        { name: 'Record Summarization', href: '/medical/medical-record-summarization' },
        { name: 'Peer Review Summary', href: '/medical/peer-review-summary' },
        { name: 'APS Summary', href: '/medical/aps-summary' },
        { name: 'Cloud Solutions', href: '/technology/cloud-solutions' },
        { name: 'Mobile Solutions', href: '/technology/mobile-solutions' },
        { name: 'Talent Management', href: '/technology/talent-management' },
        { name: 'Remote Hardware Infra', href: '/technology/remote-hardware-infra' },
        { name: 'Analytics & Reporting', href: '/technology/analytics-reporting' },
        { name: 'Data Security', href: '/hipaa-compliance' },
        { name: 'HIPAA Compliance', href: '/hipaa-compliance' },
        { name: 'Revenue Cycle', href: '/medical/medical-billing' },
        { name: 'Healthcare IT', href: '/technology' },
        { name: 'Cloud Migration', href: '/technology/cloud-solutions' },
        { name: 'Telemedicine', href: '/technology/software-services' },
        { name: 'Patient Care', href: '/medical/medical-scribe' },
        { name: 'App Development', href: '/technology/mobile-solutions' },
        { name: 'Big Data', href: '/technology/analytics-reporting' },
        { name: 'Machine Learning', href: '/technology/ai-ml-solutions' },
        { name: 'Virtual Assistants', href: '/medical/medical-scribe' }
    ]

    const prevNextNav = !isModal && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            {prevPost ? (
                <Link href={`/insights/${prevPost.id}`} className="group flex flex-col w-full sm:w-1/2 p-4 rounded-2xl hover:bg-white dark:hover:bg-gray-900 hover:shadow-md border border-gray-100 dark:border-gray-800 hover:border-blue-100 transition-all bg-gray-50/50 dark:bg-gray-950/50">
                    <span className="text-xs text-gray-500 dark:text-gray-400 mb-1 flex items-center uppercase tracking-wider font-semibold"><ArrowLeft className="w-3 h-3 mr-1 group-hover:-translate-x-1 transition-transform" /> Previous Post</span>
                    <span className="font-bold text-gray-900 dark:text-gray-100 line-clamp-1 group-hover:text-blue-600 transition-colors">{prevPost.title}</span>
                </Link>
            ) : <div className="w-full sm:w-1/2 p-4"></div>}
            
            {nextPost ? (
                <Link href={`/insights/${nextPost.id}`} className="group flex flex-col items-end text-right w-full sm:w-1/2 p-4 rounded-2xl hover:bg-white dark:hover:bg-gray-900 hover:shadow-md border border-gray-100 dark:border-gray-800 hover:border-blue-100 transition-all bg-gray-50/50 dark:bg-gray-950/50">
                    <span className="text-xs text-gray-500 dark:text-gray-400 mb-1 flex items-center uppercase tracking-wider font-semibold">Next Post <ArrowRight className="w-3 h-3 ml-1 group-hover:translate-x-1 transition-transform" /></span>
                    <span className="font-bold text-gray-900 dark:text-gray-100 line-clamp-1 group-hover:text-blue-600 transition-colors">{nextPost.title}</span>
                </Link>
            ) : <div className="w-full sm:w-1/2 p-4"></div>}
        </div>
    );

    return (
        <>
            {!isModal && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />}
            {!isModal && faqSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />}
            {!isModal && <Navigation />}
            <main className={`${isModal ? 'py-6' : 'pt-24 pb-20'} bg-gray-50 dark:bg-gray-950`}>
                {/* Hero / Header */}
                <div className="bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800">
                    <div className="container py-12">
                        <div className="max-w-4xl mx-auto">
                            {!isModal && (
                                <Link
                                    href="/insights"
                                    className="inline-flex items-center text-gray-600 dark:text-gray-400 hover:text-blue-600 transition-colors mb-8 group"
                                >
                                    <ArrowLeft className="w-4 h-4 mr-2 transition-transform group-hover:-translate-x-1" />
                                    Back to Insights
                                </Link>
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
                            {/* Top Navigation */}
                            {prevNextNav}

                            <article
                                className="bg-white dark:bg-gray-900 p-8 md:p-12 rounded-3xl shadow-xl blog-content max-w-none"
                                dangerouslySetInnerHTML={{ __html: articleHtml }}
                            />

                            {/* Bottom Navigation */}
                            {prevNextNav}
                        </div>

                        {/* Sidebar */}
                        <aside className="lg:w-1/3 space-y-8 sticky top-28 self-start">
                            {/* Tags / Topics */}
                            <div className="bg-white dark:bg-gray-900 p-6 rounded-3xl shadow-md border border-gray-100 dark:border-gray-800">
                                <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-4 flex items-center">
                                    <Tag className="w-5 h-5 mr-2 text-blue-600 dark:text-blue-400" />
                                    Explore Topics
                                </h3>
                                <div className="flex flex-wrap gap-2">
                                    {popularTags.map(tag => (
                                        <Link key={tag.name} href={tag.href} target={isModal ? "_parent" : "_self"} className="bg-gray-50 dark:bg-gray-950 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 px-3 py-1.5 rounded-lg text-sm hover:bg-blue-50 dark:bg-blue-900/30 hover:text-blue-700 hover:border-blue-200 transition-colors">
                                            {tag.name}
                                        </Link>
                                    ))}
                                </div>
                            </div>

                            {/* Related Posts */}
                            <div className="bg-white dark:bg-gray-900 p-6 rounded-3xl shadow-md border border-gray-100 dark:border-gray-800">
                                <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-4 flex items-center">
                                    <BookOpen className="w-5 h-5 mr-2 text-blue-600 dark:text-blue-400" />
                                    Related Reads
                                </h3>
                                <div className="space-y-6">
                                    {relatedPosts.map(rp => (
                                        <div key={rp.id} className="group">
                                            <Link href={`/insights/${rp.id}`} target={isModal ? "_parent" : "_self"} className="block">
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
                                                <h4 className="font-bold text-gray-900 dark:text-gray-100 group-hover:text-blue-600 transition-colors line-clamp-2 text-sm mb-1">{rp.title}</h4>
                                                <p className="text-xs text-gray-500 dark:text-gray-400">{rp.readTime}</p>
                                            </Link>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </aside>
                    </div>
                </div>

                {/* Dedicated FAQ Section - Completely Separate from Blog Column */}
                <FaqAccordionSection faqs={extractedFaqs} />
            </main>
            {!isModal && <Footer />}
        </>
    )
}
