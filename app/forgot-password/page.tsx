'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Mail, ArrowLeft, CheckCircle } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return
    setSubmitted(true)
  }

  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />
      <section className="pt-36 pb-24 px-4 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-xl"
        >
          <h1 className="text-3xl font-bold mb-2">Reset Password</h1>
          <p className="text-gray-400 text-sm mb-6">
            Enter your account email and we&apos;ll send password recovery instructions.
          </p>

          {submitted ? (
            <div className="p-5 bg-green-500/10 border border-green-500/20 rounded-xl text-center space-y-3">
              <CheckCircle className="w-10 h-10 text-green-400 mx-auto" />
              <p className="text-green-300 text-sm">
                If an account exists for <span className="font-semibold text-white">{email}</span>, a reset link has been queued.
              </p>
              <Link href="/login" className="inline-flex items-center space-x-2 text-sm text-white hover:underline pt-2">
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Sign In</span>
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="relative">
                <Mail className="w-4 h-4 text-gray-400 absolute left-4 top-3.5" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@server.net"
                  className="w-full pl-11 pr-4 py-3 bg-black/50 border border-white/15 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-primary"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-white text-black font-semibold hover:bg-gray-100 transition-colors"
              >
                Send Reset Instructions
              </button>
              <div className="text-center pt-2">
                <Link href="/login" className="text-sm text-gray-400 hover:text-white inline-flex items-center space-x-1">
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Return to Sign In</span>
                </Link>
              </div>
            </form>
          )}
        </motion.div>
      </section>
      <Footer />
    </main>
  )
}
