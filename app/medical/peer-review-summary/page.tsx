'use client'

import Navigation from '@/components/Navigation'

import Footer from '@/components/Footer'
import { motion, AnimatePresence } from 'framer-motion'
import { Stethoscope, CheckCircle, FileCheck, Shield, Award, ArrowRight, BookOpen, AlertCircle, TrendingUp, ChevronDown } from 'lucide-react'
import Link from 'next/link'

import { useState } from 'react'
import MedicalContactModal from '@/components/medical/MedicalContactModal'

export default function PeerReviewSummaryPage() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [openFaq, setOpenFaq] = useState<number | null>(null)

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

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }} />
      <Navigation />
      <main>
        {/* Hero Section */}
        <section className="relative pt-36 pb-20 overflow-hidden bg-gradient-to-b from-teal-50 to-white dark:to-gray-900">
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-gradient-to-b from-teal-100 to-white dark:to-gray-900" />
            <div className="absolute top-20 right-0 w-96 h-96 bg-gradient-to-br from-teal-200 to-emerald-100 opacity-30 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-emerald-200 to-teal-100 opacity-30 rounded-full blur-3xl" />
          </div>

          <div className="container relative z-10">
            <motion.div
              className="max-w-4xl mx-auto text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.div
                className="inline-flex items-center px-6 py-3 bg-white dark:bg-gray-900/80 backdrop-blur-sm text-teal-700 rounded-full text-sm font-semibold mb-6 shadow-lg"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring' }}
              >
                <Stethoscope size={18} className="mr-2" />
                Quality Assurance & Compliance
              </motion.div>

              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                <span className="bg-gradient-to-r from-teal-600 to-emerald-600 bg-clip-text text-transparent">
                  Peer Review
                </span>
                <br />
                <span className="text-gray-900 dark:text-gray-100">Summary Services</span>
              </h1>

              <p className="text-xl text-gray-700 dark:text-gray-300 leading-relaxed mb-0 max-w-3xl mx-auto">
                Expert peer review documentation and analysis for quality assurance and compliance.
                Our board-certified physicians provide objective clinical evaluations to support quality improvement initiatives.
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
                Comprehensive Peer Review
                <span className="bg-gradient-to-r from-teal-600 to-emerald-600 bg-clip-text text-transparent"> Services</span>
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-400">
                Expert clinical evaluation and documentation supporting healthcare quality and compliance.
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
                    className="bg-gradient-to-br from-teal-50 to-emerald-50 rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-300"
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
        <section className="py-20 bg-gradient-to-br from-gray-50 dark:from-gray-950 to-teal-50">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center max-w-3xl mx-auto mb-12"
            >
              <h2 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-6">
                Types of
                <span className="bg-gradient-to-r from-teal-600 to-emerald-600 bg-clip-text text-transparent"> Peer Reviews</span>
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
                className="bg-gradient-to-br from-teal-50 to-emerald-50 rounded-2xl p-8 shadow-2xl"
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
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Applications */}
        <section className="py-20 bg-gradient-to-br from-gray-50 dark:from-gray-950 to-teal-50">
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
                  className="flex items-center space-x-3 p-4 bg-white dark:bg-gray-900 rounded-xl border border-teal-200 hover:shadow-md transition-all duration-300"
                >
                  <span className="text-gray-700 dark:text-gray-300 font-medium">{application}</span>
                </motion.div>
              ))}
            </div>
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
                      onClick={() => setOpenFaq(openFaq === index ? null : index)}
                      className="w-full px-8 py-6 flex items-center justify-between text-left"
                    >
                      <span className="text-lg font-bold text-gray-900 dark:text-gray-100">{item.question}</span>
                      <motion.div animate={{ rotate: openFaq === index ? 180 : 0 }} transition={{ duration: 0.3 }}>
                        <ChevronDown className={`text-teal-600 transition-colors ${openFaq === index ? 'text-teal-700' : ''}`} size={24} />
                      </motion.div>
                    </button>
                    <AnimatePresence>
                      {openFaq === index && (
                        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: 'easeInOut' }}>
                          <div className="px-8 pb-8 text-gray-600 dark:text-gray-400 leading-relaxed border-t border-gray-100 dark:border-gray-800 pt-6">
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
              <p className="text-xl   mb-8">
                Partner with Seyyone for expert peer review services that support clinical excellence and regulatory compliance.
                Request a consultation today.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="bg-white dark:bg-gray-900 text-teal-600 px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 transition-colors shadow-lg inline-flex items-center justify-center space-x-2"
                >
                  <span>Request Consultation</span>
                  <ArrowRight size={20} />
                </button>
                <Link
                  href="/medical"
                  className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold hover:bg-white dark:bg-gray-900 hover:text-teal-600 transition-colors inline-flex items-center justify-center space-x-2"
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
