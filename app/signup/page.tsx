'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { SignInPage, Testimonial } from '@/components/ui/sign-in'
import { useAuth } from '@/contexts/AuthContext'
import { Sparkles } from 'lucide-react'

const sampleTestimonials: Testimonial[] = [
  {
    avatarSrc: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80",
    name: "Emma Wilson",
    handle: "@emmawilson",
    text: "Setting up was incredibly easy. The protection started working immediately and I've had zero downtime since."
  },
  {
    avatarSrc: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&q=80",
    name: "James Brown",
    handle: "@jamesbrown",
    text: "The analytics dashboard is incredible. I can see exactly what's happening with my server in real-time."
  },
  {
    avatarSrc: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80",
    name: "Michael Lee",
    handle: "@michaellee",
    text: "Best investment I've made for my server. The protection is top-notch and the support team is always responsive."
  },
]

export default function SignupPage() {
  const router = useRouter()
  const { signUp, demoSignIn, isDemoMode } = useAuth()
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const handleSignUp = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')
    setSuccess('')

    const formData = new FormData(event.currentTarget)
    const email = formData.get('email') as string
    const password = formData.get('password') as string

    if (!email || !password) {
      setError('Please fill in all fields')
      return
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters long')
      return
    }

    try {
      const { error: signUpError } = await signUp(email, password)

      if (signUpError) {
        if (signUpError.message.includes('User already registered')) {
          setError('An account with this email already exists')
        } else if (signUpError.message.includes('Password should be at least')) {
          setError('Password must be at least 6 characters long')
        } else {
          setError(signUpError.message)
        }
      } else {
        setSuccess(
          isDemoMode
            ? 'Demo account created! Redirecting to your dashboard...'
            : 'Account created successfully! Please check your email to confirm your account.'
        )
        setTimeout(() => {
          router.push(isDemoMode ? '/dashboard' : '/login')
        }, 1200)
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
    router.push('/login')
  }

  return (
    <div className="bg-black text-white relative">
      {isDemoMode && (
        <div className="fixed top-4 right-6 z-50 flex items-center gap-2 bg-black/90 border border-cyan-500/30 rounded-2xl px-4 py-2.5 backdrop-blur-xl shadow-2xl">
          <Sparkles className="w-4 h-4 text-cyan-300" />
          <button
            type="button"
            onClick={async () => {
              await demoSignIn('user')
              router.push('/dashboard')
            }}
            className="px-3 py-1.5 rounded-lg bg-cyan-500 text-black font-semibold text-xs hover:bg-cyan-400 transition-colors"
          >
            Skip Signup — Launch Demo
          </button>
        </div>
      )}

      <SignInPage
        title={<span className="font-light text-white tracking-tighter">Join MCShield</span>}
        description="Create your account to start protecting your Minecraft server with our advanced DDoS protection and security features."
        heroImageSrc="https://images.unsplash.com/photo-1511512578047-dfb367046420?w=2160&q=80"
        testimonials={sampleTestimonials}
        onSignIn={handleSignUp}
        onGoogleSignIn={handleGoogleSignIn}
        onResetPassword={handleResetPassword}
        onCreateAccount={handleCreateAccount}
      />
      {error && (
        <div className="fixed bottom-4 right-4 bg-red-500/90 text-white px-6 py-3 rounded-xl shadow-lg border border-red-400/30 backdrop-blur-sm z-50">
          {error}
        </div>
      )}
      {success && (
        <div className="fixed bottom-4 right-4 bg-green-500/90 text-white px-6 py-3 rounded-xl shadow-lg border border-green-400/30 backdrop-blur-sm z-50">
          {success}
        </div>
      )}
    </div>
  )
}
