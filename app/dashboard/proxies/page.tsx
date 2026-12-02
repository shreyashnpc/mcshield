'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import {
  Shield,
  Plus,
  Server,
  Edit,
  Trash2,
  Copy,
  RefreshCw,
  AlertCircle,
  CheckCircle,
  X
} from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'
import { api } from '@/lib/api'
import CreateProxyModal from '@/components/CreateProxyModal'
import EditProxyModal from '@/components/EditProxyModal'

export default function MyProxiesPage() {
  const router = useRouter()
  const { user } = useAuth()
  const [proxies, setProxies] = useState<any[]>([])
  const [dataLoading, setDataLoading] = useState(true)
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)
  const [selectedProxy, setSelectedProxy] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!user) {
      router.push('/login')
      return
    }
    loadProxies()
  }, [user, router])

  const loadProxies = async () => {
    setDataLoading(true)
    setError('')
    
    try {
      const response = await api.proxies.getAll()
      
      let proxiesList: any[] = []
      
      if (response.success) {
        const data = response.data
        
        // Database returns an array directly
        if (Array.isArray(data)) {
          proxiesList = data
        } else if (data && typeof data === 'object') {
          // Fallback: try to find array in object
          const keys = Object.keys(data)
          for (const key of keys) {
            if (Array.isArray(data[key])) {
              proxiesList = data[key]
              break
            }
          }
        }
      }
      
      setProxies(proxiesList)
    } catch (err) {
      console.error('Error loading proxies:', err)
      setError(err instanceof Error ? err.message : 'Failed to load proxies')
      setProxies([])
    } finally {
      setDataLoading(false)
    }
  }

  const handleEditProxy = (proxy: any) => {
    setSelectedProxy(proxy)
    setShowEditModal(true)
  }

  const handleDeleteProxy = async (proxyName: string) => {
    if (!confirm(`Are you sure you want to delete proxy "${proxyName}"?`)) return
    
    try {
      const response = await api.proxies.delete(proxyName)
      if (response.success) {
        await loadProxies()
      } else {
        setError(response.error || 'Failed to delete proxy')
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete proxy')
    }
  }

  const handleCopyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
  }

  const getStatusColor = (status: string) => {
    switch (status?.toLowerCase()) {
      case 'active': return 'text-green-400 bg-green-500/10 border-green-500/20'
      case 'inactive': return 'text-red-400 bg-red-500/10 border-red-500/20'
      case 'maintenance': return 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20'
      default: return 'text-gray-400 bg-gray-500/10 border-gray-500/20'
    }
  }

  const onProxySuccess = () => {
    loadProxies()
    setShowCreateModal(false)
    setShowEditModal(false)
    setSelectedProxy(null)
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
            My Proxies
          </h1>
          <p className="text-gray-400 mt-1">Manage your proxy servers and DDoS protection</p>
        </div>
        <div className="flex space-x-4">
          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={loadProxies}
            disabled={dataLoading}
            className="bg-gradient-to-r from-white/10 to-white/5 border border-white/20 text-white px-6 py-3 rounded-xl font-bold hover:bg-white/20 hover:shadow-lg transition-all duration-300 flex items-center space-x-2 disabled:opacity-50"
          >
            <RefreshCw className={`w-5 h-5 ${dataLoading ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowCreateModal(true)}
            className="bg-gradient-to-r from-white to-gray-100 text-black px-6 py-3 rounded-xl font-bold hover:shadow-lg hover:shadow-white/20 transition-all duration-300 flex items-center space-x-2"
          >
            <Plus className="w-5 h-5" />
            <span>Add Proxy</span>
          </motion.button>
        </div>
      </div>

      {/* Error Display */}
      {error && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-red-500/10 border border-red-500/20 rounded-lg p-4 flex items-center justify-between"
        >
          <div className="flex items-center space-x-3">
            <AlertCircle className="w-5 h-5 text-red-400" />
            <div>
              <p className="text-red-400 text-sm font-bold">{error}</p>
              <p className="text-red-300 text-xs mt-1">
                Check the browser console (F12) for detailed API response information
              </p>
            </div>
          </div>
          <button
            onClick={() => setError('')}
            className="text-red-400 hover:text-red-300 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </motion.div>
      )}

      {/* Debug Info - Show if no proxies and we have data */}
      {!dataLoading && proxies.length === 0 && !error && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-4"
        >
          <div className="flex items-center space-x-3">
            <AlertCircle className="w-5 h-5 text-yellow-400" />
            <div>
              <p className="text-yellow-400 text-sm font-bold">No proxies found in API response</p>
              <p className="text-yellow-300 text-xs mt-1">
                Please check the browser console (F12 → Console tab) to see the API response structure.
                The API might be returning data in a different format than expected.
              </p>
            </div>
          </div>
        </motion.div>
      )}

      {/* Proxies List */}
      {dataLoading ? (
        <div className="text-center py-20">
          <div className="w-12 h-12 border-4 border-white border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-400">Loading proxies...</p>
        </div>
      ) : proxies.length === 0 ? (
        <div className="text-center py-16 bg-gradient-to-br from-white/5 via-white/5 to-transparent border border-white/10 rounded-2xl backdrop-blur-xl">
          <div className="w-20 h-20 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl flex items-center justify-center mx-auto mb-6 border border-primary/30">
            <Server className="w-10 h-10 text-primary" />
          </div>
          <h3 className="text-2xl font-bold text-white mb-2">No Proxies Yet</h3>
          <p className="text-gray-400 mb-8 max-w-md mx-auto">
            Create your first proxy to get started protecting your servers.
          </p>
          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowCreateModal(true)}
            className="bg-gradient-to-r from-white to-gray-100 text-black px-8 py-4 rounded-xl font-bold hover:shadow-lg hover:shadow-white/20 transition-all duration-300 flex items-center space-x-2 mx-auto"
          >
            <Plus className="w-5 h-5" />
            <span>Create Your First Proxy</span>
          </motion.button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {proxies.map((proxy: any, index: number) => {
            const proxyName = proxy.name || proxy.id || `proxy-${index}`
            const proxyStatus = proxy.status || proxy.state || 'active'
            const serverIp = proxy.ip || proxy.serverIp || proxy.targetIp || 'N/A'
            const proxyIp = proxy.proxyIp || proxy.listenIp || 'N/A'
            const listenPort = proxy.listenport || proxy.listenPort || 'N/A'
            const serverPort = proxy.port || proxy.targetPort || 'N/A'
            const connectionString = proxyIp !== 'N/A' ? `${proxyIp}:${listenPort}` : (serverIp !== 'N/A' ? `${serverIp}:${listenPort}` : 'N/A')
            
            return (
              <motion.div
                key={proxyName}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group relative bg-gradient-to-br from-white/5 via-white/5 to-transparent border border-white/10 rounded-2xl p-6 backdrop-blur-xl hover:border-white/20 transition-all duration-300 overflow-hidden shadow-lg hover:shadow-2xl"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-xl flex items-center justify-center border border-primary/30">
                        <Server className="w-5 h-5 text-primary" />
                      </div>
                      <h3 className="text-lg font-bold text-white">{proxyName}</h3>
                    </div>
                    <span className={`px-3 py-1.5 rounded-full text-xs font-bold border ${getStatusColor(proxyStatus)}`}>
                      {proxyStatus}
                    </span>
                  </div>

                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between items-center p-3 bg-white/5 rounded-lg border border-white/5">
                      <span className="text-gray-400 text-sm">Server IP:</span>
                      <span className="text-white font-mono text-sm font-semibold">{serverIp}</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-white/5 rounded-lg border border-white/5">
                      <span className="text-gray-400 text-sm">Server Port:</span>
                      <span className="text-white font-mono text-sm font-semibold">{serverPort}</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-white/5 rounded-lg border border-white/5">
                      <span className="text-gray-400 text-sm">Listen Port:</span>
                      <span className="text-white font-mono text-sm font-semibold">{listenPort}</span>
                    </div>
                    {proxyIp !== 'N/A' && (
                      <div className="flex justify-between items-center p-3 bg-white/5 rounded-lg border border-white/5">
                        <span className="text-gray-400 text-sm">Proxy IP:</span>
                        <span className="text-white font-mono text-sm font-semibold">{proxyIp}</span>
                      </div>
                    )}
                    {connectionString !== 'N/A' && (
                      <div className="p-3 bg-white/5 rounded-lg border border-white/5">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-gray-400 text-sm">Connection String:</span>
                          <button
                            onClick={() => handleCopyToClipboard(connectionString)}
                            className="text-primary hover:text-primary/80 transition-colors"
                          >
                            <Copy className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="text-white font-mono text-sm font-semibold break-all">
                          {connectionString}
                        </p>
                      </div>
                    )}
                    {proxy.bandwidthlimit !== undefined && (
                      <div className="flex justify-between items-center p-3 bg-white/5 rounded-lg border border-white/5">
                        <span className="text-gray-400 text-sm">Bandwidth:</span>
                        <span className="text-white text-sm font-semibold">
                          {proxy.bandwidthlimit === 0 ? 'Unlimited' : `${proxy.bandwidthlimit}GB`}
                        </span>
                      </div>
                    )}
                    {proxy.protocol && (
                      <div className="flex justify-between items-center p-3 bg-white/5 rounded-lg border border-white/5">
                        <span className="text-gray-400 text-sm">Protocol:</span>
                        <span className="text-white text-sm font-semibold uppercase">
                          {proxy.protocol || proxy.proxyprotocol || 'TCP'}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="flex space-x-2 pt-2">
                    <motion.button
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleEditProxy(proxy)}
                      className="flex-1 bg-gradient-to-r from-white/10 to-white/5 border border-white/20 text-white px-4 py-2.5 rounded-lg text-sm font-bold hover:bg-white/20 hover:shadow-lg transition-all duration-300 flex items-center justify-center space-x-2"
                    >
                      <Edit className="w-4 h-4" />
                      <span>Edit</span>
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleDeleteProxy(proxyName)}
                      className="bg-gradient-to-r from-red-500/20 to-red-500/10 border border-red-500/30 text-red-400 px-4 py-2.5 rounded-lg text-sm font-bold hover:bg-red-500/20 hover:shadow-lg hover:shadow-red-500/20 transition-all duration-300 flex items-center justify-center"
                    >
                      <Trash2 className="w-4 h-4" />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      )}

      {/* Modals */}
      <CreateProxyModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onSuccess={onProxySuccess}
      />

      <EditProxyModal
        isOpen={showEditModal}
        onClose={() => {
          setShowEditModal(false)
          setSelectedProxy(null)
        }}
        onSuccess={onProxySuccess}
        proxy={selectedProxy}
      />
    </div>
  )
}

