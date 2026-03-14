'use client'

import { motion } from 'framer-motion'

interface PolarCheckoutButtonProps {
  productId: string
  text?: string
  variant?: 'white' | 'black'
  onClickOverride?: () => void
}

function PolarCheckoutButton({ productId, text = 'Buy Now', variant = 'black', onClickOverride }: PolarCheckoutButtonProps) {
  // Replace this with your actual Polar.sh checkout button integration
  // Example: Using Polar.sh embed script or API
  const handleCheckout = () => {
    // Polar.sh checkout integration
    // You'll need to implement this based on Polar.sh's documentation
    window.open(`https://polar.sh/checkout/${productId}`, '_blank')
  }

  const clickHandler = onClickOverride ?? handleCheckout

  const isWhite = variant === 'white'
  const buttonClasses = isWhite
    ? "w-full bg-gray-200 text-black px-8 py-3 font-semibold text-lg rounded-full border border-gray-300 cursor-pointer transition-all duration-[300ms] ease-in-out hover:bg-white hover:border-gray-400"
    : "w-full bg-gradient-to-r from-[#c89b3c] to-[#f1d86f] text-black px-8 py-3 font-semibold text-lg rounded-full cursor-pointer transition-all duration-[300ms] ease-in-out"

  return (
    <motion.button
      whileTap={{ scale: 0.98 }}
      onClick={clickHandler}
      className={buttonClasses}
      style={!isWhite ? {
        transition: 'box-shadow 0.3s ease',
        boxShadow: 'none',
      } : {}}
      onMouseEnter={!isWhite ? (e) => {
        e.currentTarget.style.boxShadow = '0 0 5px rgba(241, 216, 111, 0.5), 0 0 35px rgba(241, 216, 111, 0.3)';
      } : undefined}
      onMouseLeave={!isWhite ? (e) => {
        e.currentTarget.style.boxShadow = 'none';
      } : undefined}
    >
      {text}
    </motion.button>
  )
}

const pricingPlans = [
  {
    name: 'Free',
    price: '$0',
    period: '',
    features: [
      'No sign-up required',
      '7-day free trial',
    ],
    productId: process.env.NEXT_PUBLIC_POLAR_PRODUCT_ID || 'your-product-id',
    popular: false,
  },
  {
    name: 'Pro',
    price: '$15',
    period: 'lifetime',
    features: [
      'Works on 1 macOS device',
      'One-time purchase, lifetime access',
    ],
    productId: process.env.NEXT_PUBLIC_POLAR_PRODUCT_ID_PRO || 'your-pro-product-id',
    popular: true,
  },
]

export default function Pricing() {
  const dmgDownloadLink = process.env.NEXT_PUBLIC_DMG_DOWNLOAD_LINK || 'https://whisperninja.s3.eu-west-2.amazonaws.com/WhisperNinja.dmg'
  return (
    <section id="pricing" className="py-24 relative overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight">
            Pricing
          </h2>
          <p className="text-xl text-white/70 max-w-2xl mx-auto font-light leading-relaxed">
            One payment. No recurring fees.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {pricingPlans.map((plan, index) => {
            const isPro = plan.popular
            const cardClasses = isPro
              ? "bg-gradient-to-br from-slate-800 via-blue-700 to-slate-900 p-10 border border-blue-400/70 rounded-xl relative overflow-hidden shadow-[0_0_20px_rgba(59,130,246,0.3)]"
              : "bg-black p-10 border border-white/40 rounded-xl relative overflow-hidden"
            
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={cardClasses}
              >
                <div className="relative z-10">
                  <h3 className="text-2xl font-bold text-white mb-3 tracking-tight">{plan.name}</h3>
                  <div className={`mb-8 pb-8 border-b ${isPro ? 'border-white/25' : 'border-white/40'}`}>
                    <span className="text-6xl font-bold text-white">{plan.price}</span>
                    {plan.period && <span className="text-white/70 ml-2 text-lg">{plan.period}</span>}
                  </div>
                  <ul className="space-y-4 mb-10">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start">
                        <span className="text-white mr-3 font-bold text-lg flex-shrink-0">✓</span>
                        <span className={`text-sm leading-relaxed ${isPro ? 'text-white' : 'text-white/80'}`}>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <PolarCheckoutButton
                    productId={plan.productId}
                    text={plan.name === 'Free' ? 'Download Free' : `Get ${plan.name}`}
                    onClickOverride={plan.name === 'Free'
                      ? () => {
                          window.location.href = dmgDownloadLink
                        }
                      : plan.name === 'Pro'
                        ? () => {
                            const url = process.env.NEXT_PUBLIC_POLAR_PRODUCTION
                            if (url) window.open(url, '_blank')
                            else window.open(`https://polar.sh/checkout/${plan.productId}`, '_blank')
                          }
                        : undefined}
                    variant={isPro ? 'black' : 'white'}
                  />
                </div>
              </motion.div>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-16"
        >
          <p className="text-white/60 text-sm">
            Works only on Apple Silicon Macs · Requires macOS 14.0 or later
          </p>
        </motion.div>
      </div>
    </section>
  )
}

