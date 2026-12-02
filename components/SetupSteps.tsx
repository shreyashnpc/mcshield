'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { User, Monitor, Globe, Rocket } from 'lucide-react'

export default function SetupSteps() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [activeStep, setActiveStep] = useState(0)
  const router = useRouter()

  const steps = [
    {
      number: '01',
      title: 'Sign Up',
      description: 'Create your MCShield account and verify your email address.',
      details: [
        'Choose your plan',
        'Verify email address',
        'Complete profile setup'
      ],
      icon: User
    },
    {
      number: '02',
      title: 'Add Server',
      description: 'Add your Minecraft server details and configure basic settings.',
      details: [
        'Enter server IP and port',
        'Configure server type',
        'Set up basic protection rules'
      ],
      icon: Monitor
    },
    {
      number: '03',
      title: 'DNS Configuration',
      description: 'Update your DNS records to point to MCShield\'s protection network.',
      details: [
        'Update A/CNAME records',
        'Configure subdomain',
        'Verify DNS propagation'
      ],
      icon: Globe
    },
    {
      number: '04',
      title: 'Test & Launch',
      description: 'Test your setup and launch your protected server.',
      details: [
        'Run connection tests',
        'Verify protection is active',
        'Monitor initial traffic'
      ],
      icon: Rocket
    }
  ]

  return (
    <section id="setup" className="py-20 relative">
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
            <span className="gradient-text">Quick Setup</span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto">
            Get your server protected in minutes with our simple 4-step setup process.
          </p>
        </motion.div>

        {/* Steps Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.2, ease: 'easeInOut' }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {steps.map((step, index) => (
            <motion.button
              key={step.number}
              onClick={() => setActiveStep(index)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`flex items-center space-x-3 px-6 py-3 rounded-xl transition-all duration-300 ${
                activeStep === index
                  ? 'glow-border bg-gradient-to-r from-primary/20 to-secondary/20'
                  : 'glass-effect hover:bg-white/5'
              }`}
            >
              <step.icon className={`w-6 h-6 ${activeStep === index ? 'text-primary' : 'text-gray-400'}`} />
              <div className="text-left">
                <div className={`text-sm font-semibold ${activeStep === index ? 'text-white' : 'text-gray-400'}`}>
                  {step.number}
                </div>
                <div className={`text-xs ${activeStep === index ? 'text-primary' : 'text-gray-500'}`}>
                  {step.title}
                </div>
              </div>
            </motion.button>
          ))}
        </motion.div>

        {/* Active Step Content */}
        {(() => {
          const ActiveIcon = steps[activeStep].icon
          return (
            <motion.div
              key={activeStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="max-w-4xl mx-auto"
            >
              <div className="glass-effect rounded-2xl p-8 lg:p-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                  {/* Left Side - Content */}
                  <div>
                    <div className="flex items-center space-x-4 mb-6">
                      <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center">
                        <ActiveIcon className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold gradient-text mb-1">
                          Step {steps[activeStep].number}
                        </div>
                        <h3 className="text-2xl lg:text-3xl font-bold text-white">
                          {steps[activeStep].title}
                        </h3>
                      </div>
                    </div>
                    
                    <p className="text-lg text-gray-300 mb-8 leading-relaxed">
                      {steps[activeStep].description}
                    </p>

                    <ul className="space-y-3 mb-8">
                      {steps[activeStep].details.map((detail, index) => (
                        <motion.li
                          key={detail}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ 
                            duration: 0.3, 
                            delay: index * 0.1,
                            ease: 'easeInOut'
                          }}
                          className="flex items-center text-gray-300"
                        >
                          <div className="w-5 h-5 bg-primary rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                            <span className="text-white text-xs">✓</span>
                          </div>
                          {detail}
                        </motion.li>
                      ))}
                    </ul>

                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => {
                        if (activeStep < steps.length - 1) {
                          setActiveStep(activeStep + 1)
                        } else {
                          router.push('/dashboard')
                        }
                      }}
                      className="bg-primary text-white px-8 py-3 rounded-xl font-semibold hover:shadow-lg hover:shadow-primary/25 transition-all duration-300"
                    >
                      {activeStep === steps.length - 1 ? 'Open Dashboard' : 'Next Step'}
                    </motion.button>
                  </div>

                  {/* Right Side - Visual */}
                  <div className="relative">
                    <div className="aspect-square bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl flex items-center justify-center">
                      <motion.div
                        key={activeStep}
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ duration: 0.5, ease: 'easeInOut' }}
                        className="w-32 h-32 bg-primary/20 rounded-2xl flex items-center justify-center"
                      >
                        <ActiveIcon className="w-16 h-16 text-primary" />
                      </motion.div>
                    </div>
                
                {/* Floating Elements */}
                <motion.div
                  animate={{ 
                    y: [0, -10, 0],
                    rotate: [0, 5, 0]
                  }}
                  transition={{ 
                    duration: 3,
                    repeat: Infinity,
                    ease: 'easeInOut'
                  }}
                  className="absolute -top-4 -right-4 w-8 h-8 bg-primary/30 rounded-full blur-sm"
                />
                <motion.div
                  animate={{ 
                    y: [0, 10, 0],
                    rotate: [0, -5, 0]
                  }}
                  transition={{ 
                    duration: 4,
                    repeat: Infinity,
                    ease: 'easeInOut'
                  }}
                  className="absolute -bottom-4 -left-4 w-6 h-6 bg-secondary/30 rounded-full blur-sm"
                />
              </div>
            </div>
          </div>
        </motion.div>
          )
        })()}

        {/* Progress Indicator */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.8, ease: 'easeInOut' }}
          className="mt-12 text-center"
        >
          <div className="flex items-center justify-center space-x-4 mb-4">
            {steps.map((_, index) => (
              <div
                key={index}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index <= activeStep ? 'bg-primary' : 'bg-gray-600'
                }`}
              />
            ))}
          </div>
          <p className="text-sm text-gray-400">
            Step {activeStep + 1} of {steps.length}
          </p>
        </motion.div>
      </div>
    </section>
  )
}
