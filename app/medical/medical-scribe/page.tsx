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
  ClipboardList,
  Building2,
  Search,
  X
} from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'
import MedicalContactModal from '@/components/medical/MedicalContactModal'

const SCRIBE_SPECIALTIES = [
  'Primary Care',
  'Family Practice',
  'Internal Medicine',
  'Emergency Medicine',
  'Urgent Care',
  'Cardiology',
  'Orthopedics',
  'Neurology',
  'Oncology',
  'Dermatology',
  'Gastroenterology',
  'Pediatrics',
  'Surgery',
  'General Surgery',
  'Allergy & Immunology',
  'Anesthesiology',
  'Behavioral Health',
  'Chiropractic',
  'Critical Care',
  'Endocrinology',
  'Geriatrics',
  'Hematology',
  'Infectious Disease',
  'Nephrology',
  'Neurosurgery',
  'Obstetrics & Gynecology',
  'Occupational Medicine',
  'Ophthalmology',
  'Otolaryngology (ENT)',
  'Pain Management',
  'Physical Medicine & Rehabilitation',
  'Plastic Surgery',
  'Podiatry',
  'Psychiatry',
  'Psychology',
  'Pulmonary Medicine',
  'Radiation Oncology',
  'Rheumatology',
  'Sleep Medicine',
  'Sports Medicine',
  'Thoracic & Cardiovascular Surgery',
  'Urology',
  'Wound Care'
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
      question: "Which chart sections do Seyyone medical scribes prepare?",
      answer: "Our scribes document complete encounter notes directly in your EHR, including History of Present Illness (HPI), Review of Systems (ROS), physical examination findings, assessment and plan, diagnostic orders, and referrals."
    },
    {
      question: "How many medical specialties do your scribes support?",
      answer: "Backed by over 20 years of clinical documentation expertise, our scribes support 40+ medical and surgical specialties—including primary care, emergency medicine, cardiology, orthopedics, neurology, oncology, dermatology, and pediatrics."
    },
    {
      question: "Which care settings and organizations can use Seyyone scribe services?",
      answer: "Our medical scribing workflows adapt to solo practitioners, single- and multi-specialty clinics, hospitals, emergency departments, urgent care centers, and telehealth practices."
    },
    {
      question: "What is the difference between live virtual scribing and offline scribing?",
      answer: "Live virtual scribes join encounters in real time via secure audio/video to complete charts as the visit happens, whereas offline scribes process encrypted encounter recordings asynchronously for cost-effective next-day or same-day chart completion."
    },
    {
      question: "What HIPAA, VPN, and BAA safeguards protect patient encounter data?",
      answer: "All scribes operate from access-controlled facilities over encrypted VPN connections under signed Business Associate Agreements (BAAs) and strict HIPAA administrative, technical, and physical safeguards."
    },
    {
      question: "What is the typical onboarding timeline to start with a dedicated scribe?",
      answer: "After an initial workflow consultation covering your specialty, EHR system, note templates, and clinic schedule, we match and orient a dedicated scribe so you can begin charting smoothly with minimal disruption."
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
      description: 'Encrypted VPN access, signed BAAs, and strict confidentiality controls safeguarding sensitive patient encounters.'
    },
    {
      icon: DollarSign,
      title: 'Cost-Effective Coverage',
      description: 'Flexible virtual and offline scribing models that deliver full charting support at a fraction of in-house costs.'
    },
    {
      icon: Headphones,
      title: 'Reliable Support',
      description: 'Dedicated scribe backup and ongoing QA oversight to ensure uninterrupted clinical documentation coverage.'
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
    'Complete HPI, ROS, physical exam, and assessment & plan charting directly in your EHR',
    'Scalable coverage across solo practitioners, specialty clinics, hospitals, and telehealth practices'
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
      description: 'Asynchronous clinical charting from encrypted encounter audio recordings, delivering complete EHR notes ready for physician sign-off.',
      icon: Users,
      features: ['Asynchronous charting', 'Same-day turnaround', 'EHR template alignment', 'Budget-friendly coverage']
    },
    {
      title: 'Clinical Charting Scope',
      description: 'Structured, audit-ready documentation across every encounter section so charts are complete before you sign.',
      icon: ClipboardList,
      features: ['HPI & ROS charting', 'Physical exam notes', 'Assessment & plan', 'Orders & referrals']
    },
    {
      title: 'Built for Every Care Setting',
      description: 'Adaptable scribe workflows tailored to your practice size, encounter volume, and clinical schedule.',
      icon: Building2,
      features: ['Solo practitioners', 'Specialty clinics', 'Hospitals & EDs', 'Telehealth practices']
    }
  ]

  const normalizedSearch = specialtySearch.trim().toLowerCase()
  const filteredSpecialties = normalizedSearch
    ? SCRIBE_SPECIALTIES.filter(specialty =>
        specialty.toLowerCase().includes(normalizedSearch)
      )
    : SCRIBE_SPECIALTIES

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }} />
      <Navigation />
      <main>
        {/* Hero Section */}
        <section className="relative pt-36 pb-20 overflow-hidden bg-gradient-to-b from-cyan-50 to-white dark:to-gray-900 dark:from-gray-950 dark:to-gray-900">
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-gradient-to-b from-cyan-100 to-white dark:to-gray-900 dark:from-gray-950 dark:to-gray-900" />
            <div className="absolute top-20 right-0 w-96 h-96 bg-gradient-to-br from-cyan-200 to-blue-100 dark:from-cyan-900/30 dark:to-blue-900/20 opacity-30 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-blue-200 to-cyan-100 dark:from-blue-900/20 dark:to-cyan-900/30 opacity-30 rounded-full blur-3xl" />
          </div>

          <div className="container relative z-10">
            <motion.div
              className="max-w-4xl mx-auto text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.div
                className="inline-flex items-center px-6 py-3 bg-white/8 dark:bg-gray-900/80 dark:bg-gray-800/80 backdrop-blur-sm text-cyan-700 dark:text-cyan-300 rounded-full text-sm font-semibold mb-6 shadow-lg"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring' }}
              >
                <UserCheck size={18} className="mr-2" />
                Patient-Centered Care
              </motion.div>

              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                <span className="bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
                  Medical Scribe
                </span>
                <br />
                <span className="text-gray-900 dark:text-white">Services</span>
              </h1>

              <p className="text-xl text-gray-700 dark:text-gray-300 leading-relaxed mb-0 max-w-3xl mx-auto">
                Backed by over 20 years of HIPAA-compliant clinical documentation expertise, Seyyone provides real-time and asynchronous medical scribe services—handling complete EHR charting so physicians can focus on what matters most: their patients.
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
                Professional Medical
                <span className="bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent"> Scribe Services</span>
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed">
                Expert documentation support that enhances physician productivity, data confidentiality, and patient care quality.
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
                    className="bg-gradient-to-br from-cyan-50 to-blue-50 dark:from-gray-800 dark:to-gray-800/80 rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-300 border border-transparent dark:border-gray-700"
                  >
                    <div className="w-16 h-16 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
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

        {/* Service Models */}
        <section className="py-20 bg-gradient-to-br from-gray-50 dark:from-gray-950 to-cyan-50 dark:from-gray-950 dark:to-gray-900">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center max-w-3xl mx-auto mb-12"
            >
              <h2 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
                Flexible Service
                <span className="bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent"> Models</span>
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed">
                Choose the scribe model, charting scope, and care-setting workflow that works best for your practice.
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
                    className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 dark:border-gray-700"
                  >
                    <div className="flex items-start space-x-4 mb-6">
                      <div className="w-14 h-14 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-xl flex items-center justify-center flex-shrink-0">
                        <IconComponent className="text-white" size={28} />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">{model.title}</h3>
                        <p className="text-base text-gray-600 dark:text-gray-300 leading-relaxed">{model.description}</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      {model.features.map((feature, idx) => (
                        <div key={idx} className="flex items-start space-x-2">
                          <CheckCircle className="text-cyan-600 dark:text-cyan-400 flex-shrink-0 mt-1" size={16} />
                          <span className="text-base text-gray-700 dark:text-gray-300 leading-relaxed">{feature}</span>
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
                <h2 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
                  Transform Your
                  <span className="bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent"> Practice</span>
                </h2>
                <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed mb-8">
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
                      <CheckCircle className="text-cyan-600 dark:text-cyan-400 flex-shrink-0 mt-1" size={20} />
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
                className="bg-gradient-to-br from-cyan-50 to-blue-50 dark:from-gray-800 dark:to-gray-800/90 rounded-2xl p-8 shadow-2xl border border-cyan-100 dark:border-gray-700"
              >
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-xl flex items-center justify-center">
                    <Heart className="text-white" size={24} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Impact on Care</h3>
                </div>
                <div className="space-y-6">
                  <div className="bg-white dark:bg-gray-900/70 rounded-xl p-6">
                    <div className="text-4xl font-bold text-cyan-600 dark:text-cyan-400 mb-2">50%</div>
                    <div className="font-semibold text-gray-900 dark:text-white mb-1">More Patient Time</div>
                    <div className="text-base text-gray-600 dark:text-gray-300 leading-relaxed">Increase in face-to-face interaction</div>
                  </div>
                  <div className="bg-white dark:bg-gray-900/70 rounded-xl p-6">
                    <div className="text-4xl font-bold text-blue-600 dark:text-blue-400 mb-2">70%</div>
                    <div className="font-semibold text-gray-900 dark:text-white mb-1">Less Admin Work</div>
                    <div className="text-base text-gray-600 dark:text-gray-300 leading-relaxed">Reduction in after-hours charting</div>
                  </div>
                  <div className="bg-white dark:bg-gray-900/70 rounded-xl p-6">
                    <div className="text-4xl font-bold text-cyan-600 dark:text-cyan-400 mb-2">95%</div>
                    <div className="font-semibold text-gray-900 dark:text-white mb-1">Physician Satisfaction</div>
                    <div className="text-base text-gray-600 dark:text-gray-300 leading-relaxed">Would recommend scribe services</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Specialties Section */}
        <section className="py-20 bg-gradient-to-br from-gray-50 dark:from-gray-950 to-cyan-50 dark:from-gray-950 dark:to-gray-900">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center max-w-3xl mx-auto mb-12"
            >
              <h2 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
                Supporting All
                <span className="bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent"> Specialties</span>
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed mb-8">
                Trained medical scribes across 40+ medical and surgical specialties tailored to your clinical workflows.
              </p>

              <div className="max-w-md mx-auto relative">
                <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  value={specialtySearch}
                  onChange={e => setSpecialtySearch(e.target.value)}
                  placeholder="Search 40+ scribing specialties..."
                  aria-label="Search medical scribe specialties"
                  className="w-full pl-11 pr-10 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-base text-gray-800 dark:text-gray-200 placeholder-gray-400 dark:placeholder-gray-500 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-100 dark:focus:ring-cyan-900/40 transition-all"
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
                  className="text-base font-semibold text-cyan-600 dark:text-cyan-400 hover:underline"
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
                    className="px-6 py-3 bg-white dark:bg-gray-800 rounded-full border border-cyan-200 dark:border-gray-700 text-base text-gray-700 dark:text-gray-200 font-medium leading-relaxed hover:shadow-md transition-all duration-300"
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
                  Frequently Asked <span className="bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">Questions</span>
                </h2>
              </div>
              <div className="space-y-4">
                {faqItems.map((item, index) => (
                  <div key={index} className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 overflow-hidden transition-all duration-300 hover:border-cyan-300 dark:hover:border-cyan-500 hover:shadow-md">
                    <button
                      onClick={() => setOpenFaq(openFaq === index ? null : index)}
                      className="w-full px-8 py-6 flex items-center justify-between text-left"
                    >
                      <span className="text-lg font-bold text-gray-900 dark:text-white pr-4">{item.question}</span>
                      <motion.div animate={{ rotate: openFaq === index ? 180 : 0 }} transition={{ duration: 0.3 }} className="flex-shrink-0">
                        <ChevronDown className={`text-cyan-600 dark:text-cyan-400 transition-colors ${openFaq === index ? 'text-cyan-700 dark:text-cyan-300' : ''}`} size={24} />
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
                Ready to Focus on Patient Care?
              </h2>
              <p className="text-xl leading-relaxed mb-8">
                Join physicians who have reclaimed their time and reduced burnout with professional medical scribe services.
                Start with a free trial today.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="bg-white dark:bg-gray-900 text-cyan-600 px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 transition-colors shadow-lg inline-flex items-center justify-center space-x-2"
                >
                  <span>Start Free Trial</span>
                  <ArrowRight size={20} />
                </button>
                <Link
                  href="/medical"
                  className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold hover:bg-white dark:bg-gray-900 hover:text-cyan-600 transition-colors inline-flex items-center justify-center space-x-2"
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
