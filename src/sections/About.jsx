import { useRef } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'

export default function About() {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-20%' })

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start']
  })

  const imageY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])

  const words = ['Dance', 'is', 'not', 'just', 'movement', '—', 'it', 'is', 'the', 'soul', 'made', 'visible.']

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden isolate-layer py-24 md:py-36"
      style={{
        background: 'linear-gradient(180deg, var(--deep-black) 0%, #100e0a 100%)'
      }}
    >
      <div className="px-6 md:px-12 lg:px-16 max-w-screen-2xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Left: Image */}
          <motion.div
            className="relative overflow-hidden aspect-[3/4] max-w-sm mx-auto lg:mx-0"
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <motion.img
              src="https://images.unsplash.com/photo-1518834107812-67b0b7c58434?w=800&q=80"
              alt="Dancer"
              className="w-full h-full object-cover"
              style={{ y: imageY, scale: 1.1 }}
              loading="lazy"
            />

            {/* Warm overlay */}
            <div
              className="absolute inset-0"
              style={{
                background: 'linear-gradient(to top, rgba(8,8,7,0.6) 0%, transparent 50%)'
              }}
            />

            {/* Floating badge */}
            <div
              className="absolute bottom-6 left-6 right-6 p-5"
              style={{
                background: 'rgba(8,8,7,0.85)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(200,132,58,0.2)'
              }}
            >
              <p className="text-[9px] tracking-[0.25em] uppercase text-amber-400/70 mb-1">Est. 2012</p>
              <p className="font-editorial italic text-white/70 text-sm">
                "Every step is a word. Every routine, a story."
              </p>
            </div>
          </motion.div>

          {/* Right: Content */}
          <div>
            <motion.div
              className="flex items-center gap-3 mb-6"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <div className="h-px w-8 bg-amber-500" />
              <p className="text-[10px] tracking-[0.35em] uppercase text-amber-400/70">
                Our Philosophy
              </p>
            </motion.div>

            {/* Animated word-by-word headline */}
            <div className="mb-8 overflow-hidden">
              <h2
                className="font-display text-white leading-none flex flex-wrap gap-x-3 gap-y-1"
                style={{ fontSize: 'clamp(2.2rem, 5vw, 4.5rem)' }}
              >
                {words.map((word, i) => (
                  <motion.span
                    key={i}
                    className={word === 'visible.' ? 'text-amber-400' : ''}
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{
                      duration: 0.6,
                      delay: 0.3 + i * 0.06,
                      ease: [0.25, 0.46, 0.45, 0.94]
                    }}
                  >
                    {word}
                  </motion.span>
                ))}
              </h2>
            </div>

            <motion.p
              className="text-white/50 font-light leading-relaxed mb-6 max-w-md"
              style={{ fontSize: 'clamp(0.85rem, 1.5vw, 1rem)' }}
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              MVMT Studio was born from a single belief: dance belongs to everyone.
              From the streets of Mumbai to the global stage, we have trained thousands
              of artists to move with intention, power, and authenticity.
            </motion.p>

            <motion.p
              className="text-white/30 font-light leading-relaxed mb-10 max-w-md text-sm"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.95 }}
            >
              Our curriculum blends rigorous technical training with creative freedom.
              Because true movement has no ceiling.
            </motion.p>

            {/* Stats */}
            <motion.div
              className="grid grid-cols-3 gap-6 mb-10"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 1.1 }}
            >
              {[
                { n: '12+', l: 'Years' },
                { n: '5K+', l: 'Alumni' },
                { n: '24', l: 'Awards' },
              ].map(s => (
                <div key={s.l}>
                  <p className="stat-number" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}>{s.n}</p>
                  <p className="text-[10px] tracking-[0.25em] uppercase text-white/30 mt-1">{s.l}</p>
                </div>
              ))}
            </motion.div>

            <motion.button
              className="btn-primary"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 1.3 }}
            >
              <span>Our Story</span>
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  )
}
