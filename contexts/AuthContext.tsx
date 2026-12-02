'use client'

import { createContext, useContext, useEffect, useState } from 'react'
import { User, Session } from '@supabase/supabase-js'
import { supabase, auth, isSupabaseConfigured } from '@/lib/supabase'
import { getDemoAuthUser, setDemoAuthUser } from '@/lib/demo-store'

interface AuthContextType {
  user: User | null
  session: Session | null
  loading: boolean
  isDemoMode: boolean
  signUp: (email: string, password: string) => Promise<{ data: any; error: any }>
  signIn: (email: string, password: string) => Promise<{ data: any; error: any }>
  demoSignIn: (role?: 'user' | 'admin') => Promise<{ data: any; error: any }>
  signOut: () => Promise<{ error: any }>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

function buildDemoUser(email: string, name: string, role: 'user' | 'admin' = 'user'): User {
  return {
    id: role === 'admin' ? 'demo-admin-001' : 'demo-user-001',
    aud: 'authenticated',
    role: 'authenticated',
    email,
    email_confirmed_at: new Date().toISOString(),
    phone: '',
    confirmed_at: new Date().toISOString(),
    last_sign_in_at: new Date().toISOString(),
    app_metadata: { provider: 'demo', providers: ['demo'] },
    user_metadata: { name, role },
    identities: [],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  } as unknown as User
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [session, setSession] = useState<Session | null>(null)
  const [loading, setLoading] = useState(true)
  const isDemoMode = !isSupabaseConfigured()

  useEffect(() => {
    if (isDemoMode) {
      const saved = getDemoAuthUser()
      if (saved) {
        const demoUser = buildDemoUser(saved.email, saved.name, saved.role === 'admin' ? 'admin' : 'user')
        setUser(demoUser)
        setSession({ access_token: 'demo-access-token', user: demoUser } as unknown as Session)
      }
      setLoading(false)
      return
    }

    const getInitialSession = async () => {
      try {
        const { data: { session }, error } = await supabase.auth.getSession()
        if (!error) {
          setSession(session)
          setUser(session?.user ?? null)
        }
      } catch (error) {
        console.error('Error initializing auth:', error)
      }
      setLoading(false)
    }

    getInitialSession()

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (_event, session) => {
        setSession(session)
        setUser(session?.user ?? null)
        setLoading(false)
      }
    )

    return () => subscription.unsubscribe()
  }, [isDemoMode])

  const signUp = async (email: string, password: string) => {
    if (isDemoMode) {
      const name = email.split('@')[0] || 'Operator'
      const demoUser = buildDemoUser(email, name, 'user')
      const demoSession = { access_token: 'demo-access-token', user: demoUser } as unknown as Session
      setDemoAuthUser({ id: demoUser.id, email, name, role: 'user' })
      setUser(demoUser)
      setSession(demoSession)
      return { data: { user: demoUser, session: demoSession }, error: null }
    }
    return await auth.signUp(email, password)
  }

  const signIn = async (email: string, password: string) => {
    if (isDemoMode) {
      const name = email.split('@')[0] || 'Operator'
      const role = email.toLowerCase().includes('admin') ? 'admin' : 'user'
      const demoUser = buildDemoUser(email, name, role)
      const demoSession = { access_token: 'demo-access-token', user: demoUser } as unknown as Session
      setDemoAuthUser({ id: demoUser.id, email, name, role })
      setUser(demoUser)
      setSession(demoSession)
      if (role === 'admin' && typeof window !== 'undefined') {
        window.sessionStorage.setItem('admin_authenticated', 'true')
      }
      return { data: { user: demoUser, session: demoSession }, error: null }
    }
    return await auth.signIn(email, password)
  }

  const demoSignIn = async (role: 'user' | 'admin' = 'user') => {
    const email = role === 'admin' ? 'admin@mcshield.dev' : 'demo@mcshield.dev'
    const name = role === 'admin' ? 'Platform Admin' : 'Demo Operator'
    const demoUser = buildDemoUser(email, name, role)
    const demoSession = { access_token: 'demo-access-token', user: demoUser } as unknown as Session
    setDemoAuthUser({ id: demoUser.id, email, name, role })
    setUser(demoUser)
    setSession(demoSession)
    if (role === 'admin' && typeof window !== 'undefined') {
      window.sessionStorage.setItem('admin_authenticated', 'true')
    }
    return { data: { user: demoUser, session: demoSession }, error: null }
  }

  const signOut = async () => {
    if (isDemoMode) {
      setDemoAuthUser(null)
      setUser(null)
      setSession(null)
      if (typeof window !== 'undefined') {
        window.sessionStorage.removeItem('admin_authenticated')
      }
      return { error: null }
    }
    return await auth.signOut()
  }

  const value = {
    user,
    session,
    loading,
    isDemoMode,
    signUp,
    signIn,
    demoSignIn,
    signOut,
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
