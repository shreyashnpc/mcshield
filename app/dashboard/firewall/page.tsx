'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import {
  ShieldCheck,
  Bot,
  Save,
  AlertCircle,
  CheckCircle,
  ToggleLeft,
  ToggleRight,
  Shield,
  Activity,
  Server,
  RefreshCw
} from 'lucide-react'
import { api } from '@/lib/api'

export default function AntiBotProtectionPage() {
  const [selectedProxy, setSelectedProxy] = useState<string>('')
  const [proxies, setProxies] = useState<any[]>([])
  const [loadingProxies, setLoadingProxies] = useState(false)
  const [loadingConfig, setLoadingConfig] = useState(false)
  const [settings, setSettings] = useState({
    name: '',
    antibotenabled: false,
    antibotblockedversions: '',
    ddosblockedversions: '',
    ddosenablesynflood: false,
    ddosmaxrequestpersecond: 100,
    proxyprotocol: false
  })
  const [isSaving, setIsSaving] = useState(false)
  const [saveStatus, setSaveStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [error, setError] = useState('')
  const [useGlobalConfig, setUseGlobalConfig] = useState(true)

  const handleToggle = (key: 'antibotenabled' | 'ddosenablesynflood' | 'proxyprotocol') => {
    setSettings(prev => ({
      ...prev,
      [key]: !prev[key]
    }))
  }

  const handleInputChange = (key: 'name' | 'antibotblockedversions' | 'ddosblockedversions' | 'ddosmaxrequestpersecond', value: string | number) => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }))
  }

  // Load proxies on mount
  useEffect(() => {
    const loadProxies = async () => {
      try {
        setLoadingProxies(true)
        const response = await api.proxies.getAll()
        if (response.success) {
          const data = response.data
          if (Array.isArray(data)) {
            setProxies(data)
          } else if (data?.servers || data?.proxies) {
            setProxies(data.servers || data.proxies || [])
          } else {
            setProxies([])
          }
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load proxies')
      } finally {
        setLoadingProxies(false)
      }
    }
    loadProxies()
  }, [])

  // Load config when proxy is selected or when switching to global
  useEffect(() => {
    const loadConfig = async () => {
      try {
        setLoadingConfig(true)
        setError('')
        const configName = useGlobalConfig ? '' : (selectedProxy || settings.name)
        const response = await api.config.get(configName || undefined)
        if (response.success && response.data) {
          const config = response.data
          setSettings(prev => ({
            ...prev,
            name: configName,
            antibotenabled: config.antibotenabled === true || config.antibotenabled === 'true',
            antibotblockedversions: config.antibotblockedversions || '',
            ddosblockedversions: config.ddosblockedversions || '',
            ddosenablesynflood: config.ddosenablesynflood === true || config.ddosenablesynflood === 'true',
            ddosmaxrequestpersecond: config.ddosmaxrequestpersecond ? parseInt(String(config.ddosmaxrequestpersecond)) : 100,
            proxyprotocol: config.proxyprotocol === true || config.proxyprotocol === 'true'
          }))
        }
      } catch (err) {
        // If config doesn't exist, use defaults
        setSettings(prev => ({
          ...prev,
          antibotenabled: false,
          antibotblockedversions: '',
          ddosblockedversions: '',
          ddosenablesynflood: false,
          ddosmaxrequestpersecond: 100,
          proxyprotocol: false
        }))
      } finally {
        setLoadingConfig(false)
      }
    }
    loadConfig()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedProxy, useGlobalConfig])

  const handleSave = async () => {
    setIsSaving(true)
    setSaveStatus('idle')
    setError('')
    
    // Determine config name (empty for global, or use selected proxy/name)
    const configName = useGlobalConfig ? '' : (selectedProxy || settings.name)
    
    // Validate blocked versions format
    if (settings.antibotblockedversions) {
      const versions = settings.antibotblockedversions.split(',').map(v => v.trim()).filter(v => v)
      const invalidVersions = versions.filter(v => !/^\d+$/.test(v))
      if (invalidVersions.length > 0) {
        setError('Invalid anti-bot blocked versions format. Use comma-separated numbers (e.g., 47, 735)')
        setSaveStatus('error')
        setIsSaving(false)
        return
      }
    }

    if (settings.ddosblockedversions) {
      const versions = settings.ddosblockedversions.split(',').map(v => v.trim()).filter(v => v)
      const invalidVersions = versions.filter(v => !/^\d+$/.test(v))
      if (invalidVersions.length > 0) {
        setError('Invalid DDoS blocked versions format. Use comma-separated numbers (e.g., 47, 107, 340)')
        setSaveStatus('error')
        setIsSaving(false)
        return
      }
    }

    // Validate max requests per second
    if (settings.ddosmaxrequestpersecond < 1 || settings.ddosmaxrequestpersecond > 10000) {
      setError('Max requests per second must be between 1 and 10000')
      setSaveStatus('error')
      setIsSaving(false)
      return
    }

    try {
      const response = await api.config.update({
        name: configName || undefined,
        antibotenabled: settings.antibotenabled,
        antibotblockedversions: settings.antibotblockedversions || undefined,
        ddosblockedversions: settings.ddosblockedversions || undefined,
        ddosenablesynflood: settings.ddosenablesynflood,
        ddosmaxrequestpersecond: settings.ddosmaxrequestpersecond,
        proxyprotocol: settings.proxyprotocol
      })
      
      if (response.success) {
        setSaveStatus('success')
        setTimeout(() => setSaveStatus('idle'), 3000)
      } else {
        setError(response.error || 'Failed to save settings')
        setSaveStatus('error')
      }
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Failed to save settings')
      setSaveStatus('error')
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
            Anti Bot Protection
          </h1>
          <p className="text-gray-400 mt-1">Configure bot detection and DDoS protection settings</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleSave}
          disabled={isSaving || loadingConfig}
          className="bg-gradient-to-r from-white to-gray-100 text-black px-6 py-3 rounded-xl font-bold hover:shadow-lg hover:shadow-white/20 transition-all duration-300 flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSaving ? (
            <>
              <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
              <span>Saving...</span>
            </>
          ) : (
            <>
              <Save className="w-5 h-5" />
              <span>Save Settings</span>
            </>
          )}
        </motion.button>
      </div>

      {/* Status Messages */}
      {saveStatus === 'success' && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-4 bg-green-500/10 border border-green-500/20 rounded-xl flex items-center space-x-3"
        >
          <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
          <p className="text-green-400 text-sm">Settings saved successfully!</p>
        </motion.div>
      )}

      {saveStatus === 'error' && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center space-x-3"
        >
          <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0" />
          <p className="text-red-400 text-sm">{error || 'Failed to save settings. Please check your input values.'}</p>
        </motion.div>
      )}

      {/* Configuration Scope Selector */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative bg-gradient-to-br from-white/5 via-white/5 to-transparent border border-white/10 rounded-2xl p-6 backdrop-blur-xl"
      >
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl" />
        <div className="relative z-10">
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-xl flex items-center justify-center border border-primary/30">
              <ShieldCheck className="w-6 h-6 text-primary" />
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-bold text-white">Configuration Scope</h2>
              <p className="text-sm text-gray-400">Choose between global or proxy-specific configuration</p>
            </div>
          </div>

          <div className="space-y-4">
            {/* Global/Proxy Toggle */}
            <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/10">
              <div className="flex-1">
                <label className="text-sm font-medium text-white block mb-1">
                  Configuration Type
                </label>
                <p className="text-xs text-gray-400">
                  {useGlobalConfig ? 'Global configuration applies to all proxies' : 'Proxy-specific configuration'}
                </p>
              </div>
              <button
                onClick={() => {
                  setUseGlobalConfig(!useGlobalConfig)
                  setSelectedProxy('')
                  setSettings(prev => ({ ...prev, name: '' }))
                }}
                className="ml-4 flex-shrink-0"
              >
                {useGlobalConfig ? (
                  <ToggleRight className="w-12 h-12 text-green-400" />
                ) : (
                  <ToggleLeft className="w-12 h-12 text-gray-400" />
                )}
              </button>
            </div>

            {/* Proxy Selector (only show if not using global) */}
            {!useGlobalConfig && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="space-y-4"
              >
                <div className="flex items-center space-x-3">
                  <Server className="w-5 h-5 text-gray-400" />
                  <label className="text-sm font-medium text-gray-300">Select Proxy or Enter Name</label>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={async () => {
                      try {
                        setLoadingProxies(true)
                        const response = await api.proxies.getAll()
                        if (response.success) {
                          const data = response.data
                          if (Array.isArray(data)) {
                            setProxies(data)
                          } else if (data?.servers || data?.proxies) {
                            setProxies(data.servers || data.proxies || [])
                          }
                        }
                      } catch (err) {
                        setError(err instanceof Error ? err.message : 'Failed to load proxies')
                      } finally {
                        setLoadingProxies(false)
                      }
                    }}
                    disabled={loadingProxies}
                    className="ml-auto bg-white/10 hover:bg-white/20 border border-white/20 text-white px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-300 disabled:opacity-50 flex items-center space-x-2"
                  >
                    <RefreshCw className={`w-3 h-3 ${loadingProxies ? 'animate-spin' : ''}`} />
                    <span>Refresh</span>
                  </motion.button>
                </div>

                {proxies.length > 0 && (
                  <select
                    value={selectedProxy}
                    onChange={(e) => {
                      setSelectedProxy(e.target.value)
                      setSettings(prev => ({ ...prev, name: e.target.value }))
                    }}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-primary/50 focus:bg-white/10 focus:outline-none transition-all duration-300"
                  >
                    <option value="">Select a proxy...</option>
                    {proxies.map((proxy: any, index: number) => {
                      const proxyName = proxy.name || proxy.id || `proxy-${index}`
                      return (
                        <option key={proxyName} value={proxyName} className="bg-black text-white">
                          {proxyName}
                        </option>
                      )
                    })}
                  </select>
                )}

                <div className="text-sm text-gray-400 text-center">OR</div>

                <input
                  type="text"
                  value={settings.name}
                  onChange={(e) => {
                    handleInputChange('name', e.target.value)
                    setSelectedProxy('')
                  }}
                  placeholder="Enter proxy name manually"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:border-primary/50 focus:bg-white/10 focus:outline-none transition-all duration-300"
                />
              </motion.div>
            )}

            {loadingConfig && (
              <div className="text-center py-2">
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mx-auto mb-1" />
                <p className="text-gray-400 text-xs">Loading configuration...</p>
              </div>
            )}
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Anti Bot Protection Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="relative bg-gradient-to-br from-white/5 via-white/5 to-transparent border border-white/10 rounded-2xl p-6 backdrop-blur-xl"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl" />
          <div className="relative z-10">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-xl flex items-center justify-center border border-primary/30">
                <Bot className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-white">Anti Bot Protection</h2>
                <p className="text-sm text-gray-400">Block malicious bots and automated attacks</p>
              </div>
            </div>

            {/* Anti Bot Enabled Toggle */}
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/10">
                <div className="flex-1">
                  <label className="text-sm font-medium text-white block mb-1">
                    Enable Anti Bot Protection
                  </label>
                  <p className="text-xs text-gray-400">
                    Automatically detect and block bot traffic
                  </p>
                </div>
                <button
                  onClick={() => handleToggle('antibotenabled')}
                  className="ml-4 flex-shrink-0"
                >
                  {settings.antibotenabled ? (
                    <ToggleRight className="w-12 h-12 text-green-400" />
                  ) : (
                    <ToggleLeft className="w-12 h-12 text-gray-400" />
                  )}
                </button>
              </div>

              {/* Blocked Versions */}
              {settings.antibotenabled && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="space-y-2"
                >
                  <label className="text-sm font-medium text-gray-300 block">
                    Blocked Minecraft Versions
                  </label>
                  <input
                    type="text"
                    value={settings.antibotblockedversions}
                    onChange={(e) => handleInputChange('antibotblockedversions', e.target.value)}
                    placeholder="e.g., 47, 735, 340"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:border-primary/50 focus:bg-white/10 focus:outline-none transition-all duration-300"
                  />
                  <p className="text-xs text-gray-500">
                    Enter comma-separated version numbers to block (e.g., 47, 735, 340)
                  </p>
                </motion.div>
              )}
            </div>
          </div>
        </motion.div>

        {/* DDoS Protection Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="relative bg-gradient-to-br from-white/5 via-white/5 to-transparent border border-white/10 rounded-2xl p-6 backdrop-blur-xl"
        >
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-secondary/5 rounded-full blur-3xl" />
          <div className="relative z-10">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-secondary/20 to-accent/20 rounded-xl flex items-center justify-center border border-secondary/30">
                <Shield className="w-6 h-6 text-secondary" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-white">DDoS Protection</h2>
                <p className="text-sm text-gray-400">Configure DDoS mitigation settings</p>
              </div>
            </div>

            <div className="space-y-4">
              {/* SYN Flood Protection Toggle */}
              <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/10">
                <div className="flex-1">
                  <label className="text-sm font-medium text-white block mb-1">
                    Enable SYN Flood Protection
                  </label>
                  <p className="text-xs text-gray-400">
                    Protect against SYN flood attacks
                  </p>
                </div>
                <button
                  onClick={() => handleToggle('ddosenablesynflood')}
                  className="ml-4 flex-shrink-0"
                >
                  {settings.ddosenablesynflood ? (
                    <ToggleRight className="w-12 h-12 text-green-400" />
                  ) : (
                    <ToggleLeft className="w-12 h-12 text-gray-400" />
                  )}
                </button>
              </div>

              {/* Proxy Protocol Toggle */}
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
                  onClick={() => handleToggle('proxyprotocol')}
                  className="ml-4 flex-shrink-0"
                >
                  {settings.proxyprotocol ? (
                    <ToggleRight className="w-12 h-12 text-green-400" />
                  ) : (
                    <ToggleLeft className="w-12 h-12 text-gray-400" />
                  )}
                </button>
              </div>

              {/* DDoS Blocked Versions */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-300 block">
                  DDoS Blocked Minecraft Versions
                </label>
                <input
                  type="text"
                  value={settings.ddosblockedversions}
                  onChange={(e) => handleInputChange('ddosblockedversions', e.target.value)}
                  placeholder="e.g., 47, 107, 340, 351, 404"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:border-primary/50 focus:bg-white/10 focus:outline-none transition-all duration-300"
                />
                <p className="text-xs text-gray-500">
                  Enter comma-separated version numbers to block for DDoS protection (e.g., 47, 107, 340, 351, 404)
                </p>
              </div>

              {/* Max Requests Per Second */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-300 block">
                  Max Requests Per Second
                </label>
                <div className="relative">
                  <Activity className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="number"
                    min="1"
                    max="10000"
                    value={settings.ddosmaxrequestpersecond}
                    onChange={(e) => handleInputChange('ddosmaxrequestpersecond', parseInt(e.target.value) || 0)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-white placeholder-gray-500 focus:border-primary/50 focus:bg-white/10 focus:outline-none transition-all duration-300"
                    placeholder="100"
                  />
                </div>
                <p className="text-xs text-gray-500">
                  Maximum requests allowed per second (1-10000)
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Info Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="relative bg-gradient-to-br from-white/5 via-white/5 to-transparent border border-white/10 rounded-2xl p-6 backdrop-blur-xl"
      >
        <div className="flex items-start space-x-4">
          <div className="w-10 h-10 bg-blue-500/20 rounded-xl flex items-center justify-center border border-blue-500/30 flex-shrink-0">
            <AlertCircle className="w-5 h-5 text-blue-400" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white mb-2">About Anti Bot Protection</h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-3">
              Anti Bot Protection helps prevent automated attacks and bot traffic from reaching your server. 
              When enabled, the system will automatically detect and block suspicious connections.
            </p>
            <ul className="text-gray-400 text-sm space-y-1">
              <li className="flex items-start">
                <span className="text-primary mr-2">•</span>
                <span>Blocked versions are comma-separated Minecraft protocol version numbers</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary mr-2">•</span>
                <span>DDoS blocked versions are separate from anti-bot blocked versions</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary mr-2">•</span>
                <span>SYN flood protection helps mitigate connection-based DDoS attacks</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary mr-2">•</span>
                <span>Max requests per second limits the rate of incoming connections</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary mr-2">•</span>
                <span>Leave proxy name empty to apply global configuration to all proxies</span>
              </li>
            </ul>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
