import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const instructors = [
  {
    name: 'Arjun Mehta',
    role: 'Hip Hop / Breaking',
    since: '2014',
    image: 'https://images.unsplash.com/photo-1547153760-18fc86324498?w=600&q=80',
    award: 'National Battle Champion',
  },
  {
    name: 'Priya Sharma',
    role: 'Contemporary / Modern',
    since: '2016',
    image: 'https://images.unsplash.com/photo-1518834107812-67b0b7c58434?w=600&q=80',
    award: 'IFDF Silver Medalist',
  },
  {
    name: 'Riya Kapoor',
    role: 'Bollywood / Classical',
    since: '2015',
    image: 'https://images.unsplash.com/photo-1504609773096-104ff2c73ba4?w=600&q=80',
    award: 'Mumbai Dance Fest Winner',
  },
  {
    name: 'Carlos Nair',
    role: 'Salsa / Latin',
    since: '2018',
    image: 'https://images.unsplash.com/photo-1545959570-a94084071b5d?w=600&q=80',
    award: 'World Salsa Federation',
  },
]

function InstructorCard({ instructor, index }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-5%' })

  return (
    <motion.div
      ref={ref}
      className="relative overflow-hidden group cursor-pointer isolate"
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 1, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Image */}
      <div
        className="relative overflow-hidden"
        style={{ aspectRatio: '3/4' }}
      >
        <motion.img
          src={instructor.image}
          alt={instructor.name}
          className="w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-110"
          loading="lazy"
        />
        
        {/* Cinematic Gradient Overlay */}
        <div
          className="absolute inset-0 transition-opacity duration-700 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80 group-hover:opacity-90"
        />

        {/* Subtle Hover Glow */}
        <div 
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none"
          style={{ 
            background: 'radial-gradient(circle at 50% 50%, rgba(200,132,58,0.1) 0%, transparent 70%)' 
          }} 
        />

        {/* Award badge */}
        <div
          className="absolute top-4 left-4 px-3 py-1.5 text-[9px] tracking-[0.2em] uppercase text-amber-400 z-10"
          style={{
            background: 'rgba(8,8,7,0.8)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(200,132,58,0.3)'
          }}
        >
          {instructor.award}
        </div>

        {/* Info */}
        <div className="absolute bottom-0 left-0 right-0 p-6 z-10">
          <p className="text-[10px] tracking-[0.3em] uppercase text-amber-500/80 mb-2 font-medium">
            {instructor.role}
          </p>
          <h3
            className="font-display text-white tracking-wide leading-none uppercase"
            style={{ fontSize: 'clamp(1.5rem, 3.5vw, 2.2rem)' }}
          >
            {instructor.name}
          </h3>
          <p className="text-[10px] tracking-[0.1em] text-white/40 mt-3 font-light">
            At MVMT since {instructor.since}
          </p>
        </div>
      </div>
    </motion.div>
  )
}

export default function Instructors() {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-15%' })

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden isolate-layer py-24 md:py-32"
      style={{ background: '#0a0908' }}
    >
      <div className="px-6 md:px-12 lg:px-16 max-w-screen-2xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 md:mb-16">
          <div>
            <motion.div
              className="flex items-center gap-3 mb-4"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.7 }}
            >
              <div className="h-px w-8 bg-amber-500" />
              <p className="text-[10px] tracking-[0.35em] uppercase text-amber-400/70">
                The Artists
              </p>
            </motion.div>

            <motion.h2
              className="section-headline font-display text-white"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1 }}
            >
              MEET THE
              <br />
              <span className="text-amber-400">MASTERS</span>
            </motion.h2>
          </div>

          <motion.a
            href="#"
            className="btn-outline self-start md:self-auto text-[10px]"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.4 }}
          >
            All Instructors
          </motion.a>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
          {instructors.map((instructor, i) => (
            <InstructorCard key={instructor.name} instructor={instructor} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
