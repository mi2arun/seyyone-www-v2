'use client'

import React, { useId } from 'react'

type CountryCode = 'USA' | 'UK' | 'Canada' | 'Australia' | 'Ireland' | 'Israel' | 'Germany' | string

interface CountryFlagProps {
  country: CountryCode
  className?: string
}

/**
 * Crisp inline SVG country flags so flags always render reliably across Windows,
 * macOS, Linux, and mobile browsers (where Windows omits Unicode flag emojis).
 */
export function CountryFlag({ country, className = 'w-6 h-4 rounded-[2px] shadow-sm ring-1 ring-black/10 shrink-0' }: CountryFlagProps) {
  const uid = useId()
  switch (country) {
    case 'USA':
    case 'United States':
      return (
        <svg viewBox="0 0 60 40" className={className} role="img" aria-label="USA Flag">
          <rect width="60" height="40" fill="#B22234" />
          <g fill="#FFFFFF">
            <rect y="3.08" width="60" height="3.08" />
            <rect y="9.23" width="60" height="3.08" />
            <rect y="15.38" width="60" height="3.08" />
            <rect y="21.54" width="60" height="3.08" />
            <rect y="27.69" width="60" height="3.08" />
            <rect y="33.85" width="60" height="3.08" />
          </g>
          <rect width="26" height="21.54" fill="#3C3B6E" />
          <g fill="#FFFFFF">
            <circle cx="4.5" cy="4" r="1.1" /><circle cx="9.5" cy="4" r="1.1" /><circle cx="14.5" cy="4" r="1.1" /><circle cx="19.5" cy="4" r="1.1" /><circle cx="23.5" cy="4" r="1.1" />
            <circle cx="7" cy="7.5" r="1.1" /><circle cx="12" cy="7.5" r="1.1" /><circle cx="17" cy="7.5" r="1.1" /><circle cx="21.5" cy="7.5" r="1.1" />
            <circle cx="4.5" cy="11" r="1.1" /><circle cx="9.5" cy="11" r="1.1" /><circle cx="14.5" cy="11" r="1.1" /><circle cx="19.5" cy="11" r="1.1" /><circle cx="23.5" cy="11" r="1.1" />
            <circle cx="7" cy="14.5" r="1.1" /><circle cx="12" cy="14.5" r="1.1" /><circle cx="17" cy="14.5" r="1.1" /><circle cx="21.5" cy="14.5" r="1.1" />
            <circle cx="4.5" cy="18" r="1.1" /><circle cx="9.5" cy="18" r="1.1" /><circle cx="14.5" cy="18" r="1.1" /><circle cx="19.5" cy="18" r="1.1" /><circle cx="23.5" cy="18" r="1.1" />
          </g>
        </svg>
      )

    case 'UK':
    case 'United Kingdom':
      return (
        <svg viewBox="0 0 60 40" className={className} role="img" aria-label="UK Flag">
          <clipPath id={`uk-clip-${uid}`}>
            <rect width="60" height="40" />
          </clipPath>
          <g clipPath={`url(#uk-clip-${uid})`}>
            <rect width="60" height="40" fill="#012169" />
            <path d="M0,0 L60,40 M60,0 L0,40" stroke="#FFFFFF" strokeWidth="7" />
            <path d="M0,0 L60,40 M60,0 L0,40" stroke="#C8102E" strokeWidth="4" />
            <path d="M30,0 V40 M0,20 H60" stroke="#FFFFFF" strokeWidth="11" />
            <path d="M30,0 V40 M0,20 H60" stroke="#C8102E" strokeWidth="6.5" />
          </g>
        </svg>
      )

    case 'Canada':
      return (
        <svg viewBox="0 0 60 40" className={className} role="img" aria-label="Canada Flag">
          <rect width="60" height="40" fill="#FFFFFF" />
          <rect width="15" height="40" fill="#FF0000" />
          <rect x="45" width="15" height="40" fill="#FF0000" />
          <path
            d="M30 8 L32.2 14.5 L35.5 13.5 L34.2 19 L38 17.5 L37.2 20 L40 21.5 L34.8 25.5 L35.5 27.5 L30.8 26.8 L30.8 32 L29.2 32 L29.2 26.8 L24.5 27.5 L25.2 25.5 L20 21.5 L22.8 20 L22 17.5 L25.8 19 L24.5 13.5 L27.8 14.5 Z"
            fill="#FF0000"
          />
        </svg>
      )

    case 'Australia':
      return (
        <svg viewBox="0 0 60 40" className={className} role="img" aria-label="Australia Flag">
          <rect width="60" height="40" fill="#00008B" />
          <clipPath id={`au-canton-${uid}`}>
            <rect width="30" height="20" />
          </clipPath>
          <g clipPath={`url(#au-canton-${uid})`}>
            <path d="M0,0 L30,20 M30,0 L0,20" stroke="#FFFFFF" strokeWidth="4" />
            <path d="M0,0 L30,20 M30,0 L0,20" stroke="#FF0000" strokeWidth="2.2" />
            <path d="M15,0 V20 M0,10 H30" stroke="#FFFFFF" strokeWidth="6" />
            <path d="M15,0 V20 M0,10 H30" stroke="#FF0000" strokeWidth="3.5" />
          </g>
          <circle cx="15" cy="29" r="3.2" fill="#FFFFFF" />
          <circle cx="45" cy="9" r="1.8" fill="#FFFFFF" />
          <circle cx="38" cy="18" r="1.8" fill="#FFFFFF" />
          <circle cx="51" cy="16" r="1.8" fill="#FFFFFF" />
          <circle cx="45" cy="31" r="1.8" fill="#FFFFFF" />
          <circle cx="48" cy="23" r="1.2" fill="#FFFFFF" />
        </svg>
      )

    case 'Ireland':
      return (
        <svg viewBox="0 0 60 40" className={className} role="img" aria-label="Ireland Flag">
          <rect width="20" height="40" fill="#169B62" />
          <rect x="20" width="20" height="40" fill="#FFFFFF" />
          <rect x="40" width="20" height="40" fill="#FF883E" />
        </svg>
      )

    case 'Israel':
      return (
        <svg viewBox="0 0 60 40" className={className} role="img" aria-label="Israel Flag">
          <rect width="60" height="40" fill="#FFFFFF" />
          <rect y="5" width="60" height="5.5" fill="#0038B8" />
          <rect y="29.5" width="60" height="5.5" fill="#0038B8" />
          <polygon
            points="30,13 36,23.5 24,23.5"
            fill="none"
            stroke="#0038B8"
            strokeWidth="1.8"
          />
          <polygon
            points="30,27 36,16.5 24,16.5"
            fill="none"
            stroke="#0038B8"
            strokeWidth="1.8"
          />
        </svg>
      )

    case 'Germany':
      return (
        <svg viewBox="0 0 60 40" className={className} role="img" aria-label="Germany Flag">
          <rect width="60" height="13.34" fill="#000000" />
          <rect y="13.33" width="60" height="13.34" fill="#DD0000" />
          <rect y="26.66" width="60" height="13.34" fill="#FFCE00" />
        </svg>
      )

    default:
      return null
  }
}
