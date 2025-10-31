'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'

const sampleText = "Write 3x faster, without losing a thought."

export default function VoiceToTextAnimation() {
  const [showText, setShowText] = useState(false)
  const [displayedText, setDisplayedText] = useState('')
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    // Start with waves
    const waveTimer = setTimeout(() => {
      setShowText(true)
    }, 5000) // Show waves for 5 seconds

    return () => clearTimeout(waveTimer)
  }, [])

  useEffect(() => {
    if (!showText) return

    if (currentIndex < sampleText.length) {
      const timer = setTimeout(() => {
        setDisplayedText(sampleText.slice(0, currentIndex + 1))
        setCurrentIndex(currentIndex + 1)
      }, 50) // Fast letter-by-letter appearance

      return () => clearTimeout(timer)
    } else {
      // Text complete - reset after delay
      const resetTimer = setTimeout(() => {
        setShowText(false)
        setDisplayedText('')
        setCurrentIndex(0)
        // Restart cycle after a brief pause
        setTimeout(() => {
          setShowText(true)
        }, 1500)
      }, 2000)

      return () => clearTimeout(resetTimer)
    }
  }, [showText, currentIndex])

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center justify-center min-h-[300px]"
        >
          {/* Audio Waves */}
          <div className={`flex items-end justify-center gap-2 mb-8 ${showText ? 'opacity-0 h-0' : 'opacity-100 h-32'} transition-all duration-500`}>
            {[...Array(50)].map((_, i) => {
              // Generate stable random values for each bar based on index
              const seed = (i * 7 + 13) % 100
              const baseHeight = 20 + (i % 10) * 6
              const variation1 = baseHeight + (seed * 0.5)
              const variation2 = baseHeight + (seed * 0.7) + 30
              const variation3 = baseHeight + (seed * 0.8) + 50
              const variation4 = baseHeight + (seed * 0.6) + 20
              const variation5 = baseHeight + (seed * 0.4) + 40
              
              const heights = [
                `${variation1}px`,
                `${variation2}px`,
                `${variation3}px`,
                `${variation4}px`,
                `${variation5}px`,
                `${variation2}px`,
                `${variation1}px`,
              ]
              
              const duration = 0.4 + (seed % 3) * 0.1
              
              return (
                <motion.div
                  key={i}
                  className="rounded-full relative"
                  style={{
                    width: '4px',
                    minHeight: '15px',
                    background: 'linear-gradient(to top, rgba(255, 255, 255, 0.9), rgba(255, 255, 255, 0.6), rgba(255, 255, 255, 0.4))',
                    boxShadow: '0 0 8px rgba(255, 255, 255, 0.5), 0 0 16px rgba(255, 255, 255, 0.3)',
                  }}
                  initial={{ height: '15px' }}
                  animate={{
                    height: heights,
                  }}
                  transition={{
                    duration: duration,
                    repeat: Infinity,
                    delay: i * 0.03,
                    ease: 'easeInOut',
                  }}
                />
              )
            })}
          </div>

          {/* Text appearing letter by letter */}
          <div className={`text-center ${showText ? 'opacity-100 h-auto' : 'opacity-0 h-0'} transition-all duration-500`}>
            <motion.h3
              className="text-3xl md:text-4xl lg:text-5xl font-bold text-white tracking-tight"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              {displayedText}
              {currentIndex < sampleText.length && (
                <motion.span
                  className="inline-block w-0.5 h-12 bg-white ml-1"
                  animate={{ opacity: [1, 0] }}
                  transition={{ duration: 0.8, repeat: Infinity, ease: 'easeInOut' }}
                />
              )}
            </motion.h3>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

