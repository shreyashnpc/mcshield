'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { useState } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { supabase, isSupabaseConfigured } from '@/lib/supabase'
import { demoStore } from '@/lib/demo-store'
import { useRouter } from 'next/navigation'

export default function Footer() {
  const currentYear = new Date().getFullYear()
  const { user } = useAuth()
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [isSubscribing, setIsSubscribing] = useState(false)
  const [subscribeStatus, setSubscribeStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [subscribeMessage, setSubscribeMessage] = useState('')

  const footerLinks = {
    Product: [
      { name: 'Features', href: '/features' },
      { name: 'DDoS Protection', href: '/features/ddos-protection' },
      { name: 'Bot Filtering', href: '/features/bot-filtering' },
      { name: 'Pricing', href: '/pricing' },
      { name: 'Analytics', href: '/features/analytics' }
    ],
    Support: [
      { name: 'Dashboard Demo', href: '/dashboard' },
      { name: 'Support Tickets', href: '/support' },
      { name: 'Contact Us', href: '/contact' },
      { name: 'Performance SLA', href: '/features/performance' }
    ],
    Company: [
      { name: 'About Company', href: '/about/company' },
      { name: 'Our Team', href: '/about/team' },
      { name: 'Partners', href: '/about/partners' },
      { name: 'Admin Console', href: '/admin' }
    ],
    Legal: [
      { name: 'Privacy Policy', href: '/privacy' },
      { name: 'Terms of Service', href: '/terms' },
      { name: 'Cookie Policy', href: '/cookies' },
      { name: 'Refund Policy', href: '/refunds' }
    ]
  }

  const socialLinks = [
    { name: 'GitHub', href: 'https://github.com/shreyashnpc', icon: '🐙' },
    { name: 'Features', href: '/features', icon: '🛡️' },
    { name: 'Dashboard', href: '/dashboard', icon: '⚡' },
    { name: 'Support', href: '/support', icon: '💬' }
  ]

  return (
    <footer className="relative bg-black border-t border-white/10">
      {/* Gradient Separator */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"></div>
      
      <div className="container-max section-padding py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 mb-12">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: 'easeInOut' }}
              viewport={{ once: true }}
              className="mb-6"
            >
              <div className="flex items-center space-x-3 mb-4">
                <div className="relative w-10 h-10 bg-gradient-to-br from-white to-gray-200 rounded-xl flex items-center justify-center shadow-lg border border-gray-300">
                  <div className="absolute inset-0 bg-gradient-to-br from-black/10 to-transparent rounded-xl"></div>
                  <svg 
                    width="20" 
                    height="20" 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    className="relative z-10"
                  >
                    {/* Shield shape */}
                    <path 
                      d="M12 2L4 6V12C4 16.5 7.5 20.5 12 22C16.5 20.5 20 16.5 20 12V6L12 2Z" 
                      stroke="currentColor" 
                      strokeWidth="2" 
                      strokeLinecap="round" 
                      strokeLinejoin="round"
                      className="text-black"
                    />
                    {/* Security checkmark */}
                    <path 
                      d="M9 12L11 14L15 10" 
                      stroke="currentColor" 
                      strokeWidth="2" 
                      strokeLinecap="round" 
                      strokeLinejoin="round"
                      className="text-black"
                    />
                  </svg>
                </div>
                <span className="text-xl font-bold text-white">MCShield</span>
              </div>
              <p className="text-gray-300 leading-relaxed max-w-sm">
                Advanced Minecraft server protection with enterprise-grade security, 
                real-time analytics, and global CDN performance.
              </p>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1, ease: 'easeInOut' }}
              viewport={{ once: true }}
              className="flex space-x-4"
            >
              {socialLinks.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl flex items-center justify-center text-white hover:bg-white/10 hover:border-white/20 transition-all duration-300"
                >
                  <span className="text-lg">{social.icon}</span>
                </motion.a>
              ))}
            </motion.div>
          </div>

          {/* Links Sections */}
          {Object.entries(footerLinks).map(([category, links], categoryIndex) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: categoryIndex * 0.1, ease: 'easeInOut' }}
              viewport={{ once: true }}
            >
              <h3 className="text-white font-semibold mb-4">{category}</h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.name}>
                    {link.href.startsWith('/') ? (
                      <Link href={link.href}>
                        <motion.div
                          whileHover={{ x: 5 }}
                          className="text-gray-300 hover:text-white transition-colors duration-200 text-sm cursor-pointer"
                        >
                          {link.name}
                        </motion.div>
                      </Link>
                    ) : (
                      <motion.a
                        href={link.href}
                        whileHover={{ x: 5 }}
                        className="text-gray-300 hover:text-white transition-colors duration-200 text-sm"
                      >
                        {link.name}
                      </motion.a>
                    )}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Newsletter Signup */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4, ease: 'easeInOut' }}
          viewport={{ once: true }}
          className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 mb-12"
        >
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="text-2xl font-bold mb-4 text-white">
              Stay Updated
            </h3>
            <p className="text-gray-300 mb-6">
              Get the latest updates on new features, security insights, and performance tips.
            </p>
            {!user && isSupabaseConfigured() ? (
              <div className="text-center">
                <p className="text-gray-400 mb-4 text-sm">Please <Link href="/login" className="text-white hover:underline">log in</Link> to subscribe to our newsletter.</p>
              </div>
            ) : (
              <form
                onSubmit={async (e) => {
                  e.preventDefault()
                  if (!email) return

                  setIsSubscribing(true)
                  setSubscribeStatus('idle')
                  setSubscribeMessage('')

                  try {
                    if (!isSupabaseConfigured()) {
                      demoStore.subscribeNewsletter(email)
                      setSubscribeStatus('success')
                      setSubscribeMessage('Successfully subscribed to MCShield updates!')
                      setEmail('')
                      setTimeout(() => {
                        setSubscribeStatus('idle')
                        setSubscribeMessage('')
                      }, 3000)
                      return
                    }

                    const { data: { session } } = await supabase.auth.getSession()
                    if (!session) {
                      setSubscribeStatus('error')
                      setSubscribeMessage('Please log in to subscribe.')
                      router.push('/login')
                      return
                    }

                    const response = await fetch('/api/newsletter', {
                      method: 'POST',
                      headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${session.access_token}`,
                      },
                      body: JSON.stringify({ email }),
                    })

                    const data = await response.json()

                    if (response.ok) {
                      setSubscribeStatus('success')
                      setSubscribeMessage('Successfully subscribed!')
                      setEmail('')
                      setTimeout(() => {
                        setSubscribeStatus('idle')
                        setSubscribeMessage('')
                      }, 3000)
                    } else if (response.status === 401) {
                      setSubscribeStatus('error')
                      setSubscribeMessage('Please log in to subscribe.')
                      router.push('/login')
                    } else if (response.status === 429) {
                      setSubscribeStatus('error')
                      setSubscribeMessage(data.error || 'Rate limit exceeded. Please try again later.')
                    } else {
                      setSubscribeStatus('error')
                      setSubscribeMessage(data.error || 'Failed to subscribe. Please try again.')
                    }
                  } catch (error) {
                    setSubscribeStatus('error')
                    setSubscribeMessage('Network error. Please try again.')
                  } finally {
                    setIsSubscribing(false)
                  }
                }}
              >
                <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    required
                    disabled={isSubscribing}
                    className="flex-1 px-4 py-3 bg-black/50 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-white/40 transition-colors duration-200 disabled:opacity-50"
                  />
                  <motion.button
                    type="submit"
                    disabled={isSubscribing || !email}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-white text-black px-6 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-all duration-300 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                  >
                    {isSubscribing ? (
                      <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                    ) : (
                      'Subscribe'
                    )}
                  </motion.button>
                </div>
                {subscribeStatus === 'success' && (
                  <p className="text-green-400 text-sm mt-2 text-center">{subscribeMessage}</p>
                )}
                {subscribeStatus === 'error' && (
                  <p className="text-red-400 text-sm mt-2 text-center">{subscribeMessage}</p>
                )}
              </form>
            )}
          </div>
        </motion.div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5, ease: 'easeInOut' }}
          viewport={{ once: true }}
          className="border-t border-white/10 pt-8"
        >
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-gray-300 text-sm">
              © {currentYear} MCShield. All rights reserved.
            </div>
            <div className="flex items-center space-x-6 text-sm text-gray-300">
              <span>Made with ❤️ for the Minecraft community</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Background Effects */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-black to-transparent pointer-events-none"></div>
    </footer>
  )
}
