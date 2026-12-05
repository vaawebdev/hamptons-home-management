import { getCompanyInfoAction } from '@/data/actions/get-company-info-action'
import { parsePhoneNumberWithError } from 'libphonenumber-js'
import { FC } from 'react'

export const StructuredData: FC = async () => {
  const info = await getCompanyInfoAction()
  const base = process.env.NEXT_PUBLIC_SERVER_URL!
  const url = (pathname: string) => new URL(pathname, base).toString()

  let telephone: string | undefined
  if (info.phone) {
    const phone = parsePhoneNumberWithError(info.phone, 'US')
    if (phone.isValid()) telephone = phone.format('E.164')
  }

  const data = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': url('/#organization'),
    name: 'Hamptons Home Management',
    description:
      'Luxury property management in the Hamptons: estate care, maintenance and concierge services for homeowners.',
    url: url('/'),
    logo: url('/logo.png'),
    image: url('/og-image.jpg'),
    email: info.email,
    telephone,
    address: info.address
      ?.split('\n')
      .map((line) => line.trim())
      .filter(Boolean)
      .join(', '),
    areaServed: 'The Hamptons, NY',
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  )
}
