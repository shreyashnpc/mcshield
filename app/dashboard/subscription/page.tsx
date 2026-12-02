'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { useSubscription } from '@/hooks/useSubscription'
import Link from 'next/link'
import {
  CreditCard,
  CheckCircle,
  ArrowUpRight,
  Calendar,
  Server,
  Users,
  Activity,
  Zap
} from 'lucide-react'
import { demoStore, PLAN_CATALOG } from '@/lib/demo-store'

export default function SubscriptionPage() {
  const { subscription, loading, refresh } = useSubscription()
  const [switchedMsg, setSwitchedMsg] = useState('')

  const handleQuickSwitch = (planId: string, planName: string) => {
    demoStore.purchasePlan(planId, subscription?.location || 'india')
    refresh()
    setSwitchedMsg(`Switched active plan to ${planName}`)
    setTimeout(() => setSwitchedMsg(''), 3000)
  }

  if (loading) {
    return (
      <div className="text-center py-20">
        <div className="w-12 h-12 border-4 border-white border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-gray-400">Loading subscription...</p>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
          Subscription
        </h1>
        <p className="text-gray-400 mt-1">Manage your subscription, resource quotas, and billing</p>
      </div>

      {switchedMsg && (
        <div className="p-4 rounded-xl bg-green-500/15 border border-green-500/30 text-green-300 text-sm flex items-center space-x-2">
          <CheckCircle className="w-4 h-4" />
          <span>{switchedMsg}</span>
        </div>
      )}

      {/* Current Plan */}
      <div className="relative bg-gradient-to-br from-white/5 via-white/5 to-transparent border border-white/10 rounded-2xl p-8 backdrop-blur-xl shadow-2xl overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl" />
        <div className="relative z-10">
          <div className="flex items-center space-x-3 mb-6">
            <CreditCard className="w-8 h-8 text-primary" />
            <h2 className="text-2xl font-bold text-white">Current Plan</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-white/5 rounded-xl border border-white/10">
              <p className="text-gray-400 text-sm mb-2">Plan Name</p>
              <p className="text-2xl font-bold text-white">{subscription?.plan_name || 'Free'}</p>
              <p className="text-xs text-gray-400 mt-1">{subscription?.price_display || '₹0'}/month</p>
            </div>
            <div className="p-6 bg-white/5 rounded-xl border border-white/10">
              <p className="text-gray-400 text-sm mb-2">Status</p>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5 text-green-400" />
                <p className="text-xl font-bold text-green-400 capitalize">{subscription?.status || 'Active'}</p>
              </div>
            </div>
            {subscription?.next_billing_date && (
              <div className="p-6 bg-white/5 rounded-xl border border-white/10">
                <p className="text-gray-400 text-sm mb-2">Next Billing Date</p>
                <div className="flex items-center space-x-2">
                  <Calendar className="w-5 h-5 text-gray-400" />
                  <p className="text-xl font-bold text-white">
                    {new Date(subscription.next_billing_date).toLocaleDateString()}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Resource Quotas */}
          {subscription?.limits && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
              <div className="p-4 rounded-xl bg-black/40 border border-white/10 flex items-center space-x-3">
                <Server className="w-5 h-5 text-blue-400" />
                <div>
                  <div className="text-xs text-gray-400">Proxy Quota</div>
                  <div className="text-lg font-bold text-white">{subscription.limits.proxies} Proxies</div>
                </div>
              </div>
              <div className="p-4 rounded-xl bg-black/40 border border-white/10 flex items-center space-x-3">
                <Activity className="w-5 h-5 text-purple-400" />
                <div>
                  <div className="text-xs text-gray-400">Monthly Bandwidth</div>
                  <div className="text-lg font-bold text-white">{subscription.limits.bandwidth}</div>
                </div>
              </div>
              <div className="p-4 rounded-xl bg-black/40 border border-white/10 flex items-center space-x-3">
                <Users className="w-5 h-5 text-cyan-400" />
                <div>
                  <div className="text-xs text-gray-400">Player Slots</div>
                  <div className="text-lg font-bold text-white">{subscription.limits.players} Players</div>
                </div>
              </div>
            </div>
          )}

          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/pricing">
              <motion.button
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="bg-gradient-to-r from-white to-gray-100 text-black px-8 py-3.5 rounded-xl font-bold hover:shadow-lg hover:shadow-white/20 transition-all duration-300 flex items-center space-x-2"
              >
                <ArrowUpRight className="w-5 h-5" />
                <span>Compare All Plans</span>
              </motion.button>
            </Link>
          </div>
        </div>
      </div>

      {/* Instant Plan Switcher */}
      <div className="bg-gradient-to-br from-white/5 via-white/5 to-transparent border border-white/10 rounded-2xl p-8 backdrop-blur-xl">
        <div className="flex items-center space-x-3 mb-6">
          <Zap className="w-6 h-6 text-amber-400" />
          <h2 className="text-xl font-bold text-white">Switch Plan Tier (Instant Preview)</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {PLAN_CATALOG.map((plan) => {
            const isCurrent = subscription?.plan_id === plan.id
            return (
              <div
                key={plan.id}
                className={`p-5 rounded-xl border flex flex-col justify-between ${
                  isCurrent ? 'bg-primary/15 border-primary/40' : 'bg-black/40 border-white/10'
                }`}
              >
                <div>
                  <div className="font-bold text-white text-lg">{plan.name}</div>
                  <div className="text-2xl font-bold text-primary my-2">{plan.priceDisplay}<span className="text-xs text-gray-400">/mo</span></div>
                  <p className="text-xs text-gray-400 mb-4">{plan.limits.proxies} Proxies • {plan.limits.bandwidth} • {plan.limits.players} slots</p>
                </div>
                <button
                  type="button"
                  disabled={isCurrent}
                  onClick={() => handleQuickSwitch(plan.id, plan.name)}
                  className={`w-full py-2.5 rounded-lg text-xs font-bold transition-colors ${
                    isCurrent
                      ? 'bg-green-500/20 text-green-300 border border-green-500/30 cursor-default'
                      : 'bg-white text-black hover:bg-gray-200'
                  }`}
                >
                  {isCurrent ? 'Current Plan' : 'Activate Plan'}
                </button>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
