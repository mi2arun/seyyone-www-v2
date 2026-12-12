'use client'

import Navigation from '@/components/Navigation'

import Footer from '@/components/Footer'
import { motion, AnimatePresence } from 'framer-motion'
import { BarChart3, CheckCircle, PieChart, TrendingUp, Database, ArrowRight, Eye, Layers, Target, Award , ChevronDown} from 'lucide-react'
import Link from 'next/link'

import { useState } from 'react'
import TechnologyContactModal from '@/components/technology/TechnologyContactModal'

export default function AnalyticsReportingPage() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqItems = [
    {
      question: "What BI tools do you work with?",
      answer: "We have deep expertise in PowerBI, Tableau, Looker, and custom dashboard development using React and D3.js."
    },
    {
      question: "Can you handle real-time data streaming?",
      answer: "Absolutely. We build robust data pipelines using tools like Apache Kafka and AWS Kinesis to provide real-time analytics and reporting."
    },
    {
      question: "How do you ensure data accuracy in reports?",
      answer: "Our data engineering process includes automated data validation, anomaly detection, and rigorous ETL testing before data ever reaches your dashboards."
    },
    {
      question: "Can you consolidate data from multiple different EHR and billing systems?",
      answer: "Yes. We build unified data warehouses that aggregate data from disparate EHR, billing, and pharmacy databases, offering your leadership a single, complete source of truth."
    },
    {
      question: "Do you offer custom dashboard design for clinical performance?",
      answer: "Yes, we design custom interactive dashboards using Tableau, Power BI, and web frameworks, highlighting key metrics like patient wait times, readmission rates, and billing performance."
    },
    {
      question: "Is your data analytics platform HIPAA compliant?",
      answer: "Absolutely. All data warehousing, ETL processes, and reporting dashboards are configured with encrypted databases, role-based access controls, and activity logs to ensure complete compliance."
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
      icon: PieChart,
      title: 'Data Visualization',
      description: 'Interactive charts, graphs, and dashboards that transform complex data into actionable insights.'
    },
    {
      icon: Eye,
      title: 'Real-time Dashboards',
      description: 'Live dashboards with auto-refresh capabilities for up-to-the-minute business intelligence.'
    },
    {
      icon: Database,
      title: 'ETL Processes',
      description: 'Extract, Transform, Load pipelines to consolidate data from multiple sources seamlessly.'
    },
    {
      icon: Target,
      title: 'Custom Reports',
      description: 'Tailored reports designed to meet your specific business requirements and KPIs.'
    },
    {
      icon: TrendingUp,
      title: 'Predictive Analytics',
      description: 'Advanced analytics and forecasting to anticipate trends and make proactive decisions.'
    },
    {
      icon: Layers,
      title: 'Data Integration',
      description: 'Connect and consolidate data from databases, APIs, files, and cloud services.'
    }
  ]

  const solutions = [
    {
      title: 'Business Intelligence Dashboards',
      description: 'Interactive dashboards providing real-time visibility into key business metrics and KPIs.',
      icon: Eye,
      items: ['Executive Dashboards', 'Operational Metrics', 'Sales Analytics', 'Financial Reporting']
    },
    {
      title: 'Custom Report Development',
      description: 'Bespoke reporting solutions tailored to your organization\'s unique requirements.',
      icon: BarChart3,
      items: ['Scheduled Reports', 'Ad-hoc Reporting', 'Multi-format Export', 'Automated Distribution']
    },
    {
      title: 'Data Warehousing',
      description: 'Centralized data repositories optimized for analytics and reporting.',
      icon: Database,
      items: ['Data Modeling', 'ETL Pipelines', 'Data Quality', 'Historical Analysis']
    },
    {
      title: 'Advanced Analytics',
      description: 'Statistical analysis, predictive modeling, and machine learning for deeper insights.',
      icon: TrendingUp,
      items: ['Trend Analysis', 'Forecasting', 'Pattern Detection', 'What-If Analysis']
    }
  ]

  const capabilities = [
    'Interactive Visualizations',
    'Drill-down & Drill-through',
    'Real-time Data Processing',
    'Multi-source Integration',
    'Scheduled Report Generation',
    'Mobile-responsive Dashboards',
    'Role-based Access Control',
    'Export to PDF/Excel/CSV',
    'Alerts & Notifications',
    'Self-service Analytics',
    'Data Governance',
    'Performance Optimization'
  ]

  const benefits = [
    'Make data-driven decisions faster',
    'Identify trends and opportunities early',
    'Reduce manual reporting effort by 80%',
    'Improve data accuracy and consistency',
    'Enable self-service analytics for teams',
    'Gain 360-degree business visibility',
    'Accelerate report generation from days to minutes',
    'Uncover hidden insights in your data'
  ]

  const technologies = [
    'Power BI',
    'Tableau',
    'QlikView',
    'Apache Superset',
    'Metabase',
    'Google Data Studio',
    'PostgreSQL',
    'MongoDB',
    'Apache Spark',
    'Apache Airflow',
    'Python & R',
    'Elasticsearch'
  ]

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }} />
      <Navigation />
      <main className="overflow-x-hidden">
        {/* Hero */}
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
                <BarChart3 size={18} className="mr-2" />
                Business Intelligence &amp; Data Warehousing
              </motion.div>

              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  Analytics & Reporting
                </span>
                <br />
                <span className="text-gray-900 dark:text-gray-100">Solutions</span>
              </h1>

              <p className="text-xl text-gray-700 dark:text-gray-300 leading-relaxed mb-0 max-w-3xl mx-auto">
                Data-driven insights through advanced analytics and comprehensive reporting platforms.
                Transform raw data into actionable intelligence with powerful visualizations and real-time dashboards.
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
                Interactive BI Dashboards
                <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent"> &amp; ETL Pipelines</span>
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-400">
                Comprehensive analytics and reporting capabilities for data-driven decision making.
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

        {/* Solutions */}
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
                Analytics
                <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent"> Solutions</span>
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-400">
                End-to-end analytics and reporting services from data integration to insights delivery.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
              {solutions.map((solution, index) => {
                const IconComponent = solution.icon
                return (
                  <motion.div
                    key={solution.title}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1, duration: 0.6 }}
                    className="bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300"
                  >
                    <div className="flex items-start space-x-4 mb-6">
                      <div className="w-14 h-14 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center flex-shrink-0">
                        <IconComponent className="text-white" size={28} />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-3">{solution.title}</h3>
                        <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">{solution.description}</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      {solution.items.map((item, idx) => (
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
                  Analytics
                  <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent"> Capabilities</span>
                </h2>
                <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
                  Comprehensive features for modern analytics and reporting needs.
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
                <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-8 shadow-2xl dark:from-gray-900 dark:to-gray-900 dark:border dark:border-gray-700">
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="w-12 h-12 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center">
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

        {/* Technologies */}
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
                Analytics
                <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent"> Technologies</span>
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-400">
                Industry-leading analytics and BI platforms.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {technologies.map((tech, index) => (
                <motion.div
                  key={tech}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05, duration: 0.4 }}
                  className="flex items-center space-x-3 p-4 bg-white dark:bg-gray-900 rounded-xl border border-indigo-200 hover:shadow-md transition-all duration-300 dark:border-indigo-800/60"
                >
                  <span className="text-gray-700 dark:text-gray-300 font-medium">{tech}</span>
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
                  Frequently Asked <span className="bg-gradient-to-r from-emerald-600 to-emerald-600 bg-clip-text text-transparent">Questions</span>
                </h2>
              </div>
              <div className="space-y-4">
                {faqItems.map((item, index) => (
                  <div key={index} className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-700 overflow-hidden transition-all duration-300 hover:border-emerald-300 hover:shadow-md">
                    <button
                      onClick={() => setOpenFaq(openFaq === index ? null : index)}
                      className="w-full px-8 py-6 flex items-center justify-between text-left"
                    >
                      <span className="text-lg font-bold text-gray-900 dark:text-gray-100">{item.question}</span>
                      <motion.div animate={{ rotate: openFaq === index ? 180 : 0 }} transition={{ duration: 0.3 }}>
                        <ChevronDown className={`text-emerald-600 transition-colors ${openFaq === index ? 'text-emerald-700 dark:text-emerald-300' : ''}`} size={24} />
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
                Ready to Unlock Your Data&apos;s Potential?
              </h2>
              <p className="text-xl mb-8">
                Transform your data into actionable insights with powerful analytics and reporting solutions.
                Get a free analytics consultation today.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="bg-white dark:bg-gray-900 text-indigo-600 px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 transition-colors shadow-lg inline-flex items-center justify-center space-x-2 dark:text-indigo-400"
                >
                  <span>Request Consultation</span>
                  <ArrowRight size={20} />
                </button>
                <Link
                  href="/technology"
                  className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold hover:bg-white hover:text-indigo-600 transition-colors inline-flex items-center justify-center space-x-2"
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
        initialService="Analytics & Reporting"
      />
      <Footer />
    </>
  )
}
