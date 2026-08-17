import Hero from '../components/Hero/Hero'
import IntroSection from '../components/IntroSection/IntroSection'
import DestinationsMarquee from '../components/DestinationsMarquee/DestinationsMarquee'
import ServicesGrid from '../components/ServicesGrid/ServicesGrid'
import PhotoGallery from '../components/PhotoGallery/PhotoGallery'
import WhyTeaser from '../components/WhyTeaser/WhyTeaser'
import Testimonials from '../components/Testimonials/Testimonials'
import CTABanner from '../components/CTABanner/CTABanner'

export default function Home() {
  return (
    <>
      <Hero />
      <IntroSection />
      <DestinationsMarquee />
      <ServicesGrid />
      <PhotoGallery />
      <WhyTeaser />
      <Testimonials />
      <CTABanner
        heading="Ready to Start Planning"
        headingEm="Your Next Journey?"
        subtext="Reach out today and let's start designing a trip that's perfectly yours."
      />
    </>
  )
}
