import AgeGate         from '@/components/layout/AgeGate'
import Header          from '@/components/layout/Header'
import Footer          from '@/components/layout/Footer'
import Hero            from '@/components/home/Hero'
import TrustBar        from '@/components/home/TrustBar'
import StatsStrip      from '@/components/home/StatsStrip'
import QuizSection     from '@/components/home/QuizSection'
import FeaturedProducts from '@/components/home/FeaturedProducts'
import EducationSection from '@/components/home/EducationSection'
import ProcessFlow     from '@/components/home/ProcessFlow'
import BenefitGrid     from '@/components/home/BenefitGrid'
import Testimonials    from '@/components/home/Testimonials'
import Newsletter      from '@/components/home/Newsletter'

export default function HomePage() {
  return (
    <>
      <AgeGate />
      <Header />
      <main>
        <Hero />
        <TrustBar />
        <StatsStrip />
        <QuizSection />
        <FeaturedProducts />
        <EducationSection />
        <ProcessFlow />
        <BenefitGrid />
        <Testimonials />
        <Newsletter />
      </main>
      <Footer />
    </>
  )
}
