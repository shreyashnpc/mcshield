'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, CreditCard, Calendar, CheckCircle, AlertTriangle, Edit, Save } from 'lucide-react'
import { isSupabaseConfigured } from '@/lib/supabase'
import { demoStore } from '@/lib/demo-store'

interface SubscriptionModalProps {
  isOpen: boolean
  onClose: () => void
  user: {
    id: string
    email: string
    name: string
    user_metadata?: {
      subscription?: {
        isActive: boolean
        plan: string
        expiresAt: string
        isTrial: boolean
      }
    }
  } | null
  onSuccess: () => void
}

export default function SubscriptionModal({ isOpen, onClose, user, onSuccess }: SubscriptionModalProps) {
  const [formData, setFormData] = useState({
    isActive: user?.user_metadata?.subscription?.isActive || false,
    plan: user?.user_metadata?.subscription?.plan || 'Starter',
    expiresAt: user?.user_metadata?.subscription?.expiresAt || '',
    isTrial: user?.user_metadata?.subscription?.isTrial || false
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const plans = [
    { value: 'Starter', label: 'Starter', description: 'Up to 2 proxies' },
    { value: 'Professional', label: 'Professional', description: 'Up to 10 proxies' },
    { value: 'Enterprise', label: 'Enterprise', description: 'Unlimited proxies' }
  ]

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      if (!isSupabaseConfigured() && user) {
        demoStore.updateAdminUserSubscription(user.id, formData)
        onSuccess()
        onClose()
        return
      }

      const response = await fetch('/api/subscription', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userId: user?.id,
          subscriptionData: formData
        }),
      })

      const result = await response.json()
      
      if (!result.success) {
        throw new Error(result.error || 'Failed to update subscription')
      }
      
      onSuccess()
      onClose()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
    } finally {
      setLoading(false)
    }
  }

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const getExpirationDate = () => {
    if (formData.expiresAt) {
      return new Date(formData.expiresAt).toLocaleDateString()
    }
    return 'No expiration set'
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="bg-black border border-white/10 rounded-2xl p-8 w-full max-w-md"
          >
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center">
                  <CreditCard className="w-5 h-5 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-white">Manage Subscription</h2>
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onClose}
                className="p-2 bg-white/10 text-white rounded-lg hover:bg-white/20 transition-colors"
              >
                <X className="w-5 h-5" />
              </motion.button>
            </div>

            {user && (
              <div className="mb-6 p-4 bg-white/5 rounded-xl">
                <h3 className="text-white font-semibold mb-1">{user.name}</h3>
                <p className="text-gray-400 text-sm">{user.email}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-white font-medium mb-2">Subscription Status</label>
                <div className="flex items-center space-x-4">
                  <label className="flex items-center space-x-2">
                    <input
                      type="radio"
                      checked={formData.isActive}
                      onChange={() => handleInputChange('isActive', true)}
                      className="w-4 h-4 text-green-500"
                    />
                    <span className="text-green-400 text-sm">Active</span>
                  </label>
                  <label className="flex items-center space-x-2">
                    <input
                      type="radio"
                      checked={!formData.isActive}
                      onChange={() => handleInputChange('isActive', false)}
                      className="w-4 h-4 text-red-500"
                    />
                    <span className="text-red-400 text-sm">Inactive</span>
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-white font-medium mb-2">Plan</label>
                <select
                  value={formData.plan}
                  onChange={(e) => handleInputChange('plan', e.target.value)}
                  className="w-full bg-white/10 text-white px-4 py-3 rounded-lg border border-white/20 focus:border-white/40 focus:outline-none"
                >
                  {plans.map((plan) => (
                    <option key={plan.value} value={plan.value} className="bg-black text-white">
                      {plan.label} - {plan.description}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-white font-medium mb-2">Expiration Date</label>
                <input
                  type="date"
                  value={formData.expiresAt}
                  onChange={(e) => handleInputChange('expiresAt', e.target.value)}
                  className="w-full bg-white/10 text-white px-4 py-3 rounded-lg border border-white/20 focus:border-white/40 focus:outline-none"
                />
                <p className="text-gray-400 text-xs mt-1">
                  Current: {getExpirationDate()}
                </p>
              </div>

              <div>
                <label className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={formData.isTrial}
                    onChange={(e) => handleInputChange('isTrial', e.target.checked)}
                    className="w-4 h-4 text-blue-500"
                  />
                  <span className="text-white text-sm">Trial Account</span>
                </label>
              </div>

              {error && (
                <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-lg">
                  <p className="text-red-400 text-sm">{error}</p>
                </div>
              )}

              <div className="flex space-x-4">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={onClose}
                  className="flex-1 bg-white/10 text-white px-6 py-3 rounded-lg font-semibold hover:bg-white/20 transition-all duration-300"
                >
                  Cancel
                </motion.button>
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  disabled={loading}
                  className="flex-1 bg-white text-black px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-300 flex items-center justify-center space-x-2 disabled:opacity-50"
                >
                  {loading ? (
                    <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <Save className="w-4 h-4" />
                  )}
                  <span>Save Changes</span>
                </motion.button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

