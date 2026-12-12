'use client'

import React, { useEffect, useRef, useState } from 'react'

interface ProtectedBlogImageProps {
  src: string
  alt: string
  title?: string
  className?: string
  imgClassName?: string
  variant?: 'full' | 'thumb'
  priority?: boolean
}

const shieldStyle: React.CSSProperties = {
  WebkitTouchCallout: 'none',
  WebkitUserSelect: 'none',
  userSelect: 'none',
  WebkitUserDrag: 'none',
} as React.CSSProperties

/**
 * Wraps blog images to deter casual saving (context menu, dragging, selection, mobile callout)
 * while relying on server-side pixel trademarking, responsive WebP delivery, and lazy loading.
 */
export default function ProtectedBlogImage({
  src,
  alt,
  title,
  className = '',
  imgClassName = 'w-full h-auto block',
  variant = 'full',
  priority = false,
}: ProtectedBlogImageProps) {
  // Keep priority (LCP/above-the-fold) images immediately visible in SSR HTML without waiting for hydration.
  const [isLoaded, setIsLoaded] = useState(priority)
  const imgRef = useRef<HTMLImageElement | null>(null)

  const resolvedSrc =
    variant === 'thumb' && src.startsWith('/api/insights-image/') && !src.includes('v=')
      ? `${src}${src.includes('?') ? '&' : '?'}v=thumb`
      : src

  useEffect(() => {
    const img = imgRef.current
    if (priority || (img && img.complete && img.naturalWidth > 0)) {
      setIsLoaded(true)
    } else {
      setIsLoaded(false)
    }
  }, [resolvedSrc, priority])

  const blockEvent = (e: React.SyntheticEvent) => {
    e.preventDefault()
  }

  return (
    <div
      className={`relative select-none overflow-hidden bg-slate-100 dark:bg-gray-800 ${className}`.trim()}
      style={shieldStyle}
      onContextMenu={blockEvent}
      onDragStart={blockEvent}
    >
      {!isLoaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 animate-pulse bg-gradient-to-br from-slate-200/80 via-slate-100/80 to-slate-200/80 dark:from-gray-800 dark:via-gray-700/60 dark:to-gray-800"
        />
      )}
      <img
        ref={imgRef}
        src={resolvedSrc}
        alt={alt}
        title={title}
        draggable={false}
        decoding="async"
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        onLoad={() => setIsLoaded(true)}
        onError={() => setIsLoaded(true)}
        className={`${imgClassName} pointer-events-none select-none transition-opacity duration-300 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`.trim()}
        style={shieldStyle}
        onContextMenu={blockEvent}
        onDragStart={blockEvent}
      />
      {/* Transparent surface overlay prevents native browser "Save image as..." on right-click or long-press */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1]"
        style={shieldStyle}
        onContextMenu={blockEvent}
        onDragStart={blockEvent}
      />
    </div>
  )
}
