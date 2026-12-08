import React from 'react'
import { User } from 'lucide-react'

/**
 * Branding enhancement configuration for Seyyone blog author attribution.
 * Blog image trademarks (Seyyone™) are permanently embedded directly into image pixels
 * and delivered via protected routes.
 */
export const BLOG_BRANDING_CONFIG = {
  showAuthorLogoInsteadOfText: true,
}

export function BlogAuthorLogo({
  author,
  variant = 'detail',
}: {
  author?: string
  variant?: 'detail' | 'card'
}) {
  if (!BLOG_BRANDING_CONFIG.showAuthorLogoInsteadOfText) {
    return (
      <div className="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400">
        <User size={variant === 'detail' ? 20 : 16} className={variant === 'detail' ? 'text-blue-600' : ''} />
        <span className={variant === 'detail' ? 'font-medium text-gray-900 dark:text-gray-100 text-base' : ''}>
          {author || 'Seyyone Team'}
        </span>
      </div>
    )
  }

  const sizeClass =
    variant === 'detail'
      ? 'h-8 sm:h-9 w-auto object-contain select-none'
      : 'h-6 sm:h-7 w-auto object-contain select-none'

  return (
    <div className="flex items-center">
      <div className="inline-flex items-center dark:bg-white/95 dark:px-2.5 dark:py-1 dark:rounded-lg">
        <img
          src="/logo-blue.png"
          alt="Seyyone"
          width={2784}
          height={905}
          draggable={false}
          className={sizeClass}
        />
      </div>
    </div>
  )
}
