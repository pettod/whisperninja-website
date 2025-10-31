'use client'

import { motion } from 'framer-motion'

interface PolarCheckoutButtonProps {
  productId: string
  text?: string
  variant?: 'white' | 'black'
}

function PolarCheckoutButton({ productId, text = 'Buy Now', variant = 'black' }: PolarCheckoutButtonProps) {
  // Replace this with your actual Polar.sh checkout button integration
  // Example: Using Polar.sh embed script or API
  const handleCheckout = () => {
    // Polar.sh checkout integration
    // You'll need to implement this based on Polar.sh's documentation
    window.open(`https://polar.sh/checkout/${productId}`, '_blank')
  }

  const isWhite = variant === 'white'
  const buttonClasses = isWhite
    ? "w-full bg-white text-black px-8 py-5 font-semibold text-lg hover:bg-white/90 rounded-xl transition-all duration-300 relative overflow-hidden group"
    : "w-full bg-black text-white/90 px-8 py-5 font-semibold text-lg hover:text-white rounded-xl transition-all duration-300 relative overflow-hidden group"

  return (
    <motion.button
      whileTap={{ scale: 0.98 }}
      onClick={handleCheckout}
      className={buttonClasses}
    >
      <span className="relative z-10">{text}</span>
      {!isWhite && (
        <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/5 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
      )}
      {isWhite && (
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-black/5 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
      )}
    </motion.button>
  )
}

const pricingPlans = [
  {
    name: 'Free',
    price: '$0',
    period: 'lifetime',
    features: [
      'No sign-up required',
      '7-day free trial',
    ],
    productId: process.env.NEXT_PUBLIC_POLAR_PRODUCT_ID || 'your-product-id',
    popular: false,
  },
  {
    name: 'Pro',
    price: '$59',
    period: 'one-time',
    features: [
      'Works on 1 macOS device',
      'One-time purchase, lifetime access',
    ],
    productId: process.env.NEXT_PUBLIC_POLAR_PRODUCT_ID_PRO || 'your-pro-product-id',
    popular: true,
  },
]

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-black relative overflow-hidden">
      {/* Subtle background effect */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black to-transparent opacity-50"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight">
            Simple Pricing
          </h2>
          <p className="text-xl text-white/70 max-w-2xl mx-auto font-light leading-relaxed">
            Choose the perfect plan for your needs
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {pricingPlans.map((plan, index) => {
            const isPro = plan.popular
            const cardClasses = isPro
              ? "bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900 p-10 border border-blue-500/30 hover:border-blue-400/50 transition-all duration-300 rounded-xl group relative overflow-hidden"
              : "bg-black p-10 border border-white/20 hover:border-white/40 hover:bg-black transition-all duration-300 rounded-xl group relative overflow-hidden"
            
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
                  <div className={`mb-8 pb-8 border-b ${isPro ? 'border-white/20' : 'border-white/10'}`}>
                    <span className="text-6xl font-bold text-white">{plan.price}</span>
                    {plan.period && <span className="text-white/70 ml-2 text-lg">{plan.period}</span>}
                  </div>
                  <ul className="space-y-4 mb-10">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start group/item">
                        <span className="text-white mr-3 font-bold text-lg flex-shrink-0">✓</span>
                        <span className={`text-sm leading-relaxed group-hover/item:text-white transition-colors ${isPro ? 'text-white/90' : 'text-white/80'}`}>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <PolarCheckoutButton
                    productId={plan.productId}
                    text={plan.name === 'Free' ? 'Download Free' : `Get ${plan.name}`}
                    variant={isPro ? 'black' : 'white'}
                  />
                </div>
                
                {/* Hover gradient effect */}
                {!isPro && (
                  <div className="absolute inset-0 bg-gradient-to-br from-white/0 via-white/0 to-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                )}
                {isPro && (
                  <div className="absolute inset-0 bg-gradient-to-br from-white/0 via-white/0 to-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                )}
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
            All licenses include automatic license key delivery via email after purchase
          </p>
        </motion.div>
      </div>
    </section>
  )
}

