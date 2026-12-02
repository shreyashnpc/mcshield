'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Server, Globe, CreditCard, FileText, ToggleLeft, ToggleRight } from 'lucide-react'
import { api } from '@/lib/api'

interface CreateProxyModalProps {
  isOpen: boolean
  onClose: () => void
  onSuccess: () => void
}

export default function CreateProxyModal({ isOpen, onClose, onSuccess }: CreateProxyModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    listenport: '',
    ip: '',
    port: '',
    proxyprotocol: false
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const plans = [
    { id: 'Starter', name: 'Starter', price: '$9.99/month', features: ['Basic DDoS Protection', '1 Server', '10GB Bandwidth'] },
    { id: 'Professional', name: 'Professional', price: '$19.99/month', features: ['Advanced DDoS Protection', '3 Servers', '50GB Bandwidth', 'Priority Support'] },
    { id: 'Enterprise', name: 'Enterprise', price: '$49.99/month', features: ['Premium DDoS Protection', 'Unlimited Servers', 'Unlimited Bandwidth', '24/7 Support', 'Custom Configuration'] }
  ]

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      // Validate required fields
      if (!formData.name || !formData.listenport || !formData.ip || !formData.port) {
        setError('Please fill in all required fields')
        setLoading(false)
        return
      }

      const proxyData = {
        name: formData.name,
        listenport: parseInt(formData.listenport),
        ip: formData.ip,
        port: parseInt(formData.port),
        proxyprotocol: formData.proxyprotocol
      }

      const response = await api.proxies.create(proxyData)
      
      if (response.success) {
        onSuccess()
        onClose()
        setFormData({ name: '', listenport: '', ip: '', port: '', proxyprotocol: false })
      } else {
        // Extract user-friendly error message
        let errorMessage = response.error || 'Failed to create proxy'
        
        // Handle port conflict errors
        if (errorMessage.includes('already in use') || errorMessage.includes('Port')) {
          const portMatch = errorMessage.match(/Port (\d+)/)
          if (portMatch) {
            errorMessage = `Port ${portMatch[1]} is already in use. Please choose a different listen port.`
          }
        }
        
        // Handle other common errors
        if (errorMessage.includes('Conflict')) {
          errorMessage = errorMessage.replace('McShield API error: Conflict - ', '')
        }
        
        setError(errorMessage)
      }
    } catch (err) {
      let errorMessage = err instanceof Error ? err.message : 'Failed to create proxy'
      
      // Parse error message for better user experience
      if (errorMessage.includes('already in use') || errorMessage.includes('Port')) {
        const portMatch = errorMessage.match(/Port (\d+)/)
        if (portMatch) {
          errorMessage = `Port ${portMatch[1]} is already in use. Please choose a different listen port.`
        }
      }
      
      // Remove technical prefixes
      if (errorMessage.includes('McShield API error:')) {
        errorMessage = errorMessage.replace('McShield API error: Conflict - ', '')
        errorMessage = errorMessage.replace('McShield API error: ', '')
      }
      
      setError(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  if (!isOpen) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="relative bg-gradient-to-br from-black via-black to-black border border-white/20 rounded-3xl p-8 w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl backdrop-blur-xl"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Animated Background Elements */}
          <div className="absolute inset-0 overflow-hidden rounded-3xl pointer-events-none">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-secondary/5 rounded-full blur-3xl" />
            <div className="absolute inset-0 bg-[linear-gradient(rgba(99,102,241,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(99,102,241,0.03)_1px,transparent_1px)] bg-[size:50px_50px]" />
          </div>

          {/* Header */}
          <div className="relative z-10 flex items-center justify-between mb-8">
            <div className="flex items-center space-x-4">
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.1, type: "spring" }}
                className="w-12 h-12 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-xl flex items-center justify-center border border-primary/30 shadow-lg"
              >
                <Server className="w-6 h-6 text-primary" />
              </motion.div>
              <div>
                <h2 className="text-3xl font-bold bg-gradient-to-r from-white via-white to-gray-300 bg-clip-text text-transparent">
                  Create New Proxy
                </h2>
                <p className="text-gray-400 text-sm mt-1">Configure your DDoS protection proxy</p>
              </div>
            </div>
            <motion.button
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
              onClick={onClose}
              className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center hover:bg-white/20 transition-colors duration-200 border border-white/10"
            >
              <X className="w-5 h-5 text-white" />
            </motion.button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="relative z-10 space-y-6">
            {/* Proxy Name */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Proxy Name *
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  placeholder="e.g., MainServerProxy"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-gray-400 focus:border-primary/50 focus:bg-white/10 focus:outline-none transition-all duration-300 shadow-lg"
                  required
                />
              </div>
            </motion.div>

            {/* Listen Port */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
            >
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Listen Port *
              </label>
              <div className="relative">
                <input
                  type="number"
                  value={formData.listenport}
                  onChange={(e) => handleInputChange('listenport', e.target.value)}
                  placeholder="e.g., 25565"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-gray-400 focus:border-primary/50 focus:bg-white/10 focus:outline-none transition-all duration-300 shadow-lg"
                  required
                  min="1"
                  max="65535"
                />
              </div>
            </motion.div>

            {/* Server IP */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Server IP Address *
              </label>
              <div className="relative">
                <Globe className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={formData.ip}
                  onChange={(e) => handleInputChange('ip', e.target.value)}
                  placeholder="e.g., 192.168.1.100 or play.myserver.com"
                  className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-3.5 text-white placeholder-gray-400 focus:border-primary/50 focus:bg-white/10 focus:outline-none transition-all duration-300 shadow-lg"
                  required
                />
              </div>
            </motion.div>

            {/* Server Port */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
            >
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Server Port *
              </label>
              <div className="relative">
                <input
                  type="number"
                  value={formData.port}
                  onChange={(e) => handleInputChange('port', e.target.value)}
                  placeholder="e.g., 25565"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-gray-400 focus:border-primary/50 focus:bg-white/10 focus:outline-none transition-all duration-300 shadow-lg"
                  required
                  min="1"
                  max="65535"
                />
              </div>
            </motion.div>

            {/* Proxy Protocol Toggle */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <label className="block text-sm font-medium text-gray-300 mb-3">
                Proxy Protocol
              </label>
              <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/10">
                <div className="flex-1">
                  <label className="text-sm font-medium text-white block mb-1">
                    Enable Proxy Protocol
                  </label>
                  <p className="text-xs text-gray-400">
                    Enable PROXY protocol support for backend connections
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleInputChange('proxyprotocol', !formData.proxyprotocol)}
                  className="ml-4 flex-shrink-0"
                >
                  {formData.proxyprotocol ? (
                    <ToggleRight className="w-12 h-12 text-green-400" />
                  ) : (
                    <ToggleLeft className="w-12 h-12 text-gray-400" />
                  )}
                </button>
              </div>
            </motion.div>

            {/* Error Message */}
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-red-500/10 border border-red-500/20 rounded-lg p-4"
              >
                <p className="text-red-400 text-sm">{error}</p>
              </motion.div>
            )}

            {/* Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex space-x-4 pt-6 border-t border-white/10"
            >
              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={onClose}
                className="flex-1 bg-white/10 text-white px-6 py-3.5 rounded-xl font-bold hover:bg-white/20 transition-all duration-300 border border-white/10"
              >
                Cancel
              </motion.button>
              <motion.button
                type="submit"
                disabled={loading || !formData.name || !formData.listenport || !formData.ip || !formData.port}
                whileHover={{ scale: loading ? 1 : 1.02 }}
                whileTap={{ scale: loading ? 1 : 0.98 }}
                className="flex-1 bg-gradient-to-r from-white to-gray-100 text-black px-6 py-3.5 rounded-xl font-bold hover:shadow-lg hover:shadow-white/20 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin" />
                    <span>Creating...</span>
                  </>
                ) : (
                  <>
                    <Server className="w-5 h-5" />
                    <span>Create Proxy</span>
                  </>
                )}
              </motion.button>
            </motion.div>
          </form>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

