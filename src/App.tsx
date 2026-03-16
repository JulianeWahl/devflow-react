import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import Features from "./components/Features"
import Pricing from "./components/Pricing"
import Testimonials from "./components/Testimonials"
import Footer from "./components/Footer"

function App() {
  return(
    <div className="min-h-screen bg-gradient-to-b from-[#020617] via-[#0f0a1f] to-[#020617] text-white overflow-hidden relative">

      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-violet-600/20 blur-[200px] pointer-events-none"></div>

      <Navbar />
      <Hero />
      <Features/>
      <Pricing />
      <Testimonials/>
      <Footer/>

   </div>
  )
}

export default App
