'use client'

import Navigation from '@/components/Navigation'

import Footer from '@/components/Footer'
import { motion, AnimatePresence } from 'framer-motion'
import {
  CreditCard,
  CheckCircle,
  DollarSign,
  Shield,
  TrendingUp,
  ArrowRight,
  FileText,
  Clock,
  BarChart3,
  ChevronDown,
  Lock,
  Headphones,
  Building2,
  Search,
  X
} from 'lucide-react'
import Link from 'next/link'

import { useState, useMemo } from 'react'
import MedicalContactModal from '@/components/medical/MedicalContactModal'

const BILLING_SPECIALTIES = [
  'Allergy & Immunology',
  'Ambulatory Surgery Centers (ASC)',
  'Anesthesiology',
  'Cardiology',
  'Chiropractic Billing',
  'Critical Care',
  'Dermatology',
  'DME & Orthotics',
  'Emergency Medicine',
  'Endocrinology',
  'Family Practice',
  'Gastroenterology',
  'General Surgery',
  'Hematology & Oncology',
  'Home Health & Hospice',
  'Hospitalist Medicine',
  'Independent Medical Examinations (IME)',
  'Internal Medicine',
  'Interventional Pain Management',
  'Mental & Behavioral Health',
  'Nephrology',
  'Neurology',
  'Neurosurgery',
  'Obstetrics & Gynecology',
  'Occupational Therapy',
  'Ophthalmology',
  'Optometry',
  'Oral & Maxillofacial Surgery',
  'Orthopedics & Sports Medicine',
  'Otolaryngology (ENT)',
  'Pathology & Laboratory',
  'Pediatrics',
  'Physical Medicine & Rehabilitation',
  'Physical Therapy & Rehab',
  'Plastic & Reconstructive Surgery',
  'Podiatry',
  'Primary Care',
  'Psychiatry',
  'Pulmonary Medicine',
  'Radiology & Diagnostic Imaging',
  'Rheumatology',
  'Sleep Medicine',
  'Telehealth & Remote Care',
  'Urgent Care Clinics',
  'Urology',
  'Wound Care'
]

export default function MedicalBillingPage() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [openFaq, setOpenFaq] = useState<number | null>(null)
  const [specialtySearch, setSpecialtySearch] = useState('')

  const faqItems = [
    {
      question: "How can Seyyone improve my medical practice revenue?",
      answer: "Our dedicated medical billing specialists ensure accurate charge entry, aggressive denial management, and systematic A/R follow-up. This proactive approach typically reduces claim denials by 50% and improves overall collection rates by up to 30%."
    },
    {
      question: "What medical coding standards do you follow?",
      answer: "Our certified medical coders are fully proficient in ICD-10, CPT, and HCPCS coding guidelines. We maintain a 95% first-pass claim acceptance rate by strictly adhering to current compliance standards."
    },
    {
      question: "Do you assist with denial management and appeals?",
      answer: "Yes, our team aggressively works denied claims, identifying the root cause, correcting errors, and filing prompt appeals to ensure you receive the reimbursement you are owed."
    },
    {
      question: "What is Seyyone's clean claim rate?",
      answer: "We consistently maintain a clean claim rate (first-pass acceptance) of over 95%. This is achieved through automated scrubbing, manual validation of codes, and rigorous verification of patient eligibility."
    },
    {
      question: "How do you handle patient billing inquiries and statements?",
      answer: "We manage patient statement generation and handle billing queries professionally. Our support agents provide clear explanations of invoices, deductibles, and co-pays, improving patient satisfaction."
    },
    {
      question: "Can you audit our historical accounts receivable (A/R)?",
      answer: "Yes, we offer comprehensive A/R recovery services. Our billing team audits outstanding claims older than 30, 60, or 90 days, identifies issues, and resubmits claims to capture previously lost revenue."
    },
    {
      question: "Which EHR, PM systems, and clearinghouses do you support?",
      answer: "Our billers and coders work inside all major EHR/PM platforms and clearinghouses including Epic, Oracle Health (Cerner), Athenahealth, eClinicalWorks, NextGen, AdvancedMD, Tebra (Kareo), Waystar, Availity, and Change Healthcare."
    },
    {
      question: "What medical specialties and care settings does Seyyone bill for?",
      answer: "We support 45+ medical and surgical specialties—including Cardiology, Orthopedics, Radiology, Dermatology, Gastroenterology, Pain Management, Behavioral Health, Urgent Care, Ambulatory Surgery Centers, and DME suppliers."
    },
    {
      question: "Do you handle insurance eligibility verification and prior authorizations?",
      answer: "Yes. Our pre-billing team verifies active policy coverage, deductibles, co-pays, and authorization requirements before visits to prevent eligibility-related denials from occurring."
    },
    {
      question: "How does Seyyone protect PHI and billing data under HIPAA?",
      answer: "All RCM workflows operate under strict HIPAA safeguards with 256-bit encrypted VPN access, multi-factor authentication, role-based permissions, zero local PHI storage, audit logging, and signed BAAs."
    },
    {
      question: "How cost-effective is outsourced billing compared to an in-house RCM team?",
      answer: "Practices typically cut administrative billing overhead by 40–50% while reducing claim denials and Days in A/R, eliminating recruiting costs, software overhead, and staff turnover disruptions."
    },
    {
      question: "How quickly can Seyyone onboard our practice for medical billing?",
      answer: "Following a free revenue cycle assessment covering your fee schedules, payer mix, and PM/EHR setup, we configure secure access, complete test claim validation, and launch full RCM support within 5 to 7 business days."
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
      icon: DollarSign,
      title: 'Revenue Maximization',
      description: 'Optimize your revenue cycle with expert billing practices that maximize reimbursements and reduce losses.'
    },
    {
      icon: TrendingUp,
      title: 'Denial Management',
      description: 'Proactive denial prevention and efficient resolution processes to minimize revenue loss and improve cash flow.'
    },
    {
      icon: Clock,
      title: 'Fast Claims Processing',
      description: 'Expedited claims submission with thorough accuracy checks to ensure quick payment turnaround.'
    },
    {
      icon: Shield,
      title: 'Compliance Assurance',
      description: 'Stay compliant with ever-changing healthcare regulations, coding standards, and payer requirements.'
    },
    {
      icon: FileText,
      title: 'Payment Posting',
      description: 'Accurate and timely payment posting with detailed reporting and reconciliation services.'
    },
    {
      icon: BarChart3,
      title: 'A/R Follow-up',
      description: 'Systematic accounts receivable follow-up to reduce outstanding balances and improve collection rates.'
    },
    {
      icon: Lock,
      title: 'Data Confidentiality',
      description: 'HIPAA-compliant RCM workflows with encrypted VPN connections, audit logs, and zero local PHI retention.'
    },
    {
      icon: Building2,
      title: 'Cost-Effective RCM Coverage',
      description: 'Lower billing staffing expenses by up to 50% compared to maintaining an expanded in-house billing department.'
    },
    {
      icon: Headphones,
      title: 'Reliable Billing Support',
      description: 'Dedicated RCM account leads and transparent weekly KPI reporting tailored to solo practices, clinics, and ASCs.'
    }
  ]

  const services = [
    'Medical Coding (ICD-10, CPT, HCPCS)',
    'Charge Entry & Posting',
    'Claims Submission & Tracking',
    'Payment Posting & Reconciliation',
    'Denial Management & Appeals',
    'A/R Follow-up & Collections',
    'Patient Billing & Statements',
    'Credentialing Services',
    'Prior Authorization Support',
    'EOB & ERA Processing',
    'Monthly Financial Reporting',
    'Audit & Compliance Support'
  ]

  const filteredSpecialties = useMemo(() => {
    const query = specialtySearch.trim().toLowerCase()
    if (!query) return BILLING_SPECIALTIES
    return BILLING_SPECIALTIES.filter((specialty) =>
      specialty.toLowerCase().includes(query)
    )
  }, [specialtySearch])

  const benefits = [
    {
      metric: '30%',
      label: 'Increase in Collections',
      description: 'Average improvement in revenue collection'
    },
    {
      metric: '50%',
      label: 'Reduction in Denials',
      description: 'Decrease in claim denial rates'
    },
    {
      metric: '24hrs',
      label: 'Claim Submission',
      description: 'Average time to submit clean claims'
    },
    {
      metric: '95%',
      label: 'First Pass Rate',
      description: 'Claims accepted on first submission'
    }
  ]

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }} />
      <Navigation />
      <main className="overflow-x-hidden">
        {/* Hero Section */}
        <section className="relative pt-36 pb-20 overflow-hidden bg-gradient-to-b from-green-50 to-white dark:from-gray-950 dark:to-gray-900">
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-gradient-to-b from-green-100 to-white dark:from-gray-950 dark:to-gray-900" />
            <div className="absolute top-20 right-0 w-96 h-96 bg-gradient-to-br from-green-200 to-emerald-100 opacity-30 rounded-full blur-3xl dark:opacity-10" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-emerald-200 to-green-100 opacity-30 rounded-full blur-3xl dark:opacity-10" />
          </div>

          <div className="container relative z-10">
            <motion.div
              className="max-w-4xl mx-auto text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.div
                className="inline-flex items-center px-6 py-3 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm text-green-700 rounded-full text-sm font-semibold mb-6 shadow-lg dark:text-green-300"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring' }}
              >
                <CreditCard size={18} className="mr-2" />
                Revenue Cycle Management
              </motion.div>

              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                <span className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                  Medical Billing
                </span>
                <br />
                <span className="text-gray-900 dark:text-gray-100">Services</span>
              </h1>

                <p className="text-xl text-gray-700 dark:text-gray-300 leading-relaxed mb-0 max-w-3xl mx-auto">
                Comprehensive revenue cycle management to maximize reimbursements and reduce claim denials.
                Backed by 20+ years of HIPAA-compliant RCM expertise, our certified billers ensure faster payments and predictable cash flow for your practice.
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
                Complete Revenue Cycle
                <span className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent"> Management</span>
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-400">
                End-to-end medical billing services designed to optimize your revenue and streamline operations.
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
                    className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-300 dark:from-gray-900 dark:to-gray-900 dark:border dark:border-gray-700"
                  >
                    <div className="w-16 h-16 bg-gradient-to-r from-green-600 to-emerald-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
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

        {/* Performance Metrics */}
        <section className="py-20 bg-gradient-to-br from-gray-50 to-green-50 dark:from-gray-950 dark:to-gray-900">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center max-w-3xl mx-auto mb-12"
            >
              <h2 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-6">
                Proven
                <span className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent"> Results</span>
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-400">
                Our medical billing services deliver measurable improvements to your bottom line.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={benefit.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  className="bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-lg text-center hover:shadow-2xl transition-all duration-300"
                >
                  <div className="text-5xl font-bold text-green-600 mb-4 dark:text-green-400">{benefit.metric}</div>
                  <div className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">{benefit.label}</div>
                  <div className="text-gray-600 dark:text-gray-400">{benefit.description}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Services List */}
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
                Comprehensive
                <span className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent"> Billing Services</span>
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-400">
                Full-spectrum medical billing and coding services to support your revenue cycle.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {services.map((service, index) => (
                <motion.div
                  key={service}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05, duration: 0.4 }}
                  className="flex items-center space-x-3 p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border border-green-200 hover:shadow-md transition-all duration-300 dark:from-gray-900 dark:to-gray-900 dark:border-gray-700"
                >
                  <span aria-hidden="true" className="w-5 h-5 rounded-full bg-green-100 dark:bg-green-900/40 text-green-600 dark:text-green-400 inline-flex items-center justify-center text-xs font-bold flex-shrink-0">✓</span>
                  <span className="text-gray-700 dark:text-gray-300 font-medium">{service}</span>
                </motion.div>
              ))}
            </div>

            <div className="mt-10 max-w-4xl mx-auto bg-gray-50 dark:bg-gray-950 border border-green-100 dark:border-gray-700 rounded-2xl p-6 text-center">
              <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-2">Claims Scope &amp; Care Settings</h3>
              <p className="text-base text-gray-600 dark:text-gray-400 leading-relaxed">
                We manage CMS-1500, UB-04 institutional claims, Medicare/Medicaid, commercial payers, Workers&apos; Compensation, and MVA/No-Fault claims for Independent Physicians, Multi-Specialty Clinics, Urgent Care Centers, ASCs, and Hospitals.
              </p>
            </div>
          </div>
        </section>

        {/* Specialties Section */}
        <section className="py-20 bg-gradient-to-br from-gray-50 to-green-50 dark:from-gray-950 dark:to-gray-900">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center max-w-3xl mx-auto mb-12"
            >
              <h2 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-6">
                Specialties &amp; Coding
                <span className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent"> Expertise</span>
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-400 leading-relaxed mb-8">
                Certified ICD-10, CPT, and HCPCS billing specialists across 45+ medical, surgical, and facility specialties.
              </p>

              {/* Search Filter */}
              <div className="max-w-xl mx-auto relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  value={specialtySearch}
                  onChange={(e) => setSpecialtySearch(e.target.value)}
                  placeholder="Search billing specialties (e.g., Cardiology, Orthopedics, ASC)..."
                  aria-label="Search medical billing specialties"
                  className="w-full pl-12 pr-12 py-3.5 rounded-full border border-green-200 dark:border-gray-600 bg-white dark:bg-gray-950 text-base text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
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
                    className="px-6 py-3 bg-white dark:bg-gray-900 rounded-full border border-green-200 dark:border-gray-700 text-base text-gray-700 dark:text-gray-300 font-medium hover:shadow-md transition-all duration-300"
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
                    className="text-green-600 dark:text-green-400 font-semibold hover:underline"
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
                  Frequently Asked <span className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">Questions</span>
                </h2>
              </div>
              <div className="space-y-4">
                {faqItems.map((item, index) => (
                  <div key={index} className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-700 overflow-hidden transition-all duration-300 hover:border-green-300 hover:shadow-md">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(openFaq === index ? null : index)}
                      aria-expanded={openFaq === index}
                      className="w-full px-8 py-6 flex items-center justify-between text-left"
                    >
                      <span className="text-lg font-bold text-gray-900 dark:text-gray-100 pr-4">{item.question}</span>
                      <span aria-hidden="true" className={`flex-shrink-0 w-7 h-7 rounded-full bg-gray-100 dark:bg-gray-800 text-green-600 dark:text-green-400 flex items-center justify-center text-xl font-normal leading-none transition-transform duration-300 ${openFaq === index ? 'rotate-45' : ''}`}>+</span>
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
        <section className="py-20 bg-gradient-to-r from-green-600 to-emerald-600">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="max-w-4xl mx-auto text-center text-white"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Ready to Optimize Your Revenue Cycle?
              </h2>
              <p className="text-xl mb-8">
                Partner with Seyyone to reduce denials, accelerate payments, and maximize your practice revenue.
                Get a free revenue cycle assessment today.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="bg-white dark:bg-gray-900 text-green-600 px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 transition-colors shadow-lg inline-flex items-center justify-center space-x-2 dark:text-green-400"
                >
                  <span>Request Free Assessment</span>
                  <ArrowRight size={20} />
                </button>
                <Link
                  href="/medical"
                  className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold hover:bg-white hover:text-green-600 transition-colors inline-flex items-center justify-center space-x-2"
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
        initialService="Medical Billing"
      />
      <Footer />
    </>
  )
}
