'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2, AlertCircle } from 'lucide-react'
import GlobalPresence from './GlobalPresence'
import { FORMSPREE_CONFIG } from '@/lib/constants'
import { reportLeadConversion } from '@/lib/analytics'

const Contact = () => {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  const contactInfo: {
    icon: any;
    title: string;
    details: string;
    description: string;
    href: string;
    customRender?: () => React.ReactNode;
  }[] = [
    {
      icon: Phone,
      title: 'Phone',
      details: '',
      description: 'Call us for immediate assistance',
      href: '#',
      customRender: () => (
        <div className="flex flex-col text-primary-600 dark:text-primary-400 font-medium text-sm">
          <a href="tel:+12144326657" className="hover:text-primary-700 dark:hover:text-primary-300">
            US: +1 (214) 432-6657
          </a>
          <a href="tel:+914222310240" className="hover:text-primary-700 dark:hover:text-primary-300">
            India: +91 (422) 2310240
          </a>
        </div>
      )
    },
    {
      icon: Mail,
      title: 'Email',
      details: 'business@seyyone.com',
      description: 'Send us your requirements',
      href: 'mailto:business@seyyone.com'
    },
    {
      icon: MapPin,
      title: 'Address',
      details: '73, Anna Nagar, Ramanathapuram',
      description: 'Coimbatore-641045, TN, India',
      href: '#'
    },
    {
      icon: Clock,
      title: 'Hours',
      details: '24/7 Support Available',
      description: 'We work in your timezone',
      href: '#'
    }
  ]

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setStatus('submitting')

    const form = e.currentTarget
    const data = new FormData(form)
    const selectedService = data.get('Service') as string

    // Determine specific request type based on service
    let requestType = 'General Client Request'
    if (selectedService && selectedService !== 'Select a service') {
      requestType = `Client Request: ${selectedService}`
    }

    // Add metadata
    data.append('Submission Type', requestType)
    data.append('Source', 'Main Contact Page')
    data.append('subject', selectedService ? `Client Request: ${selectedService}` : 'New Client Request')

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
        form.reset()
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
    <section className="py-20 bg-white dark:bg-gray-900">
      <div className="container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center px-4 py-2 bg-primary-100 dark:bg-primary-900/40 text-primary-700 dark:text-primary-300 rounded-full text-sm font-medium mb-4">
            <Mail size={16} className="mr-2" />
            Get In Touch
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-6">
            Ready to Transform Your
            <span className="gradient-text"> Business?</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            Schedule a no-obligation consultation to discuss your unique needs and how Seyyone can help streamline your operations and technology solutions.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="bg-gradient-to-br from-primary-50 to-secondary-50 dark:from-gray-900 dark:to-gray-900 dark:border dark:border-gray-700 rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">
                Send Us a Message
              </h3>

              {status === 'success' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 text-center"
                >
                  <div className="w-20 h-20 bg-primary-100 dark:bg-primary-900/40 text-primary-600 dark:text-primary-300 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 size={40} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">Message Sent!</h3>
                  <p className="text-gray-600 dark:text-gray-400">Thank you for your interest. We&apos;ll be in touch soon.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        First Name *
                      </label>
                      <input
                        name="First Name"
                        type="text"
                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-gray-900 dark:text-gray-100 bg-white dark:bg-gray-950 placeholder-gray-400 dark:placeholder-gray-400"
                        placeholder="John"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Last Name *
                      </label>
                      <input
                        name="Last Name"
                        type="text"
                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-gray-900 dark:text-gray-100 bg-white dark:bg-gray-950 placeholder-gray-400 dark:placeholder-gray-400"
                        placeholder="Doe"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Email Address *
                    </label>
                    <input
                      name="email"
                      type="email"
                      className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-gray-900 dark:text-gray-100 bg-white dark:bg-gray-900 placeholder-gray-400 dark:placeholder-gray-400"
                      placeholder="john.doe@hospital.com"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Phone Number
                    </label>
                    <input
                      name="Phone"
                      type="tel"
                      className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-gray-900 dark:text-gray-100 bg-white dark:bg-gray-900 placeholder-gray-400 dark:placeholder-gray-400"
                      placeholder="+1 (555) 123-4567"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Organization
                    </label>
                    <input
                      name="Organization"
                      type="text"
                      className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-gray-900 dark:text-gray-100 bg-white dark:bg-gray-900 placeholder-gray-400 dark:placeholder-gray-400"
                      placeholder="Hospital or Clinic Name"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Services Interested In
                    </label>
                    <select
                      name="Service"
                      className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-gray-900 dark:text-gray-100 bg-white dark:bg-gray-900 placeholder-gray-400 dark:placeholder-gray-400"
                    >
                      <option>Select a service</option>
                      <option>Medical Transcription</option>
                      <option>Medical Billing</option>
                      <option>Medical Coding</option>
                      <option>Remote Medical Scribe</option>
                      <option>EHR/EMR Support</option>
                      <option>Medical Record Summarization</option>
                      <option>Multiple Services</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Message *
                    </label>
                    <textarea
                      name="Message"
                      rows={4}
                      className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-gray-900 dark:text-gray-100 bg-white dark:bg-gray-900 placeholder-gray-400 dark:placeholder-gray-400"
                      placeholder="Tell us about your requirements..."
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

                  <button
                    disabled={status === 'submitting'}
                    type="submit"
                    className="w-full btn-primary justify-center disabled:opacity-50"
                  >
                    {status === 'submitting' ? (
                      <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send size={20} />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            {/* Contact Details */}
            <div className="space-y-6">
              {contactInfo.map((info, index) => {
                const IconComponent = info.icon
                return (
                  <motion.div
                    key={info.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1, duration: 0.6 }}
                    className="flex items-start space-x-4 p-4 bg-gray-50 dark:bg-gray-950 border border-transparent dark:border-gray-700 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-900 transition-colors"
                  >
                    <div className="w-12 h-12 bg-primary-600 rounded-xl flex items-center justify-center flex-shrink-0">
                      <IconComponent size={24} className="text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-1">
                        {info.title}
                      </h4>
                      {info.customRender ? info.customRender() : (
                        <p className="text-primary-600 dark:text-primary-400 font-medium mb-1">
                          {info.href !== '#' ? (
                            <a href={info.href} className="hover:text-primary-700 dark:hover:text-primary-300">
                              {info.details}
                            </a>
                          ) : (
                            info.details
                          )}
                        </p>
                      )}
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {info.description}
                      </p>
                    </div>
                  </motion.div>
                )
              })}
            </div>

            {/* Global Presence Component */}
            <GlobalPresence />
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Contact