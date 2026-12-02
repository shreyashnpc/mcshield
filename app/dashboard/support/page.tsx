'use client'

import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'
import {
  HelpCircle,
  MessageSquare,
  FileText,
  ArrowRight
} from 'lucide-react'
import Link from 'next/link'

export default function SupportPage() {
  const router = useRouter()

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
          Support
        </h1>
        <p className="text-gray-400 mt-1">Get help and contact our support team</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Link href="/support">
          <motion.div
            whileHover={{ y: -8, scale: 1.02 }}
            className="relative bg-gradient-to-br from-white/5 via-white/5 to-transparent border border-white/10 rounded-2xl p-8 backdrop-blur-xl overflow-hidden cursor-pointer"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl" />
            <div className="relative z-10">
              <MessageSquare className="w-12 h-12 text-primary mb-4" />
              <h2 className="text-2xl font-bold text-white mb-2">Support Tickets</h2>
              <p className="text-gray-400 mb-4">Create and manage support tickets</p>
              <ArrowRight className="w-5 h-5 text-primary" />
            </div>
          </motion.div>
        </Link>

        <div className="relative bg-gradient-to-br from-white/5 via-white/5 to-transparent border border-white/10 rounded-2xl p-8 backdrop-blur-xl overflow-hidden">
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-secondary/5 rounded-full blur-3xl" />
          <div className="relative z-10">
            <FileText className="w-12 h-12 text-secondary mb-4" />
            <h2 className="text-2xl font-bold text-white mb-2">Documentation</h2>
            <p className="text-gray-400 mb-4">Browse our knowledge base and guides</p>
            <ArrowRight className="w-5 h-5 text-secondary" />
          </div>
        </div>
      </div>

      <div className="relative bg-gradient-to-br from-white/5 via-white/5 to-transparent border border-white/10 rounded-2xl p-8 backdrop-blur-xl overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full blur-3xl" />
        <div className="relative z-10">
          <HelpCircle className="w-12 h-12 text-accent mb-4" />
          <h2 className="text-2xl font-bold text-white mb-4">Need Help?</h2>
          <p className="text-gray-400 mb-6">
            Our support team is available 24/7 to assist you with any questions or issues.
          </p>
          <Link href="/contact">
            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-white to-gray-100 text-black px-8 py-4 rounded-xl font-bold hover:shadow-lg hover:shadow-white/20 transition-all duration-300 flex items-center space-x-2"
            >
              <span>Contact Support</span>
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          </Link>
        </div>
      </div>
    </div>
  )
}



