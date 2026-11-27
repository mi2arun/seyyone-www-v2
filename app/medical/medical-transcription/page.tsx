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
  Stethoscope,
  Building2,
  Lock,
  DollarSign,
  Headphones,
  ClipboardList,
  Search
} from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'
import MedicalContactModal from '@/components/medical/MedicalContactModal'

export default function MedicalTranscriptionPage() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [openFaq, setOpenFaq] = useState<number | null>(null)
  const [specialtyQuery, setSpecialtyQuery] = useState('')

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
      question: "What types of medical documents and reports does Seyyone transcribe?",
      answer: "We transcribe a full spectrum of clinical and administrative records, including patient medical records, clinical encounter notes, diagnostic reports, consultation notes, surgical and operative summaries, Independent Medical Examination (IME) reports, medical reviews, and administrative documentation."
    },
    {
      question: "Which medical specialties do your transcriptionists cover?",
      answer: "With over 20 years of industry experience, our team covers 60+ medical, surgical, dental, behavioral, and medico-legal specialties—including Cardiology, Neurology, Orthopedics, Oncology, Radiology, Pathology, Psychiatry, Pediatrics, Emergency Medicine, and IME transcription—using accurate specialty-specific terminology."
    },
    {
      question: "Who can partner with Seyyone for medical transcription services?",
      answer: "Our transcription workflows scale seamlessly for individual healthcare practitioners, single- and multi-specialty medical groups, clinics, hospitals, and larger healthcare organizations seeking consistent turnaround times and cost-effective documentation support."
    },
    {
      question: "What audio and file formats do you accept?",
      answer: "We accept physician dictations, voice recordings, and digital audio files in all standard formats (including WAV, MP3, DSS, DS2, WMA, and M4A), converting them into well-structured, ready-to-review clinical documents formatted to your clinic or hospital templates."
    },
    {
      question: "How does Seyyone protect data confidentiality and sensitive patient information?",
      answer: "Every step of our transcription workflow enforces strict HIPAA confidentiality practices, encrypted file transfers, role-based access controls, signed confidentiality agreements, and quality-audited handling of sensitive patient health information."
    },
    {
      question: "How do we get started with Seyyone's medical transcription services?",
      answer: "You can request a free consultation through our contact modal or reach out to our team to share your specialty requirements, dictation preferences, volume, and turnaround goals. We tailor a streamlined onboarding plan around your existing clinical workflow."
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
    }
  ]

  const documentTypes = [
    'Patient Medical Records',
    'Clinical Encounter Notes',
    'Diagnostic Reports',
    'Consultation Notes',
    'Physician Dictations & Audio Files',
    'Administrative Documentation'
  ]

  const clientTypes = [
    'Individual Healthcare Practitioners',
    'Medical Groups & Specialty Clinics',
    'Hospitals & Health Systems',
    'Healthcare Organizations & IME Practices'
  ]

  const seyyonePillars = [
    {
      icon: Users,
      title: 'Experienced Medical Transcription Professionals',
      description: 'Skilled transcriptionists with extensive experience across multiple medical specialties.'
    },
    {
      icon: CheckCircle,
      title: 'Accuracy and Quality',
      description: 'A quality-focused transcription process to ensure accurate and consistent clinical documentation.'
    },
    {
      icon: Lock,
      title: 'Data Confidentiality',
      description: 'Strict confidentiality practices and secure handling of sensitive medical information.'
    },
    {
      icon: Clock,
      title: 'Timely Turnaround',
      description: 'Efficient workflows designed to meet your documentation deadlines.'
    },
    {
      icon: DollarSign,
      title: 'Cost-Effective Solutions',
      description: 'Affordable transcription services that help healthcare organizations manage documentation costs.'
    },
    {
      icon: Stethoscope,
      title: 'Specialty-Specific Expertise',
      description: 'Medical terminology knowledge across a broad range of clinical disciplines.'
    },
    {
      icon: Headphones,
      title: 'Reliable Support',
      description: 'Dedicated service and consistent delivery to support your ongoing transcription requirements.'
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
    'Regular quality audits and performance reporting'
  ]

  const specialtyCategories = [
    {
      category: 'Primary, Internal & Acute Care',
      items: [
        'Family Practice',
        'Internal Medicine',
        'Critical Care',
        'Emergency Room Transcription',
        'Geriatrics',
        'Pediatrics Medical Transcription',
        'Infectious Disease',
        'Toxicology',
        'Sleep Medicine',
        'Nursing Documentation'
      ]
    },
    {
      category: 'Cardiopulmonary, Neuro & Organ Care',
      items: [
        'Cardiology Medical Transcription',
        'Pulmonary Medicine',
        'Neurology Medical Transcription',
        'Nephrology Medical Transcription',
        'Gastroenterology Medical Transcription',
        'Endocrinology Medical Transcription',
        'Hematology',
        'Immunology',
        'Rheumatology',
        'Allergy Medicine',
        'Urology Medical Transcription'
      ]
    },
    {
      category: 'Surgical & Perioperative Specialties',
      items: [
        'General Surgery',
        'Surgical Transcription',
        'Anesthesiology',
        'Neurosurgery',
        'Thoracic and Cardiovascular Surgery',
        'Plastic Surgery',
        'Otolaryngology (ENT)',
        'Ophthalmology Medical Transcription',
        'Oral and Maxillofacial Surgery'
      ]
    },
    {
      category: 'Oncology, Diagnostics & Lab Sciences',
      items: [
        'Oncology Medical Transcription',
        'Radiation Oncology',
        'Radiology Medical Transcription',
        'Nuclear Medicine',
        'Pathology',
        'Microbiology',
        'Dermatology Medical Transcription'
      ]
    },
    {
      category: 'Musculoskeletal, Rehab & Dental',
      items: [
        'Orthopedics Transcription',
        'Physical Medicine and Rehabilitation',
        'Rehabilitation Medicine',
        'Physical Therapy',
        'Occupational Therapy',
        'Occupational Medicine',
        'Sports Medicine',
        'Chiropractic Medical Transcription',
        'Podiatry Medical Transcription',
        'Dentistry Medical Transcription',
        'Orthodontics',
        'Periodontics',
        'Prosthodontics'
      ]
    },
    {
      category: 'Behavioral, Women’s Health & Medico-Legal',
      items: [
        'Behavioral Medicine',
        'Psychology Medical Transcription',
        'Psychiatry Medical Transcription',
        'Obstetrics',
        'Obstetrics and Gynaecology Medical Transcription',
        'Pain Management',
        'Osteopathic Medicine',
        'Independent Medical Examination (IME) Transcription',
        'Legal and Medical Consultation Transcription',
        'Medical Review Transcription'
      ]
    }
  ]

  const normalizedQuery = specialtyQuery.trim().toLowerCase()
  const filteredCategories = specialtyCategories
    .map(group => ({
      ...group,
      items: normalizedQuery
        ? group.items.filter(item => item.toLowerCase().includes(normalizedQuery))
        : group.items
    }))
    .filter(group => group.items.length > 0)

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }} />
      <Navigation />
      <main>
        {/* Hero Section */}
        <section className="relative pt-36 pb-20 overflow-hidden bg-gradient-to-b from-blue-50 to-white">
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-gradient-to-b from-blue-100 to-white" />
            <div className="absolute top-20 right-0 w-96 h-96 bg-gradient-to-br from-blue-200 to-cyan-100 opacity-30 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-cyan-200 to-blue-100 opacity-30 rounded-full blur-3xl" />
          </div>

          <div className="container relative z-10">
            <motion.div
              className="max-w-4xl mx-auto text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.div
                className="inline-flex items-center px-6 py-3 bg-white/80 backdrop-blur-sm text-blue-700 rounded-full text-sm font-semibold mb-6 shadow-lg"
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
                <span className="text-gray-900">Services</span>
              </h1>

              <p className="text-xl text-gray-700 leading-relaxed mb-0 max-w-3xl mx-auto">
                Accurate voice-to-text conversion of medical dictations with 99.8% accuracy rate and quick turnaround times.
                Our expert transcriptionists ensure your clinical documentation is precise, compliant, and delivered on time.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Overview & Documentation Scope Section */}
        <section className="py-16 bg-white border-b border-gray-100">
          <div className="container">
            <div className="grid lg:grid-cols-12 gap-10 items-start">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="lg:col-span-7 space-y-5"
              >
                <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-sm font-semibold">
                  20+ Years of HIPAA-Compliant Expertise
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
                  Medical Transcription Services –{' '}
                  <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                    Seyyone
                  </span>
                </h2>
                <p className="text-lg text-gray-600 leading-relaxed">
                  Seyyone provides professional, secure, and HIPAA-compliant medical transcription services designed to help healthcare organizations streamline their clinical documentation processes. With over 20 years of experience in the medical transcription industry, we deliver accurate, reliable, and timely transcription solutions tailored to the diverse documentation needs of healthcare professionals.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  At Seyyone, we understand that accuracy, confidentiality, and turnaround time are critical in medical documentation. Our experienced transcriptionists possess extensive knowledge of medical terminology, clinical language, and specialty-specific requirements—transforming physician dictations, audio recordings, and medical files into well-structured clinical documents under strict quality and data-security standards.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  Our streamlined workflows help healthcare providers reduce documentation workloads, improve operational efficiency, and optimize administrative costs so your clinicians can simplify documentation and dedicate more time to patient care.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.15, duration: 0.6 }}
                className="lg:col-span-5 space-y-6"
              >
                <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-7 border border-blue-100 shadow-sm">
                  <div className="flex items-center space-x-3 mb-5">
                    <div className="w-11 h-11 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-xl flex items-center justify-center shadow">
                      <ClipboardList className="text-white" size={22} />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">Documents We Transcribe</h3>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {documentTypes.map(doc => (
                      <div key={doc} className="flex items-start space-x-2.5 bg-white/80 rounded-xl px-3.5 py-2.5 border border-blue-100/80">
                        <CheckCircle className="text-blue-600 flex-shrink-0 mt-0.5" size={16} />
                        <span className="text-sm font-medium text-gray-700">{doc}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-7 border border-gray-200 shadow-sm">
                  <div className="flex items-center space-x-3 mb-5">
                    <div className="w-11 h-11 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-xl flex items-center justify-center shadow">
                      <Building2 className="text-white" size={22} />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">Built for Every Care Setting</h3>
                  </div>
                  <div className="space-y-2.5">
                    {clientTypes.map(client => (
                      <div key={client} className="flex items-center space-x-3 text-gray-700">
                        <span className="w-2 h-2 rounded-full bg-gradient-to-r from-blue-600 to-cyan-600 flex-shrink-0" />
                        <span className="text-sm font-medium">{client}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="pt-16 pb-20 bg-white">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center max-w-3xl mx-auto mb-16"
            >
              <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
                Why Choose Our
                <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent"> Transcription Services</span>
              </h2>
              <p className="text-xl text-gray-600">
                Industry-leading medical transcription services designed to enhance your practice efficiency and accuracy.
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
                    className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-300"
                  >
                    <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                      <IconComponent className="text-white" size={28} />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
          <div className="container">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
                  Benefits That Drive
                  <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent"> Results</span>
                </h2>
                <p className="text-xl text-gray-600 mb-8">
                  Transform your clinical documentation workflow with our comprehensive medical transcription services.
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
                      <CheckCircle className="text-blue-600 flex-shrink-0 mt-0.5" size={20} />
                      <span className="text-gray-700">{benefit}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="bg-white rounded-2xl p-8 shadow-2xl"
              >
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-xl flex items-center justify-center">
                    <TrendingUp className="text-white" size={24} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">Key Metrics</h3>
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center p-4 bg-blue-50 rounded-xl">
                    <div className="text-3xl font-bold text-blue-600 mb-2">99.8%</div>
                    <div className="text-sm text-gray-600">Accuracy Rate</div>
                  </div>
                  <div className="text-center p-4 bg-cyan-50 rounded-xl">
                    <div className="text-3xl font-bold text-cyan-600 mb-2">24/7</div>
                    <div className="text-sm text-gray-600">Availability</div>
                  </div>
                  <div className="text-center p-4 bg-blue-50 rounded-xl">
                    <div className="text-3xl font-bold text-blue-600 mb-2">&lt;24hrs</div>
                    <div className="text-sm text-gray-600">Turnaround</div>
                  </div>
                  <div className="text-center p-4 bg-cyan-50 rounded-xl">
                    <div className="text-3xl font-bold text-cyan-600 mb-2">50+</div>
                    <div className="text-sm text-gray-600">Specialties</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Why Choose Seyyone Section */}
        <section className="py-20 bg-white border-b border-gray-100">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center max-w-3xl mx-auto mb-14"
            >
              <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-5">
                Why Choose Seyyone for{' '}
                <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                  Medical Transcription?
                </span>
              </h2>
              <p className="text-lg text-gray-600">
                Quality-driven, cost-effective transcription delivery built on clinical accuracy, strict confidentiality, and responsive support.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {seyyonePillars.map((pillar, index) => {
                const IconComponent = pillar.icon
                const isLastCentered = index === seyyonePillars.length - 1
                return (
                  <motion.div
                    key={pillar.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.06, duration: 0.5 }}
                    className={`bg-gray-50 hover:bg-white rounded-2xl p-7 border border-gray-200 hover:border-blue-200 hover:shadow-lg transition-all duration-300 ${
                      isLastCentered ? 'md:col-span-2 lg:col-span-3 lg:max-w-md lg:mx-auto w-full' : ''
                    }`}
                  >
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 flex items-center justify-center flex-shrink-0 shadow">
                        <IconComponent className="text-white" size={22} />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-gray-900 mb-2">{pillar.title}</h3>
                        <p className="text-gray-600 text-sm leading-relaxed">{pillar.description}</p>
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Specialties Section */}
        <section className="py-20 bg-white">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center max-w-3xl mx-auto mb-10"
            >
              <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
                Medical Specialties
                <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent"> We Serve</span>
              </h2>
              <p className="text-xl text-gray-600">
                Expert transcription services across all major medical specialties. Seyyone offers specialized medical transcription across a wide range of healthcare disciplines, including:
              </p>
            </motion.div>

            {/* Quick Specialty Filter */}
            <div className="max-w-md mx-auto mb-12">
              <div className="relative">
                <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  value={specialtyQuery}
                  onChange={e => setSpecialtyQuery(e.target.value)}
                  placeholder="Filter 60+ medical specialties..."
                  aria-label="Filter medical specialties"
                  className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100 text-sm text-gray-800 transition-all"
                />
              </div>
            </div>

            {filteredCategories.length === 0 ? (
              <p className="text-center text-gray-500 py-8">
                No specialties matched &ldquo;{specialtyQuery}&rdquo;. Clear the search box to view all 60 specialties.
              </p>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
                {filteredCategories.map((group, groupIndex) => (
                  <motion.div
                    key={group.category}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: groupIndex * 0.06, duration: 0.5 }}
                    className="bg-gradient-to-br from-blue-50/70 to-cyan-50/60 rounded-2xl p-6 border border-blue-100 shadow-sm hover:shadow-md transition-all duration-300"
                  >
                    <div className="flex items-center justify-between mb-4 pb-3 border-b border-blue-100">
                      <h3 className="text-lg font-bold text-gray-900">{group.category}</h3>
                      <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-white text-blue-700 border border-blue-200">
                        {group.items.length}
                      </span>
                    </div>
                    <ul className="space-y-2.5">
                      {group.items.map(specialty => (
                        <li key={specialty} className="flex items-start space-x-2.5 text-sm text-gray-700">
                          <CheckCircle className="text-blue-600 flex-shrink-0 mt-0.5" size={15} />
                          <span className="font-medium leading-snug">{specialty}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 bg-gray-50 border-t border-gray-100">
          <div className="container">
            <div className="max-w-3xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
                  Frequently Asked <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">Questions</span>
                </h2>
              </div>
              <div className="space-y-4">
                {faqItems.map((item, index) => (
                  <div key={index} className="bg-white rounded-2xl border border-gray-200 overflow-hidden transition-all duration-300 hover:border-blue-300 hover:shadow-md">
                    <button
                      onClick={() => setOpenFaq(openFaq === index ? null : index)}
                      className="w-full px-8 py-6 flex items-center justify-between text-left"
                    >
                      <span className="text-lg font-bold text-gray-900 pr-4">{item.question}</span>
                      <motion.div animate={{ rotate: openFaq === index ? 180 : 0 }} transition={{ duration: 0.3 }} className="flex-shrink-0">
                        <ChevronDown className={`text-blue-600 transition-colors ${openFaq === index ? 'text-blue-700' : ''}`} size={24} />
                      </motion.div>
                    </button>
                    <AnimatePresence>
                      {openFaq === index && (
                        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: 'easeInOut' }}>
                          <div className="px-8 pb-8 text-gray-600 leading-relaxed border-t border-gray-100 pt-6">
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
              <p className="text-xl mb-8 text-blue-50">
                Reduce your documentation burden and streamline your healthcare operations. Join 60+ healthcare providers who trust Seyyone with their critical medical transcription needs—HIPAA-compliant, accurate, and cost-effective so you can dedicate more time to patient care.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="bg-white text-blue-600 px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 transition-colors shadow-lg inline-flex items-center justify-center space-x-2"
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
