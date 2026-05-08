import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

const schedule = {
  Mon: [
    { time: '07:00', name: 'Hip Hop Fundamentals', level: 'Beginner', instructor: 'Arjun Mehta', duration: '60 min' },
    { time: '10:00', name: 'Contemporary Flow', level: 'All Levels', instructor: 'Priya Sharma', duration: '75 min' },
    { time: '17:00', name: 'Bollywood Basics', level: 'Beginner', instructor: 'Riya Kapoor', duration: '60 min' },
    { time: '19:30', name: 'Breaking Cypher', level: 'Advanced', instructor: 'Arjun Mehta', duration: '90 min' },
  ],
  Tue: [
    { time: '08:00', name: 'Salsa Foundations', level: 'Beginner', instructor: 'Carlos Nair', duration: '60 min' },
    { time: '12:00', name: 'Hip Hop Intermediate', level: 'Intermediate', instructor: 'Arjun Mehta', duration: '75 min' },
    { time: '18:00', name: 'Contemporary Intensive', level: 'Advanced', instructor: 'Priya Sharma', duration: '90 min' },
  ],
  Wed: [
    { time: '07:00', name: 'Morning Flow', level: 'All Levels', instructor: 'Priya Sharma', duration: '45 min' },
    { time: '16:00', name: 'Bollywood Fusion', level: 'Intermediate', instructor: 'Riya Kapoor', duration: '75 min' },
    { time: '19:00', name: 'Salsa Social Night', level: 'All Levels', instructor: 'Carlos Nair', duration: '120 min' },
  ],
  Thu: [
    { time: '09:00', name: 'Hip Hop Advanced', level: 'Advanced', instructor: 'Arjun Mehta', duration: '90 min' },
    { time: '17:30', name: 'Breaking Power Moves', level: 'Intermediate', instructor: 'Arjun Mehta', duration: '75 min' },
    { time: '20:00', name: 'Contemporary After Dark', level: 'All Levels', instructor: 'Priya Sharma', duration: '60 min' },
  ],
  Fri: [
    { time: '07:00', name: 'Friday Flow', level: 'All Levels', instructor: 'Various', duration: '60 min' },
    { time: '15:00', name: 'Bollywood Intensive', level: 'Advanced', instructor: 'Riya Kapoor', duration: '90 min' },
    { time: '18:00', name: 'Salsa Friday', level: 'Beginner+', instructor: 'Carlos Nair', duration: '75 min' },
    { time: '20:30', name: 'Hip Hop Showcase Prep', level: 'All', instructor: 'Arjun Mehta', duration: '90 min' },
  ],
  Sat: [
    { time: '09:00', name: 'Weekend Warriors', level: 'All Levels', instructor: 'Various', duration: '90 min' },
    { time: '11:30', name: 'Open Style Cypher', level: 'All', instructor: 'Studio Artists', duration: '120 min' },
    { time: '15:00', name: 'Contemporary Workshop', level: 'Intermediate', instructor: 'Priya Sharma', duration: '120 min' },
  ],
  Sun: [
    { time: '10:00', name: 'Sunday Bollywood', level: 'All Levels', instructor: 'Riya Kapoor', duration: '90 min' },
    { time: '14:00', name: 'Freestyle Session', level: 'All', instructor: 'Open', duration: '60 min' },
  ],
}

const levelColors = {
  'Beginner': 'text-green-400/70',
  'Beginner+': 'text-green-400/70',
  'All Levels': 'text-amber-400/70',
  'All': 'text-amber-400/70',
  'Intermediate': 'text-orange-400/70',
  'Intermediate+': 'text-orange-400/70',
  'Advanced': 'text-red-400/70',
}

export default function Schedule() {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-15%' })
  const [activeDay, setActiveDay] = useState('Mon')

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden isolate-layer py-24 md:py-32"
      style={{ background: 'var(--deep-black)' }}
    >
      <div className="px-6 md:px-12 lg:px-16 max-w-screen-2xl mx-auto">
        {/* Header */}
        <div className="mb-12 md:mb-16">
          <motion.div
            className="flex items-center gap-3 mb-4"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
          >
            <div className="h-px w-8 bg-amber-500" />
            <p className="text-[10px] tracking-[0.35em] uppercase text-amber-400/70">Weekly Program</p>
          </motion.div>

          <motion.h2
            className="section-headline font-display text-white"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
          >
            CLASS
            <br />
            <span className="text-amber-400">SCHEDULE</span>
          </motion.h2>
        </div>

        {/* Day selector */}
        <motion.div
          className="flex gap-1 md:gap-2 overflow-x-auto pb-2 mb-8"
          style={{ scrollbarWidth: 'none' }}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3 }}
        >
          {days.map(day => (
            <button
              key={day}
              onClick={() => setActiveDay(day)}
              className={`flex-shrink-0 px-5 py-2.5 text-[10px] tracking-[0.2em] uppercase font-medium transition-all duration-300 ${
                activeDay === day
                  ? 'bg-amber-500 text-black'
                  : 'text-white/40 hover:text-white/70'
              }`}
              style={activeDay !== day ? { border: '1px solid rgba(255,255,255,0.08)' } : {}}
            >
              {day}
            </button>
          ))}
        </motion.div>

        {/* Classes list */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeDay}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="space-y-2"
          >
            {schedule[activeDay].map((cls, i) => (
              <motion.div
                key={cls.name + cls.time}
                className="flex flex-wrap md:flex-nowrap items-center gap-4 md:gap-6 p-4 md:p-5 group cursor-pointer transition-all duration-300"
                style={{
                  border: '1px solid rgba(255,255,255,0.05)',
                  background: 'rgba(255,255,255,0.02)'
                }}
                whileHover={{ backgroundColor: 'rgba(200,132,58,0.05)', borderColor: 'rgba(200,132,58,0.2)' }}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.07 }}
              >
                {/* Time */}
                <div className="w-14 flex-shrink-0">
                  <p className="font-display text-amber-400 text-lg leading-none">{cls.time}</p>
                </div>

                {/* Name */}
                <div className="flex-1 min-w-0">
                  <p
                    className="font-display text-white tracking-wider truncate"
                    style={{ fontSize: 'clamp(0.9rem, 2vw, 1.2rem)' }}
                  >
                    {cls.name}
                  </p>
                  <p className="text-[10px] text-white/30 mt-0.5">{cls.instructor}</p>
                </div>

                {/* Level */}
                <div className="hidden md:block w-28 flex-shrink-0">
                  <p className={`text-[10px] tracking-[0.15em] uppercase font-medium ${levelColors[cls.level] || 'text-white/40'}`}>
                    {cls.level}
                  </p>
                </div>

                {/* Duration */}
                <div className="hidden md:block w-16 flex-shrink-0 text-right">
                  <p className="text-[10px] tracking-[0.15em] text-white/30">{cls.duration}</p>
                </div>

                {/* Book btn */}
                <button className="flex-shrink-0 px-4 py-2 text-[9px] tracking-[0.2em] uppercase text-amber-400/70 transition-all duration-300 group-hover:text-amber-400"
                  style={{ border: '1px solid rgba(200,132,58,0.2)' }}
                >
                  Book
                </button>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* CTA */}
        <motion.div
          className="mt-10 flex flex-wrap gap-4 items-center"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
        >
          <button className="btn-primary">
            <span>Download Full Schedule</span>
          </button>
          <p className="text-[10px] tracking-[0.15em] text-white/30 uppercase">
            New classes added monthly
          </p>
        </motion.div>
      </div>
    </section>
  )
}
