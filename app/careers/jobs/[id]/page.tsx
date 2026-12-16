import type { Metadata } from 'next'
import { jobPositions, activeJobPositions, pastJobPositions } from '@/lib/career/job-data'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight, Clock, MapPin, Briefcase, Calendar, Lock } from 'lucide-react'
import ApplyButton from '@/components/ApplyButton'

interface JobPageProps {
    params: {
        id: string
    }
    searchParams?: {
        modal?: string
    }
}

export async function generateStaticParams() {
    return jobPositions.map((job) => ({
        id: job.id,
    }))
}

export async function generateMetadata({ params }: JobPageProps): Promise<Metadata> {
    const job = jobPositions.find((j) => j.id === params.id)
    if (!job) {
        return {
            title: 'Opening Not Found | Seyyone Careers',
            robots: { index: false, follow: false },
        }
    }
    const isInactive = job.status === 'inactive'
    const cleanDesc = job.description.replace(/\s+/g, ' ').trim()
    const description = cleanDesc.length > 158 ? `${cleanDesc.slice(0, 155).trimEnd()}...` : cleanDesc
    const suffix = isInactive ? ' (Past Opening)' : ''

    return {
        title: `${job.title}${suffix} | Seyyone Careers`,
        description,
        alternates: {
            canonical: `/careers/jobs/${job.id}`,
        },
        robots: {
            index: !isInactive,
            follow: true,
        },
        openGraph: {
            title: `${job.title} — ${job.location}${job.shift ? ` (${job.shift})` : ''} | Seyyone`,
            description,
            url: `/careers/jobs/${job.id}`,
            type: 'website',
        },
    }
}

export default function JobPage({ params, searchParams }: JobPageProps) {
    const job = jobPositions.find((j) => j.id === params.id)

    if (!job) {
        notFound()
    }

    const isInactive = job.status === 'inactive'
    const isModal = searchParams?.modal === 'true'
    const cohort = isInactive ? pastJobPositions : activeJobPositions
    const cohortIndex = cohort.findIndex((j) => j.id === job.id)
    const prevJob = cohortIndex > 0 ? cohort[cohortIndex - 1] : null
    const nextJob = cohortIndex >= 0 && cohortIndex < cohort.length - 1 ? cohort[cohortIndex + 1] : null

    const jobSchemaGraph = !isModal ? {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'BreadcrumbList',
                itemListElement: [
                    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://seyyone.com' },
                    { '@type': 'ListItem', position: 2, name: 'Careers', item: 'https://seyyone.com/careers' },
                    { '@type': 'ListItem', position: 3, name: job.title, item: `https://seyyone.com/careers/jobs/${job.id}` },
                ],
            },
            ...(!isInactive ? [{
                '@type': 'JobPosting',
                title: job.title,
                description: job.description,
                datePosted: job.postedDate,
                employmentType: 'FULL_TIME',
                hiringOrganization: {
                    '@type': 'Organization',
                    name: 'Seyyone',
                    sameAs: 'https://seyyone.com',
                },
                jobLocation: {
                    '@type': 'Place',
                    address: {
                        '@type': 'PostalAddress',
                        addressLocality: 'Coimbatore',
                        addressRegion: 'Tamil Nadu',
                        addressCountry: 'IN',
                    },
                },
            }] : []),
        ],
    } : null

    return (
        <>
            {jobSchemaGraph && (
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(jobSchemaGraph) }}
                />
            )}
            {!isModal && <Navigation />}
            <main className={isModal ? 'py-6 bg-white dark:bg-gray-900' : 'pt-24 pb-20 bg-gray-50 dark:bg-gray-950'}>
                {/* Job Header */}
                <div className="bg-gradient-to-br from-purple-50 via-white to-blue-50 border-b border-gray-100 dark:border-gray-800 dark:from-gray-950 dark:via-gray-950 dark:to-gray-900">
                    <div className="container py-12">
                        {!isModal && (
                            <div className="flex justify-between items-center mb-8">
                                <Link
                                    href={isInactive ? '/careers#past-openings' : '/careers#current-openings'}
                                    className="inline-flex items-center text-gray-600 dark:text-gray-400 hover:text-purple-600 transition-colors group bg-white dark:bg-gray-900 px-4 py-2 rounded-lg shadow-sm border border-gray-100 dark:border-gray-800"
                                >
                                    <ArrowLeft className="w-4 h-4 mr-2 transition-transform group-hover:-translate-x-1" />
                                    {isInactive ? 'Back to Past Openings' : 'Back to Current Openings'}
                                </Link>

                                <div className="flex items-center space-x-2">
                                    {prevJob && (
                                        <Link href={`/careers/jobs/${prevJob.id}`} className="p-2 bg-white dark:bg-gray-900 rounded-lg shadow-sm border border-gray-100 dark:border-gray-800 text-gray-600 dark:text-gray-400 hover:text-purple-600 hover:border-purple-200 transition-all group" title="Previous Role">
                                            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-0.5 transition-transform" />
                                        </Link>
                                    )}
                                    {nextJob && (
                                        <Link href={`/careers/jobs/${nextJob.id}`} className="p-2 bg-white dark:bg-gray-900 rounded-lg shadow-sm border border-gray-100 dark:border-gray-800 text-gray-600 dark:text-gray-400 hover:text-purple-600 hover:border-purple-200 transition-all group" title="Next Role">
                                            <ArrowRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
                                        </Link>
                                    )}
                                </div>
                            </div>
                        )}

                        <div className="max-w-4xl mx-auto">
                            <div className="mb-4">
                                {isInactive ? (
                                    <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-slate-200 text-slate-800 dark:bg-slate-800 dark:text-slate-200">
                                        <Lock size={13} />
                                        <span>Past Opening • Applications Closed</span>
                                    </span>
                                ) : (
                                    <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300">
                                        <span className="w-2 h-2 rounded-full bg-emerald-500" />
                                        <span>Current Opening • Actively Hiring</span>
                                    </span>
                                )}
                            </div>

                            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-6">{job.title}</h1>

                            <div className="flex flex-wrap gap-6 text-gray-600 dark:text-gray-400 mb-8">
                                <div className="flex items-center">
                                    <Briefcase className="w-5 h-5 mr-2 text-purple-600 dark:text-purple-400" />
                                    <span>{job.department}</span>
                                </div>
                                <div className="flex items-center">
                                    <Clock className="w-5 h-5 mr-2 text-purple-600 dark:text-purple-400" />
                                    <span>{job.type}</span>
                                </div>
                                <div className="flex items-center">
                                    <MapPin className="w-5 h-5 mr-2 text-purple-600 dark:text-purple-400" />
                                    <span>{job.location}</span>
                                </div>
                                {job.shift && (
                                    <div className="flex items-center">
                                        <Clock className="w-5 h-5 mr-2 text-indigo-600 dark:text-indigo-400" />
                                        <span>{job.shift}</span>
                                    </div>
                                )}
                                <div className="flex items-center">
                                    <Calendar className="w-5 h-5 mr-2 text-purple-600 dark:text-purple-400" />
                                    <span>Posted {job.postedDate}</span>
                                </div>
                            </div>


                        </div>
                    </div>
                </div>

                {/* Job Content */}
                <div className="container py-16">
                    <div className="max-w-4xl mx-auto grid md:grid-cols-[1fr_300px] gap-12">

                        {/* Main Content */}
                        <div className="space-y-12">
                            <section>
                                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">About the Role</h2>
                                <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-lg">{job.description}</p>
                            </section>

                            <section>
                                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">Key Responsibilities</h2>
                                <ul className="space-y-3">
                                    {job.responsibilities.map((item, index) => (
                                        <li key={index} className="flex items-start">
                                            <span className="w-1.5 h-1.5 bg-purple-600 rounded-full mt-2.5 mr-3 flex-shrink-0"></span>
                                            <span className="text-gray-600 dark:text-gray-400 leading-relaxed">{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </section>

                            <section>
                                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">Requirements</h2>
                                <ul className="space-y-3">
                                    {job.requirements.map((item, index) => (
                                        <li key={index} className="flex items-start">
                                            <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2.5 mr-3 flex-shrink-0"></span>
                                            <span className="text-gray-600 dark:text-gray-400 leading-relaxed">{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </section>

                            {job.skills && job.skills.length > 0 && (
                                <section>
                                    <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">Key Skills</h2>
                                    <ul className="space-y-3">
                                        {job.skills.map((item, index) => (
                                            <li key={index} className="flex items-start">
                                                <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full mt-2.5 mr-3 flex-shrink-0"></span>
                                                <span className="text-gray-600 dark:text-gray-400 leading-relaxed">{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </section>
                            )}

                            <section>
                                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">Benefits &amp; Perks</h2>
                                <ul className="space-y-3">
                                    {job.benefits.map((item, index) => (
                                        <li key={index} className="flex items-start">
                                            <span className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2.5 mr-3 flex-shrink-0"></span>
                                            <span className="text-gray-600 dark:text-gray-400 leading-relaxed">{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </section>

                        </div>

                        {/* Sidebar */}
                        <div className="space-y-8">
                            <div className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow-md border border-gray-100 dark:border-gray-800 sticky top-24">
                                <h3 className="font-bold text-gray-900 dark:text-gray-100 mb-4">Job Summary</h3>
                                <div className="space-y-4 text-sm">
                                    <div>
                                        <span className="block text-gray-500 dark:text-gray-400 mb-1">Status</span>
                                        <span className={`font-semibold ${isInactive ? 'text-slate-600 dark:text-slate-300' : 'text-emerald-600 dark:text-emerald-400'}`}>
                                            {isInactive ? 'Closed (Past Opening)' : 'Open (Actively Hiring)'}
                                        </span>
                                    </div>
                                    <div>
                                        <span className="block text-gray-500 dark:text-gray-400 mb-1">Department</span>
                                        <span className="font-medium text-gray-900 dark:text-gray-100">{job.department}</span>
                                    </div>
                                    <div>
                                        <span className="block text-gray-500 dark:text-gray-400 mb-1">Employment Type</span>
                                        <span className="font-medium text-gray-900 dark:text-gray-100">{job.type}</span>
                                    </div>
                                    <div>
                                        <span className="block text-gray-500 dark:text-gray-400 mb-1">Work Mode</span>
                                        <span className="font-medium text-gray-900 dark:text-gray-100">{job.location}</span>
                                    </div>
                                    {job.shift && (
                                        <div>
                                            <span className="block text-gray-500 dark:text-gray-400 mb-1">Work Shift</span>
                                            <span className="font-medium text-gray-900 dark:text-gray-100">{job.shift}</span>
                                        </div>
                                    )}
                                    <div>
                                        <span className="block text-gray-500 dark:text-gray-400 mb-1">Experience</span>
                                        <span className="font-medium text-gray-900 dark:text-gray-100">{job.experience}</span>
                                    </div>
                                    <div className="pt-4 mt-4 border-t border-gray-100 dark:border-gray-800">
                                        {isInactive ? (
                                            <div className="space-y-3">
                                                <div className="p-3 rounded-lg bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 text-xs leading-relaxed flex items-start gap-2">
                                                    <Lock size={14} className="mt-0.5 shrink-0" />
                                                    <span>This role is currently closed and archived under Past Openings.</span>
                                                </div>
                                                <Link
                                                    href="/careers#current-openings"
                                                    target={isModal ? '_parent' : '_self'}
                                                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-purple-600 hover:bg-purple-700 text-white font-semibold transition-colors"
                                                >
                                                    <span>View Current Openings</span>
                                                    <ArrowRight size={15} />
                                                </Link>
                                            </div>
                                        ) : (
                                            <ApplyButton jobTitle={job.title} />
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>

                    {/* Navigation - Stroll from one role to another */}
                    {!isModal && (
                        <div className="mt-16 pt-8 border-t border-gray-200 dark:border-gray-700 flex flex-col sm:flex-row items-center justify-between gap-4 max-w-4xl mx-auto w-full">
                            {prevJob ? (
                                <Link href={`/careers/jobs/${prevJob.id}`} className="group flex flex-col w-full sm:w-1/2 p-4 rounded-2xl hover:bg-white dark:hover:bg-gray-900 hover:shadow-md border border-gray-100 dark:border-gray-700 hover:border-purple-200 dark:hover:border-purple-500 transition-all bg-white dark:bg-gray-900 shadow-sm">
                                    <span className="text-xs text-gray-500 dark:text-gray-400 mb-1 flex items-center uppercase tracking-wider font-semibold"><ArrowLeft className="w-3 h-3 mr-1 group-hover:-translate-x-1 transition-transform" /> Previous Role</span>
                                    <span className="font-bold text-gray-900 dark:text-gray-100 line-clamp-1 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">{prevJob.title}</span>
                                </Link>
                            ) : <div className="w-full sm:w-1/2 p-4"></div>}
                            
                            {nextJob ? (
                                <Link href={`/careers/jobs/${nextJob.id}`} className="group flex flex-col items-end text-right w-full sm:w-1/2 p-4 rounded-2xl hover:bg-white dark:hover:bg-gray-900 hover:shadow-md border border-gray-100 dark:border-gray-700 hover:border-purple-200 dark:hover:border-purple-500 transition-all bg-white dark:bg-gray-900 shadow-sm">
                                    <span className="text-xs text-gray-500 dark:text-gray-400 mb-1 flex items-center uppercase tracking-wider font-semibold">Next Role <ArrowRight className="w-3 h-3 ml-1 group-hover:translate-x-1 transition-transform" /></span>
                                    <span className="font-bold text-gray-900 dark:text-gray-100 line-clamp-1 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">{nextJob.title}</span>
                                </Link>
                            ) : <div className="w-full sm:w-1/2 p-4"></div>}
                        </div>
                    )}
                </div>
            </main>
            {!isModal && <Footer />}
        </>
    )
}
