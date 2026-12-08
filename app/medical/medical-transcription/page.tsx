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
  Lock,
  DollarSign,
  Headphones,
  Search,
  X
} from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'
import MedicalContactModal from '@/components/medical/MedicalContactModal'

const TRANSCRIPTION_SPECIALTIES = [
  'Independent Medical Examination (IME) Transcription',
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
  'Obstetrics and Gynaecology Medical Transcription',
  'Obstetrics',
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
  'Prosthodontics',
  'Physical Medicine and Rehabilitation',
  'Physical Therapy',
  'Plastic Surgery',
  'Podiatry Medical Transcription',
  'Psychology Medical Transcription',
  'Psychiatry Medical Transcription',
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
      question: "What types of medical documents and reports do you transcribe?",
      answer: "We transcribe patient medical records, clinical encounter notes, diagnostic reports, consultation notes, surgical and operative summaries, Independent Medical Examination (IME) reports, medical reviews, and administrative documentation."
    },
    {
      question: "Which medical specialties does Seyyone support for transcription?",
      answer: "With over 20 years of experience, our transcriptionists support 60+ specialties—including Cardiology, Neurology, Orthopedics, Oncology, Radiology, Pathology, Psychiatry, Pediatrics, Emergency Room, Surgery, Dentistry, and IME transcription—using accurate specialty-specific terminology."
    },
    {
      question: "Who can benefit from Seyyone's medical transcription services?",
      answer: "Our workflows scale for individual healthcare practitioners, single- and multi-specialty medical groups, clinics, hospitals, IME practices, and healthcare organizations seeking dependable turnaround times and cost-effective documentation."
    },
    {
      question: "What audio file formats and medical files do you accept?",
      answer: "We accept physician dictations, voice recordings, and digital audio files in all standard formats (including WAV, MP3, DSS, DS2, WMA, and M4A), delivering well-structured documents formatted to your clinic or hospital templates."
    },
    {
      question: "How does Seyyone protect patient confidentiality and sensitive medical data?",
      answer: "Every stage of our transcription workflow enforces strict HIPAA confidentiality practices, encrypted file transfers, role-based access controls, signed confidentiality agreements, and audited handling of sensitive patient health information."
    },
    {
      question: "How do I get started with Seyyone's medical transcription services?",
      answer: "Click Get Free Consultation or reach out via our contact page to share your specialty mix, dictation workflow, volume, and turnaround preferences. We configure a tailored onboarding plan around your existing EHR and documentation templates."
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
      description: 'Strict confidentiality practices, encrypted file transfers, and secure handling of sensitive medical information.'
    },
    {
      icon: DollarSign,
      title: 'Cost-Effective Solutions',
      description: 'Affordable transcription services that help healthcare organizations optimize administrative and documentation costs.'
    },
    {
      icon: Headphones,
      title: 'Reliable Support',
      description: 'Dedicated account coordination and consistent delivery to support your ongoing clinical transcription requirements.'
    }
  ]

  const benefits = [
    'Reduce documentation time by up to 70%',
    'Improve physician productivity and patient care time',
    'Eliminate backlog with scalable transcription services',
    'Ensure accurate medical records for better patient outcomes',
    'Reduce operational costs compared to in-house transcription',
    'Access to certified medical transcriptionists',
    'Seamless integration with existing EHR/EMR systems',
    'Regular quality audits and performance reporting',
    'Comprehensive coverage across 60+ medical, surgical, dental, and IME specialties',
    'Structured transcription of patient records, encounter notes, diagnostic reports, and consultations',
    'Tailored workflows for individual practitioners, medical groups, hospitals, and healthcare organizations'
  ]

  const documentTypes = [
    'Patient Medical Records',
    'Clinical Encounter Notes',
    'Diagnostic Reports',
    'Consultation Notes',
    'Physician Dictations',
    'Administrative Documentation'
  ]

  const careSettings = [
    'Individual Practitioners',
    'Specialty Clinics',
    'Hospitals',
    'IME Practices'
  ]

  const normalizedSearch = specialtySearch.trim().toLowerCase()
  const filteredSpecialties = normalizedSearch
    ? TRANSCRIPTION_SPECIALTIES.filter(specialty =>
        specialty.toLowerCase().includes(normalizedSearch)
      )
    : TRANSCRIPTION_SPECIALTIES

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }} />
      <Navigation />
      <main>
        {/* Hero Section */}
        <section className="relative pt-36 pb-20 overflow-hidden bg-gradient-to-b from-blue-50 to-white dark:to-gray-900 dark:from-gray-950 dark:to-gray-900">
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-gradient-to-b from-blue-100 to-white dark:to-gray-900 dark:from-gray-950 dark:to-gray-900" />
            <div className="absolute top-20 right-0 w-96 h-96 bg-gradient-to-br from-blue-200 to-cyan-100 dark:from-blue-900/30 dark:to-cyan-900/20 opacity-30 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-cyan-200 to-blue-100 dark:from-cyan-900/20 dark:to-blue-900/30 opacity-30 rounded-full blur-3xl" />
          </div>

          <div className="container relative z-10">
            <motion.div
              className="max-w-4xl mx-auto text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.div
                className="inline-flex items-center px-6 py-3 bg-white/8 dark:bg-gray-900/80 dark:bg-gray-800/80 backdrop-blur-sm text-blue-700 dark:text-blue-300 rounded-full text-sm font-semibold mb-6 shadow-lg"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring' }}
              >
                <FileText size={18} className="mr-2" />
                Healthcare KPO Services
              </motion.div>

              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                  Medical Transcription
                </span>
                <br />
                <span className="text-gray-900 dark:text-white">Services</span>
              </h1>

              <p className="text-xl text-gray-700 dark:text-gray-300 leading-relaxed mb-0 max-w-3xl mx-auto">
                With over 20 years of experience, Seyyone delivers professional, HIPAA-compliant medical transcription services with a 99.8% accuracy rate and quick turnaround times across every care setting—from individual practitioners and medical groups to hospitals and healthcare organizations.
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
              <h2 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
                Why Choose Our
                <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent"> Transcription Services</span>
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed">
                Industry-leading medical transcription services designed to enhance your practice efficiency, data confidentiality, and clinical accuracy.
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
                    transition={{ delay: index * 0.08, duration: 0.6 }}
                    className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-gray-800 dark:to-gray-800/80 rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-300 border border-transparent dark:border-gray-700"
                  >
                    <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                      <IconComponent className="text-white" size={28} />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">{feature.title}</h3>
                    <p className="text-base text-gray-600 dark:text-gray-300 leading-relaxed">{feature.description}</p>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-20 bg-gradient-to-br from-gray-50 dark:from-gray-950 to-blue-50 dark:from-gray-950 dark:to-gray-900">
          <div className="container">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
                  Benefits That Drive
                  <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent"> Results</span>
                </h2>
                <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed mb-8">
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
                      <CheckCircle className="text-blue-600 dark:text-blue-400 flex-shrink-0 mt-1" size={20} />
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
                className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-2xl border border-gray-100 dark:border-gray-700"
              >
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-xl flex items-center justify-center">
                    <TrendingUp className="text-white" size={24} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Key Metrics</h3>
                </div>
                <div className="grid grid-cols-2 gap-6 mb-8">
                  <div className="text-center p-4 bg-blue-50 dark:bg-gray-900/70 rounded-xl">
                    <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2">99.8%</div>
                    <div className="text-sm text-gray-600 dark:text-gray-300">Accuracy Rate</div>
                  </div>
                  <div className="text-center p-4 bg-cyan-50 dark:bg-gray-900/70 rounded-xl">
                    <div className="text-3xl font-bold text-cyan-600 dark:text-cyan-400 mb-2">24/7</div>
                    <div className="text-sm text-gray-600 dark:text-gray-300">Availability</div>
                  </div>
                  <div className="text-center p-4 bg-blue-50 dark:bg-gray-900/70 rounded-xl">
                    <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2">&lt;24hrs</div>
                    <div className="text-sm text-gray-600 dark:text-gray-300">Turnaround</div>
                  </div>
                  <div className="text-center p-4 bg-cyan-50 dark:bg-gray-900/70 rounded-xl">
                    <div className="text-3xl font-bold text-cyan-600 dark:text-cyan-400 mb-2">50+</div>
                    <div className="text-sm text-gray-600 dark:text-gray-300">Specialties</div>
                  </div>
                </div>

                <div className="border-t border-gray-100 dark:border-gray-700 pt-6">
                  <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Documents &amp; Care Settings</h4>
                  <div className="grid sm:grid-cols-2 gap-2.5 mb-4">
                    {documentTypes.map(doc => (
                      <div key={doc} className="flex items-start space-x-2">
                        <CheckCircle className="text-blue-600 dark:text-blue-400 flex-shrink-0 mt-1" size={16} />
                        <span className="text-base text-gray-700 dark:text-gray-300 leading-relaxed">{doc}</span>
                      </div>
                    ))}
                  </div>
                  <p className="text-base text-gray-600 dark:text-gray-300 leading-relaxed">
                    Tailored for <span className="font-semibold text-gray-800 dark:text-white">{careSettings.join(', ')}</span>.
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
              <h2 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
                Medical
                <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent"> Specialties</span>
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed mb-8">
                Expert transcription services across 60+ medical, surgical, dental, behavioral, and medico-legal specialties.
              </p>

              <div className="max-w-md mx-auto relative">
                <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  value={specialtySearch}
                  onChange={e => setSpecialtySearch(e.target.value)}
                  placeholder="Search 60+ medical specialties..."
                  aria-label="Search medical specialties"
                  className="w-full pl-11 pr-10 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-base text-gray-800 dark:text-gray-200 placeholder-gray-400 dark:placeholder-gray-500 focus:bg-white dark:bg-gray-900 dark:focus:bg-gray-800 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-900/40 transition-all"
                />
                {specialtySearch && (
                  <button
                    type="button"
                    onClick={() => setSpecialtySearch('')}
                    aria-label="Clear specialty search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:text-gray-400 dark:hover:text-gray-200 p-1"
                  >
                    <X size={16} />
                  </button>
                )}
              </div>
            </motion.div>

            {filteredSpecialties.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-base text-gray-600 dark:text-gray-300 leading-relaxed mb-3">
                  No specialties matched &ldquo;{specialtySearch}&rdquo;.
                </p>
                <button
                  type="button"
                  onClick={() => setSpecialtySearch('')}
                  className="text-base font-semibold text-blue-600 dark:text-blue-400 hover:underline"
                >
                  Show all specialties
                </button>
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="flex flex-wrap justify-center gap-4 max-w-6xl mx-auto"
              >
                {filteredSpecialties.map((specialty, index) => (
                  <motion.div
                    key={specialty}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: Math.min(index * 0.015, 0.3), duration: 0.3 }}
                    className="px-6 py-3 bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-gray-800 dark:to-gray-800 rounded-full border border-blue-200 dark:border-gray-700 text-base text-gray-700 dark:text-gray-200 font-medium leading-relaxed hover:shadow-md transition-all duration-300"
                  >
                    {specialty}
                  </motion.div>
                ))}
              </motion.div>
            )}
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 bg-gray-50 dark:bg-gray-950 border-t border-gray-100 dark:border-gray-800">
          <div className="container">
            <div className="max-w-3xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
                  Frequently Asked <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">Questions</span>
                </h2>
              </div>
              <div className="space-y-4">
                {faqItems.map((item, index) => (
                  <div key={index} className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 overflow-hidden transition-all duration-300 hover:border-blue-300 dark:hover:border-blue-500 hover:shadow-md">
                    <button
                      onClick={() => setOpenFaq(openFaq === index ? null : index)}
                      className="w-full px-8 py-6 flex items-center justify-between text-left"
                    >
                      <span className="text-lg font-bold text-gray-900 dark:text-white pr-4">{item.question}</span>
                      <motion.div animate={{ rotate: openFaq === index ? 180 : 0 }} transition={{ duration: 0.3 }} className="flex-shrink-0">
                        <ChevronDown className={`text-blue-600 dark:text-blue-400 transition-colors ${openFaq === index ? 'text-blue-700 dark:text-blue-300' : ''}`} size={24} />
                      </motion.div>
                    </button>
                    <AnimatePresence>
                      {openFaq === index && (
                        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: 'easeInOut' }}>
                          <div className="px-8 pb-8 text-base text-gray-600 dark:text-gray-300 leading-relaxed border-t border-gray-100 dark:border-gray-700 pt-6">
                            {item.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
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
                HIPAA-compliant, accurate, and reliable.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="bg-white dark:bg-gray-900 text-blue-600 px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 transition-colors shadow-lg inline-flex items-center justify-center space-x-2"
                >
                  <span>Get Free Consultation</span>
                  <ArrowRight size={20} />
                </button>
                <Link
                  href="/medical"
                  className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold hover:bg-white dark:bg-gray-900 hover:text-blue-600 transition-colors inline-flex items-center justify-center space-x-2"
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
