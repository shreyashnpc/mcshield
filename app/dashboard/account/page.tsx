'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import {
  User,
  Mail,
  Save,
  CheckCircle,
  Lock,
  Key,
  Plus,
  Copy,
  Trash2,
  Building
} from 'lucide-react'
import { demoStore, DemoApiKey } from '@/lib/demo-store'

export default function AccountPage() {
  const { user } = useAuth()
  const [profile, setProfile] = useState({
    displayName: '',
    organization: '',
    twoFactorEnabled: true,
  })
  const [apiKeys, setApiKeys] = useState<DemoApiKey[]>([])
  const [newKeyLabel, setNewKeyLabel] = useState('')
  const [revealedKey, setRevealedKey] = useState<string | null>(null)
  const [passwordForm, setPasswordForm] = useState({ current: '', next: '', confirm: '' })
  const [passwordMsg, setPasswordMsg] = useState('')
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    setProfile(demoStore.getAccountProfile())
    setApiKeys(demoStore.getApiKeys())
  }, [])

  const handleSave = () => {
    demoStore.saveAccountProfile(profile)
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  const handleCreateKey = () => {
    const { item, fullKey } = demoStore.createApiKey(newKeyLabel || 'CLI Integration Key')
    setApiKeys((prev) => [item, ...prev])
    setRevealedKey(fullKey)
    setNewKeyLabel('')
  }

  const handleDeleteKey = (id: string) => {
    demoStore.deleteApiKey(id)
    setApiKeys((prev) => prev.filter((k) => k.id !== id))
  }

  const handlePasswordUpdate = (e: React.FormEvent) => {
    e.preventDefault()
    if (passwordForm.next.length < 6) {
      setPasswordMsg('New password must be at least 6 characters.')
      return
    }
    if (passwordForm.next !== passwordForm.confirm) {
      setPasswordMsg('Passwords do not match.')
      return
    }
    setPasswordMsg('Password updated successfully.')
    setPasswordForm({ current: '', next: '', confirm: '' })
    setTimeout(() => setPasswordMsg(''), 3000)
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
          Account Settings
        </h1>
        <p className="text-gray-400 mt-1">Manage your profile, security preferences, and automation API keys</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="relative bg-gradient-to-br from-white/5 via-white/5 to-transparent border border-white/10 rounded-2xl p-8 backdrop-blur-xl shadow-2xl overflow-hidden">
          <div className="relative z-10 space-y-6">
            <div className="flex items-center space-x-3">
              <User className="w-6 h-6 text-primary" />
              <h2 className="text-xl font-bold text-white">Profile Information</h2>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-gray-400 text-sm mb-2 block">Email</label>
                <div className="flex items-center space-x-3 p-3.5 bg-white/5 rounded-xl border border-white/10">
                  <Mail className="w-5 h-5 text-gray-400" />
                  <input
                    type="email"
                    value={user?.email || 'demo@mcshield.dev'}
                    disabled
                    className="flex-1 bg-transparent text-gray-300 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-gray-400 text-sm mb-2 block">Display Name</label>
                <input
                  type="text"
                  value={profile.displayName}
                  onChange={(e) => setProfile({ ...profile, displayName: e.target.value })}
                  className="w-full p-3.5 bg-white/5 rounded-xl border border-white/10 text-white focus:outline-none focus:border-primary/50"
                />
              </div>

              <div>
                <label className="text-gray-400 text-sm mb-2 block">Server / Network Name</label>
                <div className="flex items-center space-x-3 p-3.5 bg-white/5 rounded-xl border border-white/10">
                  <Building className="w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    value={profile.organization}
                    onChange={(e) => setProfile({ ...profile, organization: e.target.value })}
                    className="flex-1 bg-transparent text-white focus:outline-none"
                  />
                </div>
              </div>

              <label className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/10 cursor-pointer">
                <span className="text-sm font-medium text-white">Two-Factor Authentication (2FA)</span>
                <input
                  type="checkbox"
                  checked={profile.twoFactorEnabled}
                  onChange={(e) => setProfile({ ...profile, twoFactorEnabled: e.target.checked })}
                  className="w-5 h-5 rounded border-white/20 text-primary"
                />
              </label>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleSave}
              className={`w-full py-3.5 rounded-xl font-bold transition-all duration-300 flex items-center justify-center space-x-2 ${
                saved
                  ? 'bg-gradient-to-r from-green-500/20 to-green-600/10 border border-green-500/30 text-green-400'
                  : 'bg-gradient-to-r from-white to-gray-100 text-black hover:shadow-lg hover:shadow-white/20'
              }`}
            >
              {saved ? (
                <>
                  <CheckCircle className="w-5 h-5" />
                  <span>Saved!</span>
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

        <div className="space-y-8">
          {/* Password Update */}
          <form
            onSubmit={handlePasswordUpdate}
            className="bg-gradient-to-br from-white/5 via-white/5 to-transparent border border-white/10 rounded-2xl p-8 backdrop-blur-xl space-y-4"
          >
            <div className="flex items-center space-x-3">
              <Lock className="w-6 h-6 text-secondary" />
              <h2 className="text-xl font-bold text-white">Update Password</h2>
            </div>
            <input
              type="password"
              placeholder="Current password"
              value={passwordForm.current}
              onChange={(e) => setPasswordForm({ ...passwordForm, current: e.target.value })}
              className="w-full p-3 bg-white/5 rounded-xl border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-primary/50"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="password"
                placeholder="New password"
                value={passwordForm.next}
                onChange={(e) => setPasswordForm({ ...passwordForm, next: e.target.value })}
                className="w-full p-3 bg-white/5 rounded-xl border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-primary/50"
              />
              <input
                type="password"
                placeholder="Confirm password"
                value={passwordForm.confirm}
                onChange={(e) => setPasswordForm({ ...passwordForm, confirm: e.target.value })}
                className="w-full p-3 bg-white/5 rounded-xl border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-primary/50"
              />
            </div>
            {passwordMsg && <p className="text-xs text-green-400">{passwordMsg}</p>}
            <button
              type="submit"
              className="w-full bg-white/10 hover:bg-white/20 border border-white/20 text-white px-6 py-3 rounded-xl font-semibold transition-colors"
            >
              Change Password
            </button>
          </form>

          {/* API Keys */}
          <div className="bg-gradient-to-br from-white/5 via-white/5 to-transparent border border-white/10 rounded-2xl p-8 backdrop-blur-xl space-y-4">
            <div className="flex items-center space-x-3">
              <Key className="w-6 h-6 text-accent" />
              <h2 className="text-xl font-bold text-white">API Keys</h2>
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Key label (e.g. Velocity Sync)"
                value={newKeyLabel}
                onChange={(e) => setNewKeyLabel(e.target.value)}
                className="flex-1 p-3 bg-white/5 rounded-xl border border-white/10 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-primary/50"
              />
              <button
                type="button"
                onClick={handleCreateKey}
                className="px-4 py-3 rounded-xl bg-primary text-white font-semibold text-sm flex items-center space-x-1.5 hover:bg-primary/90"
              >
                <Plus className="w-4 h-4" />
                <span>Generate</span>
              </button>
            </div>
            {revealedKey && (
              <div className="p-3 rounded-xl bg-green-500/10 border border-green-500/30 flex items-center justify-between gap-2">
                <code className="text-xs text-green-300 break-all">{revealedKey}</code>
                <button
                  type="button"
                  onClick={() => navigator.clipboard.writeText(revealedKey)}
                  className="text-green-300 hover:text-white p-1"
                >
                  <Copy className="w-4 h-4" />
                </button>
              </div>
            )}
            <div className="space-y-2">
              {apiKeys.map((k) => (
                <div key={k.id} className="flex items-center justify-between p-3 rounded-xl bg-black/40 border border-white/10">
                  <div>
                    <div className="text-sm font-medium text-white">{k.label}</div>
                    <div className="text-xs font-mono text-gray-400">{k.prefix} • Used {k.lastUsed}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteKey(k.id)}
                    className="p-2 text-red-400 hover:bg-red-500/15 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
