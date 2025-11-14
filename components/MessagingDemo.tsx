'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect, useRef } from 'react'
import Image from 'next/image'

interface Message {
  id: number
  text: string
  sender: 'mom' | 'you'
  timestamp: string
}

export default function MessagingDemo() {
  const [messages, setMessages] = useState<Message[]>([])
  const [isRecording, setIsRecording] = useState(false)
  const [transcribedText, setTranscribedText] = useState('')
  const [showWaves, setShowWaves] = useState(false)
  const [animationStep, setAnimationStep] = useState(0)
  const [hasStarted, setHasStarted] = useState(false)
  const [showVideo, setShowVideo] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const messagesContainerRef = useRef<HTMLDivElement>(null)

  // Detect when component comes into view
  useEffect(() => {
    const currentRef = containerRef.current
    if (!currentRef || hasStarted) return

    let hasTriggered = false

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasTriggered) {
            hasTriggered = true
            setHasStarted(true)
            observer.disconnect()
          }
        })
      },
      {
        threshold: 0.3, // Start when 30% is visible
        rootMargin: '-50px', // Start a bit before fully in view
      }
    )

    observer.observe(currentRef)

    return () => {
      observer.disconnect()
    }
  }, [hasStarted])

  useEffect(() => {
    if (!hasStarted) return

    let isMounted = true
    
    const sequence = async () => {
      if (!isMounted) return
      
      // Start with empty chat, then mom sends first message
      await new Promise(resolve => setTimeout(resolve, 1000))
      if (!isMounted) return
      
      setMessages([
        {
          id: 1,
          text: "Hey! How's your day going? ❤️",
          sender: "mom",
          timestamp: "2:30 PM"
        }
      ])
      
      // Wait a bit, then start recording
      await new Promise(resolve => setTimeout(resolve, 1500))
      if (!isMounted) return
      
      setAnimationStep(1)
      setIsRecording(true)
      setShowWaves(true)

      // Simulate talking/recording for 3 seconds
      await new Promise(resolve => setTimeout(resolve, 3000))
      if (!isMounted) return
      
      // Stop recording, show transcribed text
      setAnimationStep(2)
      setIsRecording(false)
      setShowWaves(false)
      
      // Pop up the transcribed text smoothly
      const textToType = "Thanks mom! Everything is great, just been busy with work."
      // Small delay before text appears
      await new Promise(resolve => setTimeout(resolve, 200))
      if (!isMounted) return
      setTranscribedText(textToType)
      
      // Longer pause after text is added, then press button
      await new Promise(resolve => setTimeout(resolve, 2000))
      if (!isMounted) return
      setAnimationStep(3)

      // Send message after button press
      await new Promise(resolve => setTimeout(resolve, 500))
      if (!isMounted) return
      
      setMessages(prev => {
        const newMessage: Message = {
          id: prev.length + 1,
          text: textToType,
          sender: "you",
          timestamp: "2:32 PM"
        }
        return [...prev, newMessage]
      })
      setTranscribedText('')
      setAnimationStep(0)
      
      // Wait, then mom responds
      await new Promise(resolve => setTimeout(resolve, 2000))
      if (!isMounted) return
      
      setMessages(prev => {
        const momMessage: Message = {
          id: prev.length + 1,
          text: "That's great to hear! Let me know if you need anything 😊",
          sender: "mom",
          timestamp: "2:33 PM"
        }
        return [...prev, momMessage]
      })
      
      // Wait, then start recording again for user's second response
      await new Promise(resolve => setTimeout(resolve, 2000))
      if (!isMounted) return
      
      setAnimationStep(1)
      setIsRecording(true)
      setShowWaves(true)

      // Simulate talking/recording for 3 seconds
      await new Promise(resolve => setTimeout(resolve, 3000))
      if (!isMounted) return
      
      // Stop recording, show transcribed text
      setAnimationStep(2)
      setIsRecording(false)
      setShowWaves(false)
      
      // Pop up the second transcribed text smoothly
      const textToType2 = "Thanks mom! I'll let you know."
      await new Promise(resolve => setTimeout(resolve, 200))
      if (!isMounted) return
      setTranscribedText(textToType2)
      
      // Wait, then press button
      await new Promise(resolve => setTimeout(resolve, 2000))
      if (!isMounted) return
      setAnimationStep(3)

      // Send second message after button press
      await new Promise(resolve => setTimeout(resolve, 500))
      if (!isMounted) return
      
      setMessages(prev => {
        const newMessage: Message = {
          id: prev.length + 1,
          text: textToType2,
          sender: "you",
          timestamp: "2:34 PM"
        }
        return [...prev, newMessage]
      })
      
      // Keep messages stacked, only clear input/recording states
      setTranscribedText('')
      setAnimationStep(0)
      setIsRecording(false)
      setShowWaves(false)
      
      // Wait before resetting everything to loop the animation
      await new Promise(resolve => setTimeout(resolve, 3000))
      if (!isMounted) return
      
      // Only reset once at the end to restart the whole animation
      setMessages([])
      setTranscribedText('')
      setAnimationStep(0)
      setIsRecording(false)
      setShowWaves(false)
      
      // Recursively call sequence to loop, but only after previous sequence completes
      if (isMounted) {
        sequence()
      }
    }

    sequence()

    return () => {
      isMounted = false
    }
  }, [hasStarted])

  // Auto-scroll messages container to bottom when messages change
  useEffect(() => {
    if (messagesContainerRef.current) {
      messagesContainerRef.current.scrollTo({
        top: messagesContainerRef.current.scrollHeight,
        behavior: 'smooth'
      })
    }
  }, [messages])

  useEffect(() => {
    if (!showVideo) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setShowVideo(false)
      }
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [showVideo])

  return (
    <>
      <style dangerouslySetInnerHTML={{__html: `
        .messages-scrollable::-webkit-scrollbar {
          width: 6px;
        }
        .messages-scrollable::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.05);
          border-radius: 3px;
        }
        .messages-scrollable::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.2);
          border-radius: 3px;
        }
        .messages-scrollable::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.3);
        }
      `}} />
      <section className="pt-0 pb-24 relative overflow-hidden">
      <motion.div 
        ref={containerRef}
        className="relative z-10 max-w-2xl mx-auto px-4 sm:px-6 lg:px-8"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div 
          className="border border-gray-600 rounded-2xl overflow-hidden shadow-2xl flex flex-col"
          style={{
            background: 'radial-gradient(circle at center, rgba(35, 30, 65, 0.95) 0%, rgba(0, 0, 0, 0.95) 100%)',
            height: '600px',
          }}
        >
          {/* Chat Header */}
          <div 
            className="border-b border-gray-600 px-6 py-4 flex items-center justify-center gap-3 flex-shrink-0"
            style={{
              background: 'linear-gradient(135deg, rgba(0, 0, 0, 0.8) 0%, rgba(28, 24, 55, 0.8) 50%, rgba(0, 0, 0, 0.8) 100%)',
            }}
          >
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-400 to-pink-600 flex items-center justify-center text-white font-bold">
              M
            </div>
            <div>
              <div className="text-white font-semibold">Mom</div>
              <div className="text-white/60 text-xs">Online</div>
            </div>
          </div>

          {/* Messages Container - with absolute positioned waveform overlay */}
          <div 
            ref={messagesContainerRef}
            className="messages-scrollable relative px-6 py-4 space-y-4 flex-1 min-h-0 overflow-y-auto flex flex-col"
            style={{
              scrollbarWidth: 'thin',
              scrollbarColor: 'rgba(255, 255, 255, 0.2) rgba(255, 255, 255, 0.05)',
            }}
          >
            {/* Messages */}
            {messages.map((message, index) => (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`flex gap-3 ${message.sender === 'mom' ? '' : 'flex-row-reverse'}`}
              >
                {message.sender === 'mom' && (
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-pink-400 to-pink-600 flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                    M
                  </div>
                )}
                <div
                  className={`max-w-[70%] rounded-2xl px-4 py-2 ${
                    message.sender === 'mom'
                      ? 'bg-white/10 text-white'
                      : 'bg-blue-500 text-white'
                  }`}
                >
                  <p className="text-sm">{message.text}</p>
                  <p className={`text-xs mt-1 ${message.sender === 'mom' ? 'text-white/60' : 'text-blue-100'}`}>
                    {message.timestamp}
                  </p>
                </div>
              </motion.div>
            ))}

            {/* Audio Wave Visualization - Absolutely positioned on top, always centered, not scrollable */}
            <AnimatePresence>
              {showWaves && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 flex items-center justify-center pointer-events-none z-10"
                >
                  <div className="flex items-center justify-center">
                    <div className="flex flex-col items-center justify-center gap-2 px-4 py-3 bg-black/85 rounded-2xl min-h-[96px] border border-gray-500/60">
                      {/* Microphone Icon */}
                      <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.8, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="mb-1"
                      >
                        <svg
                          className="w-6 h-6 text-blue-500"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z" />
                          <path d="M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z" />
                        </svg>
                      </motion.div>
                      <div className="flex items-center gap-2" style={{ height: '80px' }}>
                        {[...Array(12)].map((_, i) => {
                          // Generate stable random values for each bar based on index
                          const seed = (i * 7 + 13) % 100
                          // Use symmetric base height - center bars taller, edges shorter
                          const centerDistance = Math.abs(i - 5.5) / 5.5 // normalized distance from center
                          const baseHeight = 25 + (1 - centerDistance * 0.5) * 35 // 25-60px range, centered
                          const maxHeight = 80
                          const minHeight = 16
                          
                          // More balanced variation factors
                          const variation1 = 0.35 + (seed % 20) * 0.01
                          const variation2 = 0.55 + (seed % 25) * 0.008
                          const variation3 = 0.85 + (seed % 15) * 0.01
                          const variation4 = 0.65 + (seed % 20) * 0.008
                          const variation5 = 0.45 + (seed % 25) * 0.008
                          
                          const heights = [
                            baseHeight * variation1,
                            baseHeight * variation2,
                            baseHeight * variation3,
                            baseHeight * variation4,
                            baseHeight * variation5,
                            baseHeight * variation2,
                            baseHeight * variation1,
                          ].map(h => Math.min(maxHeight, Math.max(minHeight, h)))
                          
                          return (
                            <div
                              key={i}
                              className="relative"
                              style={{ width: '4px', height: '80px' }}
                            >
                              <motion.div
                                className="w-1 bg-blue-500 rounded-full absolute"
                                style={{ 
                                  width: '4px',
                                  top: '50%',
                                  transform: 'translateY(-50%)',
                                  transformOrigin: 'center center',
                                }}
                                animate={{
                                  height: heights.map(h => `${h}px`),
                                }}
                                transition={{
                                  duration: 0.5 + (seed % 5) * 0.08,
                                  repeat: Infinity,
                                  delay: (i * 0.025) + (seed % 10) * 0.01,
                                  ease: 'easeInOut',
                                }}
                              />
                            </div>
                          )
                        })}
                      </div>
                      <span className="text-white/70 text-xs leading-tight">Listening...</span>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Input Field */}
          <div className="border-t border-gray-600 px-6 py-3 flex-shrink-0 flex items-end gap-3">
            <div 
              className="flex-1 px-4 py-2 flex items-center"
              style={{
                backgroundColor: 'rgba(25, 25, 40, 0.7)',
                minHeight: '36px',
                borderRadius: '24px',
              }}
            >
              <AnimatePresence mode="wait">
                {transcribedText ? (
                  <motion.div
                    key="text"
                    className="relative pointer-events-none"
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{
                      duration: 0.4,
                      ease: 'easeOut',
                    }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                    }}
                  >
                    <div className="w-full bg-transparent text-white text-sm relative">
                      <span className="text-white text-sm break-words">
                        {transcribedText}
                        <motion.span
                          className="inline-block w-0.5 h-4 bg-white align-middle"
                          style={{ verticalAlign: 'middle' }}
                          animate={{ opacity: [1, 1, 0, 0] }}
                          transition={{
                            duration: 1,
                            repeat: Infinity,
                            ease: 'linear',
                            times: [0, 0.5, 0.5, 1],
                          }}
                        />
                      </span>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="placeholder"
                    className="pointer-events-none"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <div className="bg-transparent text-white/40 text-sm flex items-center">
                      <motion.span
                        className="inline-block w-0.5 h-4 bg-white"
                        animate={{ opacity: [1, 1, 0, 0] }}
                        transition={{
                          duration: 1,
                          repeat: Infinity,
                          ease: 'linear',
                          times: [0, 0.5, 0.5, 1],
                        }}
                      />
                      <span>Type a message...</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <motion.div
              animate={animationStep === 3 ? { scale: [1, 0.85, 1] } : {}}
              transition={{ duration: 0.3 }}
              className={`w-9 h-9 rounded-full flex items-center justify-center pointer-events-none ${
                transcribedText
                  ? 'bg-blue-500 text-white'
                  : 'bg-white/10 text-white/40'
              }`}
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                />
              </svg>
            </motion.div>
          </div>
        </div>
      </motion.div>
      <motion.div
        className="mt-16 text-center px-4"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
      >
        <p className="text-lg md:text-xl text-white/80 mb-6 font-light">
          Experience how easy it is to vibe type with your voice
        </p>
        <motion.button
          className="inline-flex items-center gap-2 rounded-xl bg-gray-200 text-black px-8 py-3.5 font-semibold text-lg shadow-md border border-gray-300 cursor-pointer transition-colors duration-300 ease-in-out hover:bg-white hover:border-gray-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-white/60"
          onClick={() => setShowVideo(true)}
        >
          Watch in action
        </motion.button>
      </motion.div>
    </section>
      <AnimatePresence>
        {showVideo && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowVideo(false)}
          >
            <button
              onClick={() => setShowVideo(false)}
              className="absolute top-6 right-6 text-white/90 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
              style={{ fontSize: '2.5rem', lineHeight: 1 }}
            >
              <span className="sr-only">Close video</span>
              <span aria-hidden="true" style={{ fontWeight: 600 }}>×</span>
            </button>
            <motion.div
              className="relative w-full max-w-4xl aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 25 }}
              onClick={(event) => event.stopPropagation()}
            >
              <iframe
                className="h-full w-full border border-gray-500 rounded-2xl"
                src="https://www.youtube.com/embed/bkEU-7HLLpE?autoplay=1"
                title="WhisperNinja demo"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

