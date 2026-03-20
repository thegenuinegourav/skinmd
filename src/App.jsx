import Navbar from './components/Navbar'
import Hero from './components/Hero'
import TrustBar from './components/TrustBar'
import Services from './components/Services'
import Testimonials from './components/Testimonials'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-ivory font-body text-text-primary">
      <div className="grain-overlay" />
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <Services />
        <Testimonials />
      </main>
      <Footer />
    </div>
  )
}

export default App
