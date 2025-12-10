import LoginPage from './components/LoginPage'
import WhyChooseSection from './components/WhyChooseSection'
import TestimonialsSection from './components/TestimonialsSection'
import AboutSection from './components/AboutSection'
import FinalCTASection from './components/FinalCTASection'
import FooterSection from './components/FooterSection'

function App() {
  return (
    <div className="min-h-screen">
      {/* Form Section at the Top */}
      <LoginPage />

      {/* Additional Landing Page Content */}
      <WhyChooseSection />
      <TestimonialsSection />
      <AboutSection />
      <FinalCTASection />
      <FooterSection />
    </div>
  )
}

export default App
