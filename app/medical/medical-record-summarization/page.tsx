'use client'

import Navigation from '@/components/Navigation'

import Footer from '@/components/Footer'
import { motion, AnimatePresence } from 'framer-motion'
import {
  FileCheck,
  CheckCircle,
  Clock,
  Shield,
  Scale,
  ArrowRight,
  FileText,
  BookOpen,
  AlertCircle,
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

const SUMMARIZATION_SPECIALTIES = [
  'Independent Medical Examination (IME) Summaries',
  'Personal Injury Case Chronologies',
  'Workers\' Compensation Record Reviews',
  'Medical Malpractice Litigation Summaries',
  'Motor Vehicle Accident (MVA) Records',
  'Demand Letter Packages',
  'Life Care Plan Record Support',
  'Disability & SSDI Claims',
  'Long-Term Disability (LTD) Reviews',
  'Orthopedic & Spine Trauma',
  'Traumatic Brain Injury (TBI)',
  'Neurology & Neurosurgery Records',
  'Interventional Pain Management',
  'Emergency & Acute Trauma Care',
  'Surgical & Operative Note Extraction',
  'Diagnostic Imaging & MRI/CT Correlation',
  'Physical Therapy & Rehab Progress',
  'Pre-Existing vs. Acute Condition Mapping',
  'Missing Record & Treatment Gap Audits',
  'Bates Stamping & PDF Hyperlinking',
  'Medical Bill & Lien Audits',
  'Mass Tort & Toxic Exposure',
  'Oncology & Pathology Chronologies',
  'Cardiology & Thoracic Records',
  'Psychiatry & PTSD Evaluations',
  'Obstetrics & Birth Injury Records',
  'Hospital & ICU Flowsheet Extraction',
  'Deposition & Trial Exhibit Timelines',
  'Nursing Home & Elder Care Claims',
  'Slip, Fall & Premises Liability',
  'Product Liability Medical Review',
  'Subrogation & Recovery Files'
]

export default function MedicalRecordSummarizationPage() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [openFaq, setOpenFaq] = useState<number | null>(null)
  const [specialtySearch, setSpecialtySearch] = useState('')

  const faqItems = [
    {
      question: "What types of cases do your medical summaries support?",
      answer: "Our summaries support a wide range of legal and clinical scenarios, including personal injury cases, medical malpractice, workers compensation, and life insurance underwriting."
    },
    {
      question: "How do you format your medical record summaries?",
      answer: "We offer customizable formats, including chronological timelines, narrative summaries, and case-specific reports tailored precisely to the needs of legal firms or insurance companies."
    },
    {
      question: "Is patient data secure during the summarization process?",
      answer: "Yes, our entire summarization workflow is strictly HIPAA-compliant. We use encrypted file transfers and secure review environments to protect all sensitive patient information."
    },
    {
      question: "How do you handle large medical files with thousands of pages?",
      answer: "Our team uses advanced indexing techniques to organize and cross-reference extensive medical files. We extract key clinical events and organize them chronologically, ensuring legal and insurance teams can quickly navigate the case."
    },
    {
      question: "Can you identify missing records or gaps in treatment history?",
      answer: "Yes. As part of our summarization process, we flag any gaps in the chronological medical records, missing physician visits, or outstanding test results, saving your legal or clinical team significant research time."
    },
    {
      question: "Do you offer medical record indexing and hyperlinking?",
      answer: "Yes, we provide fully indexed summaries with hyperlinks that link directly back to the specific source page in the original medical PDF document, enabling instant source verification."
    },
    {
      question: "Do you prepare IME Summary Reports for Independent Medical Examiners?",
      answer: "Yes. We support IME physicians, orthopedic and neuro specialists, and IME vendors with structured pre-examination record summaries covering injury mechanism, treatment timeline, diagnostic imaging, prior medical history, and flagged clinical gaps."
    },
    {
      question: "Can you organize duplicate or unindexed scanned medical PDFs with Bates numbering?",
      answer: "Yes. Our team deduplicates multi-hundred or multi-thousand page chart dumps, sorts encounters chronologically, applies Bates numbering, bookmarks providers, and cross-references PDF page hyperlinks."
    },
    {
      question: "What clinical and legal specialties do your record summarizers handle?",
      answer: "Our clinicians and legal-medical reviewers cover 30+ specialties and case categories including Orthopedics, Spine & TBI, Neurology, Emergency Trauma, Pain Management, Medical Malpractice, Workers' Compensation, MVA, and Disability Claims."
    },
    {
      question: "How do you separate pre-existing conditions from incident-related injuries?",
      answer: "We highlight baseline pre-incident diagnoses, medications, and imaging alongside post-incident symptoms, surgeries, and prognosis notes so attorneys, IME doctors, and adjusters can assess causation clearly."
    },
    {
      question: "What turnaround options do you provide for urgent IME or trial deadlines?",
      answer: "Standard summaries deliver within 3 to 5 business days depending on page volume, with expedited 24–48 hour rush turnaround available for upcoming IME exams, mediations, depositions, and hearings."
    },
    {
      question: "How do we get started and test your summary quality?",
      answer: "Click 'Request Sample Summary' to share your preferred template or sample chart specifications. We deliver a tailored sample and establish encrypted SFTP/portal transfer workflows within 24–48 hours."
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
      title: 'Chronological Summaries',
      description: 'Organized, time-sequenced summaries that provide clear patient history timelines for easy reference.'
    },
    {
      icon: Scale,
      title: 'Legal Compliance',
      description: 'Summaries prepared following legal standards, perfect for litigation support and insurance claims.'
    },
    {
      icon: FileText,
      title: 'Custom Formats',
      description: 'Tailored summary formats to meet specific requirements of legal firms, insurance companies, or healthcare providers.'
    },
    {
      icon: Clock,
      title: 'Quick Delivery',
      description: 'Fast turnaround times without compromising accuracy, meeting urgent deadlines for legal proceedings.'
    },
    {
      icon: Shield,
      title: 'HIPAA Compliant',
      description: 'Strict adherence to HIPAA regulations ensuring patient privacy and data security throughout the process.'
    },
    {
      icon: CheckCircle,
      title: 'Quality Assured',
      description: 'Multi-level review process ensuring accurate, comprehensive summaries that meet professional standards.'
    },
    {
      icon: Lock,
      title: 'Data Confidentiality',
      description: 'Encrypted file transfer portals, role-based access controls, NDA protection, and zero local PHI retention.'
    },
    {
      icon: DollarSign,
      title: 'Cost-Effective Case Review',
      description: 'Save 40%+ on litigation and IME record preparation costs compared to in-house nurse or paralegal sorting.'
    },
    {
      icon: Headphones,
      title: 'Dedicated Case Support',
      description: 'Responsive clinical leads aligned with law firms, IME physicians, carriers, and third-party administrators.'
    }
  ]

  const useCases = [
    {
      title: 'Legal & Litigation Support',
      description: 'Detailed medical chronologies, demand summaries, and deposition briefs for personal injury, malpractice, and mass tort cases.',
      icon: Scale
    },
    {
      title: 'IME Physician Preparation',
      description: 'Pre-exam IME summary reports isolating injury mechanism, diagnostics, prior conditions, and treatment history for IME doctors.',
      icon: FileCheck
    },
    {
      title: 'Workers\' Comp & Insurance Claims',
      description: 'Objective record timelines and bill audits for auto PIP, liability, life, disability, and workers\' compensation adjusters.',
      icon: Shield
    },
    {
      title: 'Clinical & Research Audits',
      description: 'Structured clinical histories supporting case management, morbidity audits, outcomes studies, and healthcare analytics.',
      icon: BookOpen
    }
  ]

  const summaryTypes = [
    'Chronological Medical Summaries',
    'Narrative Medical Summaries',
    'Case-Specific Summaries',
    'Deposition Summaries',
    'Treatment Summary Reports',
    'Injury-Specific Summaries',
    'Life Care Planning Summaries',
    'IME Summary Reports',
    'Medical Bill Summaries',
    'Disability Claims Summaries',
    'Workers Comp Summaries',
    'Personal Injury Summaries'
  ]

  const filteredSpecialties = useMemo(() => {
    const query = specialtySearch.trim().toLowerCase()
    if (!query) return SUMMARIZATION_SPECIALTIES
    return SUMMARIZATION_SPECIALTIES.filter((item) =>
      item.toLowerCase().includes(query)
    )
  }, [specialtySearch])

  const benefits = [
    'Save 50+ hours per case on record review',
    'Identify critical information quickly',
    'Reduce case preparation costs by 40%',
    'Improve case strategy with clear timelines',
    'Access summaries in preferred format',
    'Meet tight legal deadlines consistently',
    'Ensure nothing important is overlooked',
    'Support settlement negotiations effectively'
  ]

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }} />
      <Navigation />
      <main className="overflow-x-hidden">
        {/* Hero Section */}
        <section className="relative pt-36 pb-20 overflow-hidden bg-gradient-to-b from-purple-50 to-white dark:from-gray-950 dark:to-gray-900">
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-gradient-to-b from-purple-100 to-white dark:from-gray-950 dark:to-gray-900" />
            <div className="absolute top-20 right-0 w-96 h-96 bg-gradient-to-br from-purple-200 to-indigo-100 opacity-30 rounded-full blur-3xl dark:opacity-10" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-indigo-200 to-purple-100 opacity-30 rounded-full blur-3xl dark:opacity-10" />
          </div>

          <div className="container relative z-10">
            <motion.div
              className="max-w-4xl mx-auto text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.div
                className="inline-flex items-center px-6 py-3 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm text-purple-700 rounded-full text-sm font-semibold mb-6 shadow-lg dark:text-purple-300"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring' }}
              >
                <FileCheck size={18} className="mr-2" />
                Medical Chronologies &amp; IME Summaries
              </motion.div>

              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                <span className="bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
                  Medical Record
                </span>
                <br />
                <span className="text-gray-900 dark:text-gray-100">Summarization</span>
              </h1>

              <p className="text-xl text-gray-700 dark:text-gray-300 leading-relaxed mb-0 max-w-3xl mx-auto">
                Concise medical chronologies, hyperlinked PDF indexing, and IME summary reports for attorneys, insurance carriers, and IME physicians.
                Backed by 20+ years of HIPAA-compliant expertise, we turn voluminous charts into clear, decision-ready intelligence.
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
                Chronological Case Analysis
                <span className="bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent"> &amp; IME Intelligence</span>
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-400">
                Indexed, physician-friendly timelines and medico-legal record extraction designed for rapid case assessment.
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
                    className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-300 dark:from-gray-900 dark:to-gray-900 dark:border dark:border-gray-700"
                  >
                    <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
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

        {/* Use Cases */}
        <section className="py-20 bg-gradient-to-br from-gray-50 to-purple-50 dark:from-gray-950 dark:to-gray-900">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center max-w-3xl mx-auto mb-12"
            >
              <h2 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-6">
                Built for Legal, Insurance
                <span className="bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent"> &amp; IME Teams</span>
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-400">
                Structured summaries tailored for plaintiff and defense counsel, IME specialists, adjusters, and clinical reviewers.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {useCases.map((useCase, index) => {
                const IconComponent = useCase.icon
                return (
                  <motion.div
                    key={useCase.title}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1, duration: 0.6 }}
                    className="bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300"
                  >
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-xl flex items-center justify-center flex-shrink-0">
                        <IconComponent className="text-white" size={24} />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-3">{useCase.title}</h3>
                        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{useCase.description}</p>
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Summary Types */}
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
                Chronologies, IME Reports
                <span className="bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent"> &amp; Deliverable Formats</span>
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-400">
                Custom summary formats including hyperlinked PDFs, Word chronologies, and interactive Excel case trackers.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {summaryTypes.map((type, index) => (
                <motion.div
                  key={type}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05, duration: 0.4 }}
                  className="flex items-center space-x-3 p-4 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-xl border border-purple-200 hover:shadow-md transition-all duration-300 dark:from-gray-900 dark:to-gray-900 dark:border-gray-700"
                >
                  <span aria-hidden="true" className="w-5 h-5 rounded-full bg-purple-100 dark:bg-purple-900/40 text-purple-600 dark:text-purple-400 inline-flex items-center justify-center text-xs font-bold flex-shrink-0">✓</span>
                  <span className="text-gray-700 dark:text-gray-300 font-medium">{type}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Specialties & Case Coverage Search Section */}
        <section className="py-20 bg-gradient-to-br from-gray-50 to-purple-50 dark:from-gray-950 dark:to-gray-900">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center max-w-3xl mx-auto mb-12"
            >
              <h2 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-6">
                Case Types &amp; IME
                <span className="bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent"> Record Coverage</span>
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-400 leading-relaxed mb-8">
                Experienced medical reviewers across 30+ injury, litigation, workers&apos; comp, disability, and IME record domains.
              </p>

              {/* Search Filter */}
              <div className="max-w-xl mx-auto relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  value={specialtySearch}
                  onChange={(e) => setSpecialtySearch(e.target.value)}
                  placeholder="Search case types or specialties (e.g., IME, TBI, Workers' Comp)..."
                  aria-label="Search medical record summarization specialties"
                  className="w-full pl-12 pr-12 py-3.5 rounded-full border border-purple-200 dark:border-gray-600 bg-white dark:bg-gray-950 text-base text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                />
                {specialtySearch && (
                  <button
                    type="button"
                    onClick={() => setSpecialtySearch('')}
                    aria-label="Clear case search"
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
                filteredSpecialties.map((item, index) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: Math.min(index * 0.015, 0.4), duration: 0.3 }}
                    className="px-6 py-3 bg-white dark:bg-gray-900 rounded-full border border-purple-200 dark:border-gray-700 text-base text-gray-700 dark:text-gray-300 font-medium hover:shadow-md transition-all duration-300"
                  >
                    {item}
                  </motion.div>
                ))
              ) : (
                <p className="text-base text-gray-600 dark:text-gray-400">
                  No matching case types found.{' '}
                  <button
                    type="button"
                    onClick={() => setSpecialtySearch('')}
                    className="text-purple-600 dark:text-purple-400 font-semibold hover:underline"
                  >
                    Show all case types
                  </button>
                </p>
              )}
            </motion.div>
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
                  Benefits That
                  <span className="bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent"> Matter</span>
                </h2>
                <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
                  Transform how you handle medical records with our professional summarization services.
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
                className="bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-2xl border border-purple-100 dark:border-gray-700"
              >
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-xl flex items-center justify-center">
                    <AlertCircle className="text-white" size={24} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Why Choose Us?</h3>
                </div>
                <div className="space-y-6">
                  <div className="border-l-4 border-purple-600 pl-4">
                    <div className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Expert Medical Reviewers</div>
                    <div className="text-gray-600 dark:text-gray-400">Certified professionals with healthcare and legal expertise</div>
                  </div>
                  <div className="border-l-4 border-purple-600 pl-4">
                    <div className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Proven Accuracy</div>
                    <div className="text-gray-600 dark:text-gray-400">99%+ accuracy rate with rigorous quality control</div>
                  </div>
                  <div className="border-l-4 border-purple-600 pl-4">
                    <div className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Flexible Turnaround</div>
                    <div className="text-gray-600 dark:text-gray-400">Rush services available for urgent legal deadlines</div>
                  </div>
                  <div className="border-l-4 border-purple-600 pl-4">
                    <div className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Secure Process</div>
                    <div className="text-gray-600 dark:text-gray-400">HIPAA-compliant with encrypted data transmission</div>
                  </div>
                  <div className="border-t border-gray-100 dark:border-gray-800 pt-5">
                    <div className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Documents &amp; Client Workflows</div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                      We index ER records, operative reports, MRI/CT studies, PT notes, IME packets, and itemized bills for Law Firms, IME Physicians, Insurance Carriers, and TPAs.
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 bg-gray-50 dark:bg-gray-950 border-t border-gray-100 dark:border-gray-800">
          <div className="container">
            <div className="max-w-3xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-6">
                  Frequently Asked <span className="bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">Questions</span>
                </h2>
              </div>
              <div className="space-y-4">
                {faqItems.map((item, index) => (
                  <div key={index} className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-700 overflow-hidden transition-all duration-300 hover:border-purple-300 hover:shadow-md">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(openFaq === index ? null : index)}
                      aria-expanded={openFaq === index}
                      className="w-full px-8 py-6 flex items-center justify-between text-left"
                    >
                      <span className="text-lg font-bold text-gray-900 dark:text-gray-100 pr-4">{item.question}</span>
                      <span aria-hidden="true" className={`flex-shrink-0 w-7 h-7 rounded-full bg-gray-100 dark:bg-gray-800 text-purple-600 dark:text-purple-400 flex items-center justify-center text-xl font-normal leading-none transition-transform duration-300 ${openFaq === index ? 'rotate-45' : ''}`}>+</span>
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
        <section className="py-20 bg-gradient-to-r from-purple-600 to-indigo-600">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="max-w-4xl mx-auto text-center text-white"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Ready to Streamline Your Medical Record Review?
              </h2>
              <p className="text-xl mb-8">
                Join law firms and insurance companies who trust Seyyone for accurate, timely medical record summaries.
                Get a free sample summary for your next case.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="bg-white dark:bg-gray-900 text-purple-600 px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 transition-colors shadow-lg inline-flex items-center justify-center space-x-2 dark:text-purple-400"
                >
                  <span>Request Sample Summary</span>
                  <ArrowRight size={20} />
                </button>
                <Link
                  href="/medical"
                  className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold hover:bg-white hover:text-purple-600 transition-colors inline-flex items-center justify-center space-x-2"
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
        initialService="Medical Record Summarization"
      />
      <Footer />
    </>
  )
}
