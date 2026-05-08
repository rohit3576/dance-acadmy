import { useEffect, useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

export default function Hero() {
  const videoRef = useRef(null)
  const heroRef = useRef(null)

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {})
    }
  }, [])

  const { scrollY } = useScroll()

  // MUCH smoother cinematic motion
  const videoY = useTransform(scrollY, [0, 1000], [0, 45])

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.15,
      },
    },
  }

  const itemVariants = {
    hidden: {
      opacity: 0,
      y: 20,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.9,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  }

  const lineVariants = {
    hidden: {
      scaleX: 0,
    },
    visible: {
      scaleX: 1,
      transition: {
        duration: 1,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  }

  return (
    <section
      ref={heroRef}
      className="hero-section relative isolate w-full overflow-hidden"
    >
      {/* Background Media */}
      <motion.div
        className="absolute inset-0 z-0 overflow-hidden transform-gpu"
        style={{
          y: videoY,
          willChange: 'transform',
        }}
      >
        <video
          ref={videoRef}
          className="hero-media-frame absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/hero-poster.png"
        >
          <source
            src="/hero-dance-film.mp4"
            type="video/mp4"
          />
        </video>

        {/* Fallback */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('/hero-poster.png')`,
            zIndex: -1,
          }}
        />
      </motion.div>

      {/* Cinematic Overlay */}
      <div className="hero-readable-overlay absolute inset-0 z-10" />

      {/* Ambient Warm Glow */}
      <div
        className="absolute inset-0 z-10"
        style={{
          background:
            'radial-gradient(circle at 50% 40%, rgba(200,132,58,0.08) 0%, transparent 70%)',
        }}
      />

      {/* Content */}
      <motion.div
        className="hero-content absolute inset-0 z-20 mx-auto flex max-w-screen-2xl flex-col justify-center px-6 pb-24 md:px-12"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Kicker */}
        <motion.div
          className="hero-kicker mb-8 flex items-center gap-4"
          variants={itemVariants}
        >
          <motion.div
            className="h-px origin-left bg-amber-500"
            style={{ width: '42px' }}
            variants={lineVariants}
          />

          <p className="text-[10px] font-semibold uppercase tracking-[0.38em] text-amber-400 md:text-[11px]">
            Underground Movement / Mumbai
          </p>
        </motion.div>

        {/* Hero Title */}
        <div className="hero-title-wrap relative max-w-full overflow-hidden">
          <motion.h1
            className="hero-word font-display uppercase italic text-white"
            variants={itemVariants}
          >
            MOVE
          </motion.h1>
        </div>

        <div className="hero-line relative flex items-end gap-4 overflow-hidden md:gap-6">
          <motion.h1
            className="hero-word hero-word--accent font-display uppercase italic"
            style={{ color: 'var(--amber)' }}
            variants={itemVariants}
          >
            WITH
          </motion.h1>

          <motion.h1
            className="hero-word font-display uppercase italic text-white"
            variants={itemVariants}
          >
            PASSION
          </motion.h1>
        </div>

        {/* Support Text */}
        <motion.p
          className="hero-support mt-8 max-w-2xl font-editorial italic text-white/65"
          variants={itemVariants}
        >
          Where bodies speak the language of raw, unfiltered movement.
          Discover the artist within.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="hero-actions mt-10 flex flex-wrap gap-4"
          variants={itemVariants}
        >
          <button className="group relative overflow-hidden border border-amber-400/40 bg-amber-500 px-8 py-4 text-[10px] font-bold uppercase tracking-[0.24em] text-black transition-all duration-500 hover:bg-amber-400">
            Book Trial
          </button>

          <button className="group flex items-center gap-3 border border-white/15 bg-white/[0.02] px-8 py-4 text-[10px] font-bold uppercase tracking-[0.24em] text-white transition-all duration-500 hover:bg-white/[0.06]">
            <span className="flex h-5 w-5 items-center justify-center rounded-full border border-white/30">
              <svg
                width="6"
                height="7"
                viewBox="0 0 8 9"
                fill="currentColor"
              >
                <path d="M0 0.5L8 4.5L0 8.5V0.5Z" />
              </svg>
            </span>

            Watch Film
          </button>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-10 right-6 hidden flex-col items-center gap-4 md:right-12 md:flex"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            delay: 2,
            duration: 1,
          }}
        >
          <p className="mb-6 origin-center rotate-90 text-[9px] uppercase tracking-[0.4em] text-white/40">
            Scroll
          </p>

          <div className="relative h-16 w-px overflow-hidden bg-gradient-to-b from-amber-500/50 via-amber-500/20 to-transparent">
            <motion.div
              className="absolute left-0 right-0 top-0 bg-amber-400"
              style={{ height: '30%' }}
              animate={{ y: ['0%', '350%'] }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          </div>
        </motion.div>
      </motion.div>

      {/* Bottom Stats */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 z-30 hidden md:flex"
        style={{
          background: 'rgba(5,5,5,0.78)',
          backdropFilter: 'blur(20px)',
          borderTop: '1px solid rgba(255,255,255,0.05)',
        }}
        initial={{
          y: 80,
          opacity: 0,
        }}
        animate={{
          y: 0,
          opacity: 1,
        }}
        transition={{
          delay: 1.5,
          duration: 1,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        {[
          { num: '12+', label: 'Years of Experience' },
          { num: '5000+', label: 'Artists Trained' },
          { num: '24', label: 'Global Awards' },
          { num: '15+', label: 'Disciplines' },
        ].map((stat) => (
          <div
            key={stat.label}
            className="group flex flex-1 items-center gap-5 border-r border-white/5 px-10 py-6 transition-colors duration-500 hover:bg-white/[0.02] last:border-r-0"
          >
            <span className="font-display text-3xl tracking-tighter text-amber-500 transition-transform duration-500 group-hover:scale-110 md:text-4xl">
              {stat.num}
            </span>

            <span className="text-[10px] uppercase leading-tight tracking-[0.2em] text-white/50">
              {stat.label}
            </span>
          </div>
        ))}
      </motion.div>
    </section>
  )
}