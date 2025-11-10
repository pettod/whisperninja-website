'use client'

import Image from 'next/image'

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
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-6 mb-8 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-3">
            <Image
              src="/logo.png"
              alt="WhisperNinja Logo"
              width={40}
              height={40}
              className="object-contain"
            />
            <h3 className="text-2xl font-bold tracking-tight">WhisperNinja</h3>
          </div>
          
          <div className="flex flex-col items-center md:items-end gap-2 text-white/60 text-sm text-center md:text-right">
            <div className="flex gap-6">
              <a href="/privacy-policy" className="hover:text-white transition-colors">
                Privacy Policy
              </a>
              <a href="/terms-of-service" className="hover:text-white transition-colors">
                Terms of Service
              </a>
            </div>
            <span className="text-sm">support@whisperninja.app</span>
          </div>
        </div>

        <div className="pt-8 text-center text-white/60">
          <p className="text-sm">&copy; {currentYear} WhisperNinja. All rights reserved.</p>
        </div>
        </div>
      </div>
    </footer>
  )
}

