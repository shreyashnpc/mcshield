'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Server, Globe, CreditCard, FileText, ToggleLeft, ToggleRight } from 'lucide-react'
import { api } from '@/lib/api'

interface Proxy {
  id: string
  name: string
  serverIp?: string
  ip?: string
  port?: number | string
  listenport?: number | string
  proxyprotocol?: boolean | string
  plan?: string
  description?: string
  status: string
  proxyIp: string
  bandwidth?: string
  attacksBlocked?: number
  uptime?: number
  lastActivity?: string
}

interface EditProxyModalProps {
  isOpen: boolean
  onClose: () => void
  onSuccess: () => void
  proxy: Proxy | null
}

export default function EditProxyModal({ isOpen, onClose, onSuccess, proxy }: EditProxyModalProps) {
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

  // Update form data when proxy changes
  useEffect(() => {
    if (proxy) {
      // Extract data from proxy object - adjust based on actual API response structure
      setFormData({
        name: proxy.name || '',
        listenport: proxy.listenport?.toString() || '',
        ip: proxy.ip || proxy.serverIp || '',
        port: proxy.port?.toString() || '',
        proxyprotocol: proxy.proxyprotocol === true || proxy.proxyprotocol === 'true' || proxy.proxyprotocol === 'tcp'
      })
    }
  }, [proxy])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!proxy) return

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
        listenport: parseInt(formData.listenport),
        ip: formData.ip,
        port: parseInt(formData.port),
        proxyprotocol: formData.proxyprotocol
      }

      const response = await api.proxies.update(formData.name, proxyData)
      
      if (response.success) {
        onSuccess()
        onClose()
      } else {
        setError(response.error || 'Failed to update proxy')
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update proxy')
    } finally {
      setLoading(false)
    }
  }

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  if (!isOpen || !proxy) return null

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
          className="bg-black border border-white/10 rounded-2xl p-8 w-full max-w-2xl max-h-[90vh] overflow-y-auto"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-green-500/10 rounded-xl flex items-center justify-center">
                <Server className="w-5 h-5 text-green-400" />
              </div>
              <h2 className="text-2xl font-bold text-white">Edit Proxy</h2>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors duration-200"
            >
              <X className="w-4 h-4 text-white" />
            </button>
          </div>

          {/* Current Proxy Info */}
          <div className="bg-white/5 border border-white/10 rounded-lg p-4 mb-6">
            <h3 className="text-sm font-medium text-gray-300 mb-2">Current Proxy Information</h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-gray-400">Proxy IP:</span>
                <span className="text-white ml-2 font-mono">{proxy.proxyIp}</span>
              </div>
              <div>
                <span className="text-gray-400">Status:</span>
                <span className={`ml-2 px-2 py-1 rounded-full text-xs ${
                  proxy.status === 'active' 
                    ? 'bg-green-500/10 text-green-400 border border-green-500/20'
                    : 'bg-red-500/10 text-red-400 border border-red-500/20'
                }`}>
                  {proxy.status}
                </span>
              </div>
              <div>
                <span className="text-gray-400">Bandwidth:</span>
                <span className="text-white ml-2">{proxy.bandwidth}</span>
              </div>
              <div>
                <span className="text-gray-400">Uptime:</span>
                <span className="text-white ml-2">{proxy.uptime}%</span>
              </div>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Proxy Name (read-only) */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Proxy Name
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={formData.name}
                  readOnly
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-gray-400 cursor-not-allowed"
                />
                <p className="text-xs text-gray-500 mt-1">Proxy name cannot be changed</p>
              </div>
            </div>

            {/* Listen Port */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Listen Port *
              </label>
              <div className="relative">
                <input
                  type="number"
                  value={formData.listenport}
                  onChange={(e) => handleInputChange('listenport', e.target.value)}
                  placeholder="e.g., 25565"
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:border-blue-500 focus:outline-none transition-colors duration-200"
                  required
                  min="1"
                  max="65535"
                />
              </div>
            </div>

            {/* Server IP */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Server IP Address *
              </label>
              <div className="relative">
                <Globe className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  value={formData.ip}
                  onChange={(e) => handleInputChange('ip', e.target.value)}
                  placeholder="e.g., 192.168.1.100 or play.myserver.com"
                  className="w-full bg-white/5 border border-white/10 rounded-lg pl-10 pr-4 py-3 text-white placeholder-gray-400 focus:border-blue-500 focus:outline-none transition-colors duration-200"
                  required
                />
              </div>
            </div>

            {/* Server Port */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Server Port *
              </label>
              <div className="relative">
                <input
                  type="number"
                  value={formData.port}
                  onChange={(e) => handleInputChange('port', e.target.value)}
                  placeholder="e.g., 25565"
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:border-blue-500 focus:outline-none transition-colors duration-200"
                  required
                  min="1"
                  max="65535"
                />
              </div>
            </div>

            {/* Proxy Protocol Toggle */}
            <div>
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
            </div>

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
            <div className="flex space-x-4 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 bg-white/10 text-white px-6 py-3 rounded-lg font-semibold hover:bg-white/20 transition-all duration-300"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading || !formData.name || !formData.listenport || !formData.ip || !formData.port}
                className="flex-1 bg-white text-black px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
              >
                {loading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                    <span>Updating...</span>
                  </>
                ) : (
                  <span>Update Proxy</span>
                )}
              </button>
            </div>
          </form>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

