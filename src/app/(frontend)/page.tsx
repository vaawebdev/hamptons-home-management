import { AboutSection } from '@/components/app/sections/about/about-section'
import { ContactUsSection } from '@/components/app/sections/contact-us/contact-us-section'
import { StructuredData } from '@/components/app/scripts/structured-data/structured-data'
import { HeroSection } from '@/components/app/sections/hero/hero-section'
import { PropertiesSection } from '@/components/app/sections/properties/properties-section'
import { ServicesSection } from '@/components/app/sections/services/services-section'
import { WhyHamptonsSection } from '@/components/app/sections/why-hamptons/why-hamptons'
import { Metadata } from 'next'
import { FC } from 'react'

export const metadata: Metadata = {
  alternates: { canonical: '/' },
}

const Page: FC = () => {
  return (
    <>
      <StructuredData />
      <HeroSection />
      <PropertiesSection />
      <ServicesSection />
      <WhyHamptonsSection />
      <AboutSection />
      <ContactUsSection />
    </>
  )
}

export default Page
