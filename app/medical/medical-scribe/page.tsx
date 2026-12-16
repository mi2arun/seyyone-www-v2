'use client'

import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import { motion, AnimatePresence } from 'framer-motion'
import {
  UserCheck,
  CheckCircle,
  Clock,
  Shield,
  Zap,
  ArrowRight,
  Heart,
  Monitor,
  Users,
  Award,
  ChevronDown,
  Lock,
  DollarSign,
  Headphones,
  Building2,
  FileText,
  Search,
  X
} from 'lucide-react'
import Link from 'next/link'
import { useState, useMemo } from 'react'
import MedicalContactModal from '@/components/medical/MedicalContactModal'

const SCRIBE_SPECIALTIES = [
  'Allergy & Immunology',
  'Anesthesiology',
  'Behavioral Medicine',
  'Cardiology',
  'Chiropractic Care',
  'Critical Care',
  'Dentistry',
  'Dermatology',
  'Emergency Medicine',
  'Endocrinology',
  'Family Practice',
  'Gastroenterology',
  'General Surgery',
  'Geriatrics',
  'Hematology',
  'Infectious Disease',
  'Internal Medicine',
  'Nephrology',
  'Neurology',
  'Neurosurgery',
  'Obstetrics & Gynecology',
  'Occupational Medicine',
  'Oncology',
  'Ophthalmology',
  'Oral and Maxillofacial Surgery',
  'Orthopedics',
  'Otolaryngology (ENT)',
  'Pain Management',
  'Pediatrics',
  'Physical Medicine & Rehabilitation',
  'Plastic Surgery',
  'Podiatry',
  'Primary Care',
  'Psychiatry',
  'Psychology',
  'Pulmonary Medicine',
  'Radiation Oncology',
  'Rheumatology',
  'Sleep Medicine',
  'Sports Medicine',
  'Thoracic & Cardiovascular Surgery',
  'Urgent Care',
  'Urology'
]

export default function MedicalScribePage() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [openFaq, setOpenFaq] = useState<number | null>(null)
  const [specialtySearch, setSpecialtySearch] = useState('')

  const faqItems = [
    {
      question: "What is a virtual medical scribe?",
      answer: "A virtual medical scribe is a trained professional who listens to patient encounters securely in near real-time and handles documentation directly in your EMR/EHR system, allowing you to focus on the patient instead of a screen."
    },
    {
      question: "How much time can a medical scribe save me?",
      answer: "On average, physicians save 2-3 hours per day on documentation by using our scribe services. This eliminates after-hours charting and allows providers to see up to 30% more patients."
    },
    {
      question: "Do your scribes know my specialty?",
      answer: "Yes, Seyyone provides specialty-specific scribes who are highly trained in the medical terminology, billing codes, and standard workflows specific to your field of practice."
    },
    {
      question: "Do your scribes document patient encounters live or from recordings?",
      answer: "We support both models. Our scribes can join your patient encounters live via audio/video feed, or document them asynchronously from recorded audio files uploaded securely at the end of the day."
    },
    {
      question: "How does using a virtual scribe affect the patient-provider relationship?",
      answer: "Using a virtual scribe enhances patient interactions. Because the physician is no longer staring at a computer screen typing notes, they can maintain eye contact, actively listen, and build stronger trust with patients."
    },
    {
      question: "What EHR/EMR platforms can your scribes work within?",
      answer: "Our scribes are trained in all major EHR platforms including Epic, Cerner, NextGen, eClinicalWorks, and Athenahealth. They input data directly, update fields, and prepare charts for your final review and signature."
    },
    {
      question: "What clinical documents and chart sections do medical scribes prepare?",
      answer: "Our scribes document complete clinical encounters including History of Present Illness (HPI), Review of Systems (ROS), Physical Examination findings, Assessment and Plan, SOAP notes, procedure notes, lab/imaging orders, referrals, and discharge instructions."
    },
    {
      question: "Which medical specialties do Seyyone medical scribes support?",
      answer: "We provide dedicated scribes trained across 40+ medical and surgical specialties, including Primary Care, Emergency Medicine, Cardiology, Orthopedics, Neurology, Oncology, Dermatology, Gastroenterology, Urgent Care, Pediatrics, Psychiatry, and Urology."
    },
    {
      question: "Who can use Seyyone's medical scribe services?",
      answer: "Our scribe programs serve Individual Practitioners, Multi-Specialty Clinics, Urgent Care Centers, Hospitals, Emergency Departments, and Telehealth Providers seeking reliable, real-time or asynchronous EHR charting support."
    },
    {
      question: "What is the difference between live virtual scribing and offline medical scribing?",
      answer: "Live virtual scribes join patient encounters in real time via secure audio or video streams to complete charts during the visit. Offline medical scribes work asynchronously from securely uploaded encounter recordings, delivering completed EHR charts before your next shift or within your chosen turnaround window."
    },
    {
      question: "What HIPAA and data security safeguards protect remote scribing sessions?",
      answer: "All remote scribing sessions operate under strict HIPAA protocols with 256-bit encrypted audio/video streams, secure VPN access into your EHR, multi-factor authentication, role-based access controls, zero local data storage, and signed Business Associate Agreements (BAAs)."
    },
    {
      question: "How quickly can we onboard a medical scribe with Seyyone?",
      answer: "After a brief consultation to review your EHR templates, specialty preferences, and clinic schedule, we match you with a trained scribe and complete workflow calibration so you can begin your free trial within a few business days."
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
      icon: Zap,
      title: 'Real-time Support',
      description: 'Live documentation during patient encounters, allowing physicians to focus entirely on patient care.'
    },
    {
      icon: Monitor,
      title: 'EHR Integration',
      description: 'Seamless integration with all major EHR/EMR systems for efficient, real-time documentation.'
    },
    {
      icon: Users,
      title: 'Specialty-Specific',
      description: 'Trained medical scribes with expertise in your specific medical specialty and terminology.'
    },
    {
      icon: Shield,
      title: 'HIPAA Trained',
      description: 'All scribes undergo comprehensive HIPAA training and security protocols to protect patient data.'
    },
    {
      icon: Clock,
      title: 'Flexible Scheduling',
      description: 'Virtual scribes available on your schedule, including evenings and weekends.'
    },
    {
      icon: Award,
      title: 'Quality Documentation',
      description: 'Accurate, complete medical documentation that meets regulatory requirements and billing standards.'
    },
    {
      icon: Lock,
      title: 'Data Confidentiality',
      description: 'Encrypted audio/video streams, VPN-protected EHR access, and strict non-disclosure controls to protect PHI.'
    },
    {
      icon: DollarSign,
      title: 'Cost-Effective Coverage',
      description: 'Reduce staffing overhead by more than 50% compared to recruiting and managing in-house clinical scribes.'
    },
    {
      icon: Headphones,
      title: 'Reliable Support',
      description: 'Dedicated team coordination, backup scribe coverage, and ongoing chart auditing to prevent workflow gaps.'
    }
  ]

  const benefits = [
    'Increase patient face-to-face time by 50%',
    'See 2-3 more patients per day',
    'Reduce physician burnout and stress',
    'Improve documentation quality and completeness',
    'Decrease time spent on paperwork after hours',
    'Enhance patient satisfaction scores',
    'Ensure coding accuracy for proper reimbursement',
    'Reduce EHR data entry errors',
    'Complete HPI, ROS, Physical Exam, Assessment & Plan, and referral notes in your EHR',
    'Scalable coverage across outpatient clinics, telehealth, urgent care, and hospital settings'
  ]

  const serviceModels = [
    {
      title: 'Virtual Medical Scribes',
      description: 'Remote scribes who document in real-time via secure video and audio connection, perfect for telehealth and clinic settings.',
      icon: Monitor,
      features: ['Cost-effective', 'Flexible hours', 'No space requirements', 'Telehealth compatible']
    },
    {
      title: 'Offline Medical Scribes',
      description: 'Asynchronous scribing from securely uploaded patient encounter recordings with completed EHR charts ready for sign-off.',
      icon: Users,
      features: ['Direct interaction', 'Immediate clarification', 'Full integration', 'Emergency dept ready']
    },
    {
      title: 'Clinical Charting Scope',
      description: 'Comprehensive encounter documentation structured directly inside your preferred EHR templates and clinical macros.',
      icon: FileText,
      features: ['HPI & ROS charting', 'Physical exam notes', 'Assessment & plan', 'Orders & referrals']
    },
    {
      title: 'Built for Every Care Setting',
      description: 'Tailored medical scribing workflows adapted for independent clinicians, high-volume clinics, and hospital systems.',
      icon: Building2,
      features: ['Solo practitioners', 'Specialty clinics', 'Hospitals & EDs', 'Telehealth practices']
    }
  ]

  const filteredSpecialties = useMemo(() => {
    const query = specialtySearch.trim().toLowerCase()
    if (!query) return SCRIBE_SPECIALTIES
    return SCRIBE_SPECIALTIES.filter((specialty) =>
      specialty.toLowerCase().includes(query)
    )
  }, [specialtySearch])

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }} />
      <Navigation />
      <main className="overflow-x-hidden">
        {/* Hero Section */}
        <section className="relative pt-36 pb-20 overflow-hidden bg-gradient-to-b from-cyan-50 to-white dark:from-gray-950 dark:to-gray-900">
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-gradient-to-b from-cyan-100 to-white dark:from-gray-950 dark:to-gray-900" />
            <div className="absolute top-20 right-0 w-96 h-96 bg-gradient-to-br from-cyan-200 to-blue-100 opacity-30 dark:opacity-10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-blue-200 to-cyan-100 opacity-30 dark:opacity-10 rounded-full blur-3xl" />
          </div>

          <div className="container relative z-10">
            <motion.div
              className="max-w-4xl mx-auto text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.div
                className="inline-flex items-center px-6 py-3 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm text-cyan-700 dark:text-cyan-400 rounded-full text-sm font-semibold mb-6 shadow-lg"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring' }}
              >
                <UserCheck size={18} className="mr-2" />
                Clinical Documentation &amp; EHR Charting
              </motion.div>

              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                <span className="bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
                  Medical Scribe
                </span>
                <br />
                <span className="text-gray-900 dark:text-gray-100">Services</span>
              </h1>

              <p className="text-xl text-gray-700 dark:text-gray-300 leading-relaxed mb-0 max-w-3xl mx-auto">
                Real-time EHR charting and clinical encounter documentation eliminating after-hours pajama time for physicians.
                Backed by 20+ years of HIPAA-compliant expertise, our specialty-trained scribes document inside your EMR while you stay present with patients.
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
                Real-Time EHR Charting
                <span className="bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent"> &amp; Clinical Documentation</span>
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-400 leading-relaxed">
                Dedicated virtual charting that accelerates clinical throughput, elevates coding capture, and eliminates charting backlogs.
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
                    className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-300 dark:from-gray-900 dark:to-gray-900 dark:border dark:border-gray-700"
                  >
                    <div className="w-16 h-16 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                      <IconComponent className="text-white" size={28} />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">{feature.title}</h3>
                    <p className="text-base text-gray-600 dark:text-gray-400 leading-relaxed">{feature.description}</p>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Service Models */}
        <section className="py-20 bg-gradient-to-br from-gray-50 to-cyan-50 dark:from-gray-950 dark:to-gray-900">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center max-w-3xl mx-auto mb-12"
            >
              <h2 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-6">
                Flexible Service
                <span className="bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent"> Models</span>
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-400 leading-relaxed">
                Choose the scribe model that works best for your practice and workflow.
              </p>
            </motion.div>

            <div className="grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {serviceModels.map((model, index) => {
                const IconComponent = model.icon
                return (
                  <motion.div
                    key={model.title}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1, duration: 0.6 }}
                    className="bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300"
                  >
                    <div className="flex items-start space-x-4 mb-6">
                      <div className="w-14 h-14 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-xl flex items-center justify-center flex-shrink-0">
                        <IconComponent className="text-white" size={28} />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-3">{model.title}</h3>
                        <p className="text-base text-gray-600 dark:text-gray-400 leading-relaxed">{model.description}</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      {model.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center space-x-2">
                          <span aria-hidden="true" className="w-4 h-4 rounded-full bg-cyan-100 dark:bg-cyan-900/40 text-cyan-600 dark:text-cyan-400 inline-flex items-center justify-center text-[10px] font-bold flex-shrink-0">✓</span>
                          <span className="text-sm text-gray-700 dark:text-gray-300">{feature}</span>
                        </div>
                      ))}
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
                  <span className="bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent"> Practice</span>
                </h2>
                <p className="text-xl text-gray-600 dark:text-gray-400 leading-relaxed mb-8">
                  Medical scribes help physicians reclaim valuable time and reduce administrative burden.
                </p>
                <div className="space-y-4">
                  {benefits.map((benefit, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.05, duration: 0.4 }}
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
                className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-2xl p-8 shadow-2xl dark:from-gray-900 dark:to-gray-900 dark:border dark:border-gray-700"
              >
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-xl flex items-center justify-center">
                    <Heart className="text-white" size={24} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Impact on Care</h3>
                </div>
                <div className="space-y-6">
                  <div className="bg-white dark:bg-gray-900 rounded-xl p-6">
                    <div className="text-4xl font-bold text-cyan-600 mb-2 dark:text-cyan-400">50%</div>
                    <div className="font-semibold text-gray-900 dark:text-gray-100 mb-1">More Patient Time</div>
                    <div className="text-base text-gray-600 dark:text-gray-400">Increase in face-to-face interaction</div>
                  </div>
                  <div className="bg-white dark:bg-gray-900 rounded-xl p-6">
                    <div className="text-4xl font-bold text-blue-600 mb-2 dark:text-blue-400">70%</div>
                    <div className="font-semibold text-gray-900 dark:text-gray-100 mb-1">Less Admin Work</div>
                    <div className="text-base text-gray-600 dark:text-gray-400">Reduction in after-hours charting</div>
                  </div>
                  <div className="bg-white dark:bg-gray-900 rounded-xl p-6">
                    <div className="text-4xl font-bold text-cyan-600 mb-2 dark:text-cyan-400">95%</div>
                    <div className="font-semibold text-gray-900 dark:text-gray-100 mb-1">Physician Satisfaction</div>
                    <div className="text-base text-gray-600 dark:text-gray-400">Would recommend scribe services</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Specialties Section */}
        <section className="py-20 bg-gradient-to-br from-gray-50 to-cyan-50 dark:from-gray-950 dark:to-gray-900">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center max-w-3xl mx-auto mb-12"
            >
              <h2 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-6">
                Supporting All
                <span className="bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent"> Specialties</span>
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-400 leading-relaxed mb-8">
                Trained medical scribes for your specific medical specialty across primary, surgical, urgent, and outpatient care.
              </p>

              {/* Search Filter */}
              <div className="max-w-xl mx-auto relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  value={specialtySearch}
                  onChange={(e) => setSpecialtySearch(e.target.value)}
                  placeholder="Search medical specialties (e.g., Primary Care, Cardiology, Urgent Care)..."
                  aria-label="Search medical scribe specialties"
                  className="w-full pl-12 pr-12 py-3.5 rounded-full border border-cyan-200 dark:border-gray-600 bg-white dark:bg-gray-950 text-base text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all"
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
                    className="px-6 py-3 bg-white dark:bg-gray-900 rounded-full border border-cyan-200 dark:border-gray-700 text-base text-gray-700 dark:text-gray-300 font-medium hover:shadow-md transition-all duration-300"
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
                    className="text-cyan-600 dark:text-cyan-400 font-semibold hover:underline"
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
                  Frequently Asked <span className="bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">Questions</span>
                </h2>
              </div>
              <div className="space-y-4">
                {faqItems.map((item, index) => (
                  <div key={index} className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-700 overflow-hidden transition-all duration-300 hover:border-cyan-300 hover:shadow-md">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(openFaq === index ? null : index)}
                      aria-expanded={openFaq === index}
                      className="w-full px-8 py-6 flex items-center justify-between text-left"
                    >
                      <span className="text-lg font-bold text-gray-900 dark:text-gray-100 pr-4">{item.question}</span>
                      <span aria-hidden="true" className={`flex-shrink-0 w-7 h-7 rounded-full bg-gray-100 dark:bg-gray-800 text-cyan-600 dark:text-cyan-400 flex items-center justify-center text-xl font-normal leading-none transition-transform duration-300 ${openFaq === index ? 'rotate-45' : ''}`}>+</span>
                    </button>
                    <div className={`grid transition-all duration-300 ease-in-out ${openFaq === index ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                      <div className="overflow-hidden">
                        <div className="px-8 pb-8 text-base text-gray-600 dark:text-gray-400 leading-relaxed border-t border-gray-100 dark:border-gray-800 pt-6">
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
        <section className="py-20 bg-gradient-to-r from-cyan-600 to-blue-600">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="max-w-4xl mx-auto text-center text-white"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Ready to Eliminate Charting Backlogs?
              </h2>
              <p className="text-xl leading-relaxed mb-8">
                Join physicians who have reclaimed their time and reduced burnout with professional medical scribe services.
                Start with a free trial today.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="bg-white dark:bg-gray-900 text-cyan-600 dark:text-cyan-400 px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors shadow-lg inline-flex items-center justify-center space-x-2"
                >
                  <span>Start Free Trial</span>
                  <ArrowRight size={20} />
                </button>
                <Link
                  href="/medical"
                  className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold hover:bg-white hover:text-cyan-600 transition-colors inline-flex items-center justify-center space-x-2"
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
        initialService="Remote Medical Scribe"
      />
      <Footer />
    </>
  )
}
