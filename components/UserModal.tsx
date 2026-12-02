'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, User, Mail, Lock, Crown, Save, Loader } from 'lucide-react'
import { adminApi } from '@/lib/admin-api'

interface UserModalProps {
  isOpen: boolean
  onClose: () => void
  user?: {
    id: string
    email: string
    name: string
    plan: string
    status: string
    proxies: number
    joinedAt: string
    lastActive: string | null
    emailConfirmed: boolean
  } | null
  mode: 'create' | 'edit'
  onSuccess: () => void
}

export default function UserModal({ isOpen, onClose, user, mode, onSuccess }: UserModalProps) {
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    password: '',
    plan: user?.plan || 'Starter'
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const plans = [
    { value: 'Starter', label: 'Starter', description: 'Basic proxy access' },
    { value: 'Professional', label: 'Professional', description: 'Advanced features' },
    { value: 'Enterprise', label: 'Enterprise', description: 'Full access' }
  ]

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      if (mode === 'create') {
        if (!formData.password) {
          throw new Error('Password is required for new users')
        }
        await adminApi.createUser({
          email: formData.email,
          password: formData.password,
          name: formData.name,
          plan: formData.plan
        })
      } else if (user) {
        await adminApi.updateUser(user.id, {
          name: formData.name,
          plan: formData.plan
        })
      }
      
      onSuccess()
      onClose()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
    } finally {
      setLoading(false)
    }
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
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
                  <User className="w-5 h-5 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-white">
                  {mode === 'create' ? 'Create User' : 'Edit User'}
                </h2>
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

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-white font-medium mb-2">Name</label>
                <div className="relative">
                  <User className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    className="w-full bg-white/10 text-white px-10 py-3 rounded-lg border border-white/20 focus:border-white/40 focus:outline-none"
                    placeholder="Enter user name"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-white font-medium mb-2">Email</label>
                <div className="relative">
                  <Mail className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    className="w-full bg-white/10 text-white px-10 py-3 rounded-lg border border-white/20 focus:border-white/40 focus:outline-none"
                    placeholder="Enter email address"
                    required
                    disabled={mode === 'edit'}
                  />
                </div>
              </div>

              {mode === 'create' && (
                <div>
                  <label className="block text-white font-medium mb-2">Password</label>
                  <div className="relative">
                    <Lock className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    <input
                      type="password"
                      value={formData.password}
                      onChange={(e) => handleInputChange('password', e.target.value)}
                      className="w-full bg-white/10 text-white px-10 py-3 rounded-lg border border-white/20 focus:border-white/40 focus:outline-none"
                      placeholder="Enter password"
                      required
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-white font-medium mb-2">Plan</label>
                <div className="relative">
                  <Crown className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <select
                    value={formData.plan}
                    onChange={(e) => handleInputChange('plan', e.target.value)}
                    className="w-full bg-white/10 text-white px-10 py-3 rounded-lg border border-white/20 focus:border-white/40 focus:outline-none appearance-none"
                  >
                    {plans.map((plan) => (
                      <option key={plan.value} value={plan.value} className="bg-black text-white">
                        {plan.label}
                      </option>
                    ))}
                  </select>
                </div>
                <p className="text-gray-400 text-sm mt-1">
                  {plans.find(p => p.value === formData.plan)?.description}
                </p>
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
                    <Loader className="w-4 h-4 animate-spin" />
                  ) : (
                    <Save className="w-4 h-4" />
                  )}
                  <span>{mode === 'create' ? 'Create User' : 'Save Changes'}</span>
                </motion.button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
