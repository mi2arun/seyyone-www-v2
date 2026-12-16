'use client'

import Navigation from '@/components/Navigation'

import Footer from '@/components/Footer'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Database,
  CheckCircle,
  Shield,
  Users,
  ArrowRight,
  Zap,
  RefreshCw,
  Award,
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

const EHR_PLATFORMS = [
  'Epic Systems',
  'Oracle Health (Cerner)',
  'athenahealth',
  'eClinicalWorks (eCW)',
  'NextGen Healthcare',
  'Veradigm (Allscripts)',
  'Meditech',
  'Practice Fusion',
  'Greenway Health',
  'Tebra (Kareo)',
  'DrChrono',
  'AdvancedMD',
  'ModMed (EMA)',
  'Elation Health',
  'SimplePractice',
  'OpenEMR',
  'HL7 / FHIR Interoperability',
  'Cardiology EHR Templates',
  'Orthopedic Chart Workflows',
  'Primary Care & Multi-Specialty Macros',
  'Legacy Chart Archival & Migration',
  'Lab, Radiology & Prescription Indexing'
]

export default function EHREMRPage() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [openFaq, setOpenFaq] = useState<number | null>(null)
  const [platformSearch, setPlatformSearch] = useState('')

  const faqItems = [
    {
      question: "Which EHR/EMR platforms do you support?",
      answer: "We support all major platforms including Epic, Cerner, Allscripts, athenahealth, eClinicalWorks, NextGen, and more. Our team is trained to quickly adapt to any specialized or legacy system."
    },
    {
      question: "How do you ensure accurate data migration to a new EHR?",
      answer: "Our data migration process includes rigorous data extraction, secure format conversion, and multi-level quality validation. We ensure 100% data integrity with zero downtime during the transition."
    },
    {
      question: "Do you provide training for our clinic staff?",
      answer: "Yes, we offer comprehensive training programs designed to accelerate your staff's proficiency with new EHR/EMR systems, reducing workflow interruptions and maximizing the software's value."
    },
    {
      question: "How do you handle custom configurations or templates in our EHR?",
      answer: "Our EHR specialists adapt to your custom clinical templates, macro buttons, and charting preferences. We conduct initial configuration reviews to align our support with your specific layout and workflow."
    },
    {
      question: "What security measures protect patient data during remote EHR access?",
      answer: "We access your EHR via secure VPNs, multifactor authentication, and encrypted terminal environments. No patient data is stored locally on our devices, ensuring strict HIPAA compliance."
    },
    {
      question: "Does Seyyone offer post-migration support for legacy EHR data access?",
      answer: "Yes, we support dual-system documentation and historical record access during transition periods, helping your clinic maintain administrative continuity while fully migrating to the new system."
    },
    {
      question: "Do you handle HL7/FHIR integration and third-party lab or imaging interfaces?",
      answer: "Yes. Our EHR engineers and data specialists configure bi-directional HL7 and FHIR feeds so lab panels, diagnostic imaging, referral PDFs, and demographic updates flow cleanly into patient charts."
    },
    {
      question: "Can Seyyone migrate paper charts and scanned PDFs into structured EHR fields?",
      answer: "Yes. We extract diagnoses, allergies, medication lists, immunizations, surgical histories, and problem lists from scanned charts and enter or map them cleanly into discrete EHR fields."
    },
    {
      question: "Who benefits from Seyyone's EHR/EMR management services?",
      answer: "We support Solo Practitioners, Multi-Specialty Group Practices, Outpatient Clinics, Urgent Care Centers, Behavioral Health Networks, and Hospitals undergoing EHR adoption or optimization."
    },
    {
      question: "How cost-effective is outsourcing EHR data entry and chart abstraction?",
      answer: "Practices cut administrative chart-prep expenses by 40–50% while eliminating clinician pre-charting overtime and reducing data entry errors."
    },
    {
      question: "Can you audit and clean up duplicate patient charts and incomplete records?",
      answer: "Yes. We perform systematic EHR data hygiene audits to merge duplicate MRNs, reconcile medications and problem lists, and clear pending document indexing queues."
    },
    {
      question: "How quickly can Seyyone launch EHR/EMR support for our clinic?",
      answer: "After a free EHR workflow assessment covering your platform version, VPN setup, and chart priorities, our specialists configure secure remote access and start live support within 3 to 5 business days."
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
      icon: Database,
      title: 'Data Entry',
      description: 'Accurate and efficient data entry services to maintain current patient records and reduce administrative burden.'
    },

    {
      icon: Users,
      title: 'Training Support',
      description: 'Comprehensive training programs for staff to ensure proficiency with EHR/EMR systems and features.'
    },

    {
      icon: Shield,
      title: 'Security & Compliance',
      description: 'Ensure HIPAA compliance and data security throughout all EHR/EMR operations and processes.'
    },
    {
      icon: Zap,
      title: 'Template Customization',
      description: 'Custom templates and workflows tailored to your specialty and practice requirements.'
    },
    {
      icon: RefreshCw,
      title: 'Data Migration & Interoperability',
      description: 'Structured extraction, HL7/FHIR mapping, and quality validation during legacy-to-modern EHR transitions.'
    },
    {
      icon: Lock,
      title: 'Data Confidentiality',
      description: 'Encrypted VPN tunneling, role-based access, multi-factor login, and zero local storage of patient charts.'
    },
    {
      icon: DollarSign,
      title: 'Cost-Effective Chart Support',
      description: 'Lower pre-charting and data entry staffing overhead by up to 50% with dedicated remote EHR teams.'
    },
    {
      icon: Headphones,
      title: '24/7 Practice Support',
      description: 'Reliable inbox management, lab/imaging indexing, and continuous technical assistance for busy practices.'
    }
  ]

  const services = [
    {
      title: 'EHR Data Entry & Management',
      description: 'Complete data entry services including patient demographics, medical history, clinical notes, and billing information.',
      icon: Database,
      items: ['Patient Registration', 'Medical History Updates', 'Lab Results Entry', 'Prescription Management']
    },

    {
      title: 'Data Migration',
      description: 'Secure transfer of patient records from paper charts or legacy systems to your new EHR/EMR platform.',
      icon: RefreshCw,
      items: ['Data Extraction', 'Format Conversion', 'Quality Validation', 'Post-Migration Support']
    },
    {
      title: 'Workflow Optimization',
      description: 'Streamline clinical and administrative workflows to improve efficiency and reduce documentation time.',
      icon: Zap,
      items: ['Process Analysis', 'Template Design', 'Automation Setup', 'Performance Monitoring']
    }
  ]

  const benefits = [
    'Reduce data entry workload by 70%',
    'Improve data accuracy and completeness',
    'Accelerate EHR adoption and staff proficiency',
    'Minimize system downtime during migration',
    'Enhance clinical workflow efficiency',
    'Ensure regulatory compliance and security',
    'Reduce administrative costs',
    'Improve patient care coordination'
  ]

  const filteredPlatforms = useMemo(() => {
    const query = platformSearch.trim().toLowerCase()
    if (!query) return EHR_PLATFORMS
    return EHR_PLATFORMS.filter((platform) =>
      platform.toLowerCase().includes(query)
    )
  }, [platformSearch])

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }} />
      <Navigation />
      <main className="overflow-x-hidden">
        {/* Hero Section */}
        <section className="relative pt-36 pb-20 overflow-hidden bg-gradient-to-b from-indigo-50 to-white dark:from-gray-950 dark:to-gray-900">
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-gradient-to-b from-indigo-100 to-white dark:from-gray-950 dark:to-gray-900" />
            <div className="absolute top-20 right-0 w-96 h-96 bg-gradient-to-br from-indigo-200 to-purple-100 opacity-30 rounded-full blur-3xl dark:opacity-10" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-purple-200 to-indigo-100 opacity-30 rounded-full blur-3xl dark:opacity-10" />
          </div>

          <div className="container relative z-10">
            <motion.div
              className="max-w-4xl mx-auto text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.div
                className="inline-flex items-center px-6 py-3 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm text-indigo-700 rounded-full text-sm font-semibold mb-6 shadow-lg dark:text-indigo-300"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring' }}
              >
                <Database size={18} className="mr-2" />
                EHR Optimization &amp; Interoperability
              </motion.div>

              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  EHR/EMR
                </span>
                <br />
                <span className="text-gray-900 dark:text-gray-100">Management Services</span>
              </h1>

              <p className="text-xl text-gray-700 dark:text-gray-300 leading-relaxed mb-0 max-w-3xl mx-auto">
                Comprehensive electronic health record management and optimization services.
                From data entry and migration to system optimization and training, we support your digital transformation journey.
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
                Seamless Migration, Integration
                <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent"> &amp; Chart Workflow</span>
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-400">
                End-to-end electronic health record services to streamline operations and improve patient care.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {features.map((feature, index) => {
                const IconComponent = feature.icon
                return (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1, duration: 0.6 }}
                    className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-300 dark:from-gray-900 dark:to-gray-900 dark:border dark:border-gray-700"
                  >
                    <div className="w-16 h-16 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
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

        {/* Services Section */}
        <section className="py-20 bg-gradient-to-br from-gray-50 to-indigo-50 dark:from-gray-950 dark:to-gray-900">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center max-w-3xl mx-auto mb-12"
            >
              <h2 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-6">
                Our EHR/EMR
                <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent"> Services</span>
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-400">
                Comprehensive support for all aspects of electronic health record management.
              </p>
            </motion.div>

            <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto px-4 md:px-0">
              {services.map((service, index) => {
                const IconComponent = service.icon
                return (
                  <motion.div
                    key={service.title}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1, duration: 0.6 }}
                    className="bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col h-full"
                  >
                    <div className="flex flex-col space-y-4 mb-6">
                      <div className="w-14 h-14 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center flex-shrink-0">
                        <IconComponent className="text-white" size={28} />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-3">{service.title}</h3>
                        <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-sm">{service.description}</p>
                      </div>
                    </div>
                    <div className="mt-auto pt-6 border-t border-gray-100 dark:border-gray-800">
                      <div className="space-y-3">
                        {service.items.map((item, idx) => (
                          <div key={idx} className="flex items-start space-x-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-1.5 flex-shrink-0"></span>
                            <span className="text-sm text-gray-700 dark:text-gray-300">{item}</span>
                          </div>
                        ))}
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
                  Transform Your
                  <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent"> Practice Operations</span>
                </h2>
                <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
                  Professional EHR/EMR services that improve efficiency, reduce costs, and enhance patient care.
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
                      <span className="text-gray-700 dark:text-gray-300">{benefit}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-8 shadow-2xl dark:from-gray-900 dark:to-gray-900 dark:border dark:border-gray-700"
              >
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center">
                    <Award className="text-white" size={24} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Why Choose Us?</h3>
                </div>
                <div className="space-y-6">
                  <div className="bg-white dark:bg-gray-900 rounded-xl p-6">
                    <div className="font-semibold text-gray-900 dark:text-gray-100 mb-2">EHR Expertise</div>
                    <div className="text-gray-600 dark:text-gray-400">Certified professionals with deep knowledge of major EHR platforms</div>
                  </div>
                  <div className="bg-white dark:bg-gray-900 rounded-xl p-6">
                    <div className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Proven Methodology</div>
                    <div className="text-gray-600 dark:text-gray-400">Structured approach ensuring successful implementations</div>
                  </div>
                  <div className="bg-white dark:bg-gray-900 rounded-xl p-6">
                    <div className="font-semibold text-gray-900 dark:text-gray-100 mb-2">24/7 Support</div>
                    <div className="text-gray-600 dark:text-gray-400">Round-the-clock assistance for critical EHR operations</div>
                  </div>
                  <div className="bg-white dark:bg-gray-900 rounded-xl p-6">
                    <div className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Data Security</div>
                    <div className="text-gray-600 dark:text-gray-400">HIPAA-compliant processes with enterprise-grade security</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Supported Platforms */}
        <section className="py-20 bg-gradient-to-br from-gray-50 to-indigo-50 dark:from-gray-950 dark:to-gray-900">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center max-w-3xl mx-auto mb-12"
            >
              <h2 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-6">
                Supported
                <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent"> Platforms</span>
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
                We work across all major EHR/EMR systems, interoperability standards, and specialty clinical templates.
              </p>

              {/* Search Filter */}
              <div className="max-w-xl mx-auto relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  value={platformSearch}
                  onChange={(e) => setPlatformSearch(e.target.value)}
                  placeholder="Search EHR platforms or workflows (e.g., Epic, Athena, HL7)..."
                  aria-label="Search supported EHR platforms"
                  className="w-full pl-12 pr-12 py-3.5 rounded-full border border-indigo-200 dark:border-gray-600 bg-white dark:bg-gray-950 text-base text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                />
                {platformSearch && (
                  <button
                    type="button"
                    onClick={() => setPlatformSearch('')}
                    aria-label="Clear platform search"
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
              {filteredPlatforms.length > 0 ? (
                filteredPlatforms.map((platform, index) => (
                  <motion.div
                    key={platform}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: Math.min(index * 0.015, 0.4), duration: 0.3 }}
                    className="px-6 py-3 bg-white dark:bg-gray-900 rounded-full border border-indigo-200 text-gray-700 dark:text-gray-300 font-medium hover:shadow-md transition-all duration-300 dark:border-indigo-800/60"
                  >
                    {platform}
                  </motion.div>
                ))
              ) : (
                <p className="text-base text-gray-600 dark:text-gray-400">
                  No matching EHR platforms found.{' '}
                  <button
                    type="button"
                    onClick={() => setPlatformSearch('')}
                    className="text-indigo-600 dark:text-indigo-400 font-semibold hover:underline"
                  >
                    Show all platforms
                  </button>
                </p>
              )}
            </motion.div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800">
          <div className="container">
            <div className="max-w-3xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-6">
                  Frequently Asked <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Questions</span>
                </h2>
              </div>
              <div className="space-y-4">
                {faqItems.map((item, index) => (
                  <div key={index} className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-700 overflow-hidden transition-all duration-300 hover:border-indigo-300 hover:shadow-md">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(openFaq === index ? null : index)}
                      aria-expanded={openFaq === index}
                      className="w-full px-8 py-6 flex items-center justify-between text-left"
                    >
                      <span className="text-lg font-bold text-gray-900 dark:text-gray-100 pr-4">{item.question}</span>
                      <span aria-hidden="true" className={`flex-shrink-0 w-7 h-7 rounded-full bg-gray-100 dark:bg-gray-800 text-indigo-600 dark:text-indigo-400 flex items-center justify-center text-xl font-normal leading-none transition-transform duration-300 ${openFaq === index ? 'rotate-45' : ''}`}>+</span>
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
        <section className="py-20 bg-gradient-to-r from-indigo-600 to-purple-600">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="max-w-4xl mx-auto text-center text-white"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Ready to Optimize Your EHR/EMR System?
              </h2>
              <p className="text-xl mb-8">
                Partner with Seyyone for expert EHR/EMR management services that improve efficiency and enhance patient care.
                Get a free system assessment today.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="bg-white dark:bg-gray-900 text-indigo-600 px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 transition-colors shadow-lg inline-flex items-center justify-center space-x-2 dark:text-indigo-400"
                >
                  <span>Request Free Assessment</span>
                  <ArrowRight size={20} />
                </button>
                <Link
                  href="/medical"
                  className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold hover:bg-white hover:text-indigo-600 transition-colors inline-flex items-center justify-center space-x-2"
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
        initialService="EHR/EMR Support"
      />
      <Footer />
    </>
  )
}
