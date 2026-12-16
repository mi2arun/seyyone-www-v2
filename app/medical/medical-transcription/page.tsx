'use client'

import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import { motion, AnimatePresence } from 'framer-motion'
import {
  FileText,
  CheckCircle,
  Clock,
  Shield,
  Users,
  ArrowRight,
  Zap,
  Award,
  TrendingUp,
  ChevronDown,
  Search,
  Lock,
  DollarSign,
  Headphones,
  X
} from 'lucide-react'
import Link from 'next/link'
import { useState, useMemo } from 'react'
import MedicalContactModal from '@/components/medical/MedicalContactModal'

const SPECIALTIES = [
  'Allergy Medicine',
  'Anesthesiology',
  'Behavioral Medicine',
  'Cardiology Medical Transcription',
  'Chiropractic Medical Transcription',
  'Critical Care',
  'Dentistry Medical Transcription',
  'Dermatology Medical Transcription',
  'Emergency Room Transcription',
  'Endocrinology Medical Transcription',
  'Family Practice',
  'Gastroenterology Medical Transcription',
  'General Surgery',
  'Geriatrics',
  'Hematology',
  'Immunology',
  'Independent Medical Examination (IME) Transcription',
  'Infectious Disease',
  'Internal Medicine',
  'Legal and Medical Consultation Transcription',
  'Medical Review Transcription',
  'Microbiology',
  'Nephrology Medical Transcription',
  'Neurology Medical Transcription',
  'Neurosurgery',
  'Nuclear Medicine',
  'Nursing Documentation',
  'Obstetrics',
  'Obstetrics and Gynaecology Medical Transcription',
  'Occupational Medicine',
  'Occupational Therapy',
  'Oncology Medical Transcription',
  'Ophthalmology Medical Transcription',
  'Oral and Maxillofacial Surgery',
  'Orthodontics',
  'Orthopedics Transcription',
  'Osteopathic Medicine',
  'Otolaryngology (ENT)',
  'Pain Management',
  'Pathology',
  'Pediatrics Medical Transcription',
  'Periodontics',
  'Physical Medicine and Rehabilitation',
  'Physical Therapy',
  'Plastic Surgery',
  'Podiatry Medical Transcription',
  'Prosthodontics',
  'Psychiatry Medical Transcription',
  'Psychology Medical Transcription',
  'Pulmonary Medicine',
  'Radiation Oncology',
  'Radiology Medical Transcription',
  'Rehabilitation Medicine',
  'Rheumatology',
  'Sleep Medicine',
  'Sports Medicine',
  'Surgical Transcription',
  'Thoracic and Cardiovascular Surgery',
  'Toxicology',
  'Urology Medical Transcription'
]

export default function MedicalTranscriptionPage() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [openFaq, setOpenFaq] = useState<number | null>(null)
  const [specialtySearch, setSpecialtySearch] = useState('')

  const faqItems = [
    {
      question: "What is your accuracy rate for medical transcription?",
      answer: "We maintain an industry-leading accuracy rate of 99.8%. Our process involves advanced voice recognition combined with rigorous multi-level quality checks by experienced human transcriptionists."
    },
    {
      question: "What is the turnaround time for transcribed documents?",
      answer: "We offer flexible turnaround times based on your needs, including stat (immediate), same-day, and standard 24-hour delivery."
    },
    {
      question: "Are your transcription services HIPAA compliant?",
      answer: "Yes, our medical transcription services are 100% HIPAA compliant. We utilize end-to-end encryption and secure, access-controlled facilities to ensure complete patient data privacy."
    },
    {
      question: "How do you handle difficult audio quality or accented dictations?",
      answer: "Our team is highly experienced in transcribing diverse accents and working with complex medical dictations. We use advanced audio processing and double-check audio clips through senior editors to ensure complete precision."
    },
    {
      question: "Can you integrate transcription directly into our EHR?",
      answer: "Yes. We can upload transcribed documents directly into your EHR system, placing them in the correct patient charts, or send them to you via secure HL7 interfaces and email protocols."
    },
    {
      question: "What dictation methods do you support?",
      answer: "We support multiple dictation methods, including specialized telephone dictation lines, mobile dictation applications, and digital hand-held recorders."
    },
    {
      question: "What types of medical documents do you transcribe?",
      answer: "We transcribe a complete range of clinical and administrative documents, including Patient Medical Records, Clinical Encounter Notes (H&Ps, SOAP notes, discharge summaries), Diagnostic Reports, Consultation Notes, Physician Dictations & Audio Files, and Administrative Documentation."
    },
    {
      question: "Which medical specialties does Seyyone support?",
      answer: "We support 60+ medical, surgical, diagnostic, dental, rehabilitation, behavioral health, and medico-legal specialties—including Cardiology, Radiology, Orthopedics, Oncology, Neurology, Surgery, Pediatrics, Psychiatry, and Independent Medical Examinations (IME)."
    },
    {
      question: "Who can use Seyyone's medical transcription services?",
      answer: "Our services are built for every care setting, including Individual Healthcare Practitioners, Medical Groups & Specialty Clinics, Hospitals & Health Systems, and Healthcare Organizations & IME Practices."
    },
    {
      question: "What audio and file formats do you accept?",
      answer: "We accept all standard digital audio formats including WAV, MP3, DSS, DS2, WMA, M4A, and OGG, as well as dictations recorded via toll-free telephone lines, smartphone apps, and handheld digital voice recorders."
    },
    {
      question: "What data confidentiality safeguards are in place?",
      answer: "All dictation files and transcripts are protected by 256-bit end-to-end encryption, secure SFTP/VPN transfer channels, role-based access controls, strict NDA agreements, and audit-logged HIPAA-compliant workflows."
    },
    {
      question: "How do we get started with Seyyone Medical Transcription?",
      answer: "Getting started is simple: click 'Get Free Consultation' to schedule a brief workflow assessment, share your preferred dictation method and turnaround requirements, and our onboarding team will set up your secure account within 24–48 hours."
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
      icon: CheckCircle,
      title: '99.8% Accuracy Rate',
      description: 'Industry-leading accuracy through advanced voice recognition technology and expert medical transcriptionists.'
    },
    {
      icon: Clock,
      title: '24/7 Availability',
      description: 'Round-the-clock transcription services ensuring quick turnaround times for urgent medical documentation.'
    },
    {
      icon: Shield,
      title: 'HIPAA Compliant',
      description: 'Fully compliant with HIPAA regulations, ensuring the security and privacy of patient health information.'
    },
    {
      icon: Users,
      title: 'Multi-Specialty Support',
      description: 'Experienced transcriptionists trained in various medical specialties including cardiology, radiology, and more.'
    },
    {
      icon: Zap,
      title: 'Quick Turnaround',
      description: 'Fast delivery times with options for stat, same-day, and 24-hour turnaround based on your needs.'
    },
    {
      icon: Award,
      title: 'Quality Assurance',
      description: 'Multi-level quality checks ensuring error-free documentation that meets industry standards.'
    },
    {
      icon: Lock,
      title: 'Data Confidentiality',
      description: 'End-to-end encryption, secure transfer protocols, and strict role-based access controls to safeguard patient health records.'
    },
    {
      icon: DollarSign,
      title: 'Cost-Effective Solutions',
      description: 'Flexible, scalable pricing models designed to lower administrative overhead compared to maintaining an in-house team.'
    },
    {
      icon: Headphones,
      title: 'Reliable Support',
      description: 'Dedicated account management and responsive technical assistance for individual practitioners, clinics, hospitals, and IME practices.'
    }
  ]

  const benefits = [
    'Reduce documentation time by up to 70%',
    'Improve physician productivity and patient care time',
    'Eliminate backlog with scalable transcription services',
    'Ensure accurate medical records for better patient outcomes',
    'Reduce operational costs compared to in-house transcription',
    'Access to certified medical transcriptionists across 60+ specialties',
    'Seamless integration with existing EHR/EMR systems',
    'Transcribe patient records, encounter notes, diagnostic, consultation, and IME reports',
    'Support for individual practitioners, specialty clinics, hospitals, and IME practices',
    'Regular quality audits and performance reporting'
  ]

  const filteredSpecialties = useMemo(() => {
    const query = specialtySearch.trim().toLowerCase()
    if (!query) return SPECIALTIES
    return SPECIALTIES.filter((specialty) =>
      specialty.toLowerCase().includes(query)
    )
  }, [specialtySearch])

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }} />
      <Navigation />
      <main className="overflow-x-hidden">
        {/* Hero Section */}
        <section className="relative pt-36 pb-20 overflow-hidden bg-gradient-to-b from-blue-50 to-white dark:from-gray-950 dark:to-gray-900">
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-gradient-to-b from-blue-100 to-white dark:from-gray-950 dark:to-gray-900" />
            <div className="absolute top-20 right-0 w-96 h-96 bg-gradient-to-br from-blue-200 to-cyan-100 opacity-30 dark:opacity-10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-cyan-200 to-blue-100 opacity-30 dark:opacity-10 rounded-full blur-3xl" />
          </div>

          <div className="container relative z-10">
            <motion.div
              className="max-w-4xl mx-auto text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.div
                className="inline-flex items-center px-6 py-3 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm text-blue-700 dark:text-blue-400 rounded-full text-sm font-semibold mb-6 shadow-lg"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring' }}
              >
                <FileText size={18} className="mr-2" />
                Clinical Dictation &amp; Voice-to-Text
              </motion.div>

              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                  Medical Transcription
                </span>
                <br />
                <span className="text-gray-900 dark:text-gray-100">Services</span>
              </h1>

              <p className="text-xl text-gray-700 dark:text-gray-300 leading-relaxed mb-0 max-w-3xl mx-auto">
                Accurate voice-to-text conversion of medical dictations with 99.8% accuracy rate and quick turnaround times.
                Backed by 20+ years of HIPAA-compliant expertise, our experienced transcriptionists ensure your clinical documentation is precise, confidential, and delivered on time across every care setting.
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
                Precision Dictation-to-EHR
                <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent"> Documentation</span>
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-400 leading-relaxed">
                Industry-leading medical transcription services designed to enhance your practice efficiency, accuracy, and clinical documentation workflow.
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
                    className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-300 dark:from-gray-900 dark:to-gray-900 dark:border dark:border-gray-700"
                  >
                    <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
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

        {/* Benefits Section */}
        <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-950 dark:to-gray-900">
          <div className="container">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-6">
                  Accuracy, Speed
                  <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent"> &amp; Cost Reduction</span>
                </h2>
                <p className="text-xl text-gray-600 dark:text-gray-400 leading-relaxed mb-8">
                  Transform your clinical documentation workflow with our comprehensive medical transcription services.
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
                className="bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-2xl"
              >
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-xl flex items-center justify-center">
                    <TrendingUp className="text-white" size={24} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Key Metrics</h3>
                </div>
                <div className="grid grid-cols-2 gap-6 mb-8">
                  <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/30 rounded-xl">
                    <div className="text-3xl font-bold text-blue-600 mb-2 dark:text-blue-400">99.8%</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Accuracy Rate</div>
                  </div>
                  <div className="text-center p-4 bg-cyan-50 dark:bg-cyan-900/30 rounded-xl">
                    <div className="text-3xl font-bold text-cyan-600 mb-2 dark:text-cyan-400">24/7</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Availability</div>
                  </div>
                  <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/30 rounded-xl">
                    <div className="text-3xl font-bold text-blue-600 mb-2 dark:text-blue-400">&lt;24hrs</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Turnaround</div>
                  </div>
                  <div className="text-center p-4 bg-cyan-50 dark:bg-cyan-900/30 rounded-xl">
                    <div className="text-3xl font-bold text-cyan-600 mb-2 dark:text-cyan-400">50+</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Specialties</div>
                  </div>
                </div>
                <div className="border-t border-gray-100 dark:border-gray-800 pt-6">
                  <h4 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-3">Documents &amp; Care Settings</h4>
                  <p className="text-base text-gray-600 dark:text-gray-400 leading-relaxed">
                    We transcribe Patient Medical Records, Clinical Encounter Notes, Diagnostic Reports, Consultation Notes, Physician Dictations, and Administrative Documentation for Individual Practitioners, Specialty Clinics, Hospitals, and IME Practices.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Specialties Section */}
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
                Medical
                <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent"> Specialties</span>
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-400 leading-relaxed mb-8">
                Expert transcription services across 60 clinical, surgical, diagnostic, dental, and medico-legal specialties.
              </p>

              {/* Search Filter */}
              <div className="max-w-xl mx-auto relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  value={specialtySearch}
                  onChange={(e) => setSpecialtySearch(e.target.value)}
                  placeholder="Search medical specialties (e.g., Cardiology, Radiology, IME)..."
                  aria-label="Search medical transcription specialties"
                  className="w-full pl-12 pr-12 py-3.5 rounded-full border border-blue-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-950 text-base text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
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
                    className="px-6 py-3 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-full border border-blue-200 dark:border-gray-700 text-base text-gray-700 dark:text-gray-300 font-medium hover:shadow-md transition-all duration-300 dark:from-gray-950 dark:to-gray-900"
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
                    className="text-blue-600 dark:text-cyan-400 font-semibold hover:underline"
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
                  Frequently Asked <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">Questions</span>
                </h2>
              </div>
              <div className="space-y-4">
                {faqItems.map((item, index) => (
                  <div key={index} className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-700 overflow-hidden transition-all duration-300 hover:border-blue-300 hover:shadow-md">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(openFaq === index ? null : index)}
                      aria-expanded={openFaq === index}
                      className="w-full px-8 py-6 flex items-center justify-between text-left"
                    >
                      <span className="text-lg font-bold text-gray-900 dark:text-gray-100 pr-4">{item.question}</span>
                      <span aria-hidden="true" className={`flex-shrink-0 w-7 h-7 rounded-full bg-gray-100 dark:bg-gray-800 text-blue-600 dark:text-blue-400 flex items-center justify-center text-xl font-normal leading-none transition-transform duration-300 ${openFaq === index ? 'rotate-45' : ''}`}>+</span>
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
        <section className="py-20 bg-gradient-to-r from-blue-600 to-cyan-600">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="max-w-4xl mx-auto text-center text-white"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Partner with Seyyone for Reliable Medical Transcription
              </h2>
              <p className="text-xl leading-relaxed mb-8">
                Join 60+ healthcare providers who trust Seyyone with their critical medical transcription needs.
                HIPAA-compliant, accurate, and reliable clinical documentation tailored to your workflow.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="bg-white dark:bg-gray-900 text-blue-600 dark:text-cyan-400 px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors shadow-lg inline-flex items-center justify-center space-x-2"
                >
                  <span>Get Free Consultation</span>
                  <ArrowRight size={20} />
                </button>
                <Link
                  href="/medical"
                  className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold hover:bg-white hover:text-blue-600 transition-colors inline-flex items-center justify-center space-x-2"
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
        initialService="Medical Transcription"
      />
      <Footer />
    </>
  )
}
