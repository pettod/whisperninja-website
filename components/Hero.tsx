'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { useState, useEffect } from 'react'

const titleText = "Write 4x faster, without\na keyboard."
const dmgDownloadLink = process.env.DMG_DOWNLOAD_LINK || 'https://whisperninja.s3.eu-west-2.amazonaws.com/WhisperNinja.dmg'

export default function Hero() {
  const [showText, setShowText] = useState(false)
  const [displayedText, setDisplayedText] = useState('')
  const [currentIndex, setCurrentIndex] = useState(0)
  const [animationComplete, setAnimationComplete] = useState(false)
  const [showLogo, setShowLogo] = useState(false)
  const [showSubtitle, setShowSubtitle] = useState(false)
  const [showButton, setShowButton] = useState(false)

  useEffect(() => {
    // Show waves first, then transition to text (only once on page load)
    const waveTimer = setTimeout(() => {
      setShowText(true)
    }, 2500) // Show waves for 2.5 seconds

    return () => clearTimeout(waveTimer)
  }, [])

  useEffect(() => {
    if (!showText) return

    if (currentIndex < titleText.length) {
      const timer = setTimeout(() => {
        setDisplayedText(titleText.slice(0, currentIndex + 1))
        setCurrentIndex(currentIndex + 1)
      }, 50) // Fast letter-by-letter appearance

      return () => clearTimeout(timer)
    } else {
      // Animation complete - show other elements in sequence
      const completeTimer = setTimeout(() => {
        setAnimationComplete(true)
        // Show logo first
        setShowLogo(true)
        // Then show subtitle after delay
        setTimeout(() => {
          setShowSubtitle(true)
          // Finally show button after another delay
          setTimeout(() => {
            setShowButton(true)
            // Dispatch event to signal all animations are complete
            window.dispatchEvent(new CustomEvent('hero-animation-complete'))
          }, 300)
        }, 300)
      }, 500)

      return () => clearTimeout(completeTimer)
    }
  }, [showText, currentIndex])
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Subtle grid pattern overlay */}
      <motion.div 
        className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.03)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)]"
        initial={{ opacity: 0 }}
        animate={{ opacity: showLogo ? 1 : 0 }}
        transition={{ duration: 0.6 }}
      ></motion.div>
      
      {/* Bright orange-yellow glowing bubble behind logo */}
      <motion.div 
        className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-[5%] sm:-translate-y-[15%] lg:-translate-y-[25%] w-[360px] h-[360px] sm:w-[480px] sm:h-[480px] lg:w-[600px] lg:h-[600px] rounded-full pointer-events-none blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(255, 217, 51, 0.5) 0%, rgba(255, 153, 0, 0.35) 25%, rgba(255, 128, 0, 0.2) 50%, transparent 75%)',
          filter: 'blur(80px)',
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: showLogo ? 1 : 0 }}
        transition={{ duration: 0.6 }}
      ></motion.div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="flex justify-center mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: showLogo ? 1 : 0, y: showLogo ? 0 : 20 }}
            transition={{ duration: 0.6 }}
          >
            <Image
              src="/logo.png"
              alt="WhisperNinja Logo"
              width={240}
              height={240}
              className="object-contain w-32 h-32 sm:w-48 sm:h-48 lg:w-60 lg:h-60"
              priority
            />
          </motion.div>
          <div className="mb-6 overflow-visible" style={{ paddingBottom: '0.0em' }}>
            {/* Audio Waves - only render when visible to save CPU */}
            {!showText && (
            <div className="flex items-center justify-center gap-2 mb-8 h-32">
              {[...Array(50)].map((_, i) => {
                // Generate stable random values for each bar based on index
                const seed = (i * 7 + 13) % 100
                const baseHeight = 20 + (i % 10) * 6
                const maxHeight = baseHeight + 70
                const variation1 = 0.3 + (seed * 0.003)
                const variation2 = 0.5 + (seed * 0.004)
                const variation3 = 0.8 + (seed * 0.005)
                const variation4 = 0.6 + (seed * 0.0035)
                const variation5 = 0.4 + (seed * 0.004)
                
                const scales = [
                  variation1,
                  variation2,
                  variation3,
                  variation4,
                  variation5,
                  variation2,
                  variation1,
                ]
                
                const duration = 0.4 + (seed % 3) * 0.1
                
                return (
                  <motion.div
                    key={i}
                    className="rounded-full relative self-center"
                    style={{
                      width: '4px',
                      height: `${baseHeight}px`,
                      background: 'white',
                      transformOrigin: 'center',
                    }}
                    initial={{ scaleY: 0.3 }}
                    animate={{
                      scaleY: scales,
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
            )}

            {/* Text appearing letter by letter */}
            <div className={`${showText ? 'opacity-100 h-auto' : 'opacity-0 h-0'} transition-all duration-500`}>
              <motion.h1 
                className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight"
                style={{
                  color: currentIndex < titleText.length ? 'white' : 'transparent',
                  textShadow: '0 2px 4px rgba(0,0,0,0.3), 0 0 40px rgba(255,255,255,0.2), 0 4px 8px rgba(0,0,0,0.4), 0 0 60px rgba(255,255,255,0.1)',
                  filter: 'drop-shadow(0 4px 12px rgba(0,0,0,0.3))',
                  lineHeight: '1.2',
                  overflow: 'visible',
                  transition: currentIndex >= titleText.length 
                    ? 'color 0.8s ease-in-out' 
                    : 'none',
                }}
                initial={{ opacity: 0 }}
                animate={{ opacity: showText ? 1 : 0 }}
                transition={{ duration: 0.3 }}
              >
                {displayedText.split('\n').map((line, lineIndex, lines) => {
                  // Calculate character position: count all chars in previous lines plus newline chars
                  let charsBeforeThisLine = 0
                  for (let i = 0; i < lineIndex; i++) {
                    charsBeforeThisLine += lines[i].length + 1 // +1 for the newline character
                  }
                  
                  // Show cursor at the end of the current line being typed
                  const showCursorOnThisLine = currentIndex < titleText.length && 
                    currentIndex >= charsBeforeThisLine && 
                    currentIndex <= charsBeforeThisLine + line.length
                  
                  return (
                    <span 
                      key={lineIndex}
                        style={{
                          backgroundImage: showLogo && currentIndex >= titleText.length 
                            ? (lineIndex === 0 
                                ? 'linear-gradient(90deg, #FFFFFF 0%, #FFFFFF 35%, rgba(255, 217, 51, 1) 45%, rgba(255, 153, 0, 1) 50%, rgba(255, 217, 51, 1) 55%, #FFFFFF 65%, #FFFFFF 100%)' 
                                : 'linear-gradient(90deg, #C0C0C0 0%, #FFFFFF 50%, #A0A0A0 100%)')
                            : 'none',
                          WebkitBackgroundClip: showLogo && currentIndex >= titleText.length ? 'text' : 'unset',
                          WebkitTextFillColor: showLogo && currentIndex >= titleText.length ? 'transparent' : 'white',
                          backgroundClip: showLogo && currentIndex >= titleText.length ? 'text' : 'unset',
                          color: showLogo && currentIndex >= titleText.length ? 'transparent' : 'white',
                          display: 'inline-block',
                          width: '100%',
                          transition: showLogo && currentIndex >= titleText.length 
                            ? 'background-image 0.8s ease-in-out, -webkit-background-clip 0.8s ease-in-out, background-clip 0.8s ease-in-out, -webkit-text-fill-color 0.8s ease-in-out' 
                            : 'none',
                        }}
                    >
                      {line}
                      {showCursorOnThisLine && (
                        <motion.span
                          className="inline-block w-1 ml-1"
                          style={{ 
                            backgroundColor: 'white',
                            height: '1em',
                            verticalAlign: 'middle',
                          }}
                          animate={{ opacity: [1, 0] }}
                          transition={{ duration: 0.8, repeat: Infinity, ease: 'easeInOut' }}
                        />
                      )}
                      {lineIndex < lines.length - 1 && <br />}
                    </span>
                  )
                })}
              </motion.h1>
            </div>
          </div>
          <motion.p 
            className="text-xl md:text-2xl lg:text-3xl text-white mb-8 max-w-3xl mx-auto font-light leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: showSubtitle ? 1 : 0, y: showSubtitle ? 0 : 20 }}
            transition={{ duration: 0.6 }}
          >
          </motion.p>
          <motion.p 
            className="text-lg text-white/70 mb-12 max-w-2xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: showSubtitle ? 1 : 0, y: showSubtitle ? 0 : 20 }}
            transition={{ duration: 0.6 }}
          >
            AI powered voice-to-text in any app.
            <br />
            100% private, 100 languages.
          </motion.p>
          
          <motion.div 
            className="flex justify-center items-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: showButton ? 1 : 0, y: showButton ? 0 : 20 }}
            transition={{ duration: 0.6 }}
          >
            <motion.button
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                window.location.href = dmgDownloadLink
              }}
              className="bg-gray-200 text-black px-10 py-5 font-semibold text-lg rounded-xl flex items-center gap-3 shadow-md border border-gray-300 cursor-pointer transition-all duration-[300ms] ease-in-out hover:bg-white hover:border-gray-400"
            >
              <svg 
                className="w-5 h-5" 
                fill="currentColor" 
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M22 17.607c-.786 2.28-3.139 6.317-5.563 6.361-1.608.031-2.125-.953-3.963-.953-1.837 0-2.412.923-3.932.983-2.572.099-6.542-5.827-6.542-10.995 0-4.747 3.308-7.1 6.198-7.143 1.55-.028 3.014 1.045 3.959 1.045.949 0 2.727-1.29 4.596-1.101.782.033 2.979.315 4.389 2.377-3.741 2.442-3.158 7.549.858 9.426zm-5.222-17.607c-2.826.114-5.132 3.079-4.81 5.531 2.612.203 5.118-2.725 4.81-5.531z" />
              </svg>
              Download (Beta)
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

