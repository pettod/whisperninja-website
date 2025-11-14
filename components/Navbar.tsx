'use client'

import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'

const dmgDownloadLink = process.env.DMG_DOWNLOAD_LINK || 'https://whisperninja.s3.eu-west-2.amazonaws.com/WhisperNinja.dmg'

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    
    // If mobile menu is open, close it first and wait for animation
    if (isMobileMenuOpen) {
      setIsMobileMenuOpen(false)
      // Wait for menu animation to complete before scrolling
      setTimeout(() => {
        scrollToSection(href)
      }, 350)
    } else {
      scrollToSection(href)
    }
  }

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href)
    if (element) {
      const navbarHeight = 80 // Approximate navbar height
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset
      const offsetPosition = elementPosition - navbarHeight

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      })
    }
  }

  return (
    <nav 
      className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 lg:px-8 py-4"
      style={{
        background: 'rgba(0, 0, 0, 0.3)',
        backdropFilter: 'blur(10px)',
        WebkitBackdropFilter: 'blur(10px)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
      }}
    >
      {/* Center: Navigation Links - Absolutely positioned in center of viewport */}
      <div className="hidden md:flex items-center gap-8 absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <a
          href="#demo"
          onClick={(e) => handleNavClick(e, '#demo')}
          className="text-white/80 hover:text-white transition-colors text-base font-medium"
        >
          Demo
        </a>
        <a
          href="#features"
          onClick={(e) => handleNavClick(e, '#features')}
          className="text-white/80 hover:text-white transition-colors text-base font-medium"
        >
          Features
        </a>
        <a
          href="#pricing"
          onClick={(e) => handleNavClick(e, '#pricing')}
          className="text-white/80 hover:text-white transition-colors text-base font-medium"
        >
          Pricing
        </a>
      </div>

      <div className="max-w-5xl mx-auto flex items-center justify-between">
        {/* Left: Logo + WhisperNinja */}
        <Link 
          href="/" 
          className="flex items-center gap-3 hover:opacity-80 transition-opacity"
          onClick={(e) => {
            e.preventDefault()
            setIsMobileMenuOpen(false)
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
        >
          <Image
            src="/logo.png"
            alt="WhisperNinja Logo"
            width={32}
            height={32}
            className="object-contain"
          />
          <span className="text-xl font-bold text-white tracking-tight">WhisperNinja</span>
        </Link>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden flex flex-col items-center justify-center w-8 h-8 gap-1.5"
          aria-label="Toggle menu"
        >
          <motion.span
            className="w-6 h-0.5 bg-white"
            animate={isMobileMenuOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
            transition={{ duration: 0.3 }}
          />
          <motion.span
            className="w-6 h-0.5 bg-white"
            animate={isMobileMenuOpen ? { opacity: 0 } : { opacity: 1 }}
            transition={{ duration: 0.3 }}
          />
          <motion.span
            className="w-6 h-0.5 bg-white"
            animate={isMobileMenuOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
            transition={{ duration: 0.3 }}
          />
        </button>

        {/* Right: Download Button */}
        <motion.button
          whileTap={{ scale: 0.98 }}
          onClick={() => {
            window.location.href = dmgDownloadLink
          }}
          className="hidden md:flex bg-gray-200 text-black px-6 py-2.5 font-semibold text-sm rounded-xl items-center gap-2 shadow-md border border-gray-300 cursor-pointer transition-all duration-300 ease-in-out hover:bg-white hover:border-gray-400"
        >
          <svg 
            className="w-4 h-4" 
            fill="currentColor" 
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M22 17.607c-.786 2.28-3.139 6.317-5.563 6.361-1.608.031-2.125-.953-3.963-.953-1.837 0-2.412.923-3.932.983-2.572.099-6.542-5.827-6.542-10.995 0-4.747 3.308-7.1 6.198-7.143 1.55-.028 3.014 1.045 3.959 1.045.949 0 2.727-1.29 4.596-1.101.782.033 2.979.315 4.389 2.377-3.741 2.442-3.158 7.549.858 9.426zm-5.222-17.607c-2.826.114-5.132 3.079-4.81 5.531 2.612.203 5.118-2.725 4.81-5.531z" />
          </svg>
          Get Started - It's Free
        </motion.button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden overflow-hidden"
          >
            <div className="px-4 pt-4 pb-6 space-y-4 border-t border-white/10 mt-4">
              <a
                href="#demo"
                onClick={(e) => handleNavClick(e, '#demo')}
                className="block text-white/80 hover:text-white transition-colors text-base font-medium py-2"
              >
                Demo
              </a>
              <a
                href="#features"
                onClick={(e) => handleNavClick(e, '#features')}
                className="block text-white/80 hover:text-white transition-colors text-base font-medium py-2"
              >
                Features
              </a>
              <a
                href="#pricing"
                onClick={(e) => handleNavClick(e, '#pricing')}
                className="block text-white/80 hover:text-white transition-colors text-base font-medium py-2"
              >
                Pricing
              </a>
              <motion.button
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  setIsMobileMenuOpen(false)
                  window.location.href = dmgDownloadLink
                }}
                className="w-full bg-gray-200 text-black px-6 py-3 font-semibold text-sm rounded-xl flex items-center justify-center gap-2 shadow-md border border-gray-300 cursor-pointer transition-all duration-300 ease-in-out hover:bg-white hover:border-gray-400 mt-4"
              >
                <svg 
                  className="w-4 h-4" 
                  fill="currentColor" 
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M22 17.607c-.786 2.28-3.139 6.317-5.563 6.361-1.608.031-2.125-.953-3.963-.953-1.837 0-2.412.923-3.932.983-2.572.099-6.542-5.827-6.542-10.995 0-4.747 3.308-7.1 6.198-7.143 1.55-.028 3.014 1.045 3.959 1.045.949 0 2.727-1.29 4.596-1.101.782.033 2.979.315 4.389 2.377-3.741 2.442-3.158 7.549.858 9.426zm-5.222-17.607c-2.826.114-5.132 3.079-4.81 5.531 2.612.203 5.118-2.725 4.81-5.531z" />
                </svg>
                Get Started - It's Free
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}

