import React from 'react'

type CountryCode = 'USA' | 'UK' | 'Canada' | 'Australia' | 'Ireland' | 'Israel' | 'Germany' | string

interface CountryFlagProps {
  country: CountryCode
  className?: string
}

const FLAG_ASSETS: Record<string, { src: string; label: string }> = {
  USA: { src: '/flags/usa.svg', label: 'USA' },
  'United States': { src: '/flags/usa.svg', label: 'USA' },
  UK: { src: '/flags/uk.svg', label: 'UK' },
  'United Kingdom': { src: '/flags/uk.svg', label: 'UK' },
  Canada: { src: '/flags/canada.svg', label: 'Canada' },
  Australia: { src: '/flags/australia.svg', label: 'Australia' },
  Ireland: { src: '/flags/ireland.svg', label: 'Ireland' },
  Israel: { src: '/flags/israel.svg', label: 'Israel' },
  Germany: { src: '/flags/germany.svg', label: 'Germany' },
}

/**
 * Renders lightweight static SVG country flags so flags display consistently
 * across Windows, macOS, Linux, and mobile without inline SVG HTML bloat.
 */
export function CountryFlag({
  country,
  className = 'w-6 h-4 rounded-[2px] shadow-sm ring-1 ring-black/10 shrink-0',
}: CountryFlagProps) {
  const asset = FLAG_ASSETS[country]
  if (!asset) return null

  return (
    <img
      src={asset.src}
      alt={`${asset.label} Flag`}
      width={24}
      height={16}
      loading="lazy"
      decoding="async"
      className={className}
    />
  )
}
