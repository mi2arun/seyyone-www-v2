import { permanentRedirect } from 'next/navigation'

export default function LegacyCareerRedirectPage() {
  permanentRedirect('/careers')
}
