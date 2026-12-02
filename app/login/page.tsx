'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { SignInPage, Testimonial } from '@/components/ui/sign-in'
import { useAuth } from '@/contexts/AuthContext'
import { Shield, Sparkles } from 'lucide-react'

const sampleTestimonials: Testimonial[] = [
  {
    avatarSrc: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80",
    name: "Sarah Chen",
    handle: "@sarahdigital",
    text: "Amazing platform! The protection is seamless and the features are exactly what I needed for my server."
  },
  {
    avatarSrc: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
    name: "Marcus Johnson",
    handle: "@marcustech",
    text: "This service has transformed how I manage my server. Clean design, powerful features, and excellent support."
  },
  {
    avatarSrc: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80",
    name: "David Martinez",
    handle: "@davidcreates",
    text: "I've tried many platforms, but this one stands out. Intuitive, reliable, and genuinely helpful for server protection."
  },
]

export default function LoginPage() {
  const router = useRouter()
  const { signIn, demoSignIn, isDemoMode } = useAuth()
  const [error, setError] = useState('')

  const handleSignIn = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')

    const formData = new FormData(event.currentTarget)
    const email = formData.get('email') as string
    const password = formData.get('password') as string

    if (!email || !password) {
      setError('Please fill in all fields')
      return
    }

    try {
      const { error: signInError } = await signIn(email, password)

      if (signInError) {
        if (signInError.message.includes('Invalid login credentials')) {
          setError('Invalid email or password')
        } else if (signInError.message.includes('Email not confirmed')) {
          setError('Please check your email and click the confirmation link')
        } else {
          setError(signInError.message)
        }
      } else {
        router.push('/dashboard')
      }
    } catch {
      setError('An unexpected error occurred. Please try again.')
    }
  }

  const handleGoogleSignIn = async () => {
    await demoSignIn('user')
    router.push('/dashboard')
  }

  const handleResetPassword = () => {
    router.push('/forgot-password')
  }

  const handleCreateAccount = () => {
    router.push('/signup')
  }

  return (
    <div className="bg-black text-white relative">
      {isDemoMode && (
        <div className="fixed top-4 left-4 right-4 md:left-auto md:right-6 md:w-auto z-50 flex flex-wrap items-center gap-2 bg-black/90 border border-cyan-500/30 rounded-2xl px-4 py-2.5 backdrop-blur-xl shadow-2xl">
          <div className="flex items-center space-x-2 text-xs text-cyan-300 mr-2">
            <Sparkles className="w-4 h-4" />
            <span className="font-medium">Portfolio Demo Mode:</span>
          </div>
          <button
            type="button"
            onClick={async () => {
              await demoSignIn('user')
              router.push('/dashboard')
            }}
            className="px-3 py-1.5 rounded-lg bg-cyan-500 text-black font-semibold text-xs hover:bg-cyan-400 transition-colors"
          >
            1-Click Demo User
          </button>
          <button
            type="button"
            onClick={async () => {
              await demoSignIn('admin')
              router.push('/admin')
            }}
            className="px-3 py-1.5 rounded-lg bg-white/10 border border-white/20 text-white font-semibold text-xs hover:bg-white/20 transition-colors flex items-center space-x-1"
          >
            <Shield className="w-3.5 h-3.5" />
            <span>Demo Admin</span>
          </button>
        </div>
      )}

      <SignInPage
        title={<span className="font-light text-white tracking-tighter">Welcome Back</span>}
        description="Sign in to your MCShield account (or click Demo User above) to access your dashboard and manage your server protection."
        heroImageSrc="https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=2160&q=80"
        testimonials={sampleTestimonials}
        onSignIn={handleSignIn}
        onGoogleSignIn={handleGoogleSignIn}
        onResetPassword={handleResetPassword}
        onCreateAccount={handleCreateAccount}
      />
      {error && (
        <div className="fixed bottom-4 right-4 bg-red-500/90 text-white px-6 py-3 rounded-xl shadow-lg border border-red-400/30 backdrop-blur-sm z-50">
          {error}
        </div>
      )}
    </div>
  )
}
