'use client'

import Navigation from '@/components/Navigation'

import Footer from '@/components/Footer'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Stethoscope,
  CheckCircle,
  FileCheck,
  Shield,
  Award,
  ArrowRight,
  BookOpen,
  AlertCircle,
  TrendingUp,
  ChevronDown,
  Lock,
  DollarSign,
  Headphones,
  Search,
  X
} from 'lucide-react'
import Link from 'next/link'

import { useState, useMemo } from 'react'
import MedicalContactModal from '@/components/medical/MedicalContactModal'

const PEER_REVIEW_SPECIALTIES = [
  'Utilization Management (UM) Reviews',
  'Medical Necessity Determinations',
  'Pre-Authorization & Concurrent Review',
  'Retrospective & External Appeals',
  'Independent Medical Examination (IME) Peer Review',
  'Workers\' Compensation Clinical Reviews',
  'Hospital Quality Assurance & M&M',
  'FPPE & OPPE Physician Credentialing',
  'Auto PIP & No-Fault Claim Reviews',
  'MCG / InterQual / ODG Guideline Audits',
  'Cardiology & Interventional Procedures',
  'Orthopedic & Spine Surgery',
  'Neurology & Neurosurgery',
  'Oncology & Radiation Therapy',
  'Pain Management & PM&R',
  'Emergency & Critical Care Medicine',
  'Internal Medicine & Hospitalist Care',
  'General & Bariatric Surgery',
  'Behavioral Health & Psychiatry',
  'Obstetrics & Gynecology',
  'Gastroenterology & Endoscopy',
  'Pediatrics & Neonatology',
  'Pulmonary & Sleep Medicine',
  'Radiology & Advanced Imaging',
  'Nephrology & Dialysis',
  'Ophthalmology',
  'Otolaryngology (ENT)',
  'Plastic & Reconstructive Surgery',
  'Urology',
  'Rheumatology',
  'Physical & Occupational Therapy',
  'Urgent Care & Outpatient Clinics'
]

export default function PeerReviewSummaryPage() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [openFaq, setOpenFaq] = useState<number | null>(null)
  const [specialtySearch, setSpecialtySearch] = useState('')

  const faqItems = [
    {
      question: "Who conducts the peer reviews?",
      answer: "Our peer reviews are strictly conducted by board-certified physicians and clinical experts who actively practice in the relevant specialties for the cases they are reviewing."
    },
    {
      question: "What types of peer reviews do you offer?",
      answer: "We provide retrospective (post-care), concurrent (during care), prospective (pre-authorization), and focused reviews tailored to identify specific clinical or compliance issues."
    },
    {
      question: "How do your peer reviews aid in risk management?",
      answer: "By providing objective, third-party clinical evaluations, we help healthcare organizations identify potential quality issues early, ensuring adherence to standards of care and mitigating medical malpractice exposure."
    },
    {
      question: "What is the typical turnaround time for a peer review summary?",
      answer: "Our standard peer review summaries are delivered within 5 to 7 business days. For urgent cases, we offer expedited reviews completed within 24 to 48 hours."
    },
    {
      question: "How do you ensure the objectivity of your peer review reports?",
      answer: "We guarantee complete objectivity by matching cases with board-certified peer reviewers who have no conflict of interest with the treating physician, facility, or patient, providing unbiased clinical opinions."
    },
    {
      question: "Are your peer review summaries legally defensible?",
      answer: "Yes, our reports are structured following standard regulatory guidelines and evidence-based medicine guidelines, ensuring they are robust and defensible in administrative appeals and legal proceedings."
    },
    {
      question: "What clinical guidelines do you reference during medical necessity and utilization reviews?",
      answer: "Our review summaries align with nationally recognized clinical criteria including MCG, InterQual, ODG, ACOEM, CMS LCD/NCD policies, and specialty society guidelines."
    },
    {
      question: "How do peer review summaries support Independent Medical Examinations (IMEs) and workers' comp carriers?",
      answer: "We synthesize treating notes, surgical history, conservative therapy progression, and diagnostic findings into structured clinical briefs so medical directors and IME physicians can evaluate causation, MMI, and treatment appropriateness quickly."
    },
    {
      question: "Which medical specialties are covered under your peer review program?",
      answer: "We support 30+ clinical and surgical specialties including Orthopedics, Spine Surgery, Cardiology, Neurology, Oncology, Behavioral Health, Pain Management, Emergency Medicine, Internal Medicine, and Radiology."
    },
    {
      question: "Who uses Seyyone's peer review summary services?",
      answer: "Our workflows serve Peer Review Organizations (PROs), Utilization Management companies, Health Plans, Workers' Compensation TPAs, Hospital Quality Committees, and Medical Malpractice Counsel."
    },
    {
      question: "What HIPAA and security controls protect peer review case files?",
      answer: "All case charts and clinician opinions are handled through encrypted SFTP/portal transfer, role-based access controls, multi-factor authentication, zero local storage, audit trails, and signed BAAs."
    },
    {
      question: "How quickly can Seyyone onboard a peer review summary workflow?",
      answer: "After a brief consultation on your summary template, clinical guideline references, and SLA turnaround tiers, we align dedicated medical summarizers and launch pilot cases within 2 to 3 business days."
    }
  ]

  const schemaData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqItems.map(item => ({
      "@type": "Question",
      "name": item.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": item.answer
      }
    }))
  }
  const features = [
    {
      icon: FileCheck,
      title: 'Clinical Review',
      description: 'Expert clinical evaluation of medical cases for quality assurance and compliance with standards of care.'
    },
    {
      icon: Shield,
      title: 'Compliance Check',
      description: 'Thorough assessment of adherence to medical guidelines, protocols, and regulatory requirements.'
    },
    {
      icon: BookOpen,
      title: 'Detailed Reports',
      description: 'Comprehensive peer review reports documenting findings, recommendations, and improvement opportunities.'
    },
    {
      icon: Award,
      title: 'Expert Analysis',
      description: 'Reviews conducted by board-certified physicians and clinical experts in relevant specialties.'
    },
    {
      icon: TrendingUp,
      title: 'Quality Improvement',
      description: 'Actionable insights to improve clinical outcomes, reduce errors, and enhance patient safety.'
    },
    {
      icon: AlertCircle,
      title: 'Risk Identification',
      description: 'Early identification of potential quality issues, compliance risks, and areas for improvement.'
    },
    {
      icon: Lock,
      title: 'Data Confidentiality',
      description: 'Strict HIPAA protocols, encrypted portal file handling, conflict-of-interest screening, and zero local PHI retention.'
    },
    {
      icon: DollarSign,
      title: 'Cost-Effective Scalability',
      description: 'Absorb appeal surges and high-volume utilization queues while saving 40%+ versus expanding internal clinical review teams.'
    },
    {
      icon: Headphones,
      title: 'Reliable Clinical Support',
      description: 'Dedicated team leads providing template customization, expedited 24–48hr SLAs, and consistent QA monitoring.'
    }
  ]

  const reviewTypes = [
    {
      title: 'Retrospective Review',
      description: 'Comprehensive analysis of completed patient cases to assess quality of care and identify improvement opportunities.',
      icon: BookOpen
    },
    {
      title: 'Concurrent Review',
      description: 'Real-time evaluation of ongoing patient care to ensure appropriate treatment and resource utilization.',
      icon: TrendingUp
    },
    {
      title: 'Prospective Review',
      description: 'Pre-authorization review of planned procedures and treatments for medical necessity and appropriateness.',
      icon: FileCheck
    },
    {
      title: 'Focused Review',
      description: 'Targeted assessment of specific cases, physicians, or clinical areas identified for deeper evaluation.',
      icon: AlertCircle
    }
  ]

  const benefits = [
    'Improve clinical quality and patient outcomes',
    'Ensure compliance with regulatory standards',
    'Identify and mitigate clinical risks early',
    'Support physician credentialing processes',
    'Enhance patient safety initiatives',
    'Meet accreditation requirements',
    'Reduce medical malpractice exposure',
    'Drive continuous quality improvement'
  ]

  const applications = [
    'Hospital Quality Assurance',
    'Medical Malpractice Cases',
    'Insurance Claim Reviews',
    'Physician Credentialing',
    'Healthcare Accreditation',
    'Clinical Audit Support',
    'Utilization Management',
    'Risk Management Programs',
    'Patient Safety Initiatives',
    'Peer Review Committees',
    'Regulatory Compliance',
    'Clinical Research Quality'
  ]

  const filteredSpecialties = useMemo(() => {
    const query = specialtySearch.trim().toLowerCase()
    if (!query) return PEER_REVIEW_SPECIALTIES
    return PEER_REVIEW_SPECIALTIES.filter((specialty) =>
      specialty.toLowerCase().includes(query)
    )
  }, [specialtySearch])

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }} />
      <Navigation />
      <main className="overflow-x-hidden">
        {/* Hero Section */}
        <section className="relative pt-36 pb-20 overflow-hidden bg-gradient-to-b from-teal-50 to-white dark:from-gray-950 dark:to-gray-900">
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-gradient-to-b from-teal-100 to-white dark:from-gray-950 dark:to-gray-900" />
            <div className="absolute top-20 right-0 w-96 h-96 bg-gradient-to-br from-teal-200 to-emerald-100 opacity-30 rounded-full blur-3xl dark:opacity-10" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-emerald-200 to-teal-100 opacity-30 rounded-full blur-3xl dark:opacity-10" />
          </div>

          <div className="container relative z-10">
            <motion.div
              className="max-w-4xl mx-auto text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.div
                className="inline-flex items-center px-6 py-3 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm text-teal-700 rounded-full text-sm font-semibold mb-6 shadow-lg dark:text-teal-300"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring' }}
              >
                <Stethoscope size={18} className="mr-2" />
                Utilization Review &amp; Clinical Appeals
              </motion.div>

              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                <span className="bg-gradient-to-r from-teal-600 to-emerald-600 bg-clip-text text-transparent">
                  Peer Review
                </span>
                <br />
                <span className="text-gray-900 dark:text-gray-100">Summary Services</span>
              </h1>

              <p className="text-xl text-gray-700 dark:text-gray-300 leading-relaxed mb-0 max-w-3xl mx-auto">
                Objective clinical case summaries and medical necessity extraction for utilization management, appeals, and hospital quality assurance.
                Backed by 20+ years of HIPAA-compliant expertise, we empower medical directors and physician reviewers with concise, decision-ready records.
              </p>


            </motion.div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="pt-8 pb-20 bg-white dark:bg-gray-900">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center max-w-3xl mx-auto mb-16"
            >
              <h2 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-6">
                Evidence-Based Medical Necessity
                <span className="bg-gradient-to-r from-teal-600 to-emerald-600 bg-clip-text text-transparent"> &amp; Clinical Audits</span>
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-400">
                Structured clinical extraction, guideline alignment, and defensible reporting for payers, hospitals, and PROs.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature, index) => {
                const IconComponent = feature.icon
                return (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1, duration: 0.6 }}
                    className="bg-gradient-to-br from-teal-50 to-emerald-50 rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-300 dark:from-gray-900 dark:to-gray-900 dark:border dark:border-gray-700"
                  >
                    <div className="w-16 h-16 bg-gradient-to-r from-teal-600 to-emerald-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                      <IconComponent className="text-white" size={28} />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">{feature.title}</h3>
                    <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{feature.description}</p>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Review Types */}
        <section className="py-20 bg-gradient-to-br from-gray-50 to-teal-50 dark:from-gray-950 dark:to-gray-900">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center max-w-3xl mx-auto mb-12"
            >
              <h2 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-6">
                Structured Clinical Review
                <span className="bg-gradient-to-r from-teal-600 to-emerald-600 bg-clip-text text-transparent"> Programs</span>
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-400">
                Flexible peer review services tailored to your organization&apos;s quality assurance needs.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {reviewTypes.map((type, index) => {
                const IconComponent = type.icon
                return (
                  <motion.div
                    key={type.title}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1, duration: 0.6 }}
                    className="bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300"
                  >
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-teal-600 to-emerald-600 rounded-xl flex items-center justify-center flex-shrink-0">
                        <IconComponent className="text-white" size={24} />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-3">{type.title}</h3>
                        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{type.description}</p>
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-20 bg-white dark:bg-gray-900">
          <div className="container">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-6">
                  Benefits for Healthcare
                  <span className="bg-gradient-to-r from-teal-600 to-emerald-600 bg-clip-text text-transparent"> Organizations</span>
                </h2>
                <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
                  Enhance quality, reduce risk, and improve patient outcomes with professional peer review services.
                </p>
                <div className="space-y-4">
                  {benefits.map((benefit, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1, duration: 0.4 }}
                      className="flex items-start space-x-3"
                    >
                      <span aria-hidden="true" className="w-5 h-5 rounded-full bg-green-100 dark:bg-green-900/40 text-green-600 dark:text-green-400 inline-flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">✓</span>
                      <span className="text-base text-gray-700 dark:text-gray-300 leading-relaxed">{benefit}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="bg-gradient-to-br from-teal-50 to-emerald-50 rounded-2xl p-8 shadow-2xl dark:from-gray-900 dark:to-gray-900 dark:border dark:border-gray-700"
              >
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-teal-600 to-emerald-600 rounded-xl flex items-center justify-center">
                    <Award className="text-white" size={24} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Our Expertise</h3>
                </div>
                <div className="space-y-6">
                  <div className="bg-white dark:bg-gray-900 rounded-xl p-6">
                    <div className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Expert Peer Review Summarizers</div>
                    <div className="text-gray-600 dark:text-gray-400">Experienced peer review team of summarizers</div>
                  </div>
                  <div className="bg-white dark:bg-gray-900 rounded-xl p-6">
                    <div className="font-semibold text-gray-900 dark:text-gray-100 mb-2">The Ability to Handle Huge Volume</div>
                    <div className="text-gray-600 dark:text-gray-400">Unbiased clinical assessment based on evidence</div>
                  </div>
                  <div className="bg-white dark:bg-gray-900 rounded-xl p-6">
                    <div className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Regulatory Compliance</div>
                    <div className="text-gray-600 dark:text-gray-400">Reviews meet CMS, Joint Commission, and state requirements</div>
                  </div>
                  <div className="bg-white dark:bg-gray-900 rounded-xl p-6">
                    <div className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Confidential Process</div>
                    <div className="text-gray-600 dark:text-gray-400">HIPAA-compliant with secure peer review protections</div>
                  </div>
                  <div className="border-t border-teal-200/70 dark:border-gray-700 pt-5">
                    <div className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Documents &amp; Client Settings</div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                      We distill inpatient/outpatient notes, diagnostic imaging, lab panels, surgical reports, and appeal letters for PROs, Health Plans, Workers&apos; Comp TPAs, IME Groups, and Hospitals.
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Applications */}
        <section className="py-20 bg-gradient-to-br from-gray-50 to-teal-50 dark:from-gray-950 dark:to-gray-900">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center max-w-3xl mx-auto mb-12"
            >
              <h2 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-6">
                Wide Range of
                <span className="bg-gradient-to-r from-teal-600 to-emerald-600 bg-clip-text text-transparent"> Applications</span>
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-400">
                Supporting healthcare quality initiatives across multiple settings and purposes.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {applications.map((application, index) => (
                <motion.div
                  key={application}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05, duration: 0.4 }}
                  className="flex items-center space-x-3 p-4 bg-white dark:bg-gray-900 rounded-xl border border-teal-200 hover:shadow-md transition-all duration-300 dark:border-teal-800/60"
                >
                  <span aria-hidden="true" className="w-5 h-5 rounded-full bg-teal-100 dark:bg-teal-900/40 text-teal-600 dark:text-teal-400 inline-flex items-center justify-center text-xs font-bold flex-shrink-0">✓</span>
                  <span className="text-gray-700 dark:text-gray-300 font-medium">{application}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Searchable Specialties Section */}
        <section className="py-20 bg-white dark:bg-gray-900">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center max-w-3xl mx-auto mb-12"
            >
              <h2 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-6">
                Specialty &amp; Utilization
                <span className="bg-gradient-to-r from-teal-600 to-emerald-600 bg-clip-text text-transparent"> Coverage</span>
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-400 leading-relaxed mb-8">
                Trained clinical reviewers supporting utilization management, IME assessments, and specialty peer reviews across 30+ fields.
              </p>

              {/* Search Filter */}
              <div className="max-w-xl mx-auto relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  value={specialtySearch}
                  onChange={(e) => setSpecialtySearch(e.target.value)}
                  placeholder="Search peer review specialties (e.g., Orthopedic, Cardiology, Utilization)..."
                  aria-label="Search peer review specialties"
                  className="w-full pl-12 pr-12 py-3.5 rounded-full border border-teal-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-950 text-base text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                />
                {specialtySearch && (
                  <button
                    type="button"
                    onClick={() => setSpecialtySearch('')}
                    aria-label="Clear specialty search"
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
                  >
                    <X size={18} />
                  </button>
                )}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex flex-wrap justify-center gap-4 max-w-6xl mx-auto"
            >
              {filteredSpecialties.length > 0 ? (
                filteredSpecialties.map((specialty, index) => (
                  <motion.div
                    key={specialty}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: Math.min(index * 0.015, 0.4), duration: 0.3 }}
                    className="px-6 py-3 bg-gradient-to-r from-teal-50 to-emerald-50 dark:from-gray-950 dark:to-gray-900 rounded-full border border-teal-200 dark:border-gray-700 text-base text-gray-700 dark:text-gray-300 font-medium hover:shadow-md transition-all duration-300"
                  >
                    {specialty}
                  </motion.div>
                ))
              ) : (
                <p className="text-base text-gray-600 dark:text-gray-400">
                  No matching specialties found.{' '}
                  <button
                    type="button"
                    onClick={() => setSpecialtySearch('')}
                    className="text-teal-600 dark:text-teal-400 font-semibold hover:underline"
                  >
                    Show all specialties
                  </button>
                </p>
              )}
            </motion.div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 bg-gray-50 dark:bg-gray-950 border-t border-gray-100 dark:border-gray-800">
          <div className="container">
            <div className="max-w-3xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-6">
                  Frequently Asked <span className="bg-gradient-to-r from-teal-600 to-emerald-600 bg-clip-text text-transparent">Questions</span>
                </h2>
              </div>
              <div className="space-y-4">
                {faqItems.map((item, index) => (
                  <div key={index} className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-700 overflow-hidden transition-all duration-300 hover:border-teal-300 hover:shadow-md">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(openFaq === index ? null : index)}
                      aria-expanded={openFaq === index}
                      className="w-full px-8 py-6 flex items-center justify-between text-left"
                    >
                      <span className="text-lg font-bold text-gray-900 dark:text-gray-100 pr-4">{item.question}</span>
                      <span aria-hidden="true" className={`flex-shrink-0 w-7 h-7 rounded-full bg-gray-100 dark:bg-gray-800 text-teal-600 dark:text-teal-400 flex items-center justify-center text-xl font-normal leading-none transition-transform duration-300 ${openFaq === index ? 'rotate-45' : ''}`}>+</span>
                    </button>
                    <div className={`grid transition-all duration-300 ease-in-out ${openFaq === index ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                      <div className="overflow-hidden">
                        <div className="px-8 pb-8 text-gray-600 dark:text-gray-400 leading-relaxed border-t border-gray-100 dark:border-gray-800 pt-6">
                          {item.answer}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-teal-600 to-emerald-600">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="max-w-4xl mx-auto text-center text-white"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Ready to Enhance Your Quality Assurance Program?
              </h2>
              <p className="text-xl mb-8">
                Partner with Seyyone for expert peer review services that support clinical excellence and regulatory compliance.
                Request a consultation today.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="bg-white dark:bg-gray-900 text-teal-600 px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 transition-colors shadow-lg inline-flex items-center justify-center space-x-2 dark:text-teal-400"
                >
                  <span>Request Consultation</span>
                  <ArrowRight size={20} />
                </button>
                <Link
                  href="/medical"
                  className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold hover:bg-white hover:text-teal-600 transition-colors inline-flex items-center justify-center space-x-2"
                >
                  <span>View All Services</span>
                </Link>
              </div>
            </motion.div>
          </div>
        </section>


      </main>
      <MedicalContactModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        initialService="Medical Peer Review"
      />
      <Footer />
    </>
  )
}
