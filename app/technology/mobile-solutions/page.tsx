'use client'

import Navigation from '@/components/Navigation'

import Footer from '@/components/Footer'
import { motion, AnimatePresence } from 'framer-motion'
import { Smartphone, CheckCircle, Zap, Shield, Users, ArrowRight, Code, Globe, Award, Layers , ChevronDown} from 'lucide-react'
import Link from 'next/link'

import { useState } from 'react'
import TechnologyContactModal from '@/components/technology/TechnologyContactModal'

export default function MobileSolutionsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqItems = [
    {
      question: "Do you build native or cross-platform apps?",
      answer: "We offer both. We build native apps using Swift and Kotlin, and cross-platform apps using React Native and Flutter, depending on your project requirements and budget."
    },
    {
      question: "Do you handle the App Store submission process?",
      answer: "Yes, we manage the entire lifecycle from development and testing to Apple App Store and Google Play Store submission and approval."
    },
    {
      question: "How do you ensure mobile app security?",
      answer: "We implement secure local storage, robust API authentication (like OAuth 2.0), certificate pinning, and regular penetration testing."
    },
    {
      question: "Do your mobile apps integrate with wearable health devices?",
      answer: "Yes, we integrate mobile health apps with wearable devices and sensors via Apple HealthKit, Google Fit, and specialized APIs to track patient vitals, activity, and health indicators."
    },
    {
      question: "Can you build telemedicine features into a mobile app?",
      answer: "Yes, we integrate secure WebRTC video conferencing, messaging, and appointment scheduling features into custom mobile apps to enable comprehensive telemedicine solutions."
    },
    {
      question: "How do you handle offline functionality for mobile apps?",
      answer: "We implement local databases (like SQLite) and sync managers that store data locally when offline and synchronize automatically with the cloud server once internet connectivity is restored."
    }
  ];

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
  };

  const features = [
    {
      icon: Smartphone,
      title: 'iOS & Android',
      description: 'Native mobile applications for both iOS and Android platforms with optimal performance.'
    },
    {
      icon: Code,
      title: 'React Native',
      description: 'Cross-platform apps using React Native for faster development and shared codebase.'
    },
    {
      icon: Layers,
      title: 'Flutter Development',
      description: 'Beautiful, natively compiled mobile apps from a single codebase using Flutter.'
    },
    {
      icon: Globe,
      title: 'Progressive Web Apps',
      description: 'Modern web applications that work offline and provide app-like experiences.'
    },
    {
      icon: Zap,
      title: 'Performance Optimization',
      description: 'Optimized for speed, battery efficiency, and smooth user experiences.'
    },
    {
      icon: Shield,
      title: 'Security First',
      description: 'Robust security measures including encryption, secure storage, and API protection.'
    }
  ]

  const services = [
    {
      title: 'Native App Development',
      description: 'Platform-specific applications built with Swift/Objective-C for iOS and Kotlin/Java for Android.',
      icon: Smartphone,
      items: ['iOS Development', 'Android Development', 'Wearable Apps', 'Tablet Optimization']
    },
    {
      title: 'Cross-Platform Development',
      description: 'Build once, deploy everywhere with React Native or Flutter for cost-effective solutions.',
      icon: Code,
      items: ['React Native', 'Flutter', 'Code Sharing', 'Rapid Development']
    },
    {
      title: 'App Modernization',
      description: 'Update legacy mobile apps with modern features, design, and performance improvements.',
      icon: Zap,
      items: ['UI/UX Redesign', 'Performance Boost', 'Feature Updates', 'Platform Migration']
    },
    {
      title: 'App Maintenance & Support',
      description: 'Ongoing support, updates, and optimization to keep your app running smoothly.',
      icon: Users,
      items: ['Bug Fixes', 'OS Updates', 'Feature Enhancements', '24/7 Support']
    }
  ]

  const capabilities = [
    'Real-time Features & Push Notifications',
    'Offline Functionality',
    'Geolocation & Mapping',
    'Camera & Media Integration',
    'Payment Gateway Integration',
    'Social Media Integration',
    'Biometric Authentication',
    'Cloud Backend Integration',
    'Analytics & Crash Reporting',
    'In-App Purchases',
    'AR/VR Capabilities',
    'Bluetooth & IoT Connectivity'
  ]

  const benefits = [
    'Reach millions on iOS and Android',
    'Reduce development costs with cross-platform',
    'Launch apps faster with proven frameworks',
    'Provide excellent user experiences',
    'Ensure security and data protection',
    'Scale easily as user base grows',
    'Maintain competitive advantage',
    'Increase customer engagement'
  ]

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }} />
      <Navigation />
      <main className="overflow-x-hidden">
        {/* Hero */}
        <section className="relative pt-36 pb-20 overflow-hidden bg-gradient-to-b from-blue-50 to-white dark:from-gray-950 dark:to-gray-900">
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-gradient-to-b from-blue-100 to-white dark:from-gray-950 dark:to-gray-900" />
            <div className="absolute top-20 right-0 w-96 h-96 bg-gradient-to-br from-blue-200 to-cyan-100 opacity-30 rounded-full blur-3xl dark:opacity-10" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-cyan-200 to-blue-100 opacity-30 rounded-full blur-3xl dark:opacity-10" />
          </div>

          <div className="container relative z-10">
            <motion.div
              className="max-w-4xl mx-auto text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.div
                className="inline-flex items-center px-6 py-3 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm text-blue-700 rounded-full text-sm font-semibold mb-6 shadow-lg dark:text-blue-300"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring' }}
              >
                <Smartphone size={18} className="mr-2" />
                iOS, Android &amp; Enterprise Mobility
              </motion.div>

              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                  Mobile Solutions
                </span>
                <br />
                <span className="text-gray-900 dark:text-gray-100">& Development</span>
              </h1>

              <p className="text-xl text-gray-700 dark:text-gray-300 leading-relaxed mb-0 max-w-3xl mx-auto">
                Cross-platform mobile applications with native performance and exceptional user experiences.
                From iOS and Android to Progressive Web Apps, we build mobile solutions that users love.
              </p>


            </motion.div>
          </div>
        </section>

        {/* Features */}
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
                HIPAA-Ready Patient &amp; Workforce
                <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent"> Applications</span>
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-400">
                Expert mobile development services for iOS, Android, and cross-platform solutions.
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
                    <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{feature.description}</p>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-950 dark:to-gray-900">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center max-w-3xl mx-auto mb-12"
            >
              <h2 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-6">
                Mobile
                <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent"> Services</span>
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-400">
                Comprehensive mobile development services from concept to deployment.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
              {services.map((service, index) => {
                const IconComponent = service.icon
                return (
                  <motion.div
                    key={service.title}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1, duration: 0.6 }}
                    className="bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300"
                  >
                    <div className="flex items-start space-x-4 mb-6">
                      <div className="w-14 h-14 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-xl flex items-center justify-center flex-shrink-0">
                        <IconComponent className="text-white" size={28} />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-3">{service.title}</h3>
                        <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">{service.description}</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      {service.items.map((item, idx) => (
                        <div key={idx} className="flex items-center space-x-2">
                          <span className="text-sm text-gray-700 dark:text-gray-300">{item}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Capabilities & Benefits */}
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
                  Mobile App
                  <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent"> Capabilities</span>
                </h2>
                <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
                  Feature-rich mobile applications with modern capabilities.
                </p>
                <div className="grid md:grid-cols-2 gap-4">
                  {capabilities.map((capability, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.05, duration: 0.4 }}
                      className="flex items-start space-x-2"
                    >
                      <span className="text-gray-700 dark:text-gray-300 text-sm">{capability}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-8 shadow-2xl dark:from-gray-900 dark:to-gray-900 dark:border dark:border-gray-700">
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-xl flex items-center justify-center">
                      <Award className="text-white" size={24} />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Key Benefits</h3>
                  </div>
                  <div className="space-y-4">
                    {benefits.map((benefit, index) => (
                      <div key={index} className="flex items-start space-x-3 p-4 bg-white dark:bg-gray-900 rounded-lg">
                        <span className="text-gray-700 dark:text-gray-300">{benefit}</span>
                      </div>
                    ))}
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
                  Frequently Asked <span className="bg-gradient-to-r from-blue-600 to-blue-600 bg-clip-text text-transparent">Questions</span>
                </h2>
              </div>
              <div className="space-y-4">
                {faqItems.map((item, index) => (
                  <div key={index} className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-700 overflow-hidden transition-all duration-300 hover:border-blue-300 hover:shadow-md">
                    <button
                      onClick={() => setOpenFaq(openFaq === index ? null : index)}
                      className="w-full px-8 py-6 flex items-center justify-between text-left"
                    >
                      <span className="text-lg font-bold text-gray-900 dark:text-gray-100">{item.question}</span>
                      <motion.div animate={{ rotate: openFaq === index ? 180 : 0 }} transition={{ duration: 0.3 }}>
                        <ChevronDown className={`text-blue-600 transition-colors ${openFaq === index ? 'text-blue-700 dark:text-blue-300' : ''}`} size={24} />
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

        {/* CTA */}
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
                Ready to Build Your Mobile App?
              </h2>
              <p className="text-xl mb-8">
                Let&apos;s create a mobile experience that delights your users. Get a free mobile app consultation today.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="bg-white dark:bg-gray-900 text-blue-600 px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 transition-colors shadow-lg inline-flex items-center justify-center space-x-2 dark:text-blue-400"
                >
                  <span>Request Consultation</span>
                  <ArrowRight size={20} />
                </button>
                <Link
                  href="/technology"
                  className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold hover:bg-white hover:text-blue-600 transition-colors inline-flex items-center justify-center space-x-2"
                >
                  <span>View All Services</span>
                </Link>
              </div>
            </motion.div>
          </div>
        </section>


      </main>
      <TechnologyContactModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        initialService="Mobile Solutions"
      />
      <Footer />
    </>
  )
}
