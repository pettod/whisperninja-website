'use client'

import { motion } from 'framer-motion'

const features = [
  {
    title: 'Local processing',
    description: '100% offline processing, no data leaves your device, 100% private.',
    icon: '',
  },
  {
    title: 'Auto-detect language',
    description: 'You can speak in any language, and WhisperNinja will automatically dictate it.',
    icon: '',
  },
  {
    title: 'Works in Every App',
    description: 'WhisperNinja will paste your text into any app you want.',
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
          viewport={{ once: true }}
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

        <div className="flex flex-wrap justify-center gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-black p-8 hover:bg-black transition-all duration-300 border border-white/10 hover:border-white/30 rounded-xl group relative overflow-hidden w-full max-w-[280px]"
            >
              {/* Hover glow effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/0 via-white/0 to-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              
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
          ))}
        </div>
      </div>
    </section>
  )
}

