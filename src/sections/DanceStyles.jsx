import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const danceStyles = [
  {
    id: 1,
    title: 'Hip Hop',
    subtitle: 'Street / Urban',
    description: 'Raw energy meets precise technique. The culture lives here.',
    level: 'All Levels',
    sessions: '18 sessions/week',
    color: '#c8843a',
    image: 'https://images.unsplash.com/photo-1547153760-18fc86324498?w=800&q=80',
    number: '01',
  },
  {
    id: 2,
    title: 'Contemporary',
    subtitle: 'Modern / Fusion',
    description: 'Push boundaries. Blur the lines of form and feeling.',
    level: 'Intermediate+',
    sessions: '12 sessions/week',
    color: '#8b6a4a',
    image: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=800&q=80',
    number: '02',
  },
  {
    id: 3,
    title: 'Bollywood',
    subtitle: 'Classical / Filmi',
    description: 'Celebrate the vibrance of Indian movement traditions.',
    level: 'All Levels',
    sessions: '15 sessions/week',
    color: '#a87040',
    image: 'https://images.unsplash.com/photo-1504609773096-104ff2c73ba4?w=800&q=80',
    number: '03',
  },
  {
    id: 4,
    title: 'Salsa',
    subtitle: 'Latin / Partner',
    description: 'Fire and rhythm. The language of two bodies as one.',
    level: 'Beginner+',
    sessions: '10 sessions/week',
    color: '#b05030',
    image: 'https://images.unsplash.com/photo-1545959570-a94084071b5d?w=800&q=80',
    number: '04',
  },
  {
    id: 5,
    title: 'Breaking',
    subtitle: 'B-Boy / B-Girl',
    description: 'Power. Strength. The ultimate physical expression.',
    level: 'Intermediate',
    sessions: '8 sessions/week',
    color: '#705030',
    image: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=800&q=80',
    number: '05',
  },
]

function DanceCard({ style, index }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-10%' })

  return (
    <motion.div
      ref={ref}
      className="dance-card group relative flex-shrink-0 rounded-none overflow-hidden isolate"
      style={{
        width: 'clamp(280px, 32vw, 420px)',
        height: 'clamp(400px, 58vw, 560px)',
      }}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.8,
        delay: index * 0.1,
        ease: [0.22, 1, 0.36, 1]
      }}
    >
      {/* Background Image with Hover Scale */}
      <motion.img
        src={style.image}
        alt={style.title}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
        loading="lazy"
      />

      {/* Cinematic Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500" />
      
      {/* Subtle Hover Glow */}
      <div 
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
        style={{ 
          background: `radial-gradient(circle at center, ${style.color}15 0%, transparent 70%)` 
        }} 
      />

      {/* Number overlay */}
      <div
        className="absolute top-6 right-6 z-10 font-display text-white/10 leading-none select-none"
        style={{ fontSize: 'clamp(4rem, 8vw, 7rem)' }}
      >
        {style.number}
      </div>

      {/* Content */}
      <div className="absolute inset-0 z-20 flex flex-col justify-end p-8 md:p-10">
        <p 
          className="text-[10px] tracking-[0.4em] uppercase mb-3 font-semibold" 
          style={{ color: style.color }}
        >
          {style.subtitle}
        </p>

        <h3
          className="font-display text-white leading-[0.85] uppercase mb-4 break-words"
          style={{ 
            fontSize: 'clamp(2.5rem, 4.5vw, 5.5rem)',
            maxWidth: '100%' 
          }}
        >
          {style.title}
        </h3>

        <div className="overflow-hidden">
          <p className="text-white/60 text-xs md:text-sm leading-relaxed mb-6 font-light max-w-[240px] transform translate-y-0 group-hover:text-white/80 transition-colors duration-500">
            {style.description}
          </p>
        </div>

        <div className="flex items-center justify-between border-t border-white/10 pt-6">
          <div>
            <p className="text-[9px] tracking-[0.25em] uppercase text-white/30 mb-1">Level</p>
            <p className="text-[12px] text-white/80 font-medium tracking-wide">{style.level}</p>
          </div>
          <div className="text-right">
            <p className="text-[9px] tracking-[0.25em] uppercase text-white/30 mb-1">Schedule</p>
            <p className="text-[12px] text-white/80 font-medium tracking-wide">{style.sessions}</p>
          </div>
        </div>

        <div className="mt-6 flex items-center gap-3 group/btn cursor-pointer">
          <span className="text-[10px] tracking-[0.3em] uppercase text-amber-400/80 group-hover/btn:text-amber-400 transition-colors duration-300">
            Explore Class
          </span>
          <motion.svg 
            width="18" height="12" viewBox="0 0 16 10" fill="none"
            animate={{ x: [0, 5, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <path d="M0 5H14M10 1L14 5L10 9" stroke={style.color} strokeWidth="1.5"/>
          </motion.svg>
        </div>
      </div>
    </motion.div>
  )
}

export default function DanceStyles() {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-15%' })

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden isolate-layer py-20 md:py-28"
      style={{ background: 'var(--deep-black)' }}
    >
      {/* Section header */}
      <div className="px-6 md:px-12 lg:px-16 max-w-screen-2xl mx-auto mb-12 md:mb-16">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <motion.div
              className="flex items-center gap-3 mb-4"
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7 }}
            >
              <div className="h-px w-8 bg-amber-500" />
              <p className="text-[10px] tracking-[0.35em] uppercase text-amber-400/70">
                Our Disciplines
              </p>
            </motion.div>

            <motion.h2
              className="section-headline font-display text-white"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1 }}
            >
              DANCE
              <br />
              <span className="text-amber-400">STYLES</span>
            </motion.h2>
          </div>

          <motion.p
            className="font-editorial italic text-white/40 text-base max-w-xs leading-relaxed"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Five disciplines, one philosophy — movement as a form of truth.
          </motion.p>
        </div>
      </div>

      {/* Cards horizontal scroll */}
      <div
        className="flex gap-4 md:gap-6 overflow-x-auto pb-8 px-6 md:px-12 lg:px-16 hide-scroll"
        style={{
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
        }}
      >
        <style>{`.hide-scroll::-webkit-scrollbar { display: none; }`}</style>
        {danceStyles.map((style, i) => (
          <DanceCard key={style.id} style={style} index={i} />
        ))}

        {/* End CTA card */}
        <motion.div
          className="flex-shrink-0 flex flex-col items-center justify-center border rounded-none group cursor-pointer overflow-hidden relative"
          style={{
            width: 'clamp(240px, 25vw, 320px)',
            height: 'clamp(400px, 58vw, 560px)',
            borderColor: 'rgba(200,132,58,0.2)',
            background: 'rgba(200,132,58,0.03)'
          }}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
        >
          {/* Hover Glow */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-amber-500/5" />
          
          <div className="text-center px-8 relative z-10">
            <motion.p 
              className="font-display text-amber-500/40 text-4xl mb-4 group-hover:text-amber-500/80 transition-colors duration-500"
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              +8
            </motion.p>
            <p className="text-[10px] tracking-[0.3em] uppercase text-white/40 mb-8 font-medium">More Disciplines</p>
            <button className="px-6 py-3 border border-amber-500/30 text-amber-500 text-[9px] uppercase tracking-[0.2em] hover:bg-amber-500 hover:text-black transition-all duration-300">
              View All Styles
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
