'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

const socialLinks = [
  { name: 'Twitter', url: 'https://twitter.com/yourhandle', icon: '🐦' },
  { name: 'GitHub', url: 'https://github.com/yourhandle', icon: '💻' },
  { name: 'LinkedIn', url: 'https://linkedin.com/in/yourhandle', icon: '💼' },
]

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="text-white py-12 relative">
      {/* Gradient border that fades from edges */}
      <div 
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background: 'linear-gradient(to right, transparent 0%, transparent 15%, rgba(255,255,255,0.8) 50%, transparent 85%, transparent 100%)'
        }}
      ></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Image
                src="/logo.png"
                alt="WhisperNinja Logo"
                width={40}
                height={40}
                className="object-contain"
              />
              <h3 className="text-2xl font-bold tracking-tight">WhisperNinja</h3>
            </div>
            <p className="text-white/60 text-sm">
              Your app description or company mission statement goes here.
            </p>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4 tracking-tight">Quick Links</h4>
            <ul className="space-y-2 text-white/60">
              <li>
                <a href="#pricing" className="hover:text-white transition-colors text-sm">
                  Pricing
                </a>
              </li>
              <li>
                <a href="#features" className="hover:text-white transition-colors text-sm">
                  Features
                </a>
              </li>
              <li>
                <a href="/support" className="hover:text-white transition-colors text-sm">
                  Support
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 tracking-tight">Connect</h4>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="text-xl hover:text-white transition-colors text-white/60"
                  aria-label={social.name}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 text-center text-white/60">
          <p className="text-sm">&copy; {currentYear} WhisperNinja. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

