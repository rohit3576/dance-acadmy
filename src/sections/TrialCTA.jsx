import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

export default function TrialCTA() {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-10%' })

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden isolate-layer"
      style={{ background: 'var(--deep-black)' }}
    >
      {/* Full-bleed image with overlay */}
      <div className="relative overflow-hidden" style={{ minHeight: 'clamp(420px, 60vw, 640px)' }}>
        <img
          src="https://images.unsplash.com/photo-1524594152303-9fd13543fe6e?w=1600&q=80"
          alt="Trial class"
          className="absolute inset-0 w-full h-full object-cover"
          loading="lazy"
        />

        {/* Gradient overlays */}
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(135deg, rgba(8,8,7,0.92) 0%, rgba(8,8,7,0.7) 50%, rgba(200,132,58,0.15) 100%)'
          }}
        />

        {/* Warm glow */}
        <div
          className="absolute bottom-0 right-0 w-1/2 h-full"
          style={{
            background: 'radial-gradient(ellipse at 80% 60%, rgba(200,132,58,0.12) 0%, transparent 70%)'
          }}
        />

        {/* Content */}
        <div className="relative z-10 h-full flex items-center px-6 md:px-12 lg:px-16 py-20 max-w-screen-2xl mx-auto">
          <div className="max-w-2xl">
            <motion.div
              className="flex items-center gap-3 mb-6"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
            >
              <div className="h-px w-8 bg-amber-500" />
              <p className="text-[10px] tracking-[0.35em] uppercase text-amber-400/70">
                Start Your Journey
              </p>
            </motion.div>

            <motion.h2
              className="font-display text-white leading-none mb-6"
              style={{ fontSize: 'clamp(2.8rem, 8vw, 7rem)' }}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, delay: 0.1 }}
            >
              YOUR FIRST
              <br />
              <span className="text-amber-400">CLASS IS FREE</span>
            </motion.h2>

            <motion.p
              className="text-white/50 font-light leading-relaxed mb-10 max-w-sm"
              style={{ fontSize: 'clamp(0.85rem, 1.5vw, 1rem)' }}
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.4 }}
            >
              Walk in. Move. No commitment required. Experience what MVMT is all about — completely free.
            </motion.p>

            <motion.div
              className="flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.55 }}
            >
              <button className="btn-primary text-xs px-8 py-4">
                <span>Book Free Trial</span>
              </button>
              <button className="btn-outline text-xs px-8 py-4">
                Call Us Now
              </button>
            </motion.div>

            {/* Fine print */}
            <motion.p
              className="mt-6 text-[9px] tracking-[0.2em] uppercase text-white/20"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.7 }}
            >
              No credit card · No commitment · First class free
            </motion.p>
          </div>
        </div>
      </div>
    </section>
  )
}
