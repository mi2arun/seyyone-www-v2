'use client'

import Navigation from '@/components/Navigation'

import Footer from '@/components/Footer'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Shield,
  CheckCircle,
  Clock,
  FileText,
  Award,
  ArrowRight,
  Search,
  Target,
  BarChart3,
  ChevronDown,
  Lock,
  DollarSign,
  Headphones,
  X
} from 'lucide-react'
import Link from 'next/link'

import { useState, useMemo } from 'react'
import MedicalContactModal from '@/components/medical/MedicalContactModal'

const APS_UNDERWRITING_AREAS = [
  'Individual Life Insurance Underwriting',
  'Term & Whole Life Policy Risk',
  'Disability Income Insurance',
  'Long-Term Care (LTC) Insurance',
  'Critical Illness & Annuity Riders',
  'Reinsurance & Facultative Reviews',
  'Impaired-Risk Underwriting Cases',
  'Accelerated Underwriting Escalations',
  'High-Face-Amount Policies',
  'Claims Contestability & Investigation',
  'Cardiovascular & CAD Histories',
  'ECG, Echocardiogram & Stress Tests',
  'Oncology, Biopsy & Staging Reports',
  'Diabetes, A1C & Metabolic Profiles',
  'Behavioral Health & Substance Histories',
  'Neurological & Cerebrovascular Events',
  'Pulmonary & Sleep Apnea (CPAP) Compliance',
  'Renal, Hepatic & Comprehensive Lab Panels',
  'Medication & Prescription (Rx) Trending',
  'Orthopedic & Spine Surgical Histories',
  'IME & Attending Physician Cross-Checks',
  'Geriatric Functional & ADLs Assessment'
]

export default function APSSummaryPage() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [openFaq, setOpenFaq] = useState<number | null>(null)
  const [areaSearch, setAreaSearch] = useState('')

  const faqItems = [
    {
      question: "What is an APS Summary?",
      answer: "An Attending Physician Statement (APS) summary is a concise, comprehensive extraction of critical medical information from a patient's medical records, specifically tailored to assist insurance underwriters in evaluating risk."
    },
    {
      question: "How fast can you deliver an APS summary?",
      answer: "Our average turnaround time is 48 hours, but we offer expedited options depending on the volume and urgency of your underwriting requirements."
    },
    {
      question: "Do you customize APS summaries for specific insurance products?",
      answer: "Yes, we format our APS summaries to align precisely with your specific insurance product underwriting guidelines, whether for life insurance, disability claims, or long-term care."
    },
    {
      question: "How does Seyyone ensure the security and privacy of APS summaries?",
      answer: "Seyyone is 100% HIPAA compliant. We transfer all files via secure, encrypted channels and perform the summaries within access-controlled environments, ensuring complete confidentiality of sensitive patient health data."
    },
    {
      question: "Can you handle bulk requests for APS summaries during peak underwriting periods?",
      answer: "Yes. Our scalable workforce of medical analysts allows us to absorb large volume spikes during peak insurance periods, delivering consistent quality and meeting tight turnaround deadlines."
    },
    {
      question: "What types of medical records are analyzed for an APS summary?",
      answer: "We analyze comprehensive medical files including physician notes, laboratory results, radiology reports, diagnostic studies, hospital discharge summaries, and prescription histories to build a clear risk profile."
    },
    {
      question: "How do APS summaries highlight abnormal lab trends, imaging, and medications?",
      answer: "Our underwriters' summaries extract and flag serial lab trajectories (such as A1C, lipids, creatinine, LFTs, and PSA), abnormal EKGs/imaging, cardiac procedures, current medications, and follow-up compliance gaps."
    },
    {
      question: "Who uses Seyyone's APS summary services?",
      answer: "Our workflows support Life Insurance Carriers, Reinsurers, Brokerage General Agencies (BGAs), Disability & Long-Term Care Underwriters, and Third-Party Administrators handling claims adjudication."
    },
    {
      question: "How do you manage lengthy APS files with 500+ scanned PDF pages?",
      answer: "Our analysts deduplicate scanned EHR dumps, arrange office visits chronologically, bookmark source dates, and distill 500–2,000 page Attending Physician Statements into clean, clickable executive summaries."
    },
    {
      question: "Can APS summaries integrate with underwriting workbenches and impaired-risk templates?",
      answer: "Yes. We deliver structured Word, PDF, or carrier-specific XML/tabular formats tailored to align seamlessly with your internal underwriting guidelines and scoring manuals."
    },
    {
      question: "Do you offer cost-effective pricing models for variable monthly APS volumes?",
      answer: "Yes. Carriers and BGAs save 40–50% in underwriting review costs with flexible per-case, per-page, or dedicated analyst models that scale instantly without fixed staffing overhead."
    },
    {
      question: "How quickly can we launch an APS summary pilot with Seyyone?",
      answer: "Share your preferred APS summary format and security requirements via 'Request Sample Summary', and our underwriting support leads will deliver a test summary and configure encrypted workflow transfer within 48 hours."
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
      icon: FileText,
      title: 'Detailed Analysis',
      description: 'Comprehensive review and analysis of Attending Physician Statements for complete medical history assessment.'
    },
    {
      icon: Clock,
      title: 'Quick Turnaround',
      description: 'Fast processing times to meet insurance underwriting deadlines without compromising accuracy.'
    },
    {
      icon: Shield,
      title: 'Insurance Ready',
      description: 'Summaries formatted specifically for insurance underwriting and claims review processes.'
    },
    {
      icon: Award,
      title: 'Quality Assurance',
      description: 'Multi-level review process ensuring accurate, compliant summaries that meet industry standards.'
    },
    {
      icon: Search,
      title: 'Key Information Extraction',
      description: 'Identification and highlighting of critical medical information relevant to underwriting decisions.'
    },
    {
      icon: Target,
      title: 'Customized Reports',
      description: 'Tailored summary formats to match specific insurance company requirements and preferences.'
    },
    {
      icon: Lock,
      title: 'Data Confidentiality',
      description: 'End-to-end HIPAA encryption, strict access controls, role-based permissions, and zero local PHI retention.'
    },
    {
      icon: DollarSign,
      title: 'Cost-Effective Scaling',
      description: 'Lower underwriting case review expenses by 40%+ with flexible turnaround models that absorb peak volumes.'
    },
    {
      icon: Headphones,
      title: 'Reliable Carrier Support',
      description: 'Dedicated underwriting quality leads serving life carriers, reinsurers, BGAs, LTC insurers, and claims teams.'
    }
  ]

  const benefits = [
    'Reduce underwriting review time by 60%',
    'Improve accuracy of risk assessment',
    'Accelerate policy approval process',
    'Identify critical health information quickly',
    'Ensure regulatory compliance',
    'Reduce manual review workload',
    'Support informed underwriting decisions',
    'Minimize claim disputes with thorough documentation'
  ]

  const summaryComponents = [
    {
      title: 'Medical History Summary',
      description: 'Chronological overview of patient medical history including diagnoses, treatments, and outcomes.',
      icon: FileText
    },
    {
      title: 'Treatment Timeline',
      description: 'Detailed timeline of medical treatments, procedures, medications, and healthcare provider visits.',
      icon: Clock
    },
    {
      title: 'Risk Factors Analysis',
      description: 'Identification and assessment of health risk factors relevant to insurance underwriting.',
      icon: Target
    },
    {
      title: 'Clinical Findings',
      description: 'Summary of key clinical findings, test results, and physician observations from APS records.',
      icon: Search
    }
  ]

  const useCases = [
    'Life Insurance Underwriting',
    'Disability Insurance Claims',
    'Long-term Care Insurance',
    'Health Insurance Underwriting',
    'Reinsurance Applications',
    'Claims Investigation',
    'Risk Assessment',
    'Policy Review & Renewal'
  ]

  const filteredAreas = useMemo(() => {
    const query = areaSearch.trim().toLowerCase()
    if (!query) return APS_UNDERWRITING_AREAS
    return APS_UNDERWRITING_AREAS.filter((item) =>
      item.toLowerCase().includes(query)
    )
  }, [areaSearch])

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }} />
      <Navigation />
      <main className="overflow-x-hidden">
        {/* Hero Section */}
        <section className="relative pt-36 pb-20 overflow-hidden bg-gradient-to-b from-orange-50 to-white dark:from-gray-950 dark:to-gray-900">
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-gradient-to-b from-orange-100 to-white dark:from-gray-950 dark:to-gray-900" />
            <div className="absolute top-20 right-0 w-96 h-96 bg-gradient-to-br from-orange-200 to-amber-100 opacity-30 rounded-full blur-3xl dark:opacity-10" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-amber-200 to-orange-100 opacity-30 rounded-full blur-3xl dark:opacity-10" />
          </div>

          <div className="container relative z-10">
            <motion.div
              className="max-w-4xl mx-auto text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.div
                className="inline-flex items-center px-6 py-3 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm text-orange-700 rounded-full text-sm font-semibold mb-6 shadow-lg dark:text-orange-300"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring' }}
              >
                <Shield size={18} className="mr-2" />
                Life &amp; Health Underwriting Intelligence
              </motion.div>

              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                <span className="bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent">
                  APS Summary
                </span>
                <br />
                <span className="text-gray-900 dark:text-gray-100">Services</span>
              </h1>

              <p className="text-xl text-gray-700 dark:text-gray-300 leading-relaxed mb-0 max-w-3xl mx-auto">
                Concise Attending Physician Statement summaries isolating diagnoses, lab trajectories, medications, and underwriting risk factors.
                Backed by 20+ years of HIPAA-compliant expertise, we help life, disability, and LTC underwriters render faster, more accurate risk decisions.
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
                Chronological Underwriting
                <span className="bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent"> &amp; Risk Extraction</span>
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-400">
                High-precision clinical intelligence tailored for insurance underwriting, facultative risk teams, and claims adjudicators.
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
                    className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-300 dark:from-gray-900 dark:to-gray-900 dark:border dark:border-gray-700"
                  >
                    <div className="w-16 h-16 bg-gradient-to-r from-orange-600 to-amber-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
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

        {/* Summary Components */}
        <section className="py-20 bg-gradient-to-br from-gray-50 to-orange-50 dark:from-gray-950 dark:to-gray-900">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center max-w-3xl mx-auto mb-12"
            >
              <h2 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-6">
                Comprehensive Summary
                <span className="bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent"> Components</span>
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-400">
                Every APS summary includes detailed analysis across key medical and risk factors.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {summaryComponents.map((component, index) => {
                const IconComponent = component.icon
                return (
                  <motion.div
                    key={component.title}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1, duration: 0.6 }}
                    className="bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300"
                  >
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-orange-600 to-amber-600 rounded-xl flex items-center justify-center flex-shrink-0">
                        <IconComponent className="text-white" size={24} />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-3">{component.title}</h3>
                        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{component.description}</p>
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
                  Benefits for
                  <span className="bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent"> Underwriters</span>
                </h2>
                <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
                  Streamline your underwriting process with accurate, comprehensive APS summaries.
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
                className="bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-2xl border border-orange-200 dark:border-orange-800/60"
              >
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-orange-600 to-amber-600 rounded-xl flex items-center justify-center">
                    <BarChart3 className="text-white" size={24} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Performance Metrics</h3>
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center p-4 bg-orange-50 dark:bg-orange-900/30 rounded-xl">
                    <div className="text-3xl font-bold text-orange-600 mb-2 dark:text-orange-400">60%</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Faster Review Time</div>
                  </div>
                  <div className="text-center p-4 bg-amber-50 rounded-xl dark:bg-amber-900/30">
                    <div className="text-3xl font-bold text-amber-600 mb-2 dark:text-amber-400">99%</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Accuracy Rate</div>
                  </div>
                  <div className="text-center p-4 bg-orange-50 dark:bg-orange-900/30 rounded-xl">
                    <div className="text-3xl font-bold text-orange-600 mb-2 dark:text-orange-400">48hrs</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Avg Turnaround</div>
                  </div>
                  <div className="text-center p-4 bg-amber-50 rounded-xl dark:bg-amber-900/30">
                    <div className="text-3xl font-bold text-amber-600 mb-2 dark:text-amber-400">100%</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">HIPAA Compliant</div>
                  </div>
                </div>
                <div className="border-t border-gray-100 dark:border-gray-800 pt-6 mt-6">
                  <h4 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-2">Documents &amp; Carrier Workflows</h4>
                  <p className="text-base text-gray-600 dark:text-gray-400 leading-relaxed">
                    We analyze primary care notes, cardiology/EKG reports, biopsy pathology, lab panels, surgical records, and Rx profiles for Life Insurers, Reinsurers, BGAs, and LTC/Disability Carriers.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Use Cases */}
        <section className="py-20 bg-gradient-to-br from-gray-50 to-orange-50 dark:from-gray-950 dark:to-gray-900">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center max-w-3xl mx-auto mb-12"
            >
              <h2 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-6">
                Insurance
                <span className="bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent"> Applications</span>
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-400">
                Supporting various insurance products and underwriting needs.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
              {useCases.map((useCase, index) => (
                <motion.div
                  key={useCase}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05, duration: 0.4 }}
                  className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow-lg text-center hover:shadow-xl transition-all duration-300 border border-orange-200 dark:border-orange-800/60"
                >
                  <div className="w-12 h-12 bg-gradient-to-r from-orange-600 to-amber-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <Shield className="text-white" size={24} />
                  </div>
                  <div className="font-semibold text-gray-900 dark:text-gray-100">{useCase}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Underwriting Lines & Clinical Risk Areas Search Section */}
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
                Underwriting Lines &amp; Risk
                <span className="bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent"> Coverage</span>
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-400 leading-relaxed mb-8">
                Specialized extraction across insurance product lines, diagnostic tests, impairments, and comorbidities.
              </p>

              {/* Search Filter */}
              <div className="max-w-xl mx-auto relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  value={areaSearch}
                  onChange={(e) => setAreaSearch(e.target.value)}
                  placeholder="Search underwriting lines or risk areas (e.g., Life, Cardiology, Lab)..."
                  aria-label="Search APS underwriting risk areas"
                  className="w-full pl-12 pr-12 py-3.5 rounded-full border border-orange-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-950 text-base text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                />
                {areaSearch && (
                  <button
                    type="button"
                    onClick={() => setAreaSearch('')}
                    aria-label="Clear underwriting search"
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
              {filteredAreas.length > 0 ? (
                filteredAreas.map((item, index) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: Math.min(index * 0.015, 0.4), duration: 0.3 }}
                    className="px-6 py-3 bg-gradient-to-r from-orange-50 to-amber-50 dark:from-gray-950 dark:to-gray-900 rounded-full border border-orange-200 dark:border-gray-700 text-base text-gray-700 dark:text-gray-300 font-medium hover:shadow-md transition-all duration-300"
                  >
                    {item}
                  </motion.div>
                ))
              ) : (
                <p className="text-base text-gray-600 dark:text-gray-400">
                  No matching risk areas found.{' '}
                  <button
                    type="button"
                    onClick={() => setAreaSearch('')}
                    className="text-orange-600 dark:text-orange-400 font-semibold hover:underline"
                  >
                    Show all coverage areas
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
                  Frequently Asked <span className="bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent">Questions</span>
                </h2>
              </div>
              <div className="space-y-4">
                {faqItems.map((item, index) => (
                  <div key={index} className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-700 overflow-hidden transition-all duration-300 hover:border-orange-300 hover:shadow-md">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(openFaq === index ? null : index)}
                      aria-expanded={openFaq === index}
                      className="w-full px-8 py-6 flex items-center justify-between text-left"
                    >
                      <span className="text-lg font-bold text-gray-900 dark:text-gray-100 pr-4">{item.question}</span>
                      <span aria-hidden="true" className={`flex-shrink-0 w-7 h-7 rounded-full bg-gray-100 dark:bg-gray-800 text-orange-600 dark:text-orange-400 flex items-center justify-center text-xl font-normal leading-none transition-transform duration-300 ${openFaq === index ? 'rotate-45' : ''}`}>+</span>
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
        <section className="py-20 bg-gradient-to-r from-orange-600 to-amber-600">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="max-w-4xl mx-auto text-center text-white"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Ready to Streamline Your Underwriting Process?
              </h2>
              <p className="text-xl mb-8">
                Partner with Seyyone for accurate, timely APS summaries that support better underwriting decisions.
                Get a free sample summary today.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="bg-white dark:bg-gray-900 text-orange-600 px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 transition-colors shadow-lg inline-flex items-center justify-center space-x-2 dark:text-orange-400"
                >
                  <span>Request Sample Summary</span>
                  <ArrowRight size={20} />
                </button>
                <Link
                  href="/medical"
                  className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold hover:bg-white hover:text-orange-600 transition-colors inline-flex items-center justify-center space-x-2"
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
