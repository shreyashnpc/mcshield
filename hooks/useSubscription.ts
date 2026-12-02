'use client'

import { useState, useEffect, useCallback } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { demoStore, DemoSubscription } from '@/lib/demo-store'
import { isSupabaseConfigured } from '@/lib/supabase'

export function useSubscription() {
  const { user } = useAuth()
  const [subscription, setSubscription] = useState<DemoSubscription | null>(null)
  const [loading, setLoading] = useState(true)

  const refresh = useCallback(() => {
    if (!user) {
      setSubscription(null)
      setLoading(false)
      return
    }

    if (!isSupabaseConfigured()) {
      setSubscription(demoStore.getSubscription())
      setLoading(false)
      return
    }

    // Fallback when Supabase is configured without dedicated billing table
    const metaSub = (user as any)?.user_metadata?.subscription
    if (metaSub) {
      setSubscription({
        plan_id: `plan-${(metaSub.plan || 'starter').toLowerCase()}`,
        plan_name: metaSub.plan || 'Starter Plan',
        status: metaSub.isActive ? 'active' : 'cancelled',
        price_display: '₹999',
        location: 'india',
        limits: { proxies: 3, bandwidth: '5TB', players: 100 },
        next_billing_date: metaSub.expiresAt || '',
      })
    } else {
      setSubscription(demoStore.getSubscription())
    }
    setLoading(false)
  }, [user])

  useEffect(() => {
    refresh()
    const handler = () => refresh()
    window.addEventListener('mcshield:state-updated', handler)
    return () => window.removeEventListener('mcshield:state-updated', handler)
  }, [refresh])

  return { subscription, loading, refresh }
}
