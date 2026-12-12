import { permanentRedirect } from 'next/navigation'

interface LegacyJobRedirectProps {
  params: {
    id: string
  }
}

export default function LegacyCareerJobRedirectPage({ params }: LegacyJobRedirectProps) {
  permanentRedirect(`/careers/jobs/${params.id}`)
}
