'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import {
  Bell,
  Mail,
  Webhook,
  Save,
  CheckCircle,
  AlertTriangle,
  Shield,
  Zap
} from 'lucide-react'
import { demoStore, DemoAlertConfig, DemoAlertEvent } from '@/lib/demo-store'

export default function AlertsPage() {
  const [alertConfig, setAlertConfig] = useState<DemoAlertConfig>({
    email: '',
    discordWebhook: '',
    enableEmail: false,
    enableDiscord: false,
    minSeverity: 'warning',
    autoMitigateNotify: true
  })
  const [alerts, setAlerts] = useState<DemoAlertEvent[]>([])
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    setAlertConfig(demoStore.getAlertConfig())
    setAlerts(demoStore.getAlerts())
  }, [])

  const handleSave = () => {
    demoStore.saveAlertConfig(alertConfig)
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  const handleSimulateAlert = () => {
    const created = demoStore.triggerSimulatedAlert()
    setAlerts((prev) => [created, ...prev])
  }

  const severityStyle = (severity: DemoAlertEvent['severity']) => {
    switch (severity) {
      case 'critical':
        return 'bg-red-500/15 text-red-400 border-red-500/30'
      case 'warning':
        return 'bg-amber-500/15 text-amber-300 border-amber-500/30'
      default:
        return 'bg-blue-500/15 text-blue-300 border-blue-500/30'
    }
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
            Alerts &amp; Incident Feed
          </h1>
          <p className="text-gray-400 mt-1">Configure notification channels and inspect real-time mitigation alerts</p>
        </div>
        <button
          type="button"
          onClick={handleSimulateAlert}
          className="px-4 py-2.5 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-300 font-semibold text-sm hover:bg-amber-500/25 transition-colors flex items-center space-x-2"
        >
          <Zap className="w-4 h-4" />
          <span>Simulate Attack Alert</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-6 relative bg-gradient-to-br from-white/5 via-white/5 to-transparent border border-white/10 rounded-2xl p-8 backdrop-blur-xl shadow-2xl overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl" />
          <div className="relative z-10 space-y-6">
            {/* Email Alerts */}
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Mail className="w-6 h-6 text-primary" />
                <h2 className="text-xl font-bold text-white">Email Alerts</h2>
              </div>
              <div className="flex items-center space-x-4 p-4 bg-white/5 rounded-xl border border-white/10">
                <input
                  type="checkbox"
                  checked={alertConfig.enableEmail}
                  onChange={(e) => setAlertConfig({ ...alertConfig, enableEmail: e.target.checked })}
                  className="w-5 h-5 rounded border-white/20 bg-white/5 text-primary focus:ring-primary"
                />
                <label className="text-white font-medium">Enable email alerts</label>
              </div>
              {alertConfig.enableEmail && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="space-y-2"
                >
                  <input
                    type="email"
                    placeholder="alert@example.com"
                    value={alertConfig.email}
                    onChange={(e) => setAlertConfig({ ...alertConfig, email: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-primary/50"
                  />
                </motion.div>
              )}
            </div>

            {/* Discord Webhook */}
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Webhook className="w-6 h-6 text-secondary" />
                <h2 className="text-xl font-bold text-white">Discord Webhook</h2>
              </div>
              <div className="flex items-center space-x-4 p-4 bg-white/5 rounded-xl border border-white/10">
                <input
                  type="checkbox"
                  checked={alertConfig.enableDiscord}
                  onChange={(e) => setAlertConfig({ ...alertConfig, enableDiscord: e.target.checked })}
                  className="w-5 h-5 rounded border-white/20 bg-white/5 text-primary focus:ring-primary"
                />
                <label className="text-white font-medium">Enable Discord webhook alerts</label>
              </div>
              {alertConfig.enableDiscord && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="space-y-2"
                >
                  <input
                    type="url"
                    placeholder="https://discord.com/api/webhooks/..."
                    value={alertConfig.discordWebhook}
                    onChange={(e) => setAlertConfig({ ...alertConfig, discordWebhook: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-primary/50 font-mono text-sm"
                  />
                </motion.div>
              )}
            </div>

            {/* Sensitivity */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-300">Minimum Alert Severity</label>
              <select
                value={alertConfig.minSeverity}
                onChange={(e) => setAlertConfig({ ...alertConfig, minSeverity: e.target.value as DemoAlertConfig['minSeverity'] })}
                className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary/50"
              >
                <option value="all">All Events (Info, Warning, Critical)</option>
                <option value="warning">Warnings &amp; Critical Attacks</option>
                <option value="critical">Critical DDoS Only</option>
              </select>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleSave}
              className={`w-full py-4 rounded-xl font-bold transition-all duration-300 flex items-center justify-center space-x-2 ${
                saved
                  ? 'bg-gradient-to-r from-green-500/20 to-green-600/10 border border-green-500/30 text-green-400'
                  : 'bg-gradient-to-r from-white to-gray-100 text-black hover:shadow-lg hover:shadow-white/20'
              }`}
            >
              {saved ? (
                <>
                  <CheckCircle className="w-5 h-5" />
                  <span>Settings Saved</span>
                </>
              ) : (
                <>
                  <Save className="w-5 h-5" />
                  <span>Save Changes</span>
                </>
              )}
            </motion.button>
          </div>
        </div>

        {/* Live Incident Feed */}
        <div className="lg:col-span-6 bg-gradient-to-br from-white/5 via-white/5 to-transparent border border-white/10 rounded-2xl p-8 backdrop-blur-xl shadow-2xl">
          <div className="flex items-center space-x-3 mb-6">
            <Bell className="w-6 h-6 text-accent" />
            <h2 className="text-xl font-bold text-white">Recent Security Events</h2>
          </div>

          <div className="space-y-3 max-h-[460px] overflow-y-auto pr-1">
            {alerts.map((item) => (
              <div
                key={item.id}
                className="p-4 rounded-xl bg-black/40 border border-white/10 space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center space-x-2">
                    {item.severity === 'critical' ? (
                      <AlertTriangle className="w-4 h-4 text-red-400" />
                    ) : (
                      <Shield className="w-4 h-4 text-primary" />
                    )}
                    <span className="font-mono text-sm font-semibold text-white">{item.proxyName}</span>
                  </div>
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${severityStyle(item.severity)}`}>
                    {item.severity}
                  </span>
                </div>
                <p className="text-sm text-gray-300">{item.message}</p>
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span>Dropped: <span className="text-gray-300 font-mono">{item.packetsDropped}</span></span>
                  <span>{new Date(item.timestamp).toLocaleString()}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
