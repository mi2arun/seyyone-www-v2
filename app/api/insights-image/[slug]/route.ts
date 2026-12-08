import { NextRequest, NextResponse } from 'next/server'
import fs from 'fs/promises'
import path from 'path'
import { PROTECTED_INSIGHT_IMAGE_MAP } from '@/lib/insights/protected-image-map'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const PROTECTED_INSIGHTS_DIR = path.resolve(
  process.cwd(),
  'protected-assets',
  'insights'
)

const ALLOWED_REFERRER_HOSTS = new Set([
  'seyyone.com',
  'www.seyyone.com',
  'localhost',
  '127.0.0.1',
])

const SLUG_PATTERN = /^[a-z0-9-]+$/

function extractHostname(hostHeader: string | null): string | null {
  if (!hostHeader) return null
  const primary = hostHeader.split(',')[0].trim().toLowerCase()
  if (!primary) return null
  // Handle IPv6 brackets or host:port
  if (primary.startsWith('[')) {
    const endBracket = primary.indexOf(']')
    return endBracket !== -1 ? primary.slice(0, endBracket + 1) : primary
  }
  return primary.split(':')[0] || null
}

function isAllowedReferrer(refererHeader: string, requestHost: string | null): boolean {
  try {
    const refUrl = new URL(refererHeader)
    const refHost = refUrl.hostname.toLowerCase()
    if (requestHost && refHost === requestHost) {
      return true
    }
    return ALLOWED_REFERRER_HOSTS.has(refHost)
  } catch {
    return false
  }
}

function forbiddenResponse(reason: string): NextResponse {
  return NextResponse.json(
    { error: reason },
    {
      status: 403,
      headers: {
        'Cache-Control': 'no-store, max-age=0',
        'X-Content-Type-Options': 'nosniff',
        'X-Robots-Tag': 'noindex, noimageindex',
      },
    }
  )
}

export async function GET(
  request: NextRequest,
  { params }: { params: { slug: string } }
) {
  const slug = params?.slug?.trim() || ''

  if (!SLUG_PATTERN.test(slug) || !Object.prototype.hasOwnProperty.call(PROTECTED_INSIGHT_IMAGE_MAP, slug)) {
    return NextResponse.json(
      { error: 'Not found' },
      {
        status: 404,
        headers: {
          'Cache-Control': 'no-store, max-age=0',
          'X-Content-Type-Options': 'nosniff',
        },
      }
    )
  }

  const secFetchDest = request.headers.get('sec-fetch-dest')?.toLowerCase() || ''
  const secFetchMode = request.headers.get('sec-fetch-mode')?.toLowerCase() || ''
  const secFetchSite = request.headers.get('sec-fetch-site')?.toLowerCase() || ''
  const referer = request.headers.get('referer')
  const accept = request.headers.get('accept')?.toLowerCase() || ''
  const requestHost = extractHostname(
    request.headers.get('x-forwarded-host') || request.headers.get('host')
  )

  // Block direct address-bar / "Open image in new tab" top-level document navigations
  if (secFetchDest === 'document' || secFetchMode === 'navigate') {
    return forbiddenResponse('Direct image navigation is not permitted.')
  }

  // Block cross-site hotlinking or direct-tab requests ("none")
  if (secFetchSite && secFetchSite !== 'same-origin') {
    return forbiddenResponse('Cross-origin image requests are not permitted.')
  }

  // Validate referrer hostname when provided
  const refererValid = referer ? isAllowedReferrer(referer, requestHost) : false
  if (referer && !refererValid) {
    return forbiddenResponse('External image hotlinking is not permitted.')
  }

  // Require at least one verified same-origin browser signal (blocks raw curl / direct HTML pulls)
  const hasSameOriginSignal = secFetchSite === 'same-origin' || refererValid
  const looksLikeHtmlNav =
    accept.includes('text/html') && !accept.includes('image/') && secFetchDest !== 'image'

  if (!hasSameOriginSignal || looksLikeHtmlNav) {
    return forbiddenResponse('Unauthorized image request.')
  }

  const filename = PROTECTED_INSIGHT_IMAGE_MAP[slug]
  const resolvedPath = path.resolve(PROTECTED_INSIGHTS_DIR, filename)

  // Strict path traversal safeguard
  if (!resolvedPath.startsWith(PROTECTED_INSIGHTS_DIR + path.sep)) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 })
  }

  try {
    const fileBuffer = await fs.readFile(resolvedPath)

    return new NextResponse(new Uint8Array(fileBuffer), {
      status: 200,
      headers: {
        'Content-Type': 'image/png',
        'Content-Length': String(fileBuffer.byteLength),
        'Content-Disposition': 'inline',
        'Cache-Control': 'private, no-store, max-age=0, must-revalidate',
        'Pragma': 'no-cache',
        'X-Content-Type-Options': 'nosniff',
        'X-Robots-Tag': 'noindex, noimageindex, noarchive',
        'Cross-Origin-Resource-Policy': 'same-origin',
        'Vary': 'Referer, Sec-Fetch-Dest, Sec-Fetch-Mode, Sec-Fetch-Site',
      },
    })
  } catch {
    return NextResponse.json(
      { error: 'Protected image asset unavailable' },
      {
        status: 404,
        headers: {
          'Cache-Control': 'no-store, max-age=0',
          'X-Content-Type-Options': 'nosniff',
        },
      }
    )
  }
}
