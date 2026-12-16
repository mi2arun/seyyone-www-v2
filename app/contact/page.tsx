'use client'

import { motion, AnimatePresence } from 'framer-motion'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import { CountryFlag } from '@/components/CountryFlag'
import { Mail, Phone, MapPin, Clock, Send, Globe, Shield, Award, Users, ArrowRight, Star, Copy, Check, X } from 'lucide-react'
import { useState } from 'react'
import { FORMSPREE_CONFIG } from '@/lib/constants'
import { reportLeadConversion } from '@/lib/analytics'
import { buildBreadcrumbSchema } from '@/lib/schema'
import { CheckCircle2, AlertCircle } from 'lucide-react'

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
  const [isCallModalOpen, setIsCallModalOpen] = useState(false)
  const [copiedPhone, setCopiedPhone] = useState<string | null>(null)

  const handleCallNowClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const isTouchPhone = typeof window !== 'undefined' &&
      (window.matchMedia('(pointer: coarse)').matches || /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent))
    if (!isTouchPhone) {
      e.preventDefault()
      setIsCallModalOpen(true)
    }
  }

  const copyPhoneNumber = async (num: string) => {
    try {
      await navigator.clipboard.writeText(num)
      setCopiedPhone(num)
      setTimeout(() => setCopiedPhone(null), 2000)
    } catch {
      // Clipboard fallback ignored
    }
  }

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
            <a href="tel:+12144326657" className="hover:text-blue-700 dark:hover:text-blue-300 transition-colors font-semibold text-blue-600 dark:text-blue-400">
              +1 (214) 432-6657
            </a>
          </div>
          <div>
            <span className="text-gray-500 dark:text-gray-400 text-sm font-normal">India: </span>
            <a href="tel:+914222310240" className="hover:text-blue-700 dark:hover:text-blue-300 transition-colors font-semibold text-blue-600 dark:text-blue-400">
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
    { country: 'USA' },
    { country: 'UK' },
    { country: 'Canada' },
    { country: 'Australia' },
    { country: 'Ireland' },
    { country: 'Israel' },
    { country: 'Germany' }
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
        reportLeadConversion()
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildBreadcrumbSchema(
              [{ name: 'Contact Us', path: '/contact' }],
              'ContactPage',
              'Contact Seyyone'
            )
          ),
        }}
      />
      <Navigation />
      <main className="overflow-x-hidden">
        {/* Enhanced Hero Section */}
        <section className="relative overflow-hidden pt-32 pb-10 bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-950 dark:via-gray-950 dark:to-gray-900">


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
        <section id="contact-form" className="pt-8 pb-20 bg-white dark:bg-gray-900 overflow-x-hidden">
          <div className="container">
            <div className="grid lg:grid-cols-2 gap-16">
              {/* Enhanced Contact Form */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div className="bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-950 dark:border dark:border-gray-700 rounded-2xl p-8 shadow-xl">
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
                      <div className="w-20 h-20 bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-300 rounded-full flex items-center justify-center mx-auto mb-6">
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
                            className="w-full px-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-400"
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
                            className="w-full px-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-400"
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
                            className="w-full px-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-400"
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
                            className="w-full px-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-400"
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
                          className="w-full px-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-400"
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
                          className="w-full px-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-400"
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
                          className="w-full px-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 resize-none bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-400"
                          placeholder="Tell us about your requirements, timeline, and any specific questions you have..."
                          required
                        />
                      </div>

                      {status === 'error' && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          className="p-4 bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-300 rounded-xl flex items-start space-x-3 text-sm"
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
                    const infoStyleMap: Record<string, { iconBg: string; linkText: string }> = {
                      blue: {
                        iconBg: 'bg-gradient-to-r from-blue-500 to-blue-600',
                        linkText: 'text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300',
                      },
                      green: {
                        iconBg: 'bg-gradient-to-r from-green-500 to-green-600',
                        linkText: 'text-green-600 dark:text-green-400 hover:text-green-700 dark:hover:text-green-300',
                      },
                      purple: {
                        iconBg: 'bg-gradient-to-r from-purple-500 to-purple-600',
                        linkText: 'text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300',
                      },
                      orange: {
                        iconBg: 'bg-gradient-to-r from-orange-500 to-orange-600',
                        linkText: 'text-orange-600 dark:text-orange-400 hover:text-orange-700 dark:hover:text-orange-300',
                      },
                    }
                    const styleTokens = infoStyleMap[info.color] || infoStyleMap.blue
                    return (
                      <motion.div
                        key={info.title}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1, duration: 0.6 }}
                        className="group flex items-start space-x-4 p-6 bg-gray-50 dark:bg-gray-950 border border-transparent dark:border-gray-700 rounded-2xl hover:bg-white dark:hover:bg-gray-950/80 hover:shadow-lg transition-all duration-300"
                      >
                        <div className={`w-14 h-14 ${styleTokens.iconBg} rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                          <IconComponent size={24} className="text-white" />
                        </div>
                        <div>
                          <h4 className="font-bold text-gray-900 dark:text-gray-100 mb-1 text-lg">
                            {info.title}
                          </h4>
                          {info.customRender ? info.customRender() : (
                            <p className={`${styleTokens.linkText} font-semibold mb-2`}>
                              {info.href !== '#' ? (
                                <a href={info.href} className="transition-colors">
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
                  className="bg-gradient-to-r from-green-50 to-blue-50 border border-transparent dark:border-gray-700 rounded-2xl p-6 dark:from-gray-900 dark:to-gray-900"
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
                  className="bg-white/20 backdrop-blur-sm border border-white/15 p-4 rounded-2xl hover:bg-white/30 transition-all duration-300 text-center w-32 flex flex-col items-center"
                >
                  <div className="mb-3">
                    <CountryFlag country={region.country} className="w-10 h-7 rounded shadow-sm ring-1 ring-white/30" />
                  </div>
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
              <div className="bg-white/20 backdrop-blur-sm border border-white/15 rounded-2xl p-8 max-w-4xl mx-auto">
                <h3 className="text-2xl font-bold text-white mb-4">
                  Ready to Get Started?
                </h3>
                <p className="text-blue-100 mb-6">
                  Join 150+ satisfied clients who trust Seyyone with their critical business operations.
                  Experience the difference that 25+ years of expertise can make.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a
                    href="tel:+12144326657"
                    onClick={handleCallNowClick}
                    aria-label="Call Seyyone Now"
                    className="bg-white text-blue-600 px-8 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-colors inline-flex items-center justify-center space-x-2"
                  >
                    <Phone size={20} />
                    <span>Call Now</span>
                  </a>
                  <a
                    href="mailto:business@seyyone.com"
                    className="border-2 border-white text-white px-8 py-3 rounded-xl font-semibold hover:bg-white hover:text-blue-600 transition-colors inline-flex items-center justify-center space-x-2"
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
                {
                  icon: Shield,
                  text: 'HIPAA Compliant',
                  wrap: 'bg-green-50 dark:bg-green-900/30 border-green-200 dark:border-green-800/60',
                  iconCls: 'text-green-600 dark:text-green-400',
                  labelCls: 'text-green-700 dark:text-green-300',
                },
                {
                  icon: Award,
                  text: '25+ Years Experience',
                  wrap: 'bg-blue-50 dark:bg-blue-900/30 border-blue-200 dark:border-blue-800/60',
                  iconCls: 'text-blue-600 dark:text-blue-400',
                  labelCls: 'text-blue-700 dark:text-blue-300',
                },
                {
                  icon: Users,
                  text: '150+ Professionals',
                  wrap: 'bg-purple-50 dark:bg-purple-900/30 border-purple-200 dark:border-purple-800/60',
                  iconCls: 'text-purple-600 dark:text-purple-400',
                  labelCls: 'text-purple-700 dark:text-purple-300',
                },
                {
                  icon: Globe,
                  text: 'Global Presence',
                  wrap: 'bg-orange-50 dark:bg-orange-900/30 border-orange-200 dark:border-orange-800/60',
                  iconCls: 'text-orange-600 dark:text-orange-400',
                  labelCls: 'text-orange-700 dark:text-orange-300',
                },
              ].map((badge, index) => {
                const IconComponent = badge.icon
                return (
                  <motion.div
                    key={badge.text}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1, duration: 0.6 }}
                    className={`flex items-center space-x-3 ${badge.wrap} px-6 py-4 rounded-full border`}
                  >
                    <IconComponent className={badge.iconCls} size={24} />
                    <span className={`font-semibold ${badge.labelCls}`}>{badge.text}</span>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </section>
      </main>

      {/* Desktop & Multi-Office Call Now Modal */}
      <AnimatePresence>
        {isCallModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              className="relative w-full max-w-md bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-2xl p-6"
            >
              <button
                type="button"
                onClick={() => setIsCallModalOpen(false)}
                aria-label="Close call dialog"
                className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              >
                <X size={20} />
              </button>

              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center shrink-0">
                  <Phone className="text-white" size={22} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100">Call Seyyone Directly</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">24/7 Healthcare &amp; IT Support Lines</p>
                </div>
              </div>

              <div className="space-y-3 mb-5">
                <div className="p-4 rounded-xl bg-gray-50 dark:bg-gray-950 border border-gray-200 dark:border-gray-700 flex items-center justify-between gap-3">
                  <div className="flex items-center space-x-3">
                    <CountryFlag country="USA" className="w-6 h-4 rounded-[2px] shadow-sm ring-1 ring-black/10 shrink-0" />
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">US Office</div>
                      <a href="tel:+12144326657" className="text-base font-bold text-blue-600 dark:text-blue-400 hover:underline">
                        +1 (214) 432-6657
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button
                      type="button"
                      onClick={() => copyPhoneNumber('+1 (214) 432-6657')}
                      className="p-2 rounded-lg border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                      title="Copy US number"
                    >
                      {copiedPhone === '+1 (214) 432-6657' ? <Check size={16} className="text-green-500" /> : <Copy size={16} />}
                    </button>
                    <a
                      href="tel:+12144326657"
                      className="px-3 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors inline-flex items-center space-x-1"
                    >
                      <Phone size={14} />
                      <span>Call</span>
                    </a>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-gray-50 dark:bg-gray-950 border border-gray-200 dark:border-gray-700 flex items-center justify-between gap-3">
                  <div className="flex items-center space-x-3">
                    <Globe className="text-blue-600 dark:text-blue-400 shrink-0" size={20} />
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">India Delivery Center</div>
                      <a href="tel:+914222310240" className="text-base font-bold text-blue-600 dark:text-blue-400 hover:underline">
                        +91 (422) 2310240
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button
                      type="button"
                      onClick={() => copyPhoneNumber('+91 (422) 2310240')}
                      className="p-2 rounded-lg border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                      title="Copy India number"
                    >
                      {copiedPhone === '+91 (422) 2310240' ? <Check size={16} className="text-green-500" /> : <Copy size={16} />}
                    </button>
                    <a
                      href="tel:+914222310240"
                      className="px-3 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors inline-flex items-center space-x-1"
                    >
                      <Phone size={14} />
                      <span>Call</span>
                    </a>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-gray-200 dark:border-gray-700 flex items-center justify-between text-sm">
                <span className="text-gray-500 dark:text-gray-400">Prefer a callback?</span>
                <a
                  href="#contact-form"
                  onClick={() => setIsCallModalOpen(false)}
                  className="font-semibold text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center space-x-1"
                >
                  <span>Request Callback</span>
                  <ArrowRight size={14} />
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <Footer />
    </>
  )
}