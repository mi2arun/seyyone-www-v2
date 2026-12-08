'use client'

import React from 'react'

interface ProtectedBlogImageProps {
  src: string
  alt: string
  title?: string
  className?: string
  imgClassName?: string
}

const shieldStyle: React.CSSProperties = {
  WebkitTouchCallout: 'none',
  WebkitUserSelect: 'none',
  userSelect: 'none',
  WebkitUserDrag: 'none',
} as React.CSSProperties

/**
 * Wraps blog images to deter casual saving (context menu, dragging, selection, mobile callout)
 * while relying on server-side pixel trademarking as the primary attribution safeguard.
 */
export default function ProtectedBlogImage({
  src,
  alt,
  title,
  className = '',
  imgClassName = 'w-full h-auto block',
}: ProtectedBlogImageProps) {
  const blockEvent = (e: React.SyntheticEvent) => {
    e.preventDefault()
  }

  return (
    <div
      className={`relative select-none overflow-hidden ${className}`.trim()}
      style={shieldStyle}
      onContextMenu={blockEvent}
      onDragStart={blockEvent}
    >
      <img
        src={src}
        alt={alt}
        title={title}
        draggable={false}
        decoding="async"
        className={`${imgClassName} pointer-events-none select-none`.trim()}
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
