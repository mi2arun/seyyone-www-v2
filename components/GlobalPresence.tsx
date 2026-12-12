'use client'

import { motion } from 'framer-motion'
import { Globe } from 'lucide-react'
import { CountryFlag } from './CountryFlag'

const GlobalPresence = () => {
  const regions = [
    { country: 'USA' },
    { country: 'UK' },
    { country: 'Canada' },
    { country: 'Australia' },
    { country: 'Ireland' },
    { country: 'Israel' },
    { country: 'Germany' }
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.4, duration: 0.6 }}
      className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-2xl p-8 text-white max-w-4xl mx-auto"
    >
      <div className="flex items-center justify-center space-x-2 mb-6">
        <Globe className="text-white" size={24} />
        <h3 className="text-xl font-bold">Global Presence</h3>
      </div>

      <p className="text-primary-100 mb-6 text-center">
        We serve clients across 7 countries with comprehensive
        Healthcare KPO and Software Development solutions.
      </p>

      <div className="flex flex-wrap justify-center gap-3">
        {regions.map((region, index) => (
          <motion.div
            key={region.country}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.6 }}
            className="flex items-center justify-center space-x-2 p-3 bg-white/15 backdrop-blur-sm border border-white/15 rounded-lg w-32"
          >
            <CountryFlag country={region.country} className="w-6 h-4 rounded-[2px] shadow-sm ring-1 ring-white/25 shrink-0" />
            <div className="font-semibold text-sm">{region.country}</div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}

export default GlobalPresence
