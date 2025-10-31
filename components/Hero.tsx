'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-black overflow-hidden gradient-mesh">
      {/* Subtle grid pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.03)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)]"></div>
      
      {/* Bright orange-yellow glowing bubble behind logo */}
      <div 
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full pointer-events-none blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(255, 217, 51, 0.5) 0%, rgba(255, 153, 0, 0.35) 25%, rgba(255, 128, 0, 0.2) 50%, transparent 75%)',
          transform: 'translate(-50%, -25%)',
          filter: 'blur(80px)',
        }}
      ></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="flex justify-center mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.05 }}
          >
            <Image
              src="/logo.png"
              alt="WhisperNinja Logo"
              width={240}
              height={240}
              className="object-contain"
              priority
            />
          </motion.div>
          <div className="mb-6 overflow-visible" style={{ paddingBottom: '0.0em' }}>
            <motion.h1 
              className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight bg-clip-text text-transparent"
              style={{
                backgroundImage: 'radial-gradient(ellipse 120% 60% at 50% 50%, #ffffff 0%, #ffffff 15%, #f9fafb 25%, #f3f4f6 35%, #e5e7eb 45%, #d1d5db 60%, #9ca3af 75%, #6b7280 90%, #4b5563 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                textShadow: '0 2px 4px rgba(0,0,0,0.2), 0 0 20px rgba(255,255,255,0.1)',
                filter: 'drop-shadow(0 4px 12px rgba(0,0,0,0.25))',
                lineHeight: '1.2',
                overflow: 'visible',
              }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
            >
              Write 3x faster, without
              <br />
              losing a thought.
            </motion.h1>
          </div>
          <motion.p 
            className="text-xl md:text-2xl lg:text-3xl text-white mb-8 max-w-3xl mx-auto font-light leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
          </motion.p>
          <motion.p 
            className="text-lg text-white/70 mb-12 max-w-2xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            AI powered voice-to-text in any app.
            <br />
            100% private, 100 languages.
          </motion.p>
          
          <motion.div 
            className="flex justify-center items-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <motion.button
              whileTap={{ scale: 0.98 }}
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
              Download
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

