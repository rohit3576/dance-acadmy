import { useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Modular Components
import Navbar from './components/Navbar'
import Footer from './components/Footer'

// Modular Sections
import Hero from './sections/Hero'
import About from './sections/About'
import DanceStyles from './sections/DanceStyles'
import Instructors from './sections/Instructors'
import Schedule from './sections/Schedule'
import Testimonials from './sections/Testimonials'
import TrialCTA from './sections/TrialCTA'

gsap.registerPlugin(ScrollTrigger)

function useLenis() {
  useEffect(() => {
    let lenis
    let rafId
    let mounted = true

    async function init() {
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduceMotion) return

      try {
        const { default: Lenis } = await import('@studio-freight/lenis')
        if (!mounted) return

        lenis = new Lenis({
          duration: window.innerWidth < 768 ? 0.9 : 1.15,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          smoothWheel: true,
          wheelMultiplier: 0.88,
          touchMultiplier: window.innerWidth < 768 ? 1 : 1.18,
        })

        const raf = (time) => {
          lenis.raf(time)
          rafId = requestAnimationFrame(raf)
        }

        rafId = requestAnimationFrame(raf)
      } catch {
        document.documentElement.classList.add('native-scroll')
      }
    }

    init()
    return () => {
      mounted = false
      if (rafId) cancelAnimationFrame(rafId)
      if (lenis) lenis.destroy()
    }
  }, [])
}

export default function App() {
  useLenis()

  useEffect(() => {
    const onLoad = () => ScrollTrigger.refresh()
    window.addEventListener('load', onLoad)
    return () => window.removeEventListener('load', onLoad)
  }, [])

  return (
    <div className="site-shell bg-[#070707]">
      {/* Background Noise Layer */}
      <div className="noise-layer aria-hidden" />
      
      <Navbar />
      
      <main>
        <Hero />
        
        {/* Cinematic Gap */}
        <div className="h-20 bg-[#070707]" />
        
        <About />
        
        <DanceStyles />
        
        <Instructors />
        
        <Schedule />
        
        <Testimonials />
        
        {/* Secondary CTA / Final Push */}
        <TrialCTA />
      </main>
      
      <Footer />
    </div>
  )
}
