'use client'

import { useMemo, useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import Hero from '@/components/Hero'
import Features from '@/components/Features'
import Pricing from '@/components/Pricing'
import Footer from '@/components/Footer'
import MessagingDemo from '@/components/MessagingDemo'
import Navbar from '@/components/Navbar'

export default function Home() {
  const [animationsComplete, setAnimationsComplete] = useState(false)
  
  // Generate star positions - shared across all sections
  // Using deterministic seeded random to avoid hydration mismatches
  const stars = useMemo(() => {
    const starArray = []
    const starCount = 150
    
    // Seeded random function for deterministic values
    const seededRandom = (seed: number) => {
      const x = Math.sin(seed) * 10000
      return x - Math.floor(x)
    }
    
    for (let i = 0; i < starCount; i++) {
      const seed = i * 137.508 // Golden angle multiplier for better distribution
      const size = Math.round((seededRandom(seed) * 2 + 0.5) * 1000) / 1000
      const isBright = seededRandom(seed + 1) > 0.85
      const isSlow = seededRandom(seed + 2) > 0.7
      
      starArray.push({
        id: i,
        left: `${Math.round(seededRandom(seed + 3) * 10000) / 100}%`,
        top: `${Math.round(seededRandom(seed + 4) * 10000) / 100}%`,
        size: `${size}px`,
        delay: `${Math.round(seededRandom(seed + 5) * 3000) / 1000}s`,
        bright: isBright,
        slow: isSlow,
      })
    }
    
    return starArray
  }, [])

  // Listen for animation completion from Hero component
  useEffect(() => {
    const handleAnimationComplete = () => {
      setAnimationsComplete(true)
    }
    
    window.addEventListener('hero-animation-complete', handleAnimationComplete)
    return () => window.removeEventListener('hero-animation-complete', handleAnimationComplete)
  }, [])

  return (
    <main className="min-h-screen relative">
      {/* Starry sky background - fixed position, visible across all sections */}
      <div className="fixed inset-0 pointer-events-none" style={{ zIndex: 1 }}>
        {stars.map((star) => (
          <div
            key={star.id}
            className={`star ${star.slow ? 'star-slow' : ''} ${star.bright ? 'star-bright' : ''}`}
            style={{
              left: star.left,
              top: star.top,
              width: star.size,
              height: star.size,
              animationDelay: star.delay,
              animationPlayState: animationsComplete ? 'paused' : 'running',
            }}
          />
        ))}
      </div>
      
      {/* Content sections - transparent backgrounds to show stars */}
      <div className="relative" style={{ zIndex: 2 }}>
        <Navbar />
        <Hero />
        {/* Demo Section */}
        <section id="demo" className="pt-24 pb-0 relative overflow-hidden">
          <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-20"
            >
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight">
                Demo
              </h2>
              <p className="text-lg md:text-xl text-white/70 font-light">
                Don't type, just speak
              </p>
            </motion.div>
          </div>
        </section>
        <MessagingDemo />
        <Features />
        <Pricing />
        <Footer />
      </div>
    </main>
  )
}

