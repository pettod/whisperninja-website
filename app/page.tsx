'use client'

import { useMemo, useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import Hero from '@/components/Hero'
import Features from '@/components/Features'
import Pricing from '@/components/Pricing'
import Footer from '@/components/Footer'
import MessagingDemo from '@/components/MessagingDemo'

export default function Home() {
  const [animationsComplete, setAnimationsComplete] = useState(false)
  
  // Generate star positions - shared across all sections
  const stars = useMemo(() => {
    const starArray = []
    const starCount = 150
    
    for (let i = 0; i < starCount; i++) {
      const size = Math.random() * 2 + 0.5
      const isBright = Math.random() > 0.85
      const isSlow = Math.random() > 0.7
      
      starArray.push({
        id: i,
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        size: `${size}px`,
        delay: `${Math.random() * 3}s`,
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
        <Hero />
        {/* Demo Video Section */}
        <section className="py-24 relative overflow-hidden">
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
              <p className="text-xl text-white/70 max-w-2xl mx-auto font-light leading-relaxed">
              </p>
            </motion.div>
            <video
              playsInline
              controls
              className="w-full rounded-xl shadow-2xl"
            >
              <source src="/demo.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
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

