'use client'

import { motion } from 'framer-motion'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import { Mail, Phone, MapPin, Clock, Send, Globe, Shield, Award, Users, ArrowRight, Star } from 'lucide-react'
import { useState } from 'react'
import { FORMSPREE_CONFIG } from '@/lib/constants'
import { CheckCircle2, AlertCircle } from 'lucide-react'

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
  }
}

export default function ContactPage() {
  const [selectedService, setSelectedService] = useState('')
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    organization: '',
    service: '',
    message: ''
  })
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  const contactInfo: {
    icon: any;
    title: string;
    details: string;
    description: string;
    href: string;
    color: string;
    customRender?: () => React.ReactNode;
  }[] = [
    {
      icon: Phone,
      title: 'Phone',
      details: '',
      description: 'Available 24/7 for immediate assistance',
      href: '#',
      color: 'blue',
      customRender: () => (
        <div className="flex flex-col space-y-1">
          <div>
            <span className="text-gray-500 dark:text-gray-400 text-sm font-normal">US: </span>
            <a href="tel:+12144326657" className="hover:text-blue-700 transition-colors font-semibold text-blue-600">
              +1 (214) 432-6657
            </a>
          </div>
          <div>
            <span className="text-gray-500 dark:text-gray-400 text-sm font-normal">India: </span>
            <a href="tel:+914222310240" className="hover:text-blue-700 transition-colors font-semibold text-blue-600">
              +91 (422) 2310240
            </a>
          </div>
        </div>
      )
    },
    {
      icon: Mail,
      title: 'Email',
      details: 'business@seyyone.com',
      description: 'Send us your detailed requirements',
      href: 'mailto:business@seyyone.com',
      color: 'green'
    },
    {
      icon: MapPin,
      title: 'Address',
      details: '73, Anna Nagar, Ramanathapuram',
      description: 'Coimbatore-641045, TN, India',
      href: 'https://maps.google.com/?q=73+Anna+Nagar+Ramanathapuram+Coimbatore',
      color: 'purple'
    },
    {
      icon: Clock,
      title: 'Business Hours',
      details: '24/7 Support Available',
      description: 'We work across global time zones',
      href: '#',
      color: 'orange'
    }
  ]


  const regions = [
    { flag: '🇺🇸', country: 'USA' },
    { flag: '🇬🇧', country: 'UK' },
    { flag: '🇨🇦', country: 'Canada' },
    { flag: '🇦🇺', country: 'Australia' },
    { flag: '🇮🇪', country: 'Ireland' },
    { flag: '🇮🇱', country: 'Israel' },
    { flag: '🇩🇪', country: 'Germany' }
  ]

  const testimonials = [
    {
      name: 'Plastic Surgeon',
      title: 'West Coast Practice',
      organization: 'USA',
      quote: "Thx for all of your help. You're a good teammate. I know that it has saved my practice and enjoyment of medicine.",
      rating: 5
    },
    {
      name: 'Office Manager',
      title: 'Plastic Surgeon office',
      organization: 'Oregon, USA',
      quote: "We are very pleased with you and your team and thank you for making it an easy transition.",
      rating: 5
    }
  ]

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('submitting')

    const data = new FormData()
    Object.entries(formData).forEach(([key, value]) => {
      data.append(key, value)
    })

    // Determine specific request type based on service
    let requestType = 'General Client Request'
    if (formData.service && formData.service !== 'Select a service') {
      requestType = `Client Request: ${formData.service}`
    }

    // Add metadata
    data.append('Submission Type', requestType)
    data.append('Source', 'Main Contact Page')
    data.append('subject', formData.service ? `Client Request: ${formData.service}` : 'New Client Request')

    try {
      const response = await fetch(`https://formspree.io/f/${FORMSPREE_CONFIG.ENDPOINTS.CONTACT}`, {
        method: 'POST',
        body: data,
        headers: {
          'Accept': 'application/json'
        }
      })

      if (response.ok) {
        if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
          window.gtag('event', 'conversion', {
            send_to: 'AW-978017709/rGmrCJLNh8gdEK27rdID',
            value: 1.0,
            currency: 'INR'
          })
        }
        setStatus('success')
        setFormData({
          firstName: '',
          lastName: '',
          email: '',
          phone: '',
          organization: '',
          service: '',
          message: ''
        })
        setTimeout(() => setStatus('idle'), 5000)
      } else {
        const responseData = await response.json()
        setErrorMessage(responseData.errors?.[0]?.message || 'Something went wrong. Please try again.')
        setStatus('error')
      }
    } catch (error) {
      setErrorMessage('Network error. Please check your connection.')
      setStatus('error')
    }
  }

  return (
    <>
      <Navigation />
      <main>
        {/* Enhanced Hero Section */}
        <section className="relative overflow-hidden pt-32 pb-0 bg-gradient-to-br from-blue-50 via-white dark:via-gray-900 to-purple-50">


          <div className="container relative z-10">
            <div className="max-w-5xl mx-auto text-center">
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.8 }}
                className="text-5xl md:text-7xl font-bold mb-2"
              >
                <span className="text-gray-900 dark:text-gray-100">Let&rsquo;s Transform</span>
                <br />
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Your Business Together
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="text-xl text-gray-600 dark:text-gray-400 leading-relaxed mb-0 max-w-4xl mx-auto"
              >
                Ready to streamline your healthcare operations or accelerate your digital transformation?
                Our expert team of 150+ professionals is here to deliver exceptional results.
              </motion.p>

            </div>
          </div>
        </section>


        {/* Enhanced Contact Form & Info */}
        <section id="contact-form" className="pt-2 pb-20 bg-white dark:bg-gray-900">
          <div className="container">
            <div className="grid lg:grid-cols-2 gap-16">
              {/* Enhanced Contact Form */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div className="bg-gradient-to-br from-blue-50 via-white dark:via-gray-900 to-purple-50 rounded-2xl p-8 shadow-xl">
                  <div className="flex items-center space-x-3 mb-8">
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center">
                      <Send className="text-white" size={24} />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                      Send Us a Message
                    </h3>
                  </div>

                  {status === 'success' ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="py-12 text-center"
                    >
                      <div className="w-20 h-20 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                        <CheckCircle2 size={40} />
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">Message Sent!</h3>
                      <p className="text-gray-600 dark:text-gray-400">Thank you for your interest. We&apos;ll be in touch soon.</p>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                            First Name *
                          </label>
                          <input
                            type="text"
                            name="firstName"
                            value={formData.firstName}
                            onChange={handleInputChange}
                            className="w-full px-4 py-3 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500"
                            placeholder="John"
                            required
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                            Last Name *
                          </label>
                          <input
                            type="text"
                            name="lastName"
                            value={formData.lastName}
                            onChange={handleInputChange}
                            className="w-full px-4 py-3 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500"
                            placeholder="Doe"
                            required
                          />
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                            Email Address *
                          </label>
                          <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            className="w-full px-4 py-3 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500"
                            placeholder="john.doe@company.com"
                            required
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                            Phone Number
                          </label>
                          <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleInputChange}
                            className="w-full px-4 py-3 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500"
                            placeholder="+1 (555) 123-4567"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                          Organization
                        </label>
                        <input
                          type="text"
                          name="organization"
                          value={formData.organization}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500"
                          placeholder="Hospital, Clinic, or Company Name"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                          Services Interested In
                        </label>
                        <select
                          name="service"
                          value={selectedService || formData.service}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500"
                        >
                          <option value="">Select a service</option>
                          <optgroup label="Healthcare KPO">
                            <option value="Medical Transcription">Medical Transcription</option>
                            <option value="Medical Billing & Coding">Medical Billing & Coding</option>
                            <option value="Remote Medical Scribe">Remote Medical Scribe</option>
                            <option value="EHR/EMR Support">EHR/EMR Support</option>
                            <option value="Medical Record Summarization">Medical Record Summarization</option>
                          </optgroup>
                          <optgroup label="Technology Solutions">
                            <option value="Custom Software Development">Custom Software Development</option>
                            <option value="AI/ML Solutions">AI/ML Solutions</option>
                            <option value="Mobile App Development">Mobile App Development</option>
                            <option value="Cloud Solutions">Cloud Solutions</option>
                            <option value="Analytics & BI">Analytics & BI</option>
                          </optgroup>
                          <option value="Multiple Services">Multiple Services</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                          Message *
                        </label>
                        <textarea
                          name="message"
                          value={formData.message}
                          onChange={handleInputChange}
                          rows={5}
                          className="w-full px-4 py-3 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 resize-none bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500"
                          placeholder="Tell us about your requirements, timeline, and any specific questions you have..."
                          required
                        />
                      </div>

                      {status === 'error' && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          className="p-4 bg-red-50 dark:bg-red-900/30 text-red-600 rounded-xl flex items-start space-x-3 text-sm"
                        >
                          <AlertCircle className="shrink-0" size={18} />
                          <span>{errorMessage}</span>
                        </motion.div>
                      )}

                      <motion.button
                        disabled={status === 'submitting'}
                        type="submit"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 flex items-center justify-center space-x-3 disabled:opacity-50"
                      >
                        {status === 'submitting' ? (
                          <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                        ) : (
                          <>
                            <span>Send Message</span>
                            <Send size={20} />
                          </>
                        )}
                      </motion.button>

                      <p className="text-sm text-gray-500 dark:text-gray-400 text-center">
                        We&rsquo;ll respond within 24 hours • HIPAA Compliant • No spam, ever
                      </p>
                    </form>
                  )}
                </div>
              </motion.div>

              {/* Enhanced Contact Information */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="space-y-8"
              >
                {/* Contact Details */}
                <div className="space-y-6">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-8">Get in Touch</h3>
                  {contactInfo.map((info, index) => {
                    const IconComponent = info.icon
                    return (
                      <motion.div
                        key={info.title}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1, duration: 0.6 }}
                        className="group flex items-start space-x-4 p-6 bg-gray-50 dark:bg-gray-950 rounded-2xl hover:bg-white dark:bg-gray-900 hover:shadow-lg transition-all duration-300"
                      >
                        <div className={`w-14 h-14 bg-gradient-to-r from-${info.color}-500 to-${info.color}-600 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                          <IconComponent size={24} className="text-white" />
                        </div>
                        <div>
                          <h4 className="font-bold text-gray-900 dark:text-gray-100 mb-1 text-lg">
                            {info.title}
                          </h4>
                          {info.customRender ? info.customRender() : (
                            <p className={`text-${info.color}-600 font-semibold mb-2`}>
                              {info.href !== '#' ? (
                                <a href={info.href} className={`hover:text-${info.color}-700 transition-colors`}>
                                  {info.details}
                                </a>
                              ) : (
                                info.details
                              )}
                            </p>
                          )}
                          <p className="text-gray-600 dark:text-gray-400">
                            {info.description}
                          </p>
                        </div>
                      </motion.div>
                    )
                  })}
                </div>

                {/* Testimonials */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4, duration: 0.6 }}
                  className="bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl p-6"
                >
                  <h4 className="font-bold text-gray-900 dark:text-gray-100 mb-4 flex items-center">
                    <Star className="text-yellow-500 mr-2" size={20} />
                    What Our Clients Say
                  </h4>
                  {testimonials.map((testimonial, index) => (
                    <div key={index} className={`${index > 0 ? 'mt-6 pt-6 border-t border-gray-200 dark:border-gray-700' : ''}`}>
                      <p className="text-gray-700 dark:text-gray-300 italic mb-3">&ldquo;{testimonial.quote}&rdquo;</p>
                      <div>
                        <div className="font-semibold text-gray-900 dark:text-gray-100">{testimonial.name}</div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">{testimonial.title}, {testimonial.organization}</div>
                      </div>
                    </div>
                  ))}
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Global Presence */}
        <section className="py-20 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <div className="flex items-center justify-center space-x-3 mb-6">
                <Globe className="text-white" size={32} />
                <h2 className="text-3xl md:text-4xl font-bold text-white">
                  Global Presence
                </h2>
              </div>
              <p className="text-blue-100 text-xl max-w-3xl mx-auto">
                We serve clients across 7 countries with comprehensive Healthcare KPO
                and Software Development solutions tailored to local market needs.
              </p>
            </motion.div>

            <div className="flex flex-wrap justify-center gap-6 max-w-6xl mx-auto">
              {regions.map((region, index) => (
                <motion.div
                  key={region.country}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  className="bg-white dark:bg-gray-900/20 backdrop-blur-sm p-4 rounded-2xl hover:bg-white dark:bg-gray-900/30 transition-all duration-300 text-center w-32"
                >
                  <div className="text-3xl mb-3">{region.flag}</div>
                  <div className="font-bold text-white text-base">{region.country}</div>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="text-center mt-16"
            >
              <div className="bg-white dark:bg-gray-900/20 backdrop-blur-sm rounded-2xl p-8 max-w-4xl mx-auto">
                <h3 className="text-2xl font-bold text-white mb-4">
                  Ready to Get Started?
                </h3>
                <p className="text-blue-100 mb-6">
                  Join 150+ satisfied clients who trust Seyyone with their critical business operations.
                  Experience the difference that 25+ years of expertise can make.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a
                    href="tel:+914222310240"
                    className="bg-white dark:bg-gray-900 text-blue-600 px-8 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-colors inline-flex items-center justify-center space-x-2"
                  >
                    <Phone size={20} />
                    <span>Call Now</span>
                  </a>
                  <a
                    href="mailto:business@seyyone.com"
                    className="border-2 border-white text-white px-8 py-3 rounded-xl font-semibold hover:bg-white dark:bg-gray-900 hover:text-blue-600 transition-colors inline-flex items-center justify-center space-x-2"
                  >
                    <Mail size={20} />
                    <span>Send Email</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Trust Indicators */}
        <section className="py-16 bg-gray-50 dark:bg-gray-950">
          <div className="container">
            <div className="flex flex-wrap justify-center items-center gap-8">
              {[
                { icon: Shield, text: 'HIPAA Compliant', color: 'green' },
                { icon: Award, text: '25+ Years Experience', color: 'blue' },
                { icon: Users, text: '150+ Professionals', color: 'purple' },
                { icon: Globe, text: 'Global Presence', color: 'orange' }
              ].map((badge, index) => {
                const IconComponent = badge.icon
                return (
                  <motion.div
                    key={badge.text}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1, duration: 0.6 }}
                    className={`flex items-center space-x-3 bg-${badge.color}-50 px-6 py-4 rounded-full border border-${badge.color}-200`}
                  >
                    <IconComponent className={`text-${badge.color}-600`} size={24} />
                    <span className={`font-semibold text-${badge.color}-700`}>{badge.text}</span>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}