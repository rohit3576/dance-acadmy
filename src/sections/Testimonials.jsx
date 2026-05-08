import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'

const testimonials = [
  {
    quote: 'MVMT changed the way I see my own body. I came in as a beginner with zero confidence and left as someone who performs on stage.',
    name: 'Sneha Kulkarni',
    role: 'Hip Hop Student, 2 years',
    location: 'Mumbai',
    avatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=200&q=80',
  },
  {
    quote: 'The instructors here are not teachers — they are mentors. Arjun pushed me beyond limits I thought were permanent. Breaking became my language.',
    name: 'Dev Patel',
    role: 'Breaking Advanced, 3 years',
    location: 'Thane',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
  },
  {
    quote: 'I flew from Delhi specifically for the Contemporary Intensive. Worth every kilometer. The studio energy is unlike anything I\'ve experienced.',
    name: 'Ananya Singh',
    role: 'Contemporary Workshop',
    location: 'Delhi',
    avatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=200&q=80',
  },
  {
    quote: 'Carlos made Salsa feel like breathing. Natural, alive, connected. My partner and I now perform at weddings thanks to what we learned here.',
    name: 'Rahul & Nidhi',
    role: 'Salsa Partners, 1.5 years',
    location: 'Mumbai',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80',
  },
]

export default function Testimonials() {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-15%' })
  const [active, setActive] = useState(0)

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden isolate-layer py-24 md:py-32"
      style={{ background: '#0a0908' }}
    >
      <div className="px-6 md:px-12 lg:px-16 max-w-screen-2xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">

          {/* Left */}
          <div>
            <motion.div
              className="flex items-center gap-3 mb-4"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
            >
              <div className="h-px w-8 bg-amber-500" />
              <p className="text-[10px] tracking-[0.35em] uppercase text-amber-400/70">Voices</p>
            </motion.div>

            <motion.h2
              className="section-headline font-display text-white mb-12"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 }}
            >
              WHAT
              <br />
              <span className="text-amber-400">THEY SAY</span>
            </motion.h2>

            {/* Selector */}
            <div className="space-y-3">
              {testimonials.map((t, i) => (
                <motion.button
                  key={t.name}
                  className="w-full flex items-center gap-4 p-4 text-left transition-all duration-300"
                  style={{
                    border: `1px solid ${i === active ? 'rgba(200,132,58,0.4)' : 'rgba(255,255,255,0.05)'}`,
                    background: i === active ? 'rgba(200,132,58,0.06)' : 'transparent',
                  }}
                  onClick={() => setActive(i)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.08 }}
                >
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-10 h-10 object-cover rounded-full flex-shrink-0"
                    style={{ border: i === active ? '1px solid rgba(200,132,58,0.5)' : '1px solid rgba(255,255,255,0.1)' }}
                  />
                  <div className="min-w-0">
                    <p className={`text-sm font-medium truncate ${i === active ? 'text-white' : 'text-white/50'}`}>
                      {t.name}
                    </p>
                    <p className="text-[10px] text-white/30 truncate">{t.role}</p>
                  </div>
                  {i === active && (
                    <div className="ml-auto w-1 h-full min-h-[2rem] bg-amber-400 flex-shrink-0 rounded-full" />
                  )}
                </motion.button>
              ))}
            </div>
          </div>

          {/* Right: Quote display */}
          <motion.div
            className="flex flex-col justify-center"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.4 }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
              >
                {/* Large quote mark */}
                <div
                  className="font-display text-amber-400/15 leading-none mb-6 select-none"
                  style={{ fontSize: 'clamp(5rem, 12vw, 10rem)' }}
                >
                  "
                </div>

                <blockquote
                  className="font-editorial italic text-white/75 leading-relaxed mb-8"
                  style={{ fontSize: 'clamp(1.1rem, 2.5vw, 1.5rem)' }}
                >
                  {testimonials[active].quote}
                </blockquote>

                <div className="flex items-center gap-4">
                  <div className="h-px w-12 bg-amber-500/50" />
                  <div>
                    <p className="font-display text-white tracking-wider text-lg">
                      {testimonials[active].name}
                    </p>
                    <p className="text-[10px] tracking-[0.2em] uppercase text-amber-400/60 mt-0.5">
                      {testimonials[active].location} — {testimonials[active].role}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation dots */}
            <div className="flex gap-2 mt-10">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className="transition-all duration-300"
                  style={{
                    width: i === active ? '24px' : '6px',
                    height: '6px',
                    background: i === active ? 'var(--amber)' : 'rgba(255,255,255,0.2)',
                    borderRadius: '3px'
                  }}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
