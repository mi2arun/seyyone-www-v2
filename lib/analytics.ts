export const GOOGLE_ADS_CONVERSION_SEND_TO = 'AW-697935023/RD9OCPS8_rIBEK_J5swC'

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
    gtag_report_conversion?: (url?: string) => boolean
  }
}

/**
 * Triggers the Google Ads website lead conversion event on successful lead submission
 * using the global gtag_report_conversion snippet or direct gtag fallback.
 */
export function reportLeadConversion(url?: string): boolean {
  if (typeof window === 'undefined') return false

  if (typeof window.gtag_report_conversion === 'function') {
    return window.gtag_report_conversion(url)
  }

  if (typeof window.gtag === 'function') {
    window.gtag('event', 'conversion', {
      send_to: GOOGLE_ADS_CONVERSION_SEND_TO,
      ...(url !== undefined
        ? {
            event_callback: () => {
              window.location.href = url
            },
          }
        : {}),
    })
  }

  return false
}
