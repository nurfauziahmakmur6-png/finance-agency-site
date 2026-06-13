import Hero from '../components/home/Hero'
import TrustBar from '../components/home/TrustBar'
import ServicesOverview from '../components/home/ServicesOverview'
import WhyChooseUs from '../components/home/WhyChooseUs'
import FeatureDeepDive from '../components/home/FeatureDeepDive'
import Testimonials from '../components/home/Testimonials'
import Stats from '../components/home/Stats'
import FAQ from '../components/home/FAQ'
import CTABanner from '../components/home/CTABanner'

export default function Home() {
  return (
    <main>
      <Hero />
      <TrustBar />
      <ServicesOverview />
      <WhyChooseUs />
      <FeatureDeepDive />
      <Testimonials />
      <Stats />
      <FAQ />
      <CTABanner />
    </main>
  )
}
