import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Impact from './components/Impact'
import Programs from './components/Programs'
import StorySections from './components/StorySections'
import Causes from './components/Causes'
import Testimonials from './components/Testimonials'
import CallToAction from './components/CallToAction'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <Navbar />

      {/* Hero Section with animated headline and CTAs */}
      <Hero />

      {/* About Section - Text + Image split with slide animations */}
      <About />

      {/* Impact Statistics with count-up animations */}
      <Impact />

      {/* Programs/Categories Cards with hover effects */}
      <Programs />

      {/* Story Sections - Alternating text+image layouts */}
      <StorySections />

      {/* Active Causes with progress bars */}
      <Causes />

      {/* Testimonials Section */}
      <Testimonials />

      {/* Call to Action / Donate Section */}
      <CallToAction />

      {/* Footer */}
      <Footer />
    </div>
  )
}

export default App
