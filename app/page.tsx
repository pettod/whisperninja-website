'use client'

import { useMemo, useState, useEffect } from 'react'
import Hero from '@/components/Hero'
import Features from '@/components/Features'
import Pricing from '@/components/Pricing'
import Footer from '@/components/Footer'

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
        <Features />
        <Pricing />
        <Footer />
      </div>
    </main>
  )
}

