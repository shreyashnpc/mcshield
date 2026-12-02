'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { 
  Shield, 
  Zap, 
  Crown, 
  Server,
  Check,
  ArrowRight,
  Globe,
  MapPin
} from "lucide-react"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import { PlanRecommender } from "@/components/ui/plan-recommender"
import { useAuth } from '@/contexts/AuthContext'
import { supabase, isSupabaseConfigured } from '@/lib/supabase'
import { demoStore } from '@/lib/demo-store'

interface Plan {
  id: string
  name: string
  price: number
  currency: string
  priceDisplay: string
  description: string
  popular?: boolean
  features: string[]
  limits: {
    proxies: number
    bandwidth: string
    players: number
  }
}

export default function PricingPage() {
  const router = useRouter()
  const { user, demoSignIn } = useAuth()
  const [plans, setPlans] = useState<Plan[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedLocation, setSelectedLocation] = useState<string>('india')
  const [purchasing, setPurchasing] = useState<string | null>(null)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  useEffect(() => {
    const fetchPlans = async () => {
      try {
        if (!isSupabaseConfigured()) {
          setPlans(demoStore.getPlans(selectedLocation))
          setLoading(false)
          return
        }
        const response = await fetch(`/api/billing/plans?location=${selectedLocation}`)
        const data = await response.json()
        if (data.success) {
          setPlans(data.data)
        }
      } catch (err) {
        console.error('Error fetching plans:', err)
      } finally {
        setLoading(false)
      }
    }
    fetchPlans()
  }, [selectedLocation])

  const handlePurchase = async (planId: string) => {
    setPurchasing(planId)
    setError('')
    setSuccess('')

    try {
      if (!isSupabaseConfigured()) {
        if (!user) {
          await demoSignIn('user')
        }
        demoStore.purchasePlan(planId, selectedLocation)
        setSuccess('Plan activated in Demo Mode! Redirecting to dashboard...')
        setTimeout(() => {
          router.push('/dashboard/subscription')
        }, 1400)
        return
      }

      if (!user) {
        router.push('/login')
        return
      }

      const { data: { session } } = await supabase.auth.getSession()
      if (!session) {
        throw new Error('Not authenticated')
      }

      const response = await fetch('/api/billing/purchase', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${session.access_token}`,
        },
        body: JSON.stringify({
          planId,
          location: selectedLocation
        }),
      })

      const data = await response.json()

      if (response.ok && data.success) {
        setSuccess('Plan purchased successfully! Redirecting to dashboard...')
        setTimeout(() => {
          router.push('/dashboard')
        }, 2000)
      } else {
        setError(data.error || 'Failed to purchase plan')
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to purchase plan')
    } finally {
      setPurchasing(null)
    }
  }

  const getPlanIcon = (planId: string) => {
    switch (planId) {
      case 'plan-starter': return <Shield className="w-6 h-6" />
      case 'plan-pro': return <Zap className="w-6 h-6" />
      case 'plan-network': return <Server className="w-6 h-6" />
      case 'plan-enterprise': return <Crown className="w-6 h-6" />
      default: return <Shield className="w-6 h-6" />
    }
  }

  const getPlanColor = (planId: string) => {
    switch (planId) {
      case 'plan-starter': return 'from-blue-500/20 to-blue-600/10 border-blue-500/30'
      case 'plan-pro': return 'from-purple-500/20 to-purple-600/10 border-purple-500/30'
      case 'plan-network': return 'from-green-500/20 to-green-600/10 border-green-500/30'
      case 'plan-enterprise': return 'from-amber-500/20 to-amber-600/10 border-amber-500/30'
      default: return 'from-gray-500/20 to-gray-600/10 border-gray-500/30'
    }
  }

  const locations = [
    { id: 'india', name: 'Mumbai/Delhi', flag: '🇮🇳' },
    { id: 'singapore', name: 'Singapore', flag: '🇸🇬' },
    { id: 'germany', name: 'Germany', flag: '🇩🇪' },
    { id: 'usa', name: 'USA/NA', flag: '🇺🇸' }
  ]

  return (
    <main className="min-h-screen bg-black relative overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(99,102,241,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(99,102,241,0.03)_1px,transparent_1px)] bg-[size:50px_50px]" />
      </div>

      <Navbar />
      
      <section className="pt-24 pb-20 relative z-10">
        <div className="container-max section-padding">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="inline-block mb-6"
            >
              <span className="inline-block px-4 py-2 bg-gradient-to-r from-primary/20 to-secondary/20 border border-primary/30 rounded-full text-sm font-medium text-primary">
                Pricing Plans
              </span>
            </motion.div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-white to-gray-300 bg-clip-text text-transparent">
              Choose Your Plan
            </h1>
            <p className="text-xl sm:text-2xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
              Select the perfect proxy protection plan for your Minecraft server
            </p>
          </motion.div>

          {/* Location Selection */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mb-12 bg-gradient-to-r from-white/5 via-white/5 to-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-2xl"
          >
            <div className="flex items-center justify-center space-x-3 mb-4">
              <MapPin className="w-5 h-5 text-accent" />
              <h3 className="text-lg font-bold text-white">Select PoP Location</h3>
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              {locations.map((loc) => (
                <motion.button
                  key={loc.id}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedLocation(loc.id)}
                  className={`px-4 py-2 rounded-lg border-2 transition-all duration-300 ${
                    selectedLocation === loc.id
                      ? 'bg-gradient-to-r from-accent/20 to-primary/20 border-accent/30 text-white'
                      : 'bg-white/5 border-white/10 text-gray-300 hover:border-white/20'
                  }`}
                >
                  <span className="mr-2">{loc.flag}</span>
                  {loc.name}
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Pricing Cards */}
          {loading ? (
            <div className="text-center py-20">
              <div className="w-12 h-12 border-4 border-white border-t-transparent rounded-full animate-spin mx-auto mb-4" />
              <p className="text-gray-400">Loading plans...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {plans.map((plan, index) => (
                <motion.div
                  key={plan.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  className={`relative bg-gradient-to-br from-white/5 via-white/5 to-transparent border-2 rounded-2xl p-8 backdrop-blur-xl shadow-2xl overflow-hidden ${
                    plan.popular
                      ? `border-purple-500/30 ring-2 ring-purple-500/20`
                      : 'border-white/10'
                  }`}
                >
                  {plan.popular && (
                    <div className="absolute top-0 right-0 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs font-bold px-4 py-1 rounded-bl-lg">
                      MOST POPULAR
                    </div>
                  )}

                  <div className="relative z-10">
                    <div className={`w-14 h-14 bg-gradient-to-br ${getPlanColor(plan.id)} rounded-xl flex items-center justify-center mb-4`}>
                      {getPlanIcon(plan.id)}
                    </div>
                    
                    <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                    <p className="text-gray-400 text-sm mb-6">{plan.description}</p>
                    
                    <div className="mb-6">
                      <div className="flex items-baseline space-x-2">
                        <span className="text-4xl font-bold text-white">{plan.priceDisplay}</span>
                        <span className="text-gray-400 text-sm">/month</span>
                      </div>
                      {selectedLocation === 'germany' && (
                        <div className="mt-2">
                          <span className="inline-block px-2 py-1 bg-green-500/20 text-green-400 text-xs font-bold rounded border border-green-500/30">
                            🇩🇪 20% OFF
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="space-y-3 mb-8 min-h-[400px]">
                      <div className="flex items-start space-x-2">
                        <Check className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                        <span className="text-white text-sm font-semibold">
                          {plan.limits.proxies} x Proxy (TCP/UDP)
                        </span>
                      </div>
                      <div className="flex items-start space-x-2">
                        <Check className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-300 text-sm">
                          {plan.limits.bandwidth} Bandwidth
                        </span>
                      </div>
                      <div className="flex items-start space-x-2">
                        <Check className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-300 text-sm">
                          {plan.limits.players} player slot
                        </span>
                      </div>
                      
                      <div className="pt-3 border-t border-white/10">
                        <div className="flex items-start space-x-2 mb-2">
                          <Globe className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                          <span className="text-gray-300 text-sm font-medium">
                            1x PoP (Mumbai/Delhi/Singapore/Germany/USA/NA)
                          </span>
                        </div>
                      </div>

                      <div className="pt-3 border-t border-white/10">
                        <div className="text-gray-300 text-xs mb-2 font-semibold">PROTECTION FEATURES:</div>
                        <div className="space-y-1">
                          {['Anti Bot', 'Anti Null Ping', 'Anti Proxy Exploits', 'Fully Protected Proxy', 'L2/L3/L4/L7 - DDoS Protection'].map((feature) => (
                            <div key={feature} className="flex items-center space-x-2">
                              <Check className="w-4 h-4 text-green-400 flex-shrink-0" />
                              <span className="text-gray-400 text-xs">{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="pt-3 border-t border-white/10">
                        <div className="text-gray-300 text-xs mb-2 font-semibold">INFRASTRUCTURE:</div>
                        <div className="space-y-1">
                          {['Tier 1 OVH VAC', 'High-end XDP Packet Filter', 'Instant Mitigation Module', 'Custom Proxy Software'].map((feature) => (
                            <div key={feature} className="flex items-center space-x-2">
                              <Check className="w-4 h-4 text-green-400 flex-shrink-0" />
                              <span className="text-gray-400 text-xs">{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="pt-3 border-t border-white/10">
                        <div className="text-gray-300 text-xs mb-2 font-semibold">CAPACITY:</div>
                        <div className="space-y-1">
                          {['10G Port per PoP', '14Tbit/s Scrubbing Capacity', '200 Million+ Packet Filter Capacity'].map((feature) => (
                            <div key={feature} className="flex items-center space-x-2">
                              <Check className="w-4 h-4 text-green-400 flex-shrink-0" />
                              <span className="text-gray-400 text-xs">{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="pt-3 border-t border-white/10">
                        <div className="space-y-1">
                          {['99.75% Uptime', 'SLA Guaranteed', 'Business Days Support'].map((feature) => (
                            <div key={feature} className="flex items-center space-x-2">
                              <Check className="w-4 h-4 text-green-400 flex-shrink-0" />
                              <span className="text-gray-400 text-xs">{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.02, y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handlePurchase(plan.id)}
                      disabled={purchasing === plan.id}
                      className={`w-full py-3 rounded-xl font-bold transition-all duration-300 flex items-center justify-center space-x-2 ${
                        plan.popular
                          ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:shadow-lg hover:shadow-purple-500/20'
                          : 'bg-gradient-to-r from-white to-gray-100 text-black hover:shadow-lg hover:shadow-white/20'
                      } disabled:opacity-50`}
                    >
                      {purchasing === plan.id ? (
                        <>
                          <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                          <span>Processing...</span>
                        </>
                      ) : (
                        <>
                          <span>Purchase Now</span>
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {/* Error/Success Messages */}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              className="fixed bottom-4 right-4 bg-red-500/10 border border-red-500/20 rounded-lg p-4 max-w-md z-50"
            >
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-red-500/10 rounded-full flex items-center justify-center">
                  <span className="text-red-400 text-xl">×</span>
                </div>
                <div className="flex-1">
                  <p className="text-red-400 text-sm font-medium">Error</p>
                  <p className="text-red-300 text-xs">{error}</p>
                </div>
                <button onClick={() => setError('')} className="text-red-400">
                  <span className="text-xl">×</span>
                </button>
              </div>
            </motion.div>
          )}

          {success && (
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              className="fixed bottom-4 right-4 bg-green-500/10 border border-green-500/20 rounded-lg p-4 max-w-md z-50"
            >
              <div className="flex items-center space-x-3">
                <Check className="w-5 h-5 text-green-400" />
                <p className="text-green-400 text-sm">{success}</p>
                <button onClick={() => setSuccess('')} className="text-green-400">
                  <span className="text-xl">×</span>
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </section>

      {/* Interactive Plan Recommender */}
      <section className="pb-20 relative z-10">
        <div className="container-max section-padding">
          <div className="text-center mb-10">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3">
              Not Sure Which Plan Fits?
            </h2>
            <p className="text-gray-400">
              Use our interactive 6-step recommender to calculate the best tier for your player base and workload.
            </p>
          </div>
          <PlanRecommender />
        </div>
      </section>

      <Footer />
    </main>
  )
}




