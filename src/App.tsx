import Navbar from './components/Navbar'
import StrikingHero from './components/StrikingHero'
import RevolutionStory from './components/RevolutionStory'
import Hero from './components/Hero'
import AboutMathsecr from './components/AboutMathsecr'
import Problem from './components/Problem'
import MyTemplateShowcase from './components/MyTemplateShowcase'
import Solution from './components/Solution'
import Pricing from './components/Pricing'
import ValueProposition from './components/ValueProposition'
import EarlyBird from './components/EarlyBird'
import Trust from './components/Trust'
import FAQ from './components/FAQ'
import CTASection from './components/CTASection'
import Footer from './components/Footer'
import FloatingCTA from './components/FloatingCTA'
import UrgencyBanner from './components/UrgencyBanner'
import ExitIntentPopup from './components/ExitIntentPopup'
import QuickSignup from './components/QuickSignup'

function App() {
  return (
    <div className="min-h-screen bg-white">
      <UrgencyBanner />
      <Navbar />
      <main>
        <StrikingHero />
        <div id="revolution-story">
          <RevolutionStory />
        </div>
        <Hero />
        <AboutMathsecr />
        <Problem />
        <MyTemplateShowcase />
        <Solution />
        <Pricing />
        <ValueProposition />
        <EarlyBird />
        <Trust />
        <FAQ />
        <CTASection />
      </main>
      <Footer />
      <FloatingCTA />
      <QuickSignup variant="floating" />
      <ExitIntentPopup />
    </div>
  )
}

export default App
