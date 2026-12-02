'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import Link from 'next/link'

export default function Pricing() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [isAnnual, setIsAnnual] = useState(false)

  const plans = [
    {
      name: 'Starter',
      description: 'Perfect for small servers',
      monthlyPrice: 9,
      annualPrice: 90,
      features: [
        'Up to 50 concurrent players',
        'Basic DDoS protection',
        'Real-time analytics',
        'Email support',
        '99.9% uptime SLA'
      ],
      popular: false
    },
    {
      name: 'Professional',
      description: 'Most popular for growing servers',
      monthlyPrice: 29,
      annualPrice: 290,
      features: [
        'Up to 200 concurrent players',
        'Advanced DDoS protection',
        'Bot filtering & detection',
        'Priority support',
        'Custom SSL certificates',
        'API access',
        '99.95% uptime SLA'
      ],
      popular: true
    },
    {
      name: 'Enterprise',
      description: 'For large-scale operations',
      monthlyPrice: 99,
      annualPrice: 990,
      features: [
        'Unlimited concurrent players',
        'Enterprise DDoS protection',
        'Advanced bot filtering',
        '24/7 dedicated support',
        'Custom integrations',
        'SLA monitoring',
        '99.99% uptime SLA',
        'White-label options'
      ],
      popular: false
    }
  ]

  return (
    <section id="pricing" className="py-20 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-gray to-charcoal"></div>
      
      {/* Gradient Separator */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>

      <div className="container-max section-padding relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span className="gradient-text">Simple Pricing</span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto mb-8">
            Choose the perfect plan for your server. All plans include our core protection features.
          </p>

          {/* Billing Toggle */}
          <div className="flex items-center justify-center space-x-4 mb-12">
            <span className={`text-sm font-medium ${!isAnnual ? 'text-white' : 'text-gray-400'}`}>
              Monthly
            </span>
            <button
              onClick={() => setIsAnnual(!isAnnual)}
              className="relative w-14 h-7 bg-gray-600 rounded-full transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <motion.div
                animate={{ x: isAnnual ? 28 : 0 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
                className="absolute top-0.5 left-0.5 w-6 h-6 bg-primary rounded-full"
              />
            </button>
            <span className={`text-sm font-medium ${isAnnual ? 'text-white' : 'text-gray-400'}`}>
              Annual
            </span>
            {isAnnual && (
              <span className="text-xs bg-primary/20 text-primary px-2 py-1 rounded-full">
                Save 17%
              </span>
            )}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ 
                duration: 0.5, 
                delay: index * 0.1,
                ease: 'easeInOut'
              }}
              whileHover={{ 
                y: -10,
                transition: { duration: 0.2 }
              }}
              className={`relative rounded-2xl p-8 ${
                plan.popular 
                  ? 'glow-border bg-gradient-to-b from-primary/10 to-transparent' 
                  : 'glass-effect'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-primary text-white px-4 py-1 rounded-full text-sm font-semibold">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold mb-2 text-white">
                  {plan.name}
                </h3>
                <p className="text-gray-400 mb-4">
                  {plan.description}
                </p>
                <div className="mb-4">
                  <span className="text-4xl font-bold gradient-text">
                    ${isAnnual ? plan.annualPrice : plan.monthlyPrice}
                  </span>
                  <span className="text-gray-400 ml-2">
                    /{isAnnual ? 'year' : 'month'}
                  </span>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <motion.li
                    key={feature}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                    transition={{ 
                      duration: 0.3, 
                      delay: (index * 0.1) + (featureIndex * 0.05),
                      ease: 'easeInOut'
                    }}
                    className="flex items-center text-gray-300"
                  >
                    <div className="w-5 h-5 bg-primary rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                      <span className="text-white text-xs">✓</span>
                    </div>
                    {feature}
                  </motion.li>
                ))}
              </ul>

              <Link href="/pricing" className="block">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`w-full py-3 rounded-xl font-semibold transition-all duration-300 ${
                    plan.popular
                      ? 'bg-primary text-white hover:shadow-lg hover:shadow-primary/25'
                      : 'glass-effect border border-primary/30 text-primary hover:bg-primary/10'
                  }`}
                >
                  Get Started
                </motion.button>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.8, ease: 'easeInOut' }}
          className="mt-16 text-center"
        >
          <div className="glass-effect rounded-2xl p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold mb-4 gradient-text">
              All Plans Include
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm text-gray-300">
              {[
                'Free SSL certificates',
                '24/7 monitoring',
                'Real-time alerts',
                'Setup assistance'
              ].map((item) => (
                <div key={item} className="flex items-center">
                  <div className="w-4 h-4 bg-primary rounded-full flex items-center justify-center mr-2 flex-shrink-0">
                    <span className="text-white text-xs">✓</span>
                  </div>
                  {item}
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
