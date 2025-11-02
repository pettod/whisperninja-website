'use client'

import { motion } from 'framer-motion'
import { useRef, useEffect } from 'react'

const features = [
  {
    title: 'Local processing',
    description: '100% offline processing, no data leaves your device, 100% private.',
    icon: '',
  },
  {
    title: 'Whispering detected',
    description: 'Whether in a busy office or a quiet library, WhisperNinja will hear you speaking ultra silently.',
    icon: '',
  },
  {
    title: 'Works in every app',
    description: 'WhisperNinja will paste your spoken sentences into any text field you want.',
    icon: '',
  },
]

export default function Features() {
  return (
    <section id="features" className="py-24 relative overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight">
            Features
          </h2>
          <p className="text-xl text-white/70 max-w-2xl mx-auto font-light leading-relaxed">
            WhisperNinja lets you speak instead of type
          </p>
        </motion.div>

        <div 
          className="flex flex-wrap justify-center gap-6"
          style={{ perspective: '1000px' }}
        >
          {features.map((feature, index) => {
            const cardRef = useRef<HTMLDivElement>(null)
            
            useEffect(() => {
              const card = cardRef.current
              if (!card) return

              const handleMouseMove = (e: MouseEvent) => {
                const rect = card.getBoundingClientRect()
                const x = e.clientX - rect.left
                const y = e.clientY - rect.top
                
                // Calculate mouse position as percentage
                const mouseX = (x / rect.width) * 100
                const mouseY = (y / rect.height) * 100
                
                // Update CSS custom properties for glow position
                card.style.setProperty('--mouse-x', `${mouseX}%`)
                card.style.setProperty('--mouse-y', `${mouseY}%`)
              }

              const handleMouseEnter = () => {
                // Fixed rotation on hover - consistent motion
                card.style.transform = 'translateY(-5px) rotateX(5deg) rotateY(5deg)'
                card.style.boxShadow = '0 15px 35px rgba(0, 0, 0, 0.4)'
                card.style.borderColor = 'rgba(255, 255, 255, 0.6)'
              }
              
              const handleMouseLeave = () => {
                card.style.transform = 'translateY(0) rotateX(0deg) rotateY(0deg)'
                card.style.boxShadow = ''
                card.style.borderColor = 'rgba(255, 255, 255, 0.4)'
              }

              card.addEventListener('mousemove', handleMouseMove)
              card.addEventListener('mouseenter', handleMouseEnter)
              card.addEventListener('mouseleave', handleMouseLeave)

              return () => {
                card.removeEventListener('mousemove', handleMouseMove)
                card.removeEventListener('mouseenter', handleMouseEnter)
                card.removeEventListener('mouseleave', handleMouseLeave)
              }
            }, [])

            return (
              <motion.div
                key={index}
                ref={cardRef}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-black p-8 rounded-xl group relative overflow-hidden w-full max-w-[280px] card-3d border border-white/40"
                style={{
                  transformStyle: 'preserve-3d',
                  transition: 'transform 0.4s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.35s ease, border-color 0.35s ease',
                }}
              >
                {/* Top border accent */}
                <div 
                  className="absolute top-0 left-0 right-0 h-px pointer-events-none"
                  style={{
                    background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.6), transparent)',
                  }}
                ></div>
                
                {/* Glow effect on hover - follows mouse */}
                <div 
                  className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-0 rounded-xl"
                  style={{
                    background: 'radial-gradient(circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(255,255,255,0.25) 0%, rgba(255,255,255,0.15) 20%, transparent 70%)',
                  }}
                ></div>
                
                <div className="relative z-10">
                  <div className="text-5xl mb-5 transform group-hover:scale-110 transition-transform duration-300">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3 tracking-tight">
                    {feature.title}
                  </h3>
                  <p className="text-white/70 leading-relaxed text-sm">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

