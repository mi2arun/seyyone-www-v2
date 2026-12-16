'use client'

import Link from 'next/link'
import Navigation from '@/components/Navigation'
import { jobPositions, activeJobPositions, pastJobPositions } from '@/lib/career/job-data'
import {
  Heart,
  Sun,
  Users,
  Award,
  Smile,
  Coffee,
  Search,
  Filter,
  Clock,
  Briefcase,
  Calendar,
  Maximize2,
  X,
  ArrowRight,
  ArrowDown,
  Layers,
  Sparkles,
  Moon,
  TrendingUp,
  Archive,
  Building2,
  Home,
  Lock,
  type LucideIcon
} from 'lucide-react'
import React, { useState, useMemo, useEffect, useRef } from 'react'
import {
  motion,
  MotionConfig,
  AnimatePresence,
  useMotionValue,
  useMotionTemplate,
  useScroll,
  useSpring,
  useInView
} from 'framer-motion'

import Footer from '@/components/Footer'
import ApplyButton from '@/components/ApplyButton'
import { buildBreadcrumbSchema } from '@/lib/schema'

function CountUp({ target, suffix = '' }: { target: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.5 })
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!inView) return
    let start = 0
    const duration = 1100
    const startTime = performance.now()
    let frame: number

    const tick = (now: number) => {
      const elapsed = now - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      start = Math.round(eased * target)
      setCount(start)
      if (progress < 1) {
        frame = requestAnimationFrame(tick)
      }
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [inView, target])

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  )
}

interface SpotlightCultureCardProps {
  title: string
  description: string
  icon: LucideIcon
  color: string
  index: number
}

function SpotlightCultureCard({ title, description, icon: Icon, color, index }: SpotlightCultureCardProps) {
  const mouseX = useMotionValue(-999)
  const mouseY = useMotionValue(-999)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    mouseX.set(e.clientX - rect.left)
    mouseY.set(e.clientY - rect.top)
  }

  const handleMouseLeave = () => {
    mouseX.set(-999)
    mouseY.set(-999)
  }

  const spotlight = useMotionTemplate`radial-gradient(280px circle at ${mouseX}px ${mouseY}px, rgba(147, 51, 234, 0.14), transparent 80%)`

  const colorClasses: Record<string, { bg: string; text: string; hoverBg: string; glow: string }> = {
    blue: { bg: 'bg-blue-50 dark:bg-blue-900/30', text: 'text-blue-600 dark:text-blue-400', hoverBg: 'group-hover:bg-blue-600', glow: 'group-hover:shadow-[0_0_24px_rgba(37,99,235,0.45)]' },
    purple: { bg: 'bg-purple-50 dark:bg-purple-900/30', text: 'text-purple-600 dark:text-purple-400', hoverBg: 'group-hover:bg-purple-600', glow: 'group-hover:shadow-[0_0_24px_rgba(147,51,234,0.45)]' },
    green: { bg: 'bg-green-50 dark:bg-green-900/30', text: 'text-green-600 dark:text-green-400', hoverBg: 'group-hover:bg-green-600', glow: 'group-hover:shadow-[0_0_24px_rgba(22,163,74,0.45)]' },
    orange: { bg: 'bg-orange-50 dark:bg-orange-900/30', text: 'text-orange-600 dark:text-orange-400', hoverBg: 'group-hover:bg-orange-600', glow: 'group-hover:shadow-[0_0_24px_rgba(234,88,12,0.45)]' },
    red: { bg: 'bg-red-50 dark:bg-red-900/30', text: 'text-red-600 dark:text-red-400', hoverBg: 'group-hover:bg-red-600', glow: 'group-hover:shadow-[0_0_24px_rgba(220,38,38,0.45)]' },
    indigo: { bg: 'bg-indigo-50 dark:bg-indigo-900/30', text: 'text-indigo-600 dark:text-indigo-400', hoverBg: 'group-hover:bg-indigo-600', glow: 'group-hover:shadow-[0_0_24px_rgba(79,70,229,0.45)]' }
  }
  const classes = colorClasses[color] || colorClasses.blue

  return (
    <motion.div
      initial={{ opacity: 0, y: 36, scale: 0.94 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ delay: index * 0.08, type: 'spring', stiffness: 160, damping: 20 }}
      whileHover={{ y: -8, scale: 1.015 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative overflow-hidden bg-gray-50 dark:bg-gray-950 p-8 rounded-2xl shadow-md border border-gray-100 dark:border-gray-800 hover:bg-white dark:hover:bg-gray-900 hover:shadow-2xl hover:border-purple-200 dark:hover:border-purple-700/60 transition-colors duration-300 group flex flex-col items-start"
    >
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: spotlight }}
      />
      <div className={`relative z-10 flex items-center justify-center mb-6 transition-all duration-300 ${classes.bg} shadow-sm w-14 h-14 rounded-xl ${classes.hoverBg} ${classes.glow} group-hover:scale-110 group-hover:-rotate-3`}>
        <Icon className={`${classes.text} group-hover:text-white transition-all duration-300`} size={28} />
      </div>
      <h3 className="relative z-10 text-xl font-bold text-gray-900 dark:text-gray-100 mb-3 group-hover:text-purple-700 dark:group-hover:text-purple-300 transition-colors">
        {title}
      </h3>
      <p className="relative z-10 text-gray-600 dark:text-gray-400 leading-relaxed">{description}</p>
    </motion.div>
  )
}

const FEATURED_SPOTLIGHTS = [
  { id: '12', title: 'AR Caller', tag: 'Night Shift • US RCM & Billing • Work from Office • 3–5 Yrs' },
  { id: '11', title: 'Business Development Executive', tag: 'Night Shift • Work from Office • Digital Marketing Preferred' }
]

const HIRING_TRACKS = [
  'US Healthcare Revenue Cycle',
  'AR Collections & Appeals',
  'B2B Growth & Digital Marketing',
  'Global Client Partnerships',
  'Guided Onboarding & Mentorship',
  'Performance-Driven Incentives',
  '25+ Years Industry Stability',
  'Clear Leadership Pathways'
]

export default function CareerPage() {
  const [openingView, setOpeningView] = useState<'current' | 'past'>('current')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedWorkMode, setSelectedWorkMode] = useState<'All' | 'Work from Office' | 'Work from Home'>('All')
  const [selectedType, setSelectedType] = useState('All')
  const [selectedSeniority, setSelectedSeniority] = useState('All')
  const [selectedDepartment, setSelectedDepartment] = useState('All')
  const [previewJobId, setPreviewJobId] = useState<string | null>(null)
  const [spotlightIndex, setSpotlightIndex] = useState(0)

  const benefitsRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress: benefitsScroll } = useScroll({
    target: benefitsRef,
    offset: ['start 78%', 'end 55%']
  })
  const smoothBenefitsProgress = useSpring(benefitsScroll, { stiffness: 140, damping: 24 })

  // Sync view if user navigates directly via #past-openings or #current-openings
  useEffect(() => {
    const syncHash = () => {
      if (window.location.hash === '#past-openings') {
        setOpeningView('past')
        setSelectedDepartment('All')
      } else if (window.location.hash === '#current-openings') {
        setOpeningView('current')
        setSelectedDepartment('All')
      }
    }
    syncHash()
    window.addEventListener('hashchange', syncHash)
    return () => window.removeEventListener('hashchange', syncHash)
  }, [])

  // Cycle spotlight featured active roles in the Hero every 3.5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setSpotlightIndex((prev) => (prev + 1) % FEATURED_SPOTLIGHTS.length)
    }, 3500)
    return () => clearInterval(timer)
  }, [])

  const sourceJobs = openingView === 'current' ? activeJobPositions : pastJobPositions

  const departmentTabs = useMemo(() => {
    const candidates = ['Healthcare KPO', 'Software Services', 'Business Development']
    const tabs = [{ value: 'All', label: 'All Roles', count: sourceJobs.length }]
    for (const dept of candidates) {
      const count = sourceJobs.filter((j) => j.department === dept).length
      if (count > 0) {
        tabs.push({ value: dept, label: dept, count })
      }
    }
    return tabs
  }, [sourceJobs])

  // Filter ONLY within Current or Past openings (inactive roles stay hidden until Past Openings is clicked)
  const filteredJobs = useMemo(() => {
    const query = searchQuery.toLowerCase().trim()
    return sourceJobs.filter((job) => {
      const matchesSearch = !query ||
        job.title.toLowerCase().includes(query) ||
        job.department.toLowerCase().includes(query) ||
        job.description.toLowerCase().includes(query) ||
        (job.shift && job.shift.toLowerCase().includes(query)) ||
        job.requirements.some(r => r.toLowerCase().includes(query))

      const matchesWorkMode = selectedWorkMode === 'All' || job.location === selectedWorkMode
      const matchesType = selectedType === 'All' || job.type === selectedType
      const matchesSeniority = selectedSeniority === 'All' || job.seniority === selectedSeniority
      const matchesDepartment = selectedDepartment === 'All' || job.department === selectedDepartment

      return matchesSearch && matchesWorkMode && matchesType && matchesSeniority && matchesDepartment
    })
  }, [sourceJobs, searchQuery, selectedWorkMode, selectedType, selectedSeniority, selectedDepartment])

  const handleSwitchView = (view: 'current' | 'past') => {
    setOpeningView(view)
    setSelectedDepartment('All')
    setSelectedSeniority('All')
  }

  const hasActiveFilters = searchQuery !== '' || selectedWorkMode !== 'All' || selectedType !== 'All' || selectedSeniority !== 'All' || selectedDepartment !== 'All'
  const currentSpotlight = FEATURED_SPOTLIGHTS[spotlightIndex]
  const previewJob = previewJobId ? jobPositions.find(j => j.id === previewJobId) : undefined

  return (
    <MotionConfig reducedMotion="user">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildBreadcrumbSchema(
              [{ name: 'Careers', path: '/careers' }],
              'CollectionPage',
              'Careers at Seyyone'
            )
          ),
        }}
      />
      <Navigation />
      <main className="bg-gray-50 dark:bg-gray-950 overflow-x-hidden">
        {/* Hero Section */}
        <section className="relative pt-32 pb-16 overflow-hidden bg-gradient-to-br from-purple-50 via-white to-blue-50 dark:from-gray-950 dark:via-gray-950 dark:to-gray-900">
          {/* Lightweight Ambient Gradient Glows (GPU-friendly static soft layers) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-12 -right-20 w-[26rem] h-[26rem] bg-purple-400/20 dark:bg-purple-700/15 rounded-full blur-2xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-16 -left-20 w-[28rem] h-[28rem] bg-blue-400/20 dark:bg-blue-700/15 rounded-full blur-2xl"
          />

          <div className="container relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <motion.div
                initial={{ opacity: 0, y: -14, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.5, type: 'spring', stiffness: 180 }}
                className="inline-flex items-center gap-2.5 px-6 py-2.5 bg-purple-100/90 text-purple-700 rounded-full text-sm font-semibold mb-5 dark:bg-purple-900/40 dark:text-purple-300 shadow-sm border border-purple-200/80 dark:border-purple-700/60"
              >
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
                </span>
                <span>Join Our Team • {activeJobPositions.length} Open Roles</span>
              </motion.div>

              {/* Masked Kinetic Headline Reveal */}
              <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
                <span className="block overflow-hidden pb-1">
                  <motion.span
                    initial={{ y: '105%', opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                    className="block text-gray-900 dark:text-gray-100"
                  >
                    Innovators &amp;
                  </motion.span>
                </span>
                <span className="block overflow-hidden pb-2">
                  <motion.span
                    initial={{ y: '105%', opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.14, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    className="block bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 bg-clip-text text-transparent"
                  >
                    Problem Solvers
                  </motion.span>
                </span>
              </h1>

              {/* Interactive Live Role Spotlight Switcher */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25, duration: 0.55 }}
                className="max-w-2xl mx-auto mb-7"
              >
                <button
                  type="button"
                  onClick={() => setPreviewJobId(currentSpotlight.id)}
                  className="w-full group relative overflow-hidden rounded-2xl bg-white/85 dark:bg-gray-900/85 backdrop-blur-md border border-purple-200/80 dark:border-purple-700/60 px-5 py-3.5 shadow-lg hover:shadow-xl hover:border-purple-400 dark:hover:border-purple-500 transition-all text-left flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-gradient-to-r from-purple-600 to-blue-600 text-white shrink-0 shadow-sm">
                      <TrendingUp size={12} />
                      <span>NOW HIRING</span>
                    </span>
                    <div className="h-6 overflow-hidden relative flex-1">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={currentSpotlight.id}
                          initial={{ y: 20, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          exit={{ y: -20, opacity: 0 }}
                          transition={{ duration: 0.35, ease: 'easeOut' }}
                          className="flex items-center gap-2 truncate"
                        >
                          <span className="font-bold text-gray-900 dark:text-gray-100 text-sm sm:text-base truncate">
                            {currentSpotlight.title}
                          </span>
                          <span className="hidden sm:inline text-xs text-purple-600 dark:text-purple-400 font-medium truncate">
                            • {currentSpotlight.tag}
                          </span>
                        </motion.div>
                      </AnimatePresence>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-purple-600 dark:text-purple-400 inline-flex items-center gap-1 shrink-0 group-hover:translate-x-1 transition-transform">
                    <span>Quick View</span>
                    <ArrowRight size={14} />
                  </span>
                </button>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.32, duration: 0.6 }}
                className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 leading-relaxed mb-8 max-w-3xl mx-auto bg-white/75 dark:bg-gray-900/75 backdrop-blur-sm p-6 rounded-2xl shadow-xl border border-white/60 dark:border-gray-800"
              >
                Join our team of passionate technology professionals dedicated to delivering exceptional
                IT solutions and Healthcare KPO services. Be part of something extraordinary.
              </motion.p>

              {/* Magnetic Action Bar */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.42, duration: 0.55 }}
                className="flex flex-wrap items-center justify-center gap-4 mb-12"
              >
                <motion.a
                  href="#current-openings"
                  whileHover={{ scale: 1.04, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className="relative overflow-hidden inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold shadow-lg hover:shadow-purple-500/30 transition-shadow group"
                >
                  <Sparkles size={18} />
                  <span>Explore Open Positions</span>
                  <motion.span
                    animate={{ y: [0, 3, 0] }}
                    transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    <ArrowDown size={18} />
                  </motion.span>
                </motion.a>
                <div className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/85 dark:bg-gray-900/85 border border-gray-200 dark:border-gray-700 text-sm font-medium text-gray-700 dark:text-gray-300 shadow-sm">
                  <Users size={16} className="text-purple-600 dark:text-purple-400" />
                  <span><CountUp target={150} suffix="+" /> Professionals</span>
                </div>
                <div className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/85 dark:bg-gray-900/85 border border-gray-200 dark:border-gray-700 text-sm font-medium text-gray-700 dark:text-gray-300 shadow-sm">
                  <Building2 size={16} className="text-blue-600 dark:text-blue-400" />
                  <span>Work from Office &amp; Work from Home</span>
                </div>
              </motion.div>
            </div>

            {/* Smooth Edge-Masked Hiring Track Ticker */}
            <div
              className="relative overflow-hidden py-2 max-w-5xl mx-auto"
              style={{
                maskImage: 'linear-gradient(to right, transparent, black 80px, black calc(100% - 80px), transparent)',
                WebkitMaskImage: 'linear-gradient(to right, transparent, black 80px, black calc(100% - 80px), transparent)'
              }}
            >
              <motion.div
                animate={{ x: ['0%', '-50%'] }}
                transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
                style={{ willChange: 'transform' }}
                className="flex w-max gap-4"
              >
                {[...HIRING_TRACKS, ...HIRING_TRACKS].map((track, idx) => (
                  <span
                    key={`${track}-${idx}`}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 dark:bg-gray-900/80 border border-purple-100 dark:border-gray-700 text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 whitespace-nowrap shadow-sm"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-purple-600 to-blue-600" />
                    {track}
                  </span>
                ))}
              </motion.div>
            </div>
          </div>
        </section>

        {/* Work Culture - Cursor Spotlight Cards */}
        <section className="pt-12 pb-20 bg-white dark:bg-gray-900">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-100 mb-6">
                Our Work Culture
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
                We foster an inclusive workplace that values diverse perspectives and empowers individual growth.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  title: 'Integrity',
                  description: 'We conduct business with honesty and transparency in all our interactions.',
                  icon: Heart,
                  color: 'blue'
                },
                {
                  title: 'Innovation',
                  description: 'We continuously explore cutting-edge technologies and creative solutions.',
                  icon: Sun,
                  color: 'purple'
                },
                {
                  title: 'Collaboration',
                  description: 'We believe in the power of teamwork and collective problem-solving.',
                  icon: Users,
                  color: 'green'
                },
                {
                  title: 'Excellence',
                  description: 'We strive for the highest quality standards in everything we deliver.',
                  icon: Award,
                  color: 'orange'
                },
                {
                  title: 'People-First Empowerment',
                  description: 'We invest in structured onboarding, supportive leadership, and sustainable schedules so every team member can grow with confidence.',
                  icon: Smile,
                  color: 'red'
                },
                {
                  title: 'Accountability',
                  description: 'We take responsibility and deliver on our commitments with reliability.',
                  icon: Coffee,
                  color: 'indigo'
                }
              ].map((value, index) => (
                <SpotlightCultureCard key={value.title} {...value} index={index} />
              ))}
            </div>
          </div>
        </section>

        {/* Benefits & Scroll-Linked Journey Rail */}
        <section ref={benefitsRef} className="py-20 bg-gradient-to-br from-gray-50 to-blue-50 border-y border-gray-100 dark:border-gray-800 dark:from-gray-950 dark:to-gray-900">
          <div className="container">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-100 mb-8"
                >
                  Why Choose Seyyone?
                </motion.h2>

                <div className="relative pl-10 space-y-6">
                  {/* Track Background */}
                  <div className="absolute left-3 top-2 bottom-2 w-0.5 bg-purple-200 dark:bg-gray-700 rounded-full" />
                  {/* Scroll-Scrubbed Lit Gradient Rail */}
                  <motion.div
                    style={{ scaleY: smoothBenefitsProgress }}
                    className="absolute left-3 top-2 bottom-2 w-0.5 bg-gradient-to-b from-purple-600 via-indigo-500 to-blue-500 rounded-full origin-top"
                  />

                  {[
                    {
                      title: 'Dynamic Environment',
                      description: 'Work in a forward-thinking environment that encourages innovation and growth.'
                    },
                    {
                      title: 'Continuous Learning',
                      description: 'Access to cutting-edge technologies and continuous learning opportunities.'
                    },
                    {
                      title: 'Global Exposure',
                      description: 'Work with international clients across USA, Canada, Australia, and Europe.'
                    },
                    {
                      title: 'Inclusive Culture',
                      description: 'Be part of a diverse team that values different perspectives and ideas.'
                    },
                    {
                      title: 'Career Growth',
                      description: 'Clear career progression paths with opportunities for leadership roles.'
                    },
                    {
                      title: 'Work-Life Balance',
                      description: 'Flexible working arrangements that support your personal and professional life.'
                    }
                  ].map((benefit, index) => (
                    <motion.div
                      key={benefit.title}
                      initial={{ opacity: 0, x: -24 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.25 }}
                      transition={{ delay: index * 0.08, type: 'spring', stiffness: 150, damping: 20 }}
                      whileHover={{ x: 6 }}
                      className="relative group"
                    >
                      <motion.div
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.08 + 0.1, type: 'spring', stiffness: 260, damping: 16 }}
                        className="absolute -left-10 top-1 w-6 h-6 bg-gradient-to-br from-purple-600 to-blue-600 rounded-full flex items-center justify-center shadow-md group-hover:scale-110 transition-transform"
                      >
                        <span className="text-white text-xs font-bold">✓</span>
                      </motion.div>
                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-1.5 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                          {benefit.title}
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400">{benefit.description}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 28, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.6, type: 'spring', stiffness: 150 }}
                className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700"
              >
                <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">Company Overview</h3>

                <div className="space-y-5">
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-600 dark:text-gray-400">Experience</span>
                      <span className="font-bold text-purple-600 dark:text-purple-400"><CountUp target={25} suffix="+ Years" /></span>
                    </div>
                    <div className="h-1.5 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 0.92 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.9, ease: 'easeOut' }}
                        className="w-full h-full bg-gradient-to-r from-purple-600 to-blue-500 rounded-full origin-left"
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-600 dark:text-gray-400">Global Presence</span>
                      <span className="font-bold text-blue-600 dark:text-blue-400"><CountUp target={7} suffix=" Countries" /></span>
                    </div>
                    <div className="h-1.5 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 0.78 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1, duration: 0.9, ease: 'easeOut' }}
                        className="w-full h-full bg-gradient-to-r from-blue-600 to-cyan-500 rounded-full origin-left"
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-600 dark:text-gray-400">Team Size</span>
                      <span className="font-bold text-indigo-600 dark:text-indigo-400"><CountUp target={150} suffix="+ Professionals" /></span>
                    </div>
                    <div className="h-1.5 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 0.86 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2, duration: 0.9, ease: 'easeOut' }}
                        className="w-full h-full bg-gradient-to-r from-indigo-600 to-purple-500 rounded-full origin-left"
                      />
                    </div>
                  </div>
                  <div className="flex justify-between items-center py-3 border-t border-gray-100 dark:border-gray-800">
                    <span className="text-gray-600 dark:text-gray-400">Specialization</span>
                    <span className="font-semibold text-gray-900 dark:text-gray-100">Healthcare KPO &amp; Tech</span>
                  </div>
                  <div className="flex justify-between items-center pt-1">
                    <span className="text-gray-600 dark:text-gray-400">Location</span>
                    <span className="font-semibold text-gray-900 dark:text-gray-100">Coimbatore, India</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Current Openings & Past Openings */}
        <section id="current-openings" className="py-20 bg-white dark:bg-gray-900">
          <div id="past-openings" className="sr-only" aria-hidden="true" />
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-8"
            >
              <h2 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                {openingView === 'current' ? 'Current Openings' : 'Past Openings'}
              </h2>
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="w-24 h-1 bg-gradient-to-r from-purple-600 to-blue-600 mx-auto rounded-full origin-center"
              />
              <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto mt-5">
                {openingView === 'current'
                  ? 'Actively hiring right now across Healthcare Revenue Cycle & Business Development'
                  : 'Archived roles that are currently closed — check back for future hiring cycles'}
              </p>
            </motion.div>

            {/* Primary Switcher: Current Openings vs Past Openings */}
            <div className="flex justify-center mb-8">
              <div className="inline-flex p-1.5 rounded-2xl bg-gray-100 dark:bg-gray-950 border border-gray-200 dark:border-gray-700 shadow-sm gap-1.5">
                <button
                  type="button"
                  onClick={() => handleSwitchView('current')}
                  className={`relative px-5 py-2.5 rounded-xl text-sm font-semibold transition-all flex items-center gap-2.5 ${
                    openingView === 'current'
                      ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-md'
                      : 'text-gray-700 dark:text-gray-300 hover:bg-white/70 dark:hover:bg-gray-800/70'
                  }`}
                >
                  <span className="relative flex h-2 w-2">
                    {openingView === 'current' && (
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-300 opacity-75" />
                    )}
                    <span className={`relative inline-flex rounded-full h-2 w-2 ${openingView === 'current' ? 'bg-green-300' : 'bg-green-500'}`} />
                  </span>
                  <span>Current Openings</span>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${openingView === 'current' ? 'bg-white/20 text-white' : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300'}`}>
                    {activeJobPositions.length}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => handleSwitchView('past')}
                  className={`relative px-5 py-2.5 rounded-xl text-sm font-semibold transition-all flex items-center gap-2 ${
                    openingView === 'past'
                      ? 'bg-slate-800 dark:bg-slate-700 text-white shadow-md'
                      : 'text-gray-600 dark:text-gray-400 hover:bg-white/70 dark:hover:bg-gray-800/70'
                  }`}
                >
                  <Archive size={15} />
                  <span>Past Openings</span>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${openingView === 'past' ? 'bg-white/20 text-white' : 'bg-gray-200/80 dark:bg-gray-800 text-gray-600 dark:text-gray-400'}`}>
                    {pastJobPositions.length}
                  </span>
                </button>
              </div>
            </div>

            {/* Sliding layoutId Department Tabs */}
            <div className="flex flex-wrap justify-center gap-2 mb-8">
              {departmentTabs.map((tab) => {
                const active = selectedDepartment === tab.value
                return (
                  <button
                    key={`${openingView}-${tab.value}`}
                    type="button"
                    onClick={() => setSelectedDepartment(tab.value)}
                    className={`relative px-5 py-2.5 rounded-full text-sm font-semibold transition-colors ${
                      active
                        ? 'text-white'
                        : 'text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-950 hover:bg-gray-200 dark:hover:bg-gray-800 border border-gray-200 dark:border-gray-700'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="activeDeptPill"
                        transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                        className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 shadow-md"
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-2">
                      <span>{tab.label}</span>
                      <span className={`px-2 py-0.5 rounded-full text-xs ${active ? 'bg-white/20 text-white' : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400'}`}>
                        {tab.count}
                      </span>
                    </span>
                  </button>
                )
              })}
            </div>

            {/* Search and Sort Filter Bar */}
            <div className="max-w-5xl mx-auto mb-10 bg-gray-50 dark:bg-gray-950 p-6 rounded-2xl border border-gray-200/60 shadow-sm space-y-4 dark:border-gray-700">
              {/* Top row: Search input full width */}
              <div className="relative">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="text"
                  placeholder={openingView === 'current' ? 'Search current openings by role, skill, shift, or keyword...' : 'Search past archived roles by role, skill, or keyword...'}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-600 text-gray-900 dark:text-gray-100 rounded-xl py-3 pl-11 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent transition-all shadow-sm placeholder-gray-400 dark:placeholder-gray-400"
                />
              </div>

              {/* Work Mode quick-toggle pills (Only 2 options: Work from Office / Work from Home) */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mr-1">
                    Work Mode:
                  </span>
                  {(
                    [
                      { value: 'All', label: 'All Work Modes', icon: Layers },
                      { value: 'Work from Office', label: 'Work from Office', icon: Building2 },
                      { value: 'Work from Home', label: 'Work from Home', icon: Home }
                    ] as const
                  ).map((mode) => {
                    const ModeIcon = mode.icon
                    const isModeActive = selectedWorkMode === mode.value
                    return (
                      <button
                        key={mode.value}
                        type="button"
                        onClick={() => setSelectedWorkMode(mode.value)}
                        className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all border ${
                          isModeActive
                            ? 'bg-purple-600 text-white border-purple-600 shadow-sm'
                            : 'bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-700 hover:border-purple-300 dark:hover:border-purple-600'
                        }`}
                      >
                        <ModeIcon size={13} />
                        <span>{mode.label}</span>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Bottom row: Filter dropdowns */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {/* Job Type Filter */}
                <div className="relative">
                  <select
                    value={selectedType}
                    onChange={(e) => setSelectedType(e.target.value)}
                    className="w-full bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-600 text-gray-900 dark:text-gray-100 rounded-xl py-2.5 pl-3.5 pr-9 text-sm focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent transition-all appearance-none cursor-pointer shadow-sm placeholder-gray-400 dark:placeholder-gray-400"
                  >
                    <option value="All">All Job Types</option>
                    <option value="Full-time">Full-time</option>
                    <option value="Part-time">Part-time</option>
                    <option value="Contract">Contract</option>
                  </select>
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                    <Clock size={14} />
                  </div>
                </div>

                {/* Seniority Filter */}
                <div className="relative">
                  <select
                    value={selectedSeniority}
                    onChange={(e) => setSelectedSeniority(e.target.value)}
                    className="w-full bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-600 text-gray-900 dark:text-gray-100 rounded-xl py-2.5 pl-3.5 pr-9 text-sm focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent transition-all appearance-none cursor-pointer shadow-sm placeholder-gray-400 dark:placeholder-gray-400"
                  >
                    <option value="All">All Levels</option>
                    <option value="Junior">Junior</option>
                    <option value="Mid-Level">Mid-Level</option>
                    <option value="Senior">Senior</option>
                  </select>
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                    <Layers size={14} />
                  </div>
                </div>

                {/* Department Filter */}
                <div className="relative">
                  <select
                    value={selectedDepartment}
                    onChange={(e) => setSelectedDepartment(e.target.value)}
                    className="w-full bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-600 text-gray-900 dark:text-gray-100 rounded-xl py-2.5 pl-3.5 pr-9 text-sm focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent transition-all appearance-none cursor-pointer shadow-sm placeholder-gray-400 dark:placeholder-gray-400"
                  >
                    <option value="All">All Departments</option>
                    {departmentTabs
                      .filter((t) => t.value !== 'All')
                      .map((t) => (
                        <option key={t.value} value={t.value}>
                          {t.label}
                        </option>
                      ))}
                  </select>
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                    <Filter size={14} />
                  </div>
                </div>
              </div>

              {/* Active count & clear row */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs text-gray-500 dark:text-gray-400">
                <motion.span
                  key={`${openingView}-${filteredJobs.length}`}
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  Showing <strong className="text-gray-900 dark:text-gray-100">{filteredJobs.length}</strong> of {sourceJobs.length}{' '}
                  {openingView === 'current' ? 'current active openings' : 'past archived openings'}
                </motion.span>
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('')
                      setSelectedWorkMode('All')
                      setSelectedType('All')
                      setSelectedSeniority('All')
                      setSelectedDepartment('All')
                    }}
                    className="text-purple-600 dark:text-purple-400 font-semibold hover:underline"
                  >
                    Reset all filters
                  </button>
                )}
              </div>
            </div>

            {/* Openings Listings Grid */}
            <div className="max-w-4xl mx-auto space-y-6">
              <AnimatePresence mode="popLayout">
                {filteredJobs.length > 0 ? (
                  filteredJobs.map((job, idx) => {
                    const isClosed = job.status === 'inactive'
                    return (
                      <motion.div
                        key={job.id}
                        layout
                        initial={{ opacity: 0, y: 24, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.96 }}
                        whileHover={{ y: -4, scale: 1.006 }}
                        whileTap={{ scale: 0.995 }}
                        transition={{ duration: 0.28, delay: Math.min(idx * 0.03, 0.2) }}
                        onClick={() => setPreviewJobId(job.id)}
                        className={`bg-gray-50 dark:bg-gray-950 p-8 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.05)] hover:shadow-2xl transition-colors duration-300 border cursor-pointer relative overflow-hidden group flex flex-col justify-between ${
                          isClosed
                            ? 'border-gray-200 dark:border-gray-800 opacity-90 hover:border-slate-400 dark:hover:border-slate-600'
                            : 'border-gray-200/70 dark:border-gray-700 hover:border-purple-300 dark:hover:border-purple-500'
                        }`}
                      >
                        {/* Animated top highlight bar on hover */}
                        <div className={`absolute top-0 left-0 right-0 h-1 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left ${isClosed ? 'bg-slate-400' : 'bg-gradient-to-r from-purple-600 via-indigo-500 to-blue-600'}`} />

                        {/* Quick view indicator on top right */}
                        <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 scale-90 group-hover:scale-100 bg-purple-50 dark:bg-purple-900/30 text-purple-700 p-2 rounded-full border border-purple-200 dark:border-purple-800/60 dark:text-purple-300">
                          <Maximize2 size={14} />
                        </div>

                        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
                          <div>
                            <div className="flex items-center space-x-3 mb-2 flex-wrap gap-y-2">
                              <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">{job.title}</h3>
                              {isClosed ? (
                                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                                  <Lock size={11} />
                                  <span>Closed • Past Opening</span>
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300">
                                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                                  <span>Actively Hiring</span>
                                </span>
                              )}
                              <span className={`px-2 py-0.5 rounded text-xs font-bold ${job.seniority === 'Senior' ? 'bg-orange-100 text-orange-800 dark:bg-orange-900/40 dark:text-orange-200' : job.seniority === 'Mid-Level' ? 'bg-sky-100 text-sky-800 dark:bg-sky-900/40 dark:text-sky-200' : 'bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-200'}`}>
                                {job.seniority}
                              </span>
                            </div>
                            <div className="flex flex-wrap items-center gap-2.5 text-sm text-gray-600 dark:text-gray-400">
                              <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full font-medium dark:bg-blue-900/40 dark:text-blue-300">{job.department}</span>
                              <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full font-medium dark:bg-purple-900/40 dark:text-purple-300">{job.type}</span>
                              <span className="inline-flex items-center gap-1.5 bg-orange-100 text-orange-800 px-3 py-1 rounded-full font-medium dark:bg-orange-900/40 dark:text-orange-200">
                                {job.location === 'Work from Home' ? <Home size={13} /> : <Building2 size={13} />}
                                <span>{job.location}</span>
                              </span>
                              {job.shift && (
                                <span className="inline-flex items-center gap-1.5 bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full font-medium dark:bg-indigo-900/40 dark:text-indigo-200">
                                  <Moon size={13} />
                                  <span>{job.shift}</span>
                                </span>
                              )}
                            </div>
                          </div>
                          <Link href={`/careers/jobs/${job.id}`} onClick={(e) => e.stopPropagation()}>
                            <button className={`px-6 py-3 rounded-lg font-semibold transition-all mt-4 lg:mt-0 relative z-10 shadow-sm inline-flex items-center gap-2 group/btn ${
                              isClosed
                                ? 'bg-slate-700 hover:bg-slate-800 text-white dark:bg-slate-700 dark:hover:bg-slate-600'
                                : 'bg-purple-600 hover:bg-purple-700 text-white'
                            }`}>
                              <span>{isClosed ? 'View Past Role' : 'View Details'}</span>
                              <ArrowRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                            </button>
                          </Link>
                        </div>

                        <p className="text-gray-700 mb-6 leading-relaxed line-clamp-2 dark:text-gray-300">{job.description}</p>

                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                          <div>
                            <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2.5">Key Requirements (Preview):</h4>
                            <ul className="space-y-1.5">
                              {job.requirements.slice(0, 2).map((req, idx) => (
                                <li key={idx} className="flex items-start space-x-2">
                                  <span className="w-1.5 h-1.5 bg-purple-600 rounded-full mt-2 flex-shrink-0"></span>
                                  <span className="text-gray-600 dark:text-gray-400 text-sm line-clamp-1">{req}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div className="text-xs text-gray-500 dark:text-gray-400 font-semibold self-end flex items-center space-x-1.5">
                            <Calendar size={13} />
                            <span>Posted {job.postedDate}</span>
                          </div>
                        </div>
                      </motion.div>
                    )
                  })
                ) : (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-20 bg-gray-50 dark:bg-gray-950 rounded-2xl border border-dashed border-gray-300 dark:border-gray-600 p-8"
                  >
                    <Briefcase className="mx-auto text-purple-400 mb-4" size={48} />
                    <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-2">No roles match your filters</h3>
                    <p className="text-gray-500 dark:text-gray-400 max-w-md mx-auto mb-5">
                      {openingView === 'current'
                        ? 'Try clearing your search filters, or browse our archived roles under Past Openings.'
                        : 'Try clearing your search query or adjusting your filters to view past openings.'}
                    </p>
                    {openingView === 'current' && (
                      <button
                        type="button"
                        onClick={() => handleSwitchView('past')}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-800 text-white text-sm font-semibold hover:bg-slate-700 transition-colors"
                      >
                        <Archive size={15} />
                        <span>View Past Openings ({pastJobPositions.length})</span>
                      </button>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center mt-16"
            >
              <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white p-8 rounded-2xl max-w-2xl mx-auto shadow-xl">
                <h3 className="text-2xl font-bold mb-4">Don&rsquo;t See Your Role?</h3>
                <p className="mb-6 text-purple-100">
                  We&rsquo;re always looking for talented individuals to join our team.
                  Send us your resume and let us know how you can contribute to our success.
                </p>
                <ApplyButton
                  jobTitle="General Application"
                  label="Send Your Resume"
                  className="bg-white dark:bg-gray-950 text-purple-600 dark:text-purple-300 px-8 py-3 rounded-lg font-semibold hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors inline-block shadow-md"
                />
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      {/* Quick View Modal */}
      <AnimatePresence>
        {previewJobId && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center px-4 py-6 bg-black/60 backdrop-blur-sm"
            onClick={() => setPreviewJobId(null)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 20, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl w-full max-w-5xl h-[85vh] flex flex-col overflow-hidden relative"
              onClick={e => e.stopPropagation()}
            >
              <div className="flex items-center justify-between p-4 border-b border-gray-150 dark:border-gray-800 bg-gray-50/80 dark:bg-gray-950/80 backdrop-blur-md shrink-0">
                <div className="flex items-center space-x-3">
                  <Briefcase className="text-purple-600 dark:text-purple-400" size={20} />
                  <span className="font-semibold text-gray-900 dark:text-gray-100">{previewJob?.title || 'Role Details'}</span>
                  {previewJob?.status === 'inactive' && (
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                      Closed • Past Opening
                    </span>
                  )}
                </div>
                <div className="flex items-center space-x-2">
                  <Link
                    href={`/careers/jobs/${previewJobId}`}
                    className="text-sm font-medium text-white hover:bg-purple-700 bg-purple-600 px-4 py-2 rounded-lg transition-colors flex items-center space-x-2 mr-2"
                  >
                    <span>View Full Page</span>
                    <ArrowRight size={14} />
                  </Link>
                  <button
                    onClick={() => setPreviewJobId(null)}
                    className="p-2 text-gray-500 dark:text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-full transition-colors"
                  >
                    <X size={20} />
                  </button>
                </div>
              </div>
              <div className="flex-grow bg-white dark:bg-gray-900 relative">
                {/* Loader while iframe loads */}
                <div className="absolute inset-0 flex items-center justify-center bg-gray-50 dark:bg-gray-950">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
                </div>
                <iframe
                  src={`/careers/jobs/${previewJobId}?modal=true`}
                  className="w-full h-full relative z-10 border-0 bg-white dark:bg-gray-900"
                  title="Job Preview"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </MotionConfig>
  )
}
