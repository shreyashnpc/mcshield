'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Users, 
  Shield, 
  Zap, 
  Crown, 
  CheckCircle, 
  ArrowRight,
  Sparkles,
  MessageSquare,
  Phone,
  Globe,
  Settings,
  BarChart3,
  Server,
  Gamepad2,
  Network,
  Wrench,
  Palette,
  DollarSign
} from 'lucide-react'

interface UserRequirements {
  playerCount: number
  serverType: 'survival' | 'creative' | 'minigames' | 'network' | 'modded'
  budget: number
  priorityFeatures: string[]
  supportLevel: 'basic' | 'priority' | 'dedicated'
  uptimeRequirement: 'standard' | 'high' | 'critical'
}

interface PlanRecommendation {
  plan: 'Starter' | 'Professional' | 'Enterprise' | 'Custom'
  confidence: number
  reasoning: string[]
  customFeatures?: string[]
  estimatedPrice?: number
  customPlanTier?: string
  customPlanDetails?: {
    tier: string
    basePrice: number
    playerLimit: number
    features: string[]
    calculatedPrice: number
  }
  alternativePlans?: Array<{
    tier: string
    basePrice: number
    playerLimit: number
    features: string[]
    calculatedPrice: number
  }>
}

const serverTypes = [
  { value: 'survival', label: 'Survival', icon: Server },
  { value: 'creative', label: 'Creative', icon: Palette },
  { value: 'minigames', label: 'Minigames', icon: Gamepad2 },
  { value: 'network', label: 'Network', icon: Network },
  { value: 'modded', label: 'Modded', icon: Wrench }
]

const priorityFeatures = [
  { value: 'ddos-protection', label: 'DDoS Protection', icon: Shield },
  { value: 'bot-filtering', label: 'Bot Filtering', icon: Zap },
  { value: 'analytics', label: 'Advanced Analytics', icon: BarChart3 },
  { value: 'custom-rules', label: 'Custom Rules', icon: Settings },
  { value: 'api-access', label: 'API Access', icon: Globe },
  { value: 'ssl-certificates', label: 'SSL Certificates', icon: Shield }
]

const supportLevels = [
  { value: 'basic', label: 'Email Support', icon: MessageSquare },
  { value: 'priority', label: 'Priority Support', icon: Zap },
  { value: 'dedicated', label: '24/7 Dedicated', icon: Phone }
]

const uptimeRequirements = [
  { value: 'standard', label: '99.9% (Standard)', description: 'Good for most servers' },
  { value: 'high', label: '99.95% (High)', description: 'For growing communities' },
  { value: 'critical', label: '99.99% (Critical)', description: 'Enterprise-grade' }
]

export function PlanRecommender() {
  const [currentStep, setCurrentStep] = useState(0)
  const [requirements, setRequirements] = useState<UserRequirements>({
    playerCount: 50,
    serverType: 'survival',
    budget: 50,
    priorityFeatures: [],
    supportLevel: 'basic',
    uptimeRequirement: 'standard'
  })
  const [recommendation, setRecommendation] = useState<PlanRecommendation | null>(null)
  const [showRecommendation, setShowRecommendation] = useState(false)

  const steps = [
    { title: 'Server Size', description: 'How many players do you expect?' },
    { title: 'Server Type', description: 'What type of server are you running?' },
    { title: 'Budget', description: 'What\'s your monthly budget?' },
    { title: 'Features', description: 'What features are most important?' },
    { title: 'Support', description: 'What level of support do you need?' },
    { title: 'Uptime', description: 'How critical is uptime for you?' }
  ]

  // Comprehensive Custom Plan Tiers
  const customPlanTiers = [
    {
      name: 'Community',
      basePrice: 25,
      playerLimit: 100,
      features: ['Basic DDoS Protection', 'Email Support', 'Basic Analytics', '99.9% Uptime'],
      multipliers: { players: 0.1, features: 5, support: 10 }
    },
    {
      name: 'Growth',
      basePrice: 45,
      playerLimit: 250,
      features: ['Advanced DDoS Protection', 'Priority Support', 'Advanced Analytics', 'Bot Filtering', '99.95% Uptime'],
      multipliers: { players: 0.15, features: 8, support: 15 }
    },
    {
      name: 'Scale',
      basePrice: 75,
      playerLimit: 500,
      features: ['Enterprise DDoS Protection', '24/7 Support', 'Custom Analytics', 'Advanced Bot Filtering', 'API Access', '99.99% Uptime'],
      multipliers: { players: 0.2, features: 12, support: 25 }
    },
    {
      name: 'Network',
      basePrice: 125,
      playerLimit: 1000,
      features: ['Multi-layer DDoS Protection', 'Dedicated Support', 'Custom Integrations', 'White-label Options', 'SLA Monitoring', 'Custom Rules'],
      multipliers: { players: 0.25, features: 15, support: 35 }
    },
    {
      name: 'Enterprise',
      basePrice: 200,
      playerLimit: 2500,
      features: ['Military-grade Protection', 'Account Manager', 'Custom Infrastructure', 'Advanced Monitoring', 'Compliance Tools', 'Custom SLA'],
      multipliers: { players: 0.3, features: 20, support: 50 }
    },
    {
      name: 'Global',
      basePrice: 350,
      playerLimit: 5000,
      features: ['Global CDN Protection', 'Multi-region Support', 'Custom Development', 'Advanced Security', 'Dedicated Resources', 'Custom Pricing'],
      multipliers: { players: 0.35, features: 25, support: 75 }
    },
    {
      name: 'Ultimate',
      basePrice: 500,
      playerLimit: 10000,
      features: ['Maximum Protection', 'Dedicated Team', 'Full Customization', 'Premium Support', 'Advanced Features', 'Flexible Terms'],
      multipliers: { players: 0.4, features: 30, support: 100 }
    },
    {
      name: 'Fortress',
      basePrice: 750,
      playerLimit: 20000,
      features: ['Fortress-grade Security', 'Executive Support', 'Complete Customization', 'Dedicated Infrastructure', 'Premium SLA', 'Custom Contracts'],
      multipliers: { players: 0.45, features: 35, support: 150 }
    },
    {
      name: 'Titan',
      basePrice: 1000,
      playerLimit: 50000,
      features: ['Titan-level Protection', 'VIP Support', 'Full White-label', 'Dedicated Servers', 'Custom Development', 'Flexible Pricing'],
      multipliers: { players: 0.5, features: 40, support: 200 }
    },
    {
      name: 'Unlimited',
      basePrice: 1500,
      playerLimit: 100000,
      features: ['Unlimited Everything', 'Personal Account Manager', 'Complete Control', 'Dedicated Resources', 'Custom Everything', 'Premium Experience'],
      multipliers: { players: 0.6, features: 50, support: 300 }
    },
    {
      name: 'Mega',
      basePrice: 2500,
      playerLimit: 250000,
      features: ['Mega-scale Protection', 'Executive Team', 'Full Customization', 'Dedicated Infrastructure', 'Premium Support', 'Custom Terms'],
      multipliers: { players: 0.7, features: 60, support: 500 }
    },
    {
      name: 'Giga',
      basePrice: 4000,
      playerLimit: 500000,
      features: ['Giga-scale Infrastructure', 'C-level Support', 'Complete Control', 'Dedicated Resources', 'Custom Development', 'Premium SLA'],
      multipliers: { players: 0.8, features: 70, support: 750 }
    },
    {
      name: 'Tera',
      basePrice: 6000,
      playerLimit: 1000000,
      features: ['Tera-scale Protection', 'Board-level Support', 'Full Customization', 'Dedicated Everything', 'Premium Experience', 'Custom Contracts'],
      multipliers: { players: 0.9, features: 80, support: 1000 }
    },
    {
      name: 'Peta',
      basePrice: 10000,
      playerLimit: 2500000,
      features: ['Peta-scale Infrastructure', 'Executive Support', 'Complete Control', 'Dedicated Resources', 'Custom Everything', 'Premium Terms'],
      multipliers: { players: 1.0, features: 90, support: 1500 }
    },
    {
      name: 'Exa',
      basePrice: 15000,
      playerLimit: 5000000,
      features: ['Exa-scale Protection', 'C-level Team', 'Full Customization', 'Dedicated Infrastructure', 'Premium Support', 'Custom Experience'],
      multipliers: { players: 1.1, features: 100, support: 2000 }
    }
  ]

  const calculateCustomPlanPrice = (req: UserRequirements, tier: any): number => {
    let price = tier.basePrice
    
    // Player count pricing
    if (req.playerCount > tier.playerLimit) {
      const excessPlayers = req.playerCount - tier.playerLimit
      price += excessPlayers * tier.multipliers.players
    }
    
    // Feature complexity pricing
    const featureComplexity = req.priorityFeatures.length
    price += featureComplexity * tier.multipliers.features
    
    // Support level pricing
    if (req.supportLevel === 'priority') {
      price += tier.multipliers.support
    } else if (req.supportLevel === 'dedicated') {
      price += tier.multipliers.support * 2
    }
    
    // Server type multiplier
    if (req.serverType === 'network') {
      price *= 1.5
    } else if (req.serverType === 'creative') {
      price *= 0.8
    }
    
    // Uptime requirement pricing
    if (req.uptimeRequirement === 'critical') {
      price *= 1.3
    } else if (req.uptimeRequirement === 'high') {
      price *= 1.1
    }
    
    // Budget alignment
    if (req.budget > 0) {
      const budgetRatio = req.budget / price
      if (budgetRatio < 0.8) {
        price *= 0.9 // Slight discount for budget-conscious users
      } else if (budgetRatio > 1.5) {
        price *= 1.1 // Premium pricing for high-budget users
      }
    }
    
    return Math.round(price)
  }

  const calculateRecommendation = (req: UserRequirements): PlanRecommendation => {
    let score = { Starter: 0, Professional: 0, Enterprise: 0 }
    let reasoning: string[] = []

    // Player count scoring
    if (req.playerCount <= 50) {
      score.Starter += 3
      reasoning.push('Perfect for small servers up to 50 players')
    } else if (req.playerCount <= 200) {
      score.Professional += 3
      reasoning.push('Ideal for growing communities up to 200 players')
    } else {
      score.Enterprise += 3
      reasoning.push('Enterprise plan needed for large player bases')
    }

    // Server type scoring
    if (req.serverType === 'network' || req.serverType === 'modded') {
      score.Enterprise += 2
      score.Professional += 1
      reasoning.push('Complex server types benefit from advanced features')
    }

    // Budget scoring
    if (req.budget <= 20) {
      score.Starter += 2
      reasoning.push('Budget-friendly option for cost-conscious users')
    } else if (req.budget <= 50) {
      score.Professional += 2
      reasoning.push('Good balance of features and cost')
    } else {
      score.Enterprise += 2
      reasoning.push('Premium budget allows for enterprise features')
    }

    // Feature requirements
    if (req.priorityFeatures.includes('api-access') || req.priorityFeatures.includes('custom-rules')) {
      score.Professional += 2
      score.Enterprise += 1
      reasoning.push('Advanced features require Professional or Enterprise')
    }

    // Support level
    if (req.supportLevel === 'dedicated') {
      score.Enterprise += 3
      reasoning.push('24/7 dedicated support only available in Enterprise')
    } else if (req.supportLevel === 'priority') {
      score.Professional += 2
      reasoning.push('Priority support available in Professional plan')
    }

    // Uptime requirements
    if (req.uptimeRequirement === 'critical') {
      score.Enterprise += 3
      reasoning.push('99.99% uptime SLA only in Enterprise plan')
    } else if (req.uptimeRequirement === 'high') {
      score.Professional += 2
      reasoning.push('99.95% uptime SLA in Professional plan')
    }

    // Determine best plan
    const bestPlan = Object.entries(score).reduce((a, b) => a[1] > b[1] ? a : b)[0] as 'Starter' | 'Professional' | 'Enterprise'
    
    // Check if custom plan is needed
    const needsCustom = req.playerCount > 500 || 
                       req.priorityFeatures.length > 4 || 
                       (req.serverType === 'network' && req.playerCount > 200)

    if (needsCustom) {
      // Find the best custom plan tiers
      const suitableTiers = customPlanTiers.filter(tier => 
        req.playerCount <= tier.playerLimit || tier.playerLimit >= 1000000
      )
      
      if (suitableTiers.length > 0) {
        // Sort tiers by how well they match the budget
        const sortedTiers = suitableTiers
          .map(tier => ({
            ...tier,
            calculatedPrice: calculateCustomPlanPrice(req, tier),
            budgetMatch: Math.abs(calculateCustomPlanPrice(req, tier) - req.budget)
          }))
          .sort((a, b) => a.budgetMatch - b.budgetMatch)
        
        const bestTier = sortedTiers[0]
        const alternativeTiers = sortedTiers.slice(1, 3) // Top 2 alternatives
        
        return {
          plan: 'Custom',
          confidence: 95,
          reasoning: [
            `Your requirements exceed our standard plans`,
            `Custom ${bestTier.name} plan recommended for optimal performance`,
            `Tailored solution for ${req.playerCount} players`,
            `Includes ${bestTier.features.length} premium features`
          ],
          customFeatures: bestTier.features,
          estimatedPrice: bestTier.calculatedPrice,
          customPlanTier: bestTier.name,
          customPlanDetails: {
            tier: bestTier.name,
            basePrice: bestTier.basePrice,
            playerLimit: bestTier.playerLimit,
            features: bestTier.features,
            calculatedPrice: bestTier.calculatedPrice
          },
          alternativePlans: alternativeTiers.map(tier => ({
            tier: tier.name,
            basePrice: tier.basePrice,
            playerLimit: tier.playerLimit,
            features: tier.features,
            calculatedPrice: tier.calculatedPrice
          }))
        }
      }
    }

    return {
      plan: bestPlan,
      confidence: Math.min(95, 60 + (score[bestPlan] * 5)),
      reasoning
    }
  }

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      const rec = calculateRecommendation(requirements)
      setRecommendation(rec)
      setShowRecommendation(true)
    }
  }

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const resetForm = () => {
    setCurrentStep(0)
    setRequirements({
      playerCount: 50,
      serverType: 'survival',
      budget: 50,
      priorityFeatures: [],
      supportLevel: 'basic',
      uptimeRequirement: 'standard'
    })
    setRecommendation(null)
    setShowRecommendation(false)
  }

  const getPlanIcon = (plan: string) => {
    switch (plan) {
      case 'Starter': return <Shield className="w-8 h-8" />
      case 'Professional': return <Zap className="w-8 h-8" />
      case 'Enterprise': return <Crown className="w-8 h-8" />
      case 'Custom': return <Sparkles className="w-8 h-8" />
      default: return <Shield className="w-8 h-8" />
    }
  }

  const getPlanColor = (plan: string) => {
    switch (plan) {
      case 'Starter': return 'text-white'
      case 'Professional': return 'text-white'
      case 'Enterprise': return 'text-white'
      case 'Custom': return 'text-white'
      default: return 'text-white'
    }
  }

  const getPlanPrice = (plan: string) => {
    switch (plan) {
      case 'Starter': return '$9/month'
      case 'Professional': return '$29/month'
      case 'Enterprise': return '$79/month'
      case 'Custom': return recommendation?.estimatedPrice ? `$${recommendation.estimatedPrice}/month` : 'Contact us'
      default: return 'Contact us'
    }
  }

  if (showRecommendation && recommendation) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto"
      >
        <div className="bg-black border border-white/10 rounded-2xl p-8">
          <div className="text-center mb-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/10 mb-4 ${getPlanColor(recommendation.plan)}`}
            >
              {getPlanIcon(recommendation.plan)}
            </motion.div>
            <h3 className="text-3xl font-bold mb-2 text-white">
              We Recommend: {recommendation.plan}
            </h3>
            <p className="text-2xl font-semibold text-white mb-4">
              {getPlanPrice(recommendation.plan)}
            </p>
            <div className="flex items-center justify-center space-x-2 mb-6">
              <div className="w-32 h-2 bg-gray-800 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${recommendation.confidence}%` }}
                  transition={{ delay: 0.5, duration: 1 }}
                  className="h-full bg-white rounded-full"
                />
              </div>
              <span className="text-sm text-gray-400">
                {recommendation.confidence}% match
              </span>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div>
              <h4 className="text-lg font-semibold mb-4 text-white">Why this plan?</h4>
              <ul className="space-y-2">
                {recommendation.reasoning.map((reason, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.7 + index * 0.1 }}
                    className="flex items-start space-x-2 text-gray-300"
                  >
                    <CheckCircle className="w-5 h-5 text-white mt-0.5 flex-shrink-0" />
                    <span>{reason}</span>
                  </motion.li>
                ))}
              </ul>
            </div>

            {recommendation.customFeatures && (
              <div>
                <h4 className="text-lg font-semibold mb-4 text-white">Custom Features</h4>
                <ul className="space-y-2">
                  {recommendation.customFeatures.map((feature, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.7 + index * 0.1 }}
                      className="flex items-start space-x-2 text-gray-300"
                    >
                      <Sparkles className="w-5 h-5 text-white mt-0.5 flex-shrink-0" />
                      <span>{feature}</span>
                    </motion.li>
                  ))}
                </ul>
                
                {recommendation.customPlanDetails && (
                  <div className="mt-6 p-4 bg-white/5 rounded-xl border border-white/10">
                    <h5 className="text-md font-semibold mb-3 text-white">Plan Details</h5>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-gray-400">Tier:</span>
                        <span className="text-white ml-2 font-medium">{recommendation.customPlanDetails.tier}</span>
                      </div>
                      <div>
                        <span className="text-gray-400">Base Price:</span>
                        <span className="text-white ml-2 font-medium">${recommendation.customPlanDetails.basePrice}</span>
                      </div>
                      <div>
                        <span className="text-gray-400">Player Limit:</span>
                        <span className="text-white ml-2 font-medium">{recommendation.customPlanDetails.playerLimit.toLocaleString()}</span>
                      </div>
                      <div>
                        <span className="text-gray-400">Final Price:</span>
                        <span className="text-white ml-2 font-medium">${recommendation.customPlanDetails.calculatedPrice}</span>
                      </div>
                    </div>
                    <div className="mt-3 text-xs text-gray-400">
                      * Price calculated based on your specific requirements and server configuration
                    </div>
                  </div>
                )}
                
                {recommendation.alternativePlans && recommendation.alternativePlans.length > 0 && (
                  <div className="mt-6">
                    <h5 className="text-md font-semibold mb-3 text-white">Alternative Plans</h5>
                    <div className="space-y-3">
                      {recommendation.alternativePlans.map((altPlan, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.8 + index * 0.1 }}
                          className="p-3 bg-white/5 rounded-lg border border-white/10 hover:border-white/20 transition-colors"
                        >
                          <div className="flex justify-between items-start">
                            <div>
                              <h6 className="text-sm font-medium text-white">{altPlan.tier}</h6>
                              <p className="text-xs text-gray-400">Up to {altPlan.playerLimit.toLocaleString()} players</p>
                            </div>
                            <div className="text-right">
                              <div className="text-sm font-semibold text-white">${altPlan.calculatedPrice}</div>
                              <div className="text-xs text-gray-400">/month</div>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-black px-8 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-all duration-300"
            >
              Get {recommendation.plan} Plan
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={resetForm}
              className="border border-white/30 text-white px-8 py-3 rounded-xl font-semibold hover:bg-white/10 transition-all duration-300"
            >
              Try Again
            </motion.button>
          </div>
        </div>
      </motion.div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold mb-4 text-white">
          Find Your Perfect Plan
        </h2>
        <p className="text-gray-300 text-lg">
          Answer a few questions and we'll recommend the best plan for your server
        </p>
      </div>

      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-gray-400">Step {currentStep + 1} of {steps.length}</span>
          <span className="text-sm text-gray-400">{Math.round(((currentStep + 1) / steps.length) * 100)}%</span>
        </div>
        <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
            transition={{ duration: 0.3 }}
            className="h-full bg-white rounded-full"
          />
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
          className="bg-black border border-white/10 rounded-2xl p-8"
        >
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold mb-2 text-white">
              {steps[currentStep].title}
            </h3>
            <p className="text-gray-400">
              {steps[currentStep].description}
            </p>
          </div>

          {/* Step Content */}
          {currentStep === 0 && (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Expected Player Count
                </label>
                <div className="flex items-center space-x-4">
                  <Users className="w-5 h-5 text-primary" />
                  <input
                    type="range"
                    min="10"
                    max="1000"
                    value={requirements.playerCount}
                    onChange={(e) => setRequirements({...requirements, playerCount: parseInt(e.target.value)})}
                    className="flex-1 h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer"
                  />
                  <span className="text-white font-semibold min-w-[60px]">
                    {requirements.playerCount}
                  </span>
                </div>
                <div className="flex justify-between text-xs text-gray-400 mt-1">
                  <span>10</span>
                  <span>1000+</span>
                </div>
              </div>
            </div>
          )}

          {currentStep === 1 && (
            <div className="space-y-3">
              {serverTypes.map((type) => {
                const Icon = type.icon
                return (
                  <motion.button
                    key={type.value}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setRequirements({...requirements, serverType: type.value as any})}
                    className={`w-full p-4 rounded-lg border transition-all duration-200 flex items-center space-x-4 ${
                      requirements.serverType === type.value
                        ? 'border-white bg-white/10 text-white'
                        : 'border-gray-600 bg-transparent text-gray-300 hover:border-white/50'
                    }`}
                  >
                    <Icon className="w-6 h-6" />
                    <div className="text-left">
                      <div className="font-medium">{type.label}</div>
                    </div>
                  </motion.button>
                )
              })}
            </div>
          )}

          {currentStep === 2 && (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Monthly Budget (USD)
                </label>
                <div className="flex items-center space-x-4">
                  <div className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center">
                    <DollarSign className="w-4 h-4 text-white" />
                  </div>
                  <input
                    type="range"
                    min="5"
                    max="200"
                    value={requirements.budget}
                    onChange={(e) => setRequirements({...requirements, budget: parseInt(e.target.value)})}
                    className="flex-1 h-2 bg-gray-800 rounded-lg appearance-none cursor-pointer"
                  />
                  <span className="text-white font-semibold min-w-[80px]">
                    ${requirements.budget}
                  </span>
                </div>
                <div className="flex justify-between text-xs text-gray-400 mt-1">
                  <span>$5</span>
                  <span>$200+</span>
                </div>
              </div>
            </div>
          )}

          {currentStep === 3 && (
            <div className="space-y-4">
              <p className="text-gray-400 text-sm">Select all that apply:</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {priorityFeatures.map((feature) => {
                  const Icon = feature.icon
                  const isSelected = requirements.priorityFeatures.includes(feature.value)
                  return (
                    <motion.button
                      key={feature.value}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => {
                        const newFeatures = isSelected
                          ? requirements.priorityFeatures.filter(f => f !== feature.value)
                          : [...requirements.priorityFeatures, feature.value]
                        setRequirements({...requirements, priorityFeatures: newFeatures})
                      }}
                      className={`p-3 rounded-lg border transition-all duration-200 flex items-center space-x-3 ${
                        isSelected
                          ? 'border-white bg-white/10 text-white'
                          : 'border-gray-600 bg-transparent text-gray-300 hover:border-white/50'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span className="font-medium">{feature.label}</span>
                    </motion.button>
                  )
                })}
              </div>
            </div>
          )}

          {currentStep === 4 && (
            <div className="space-y-4">
              {supportLevels.map((level) => {
                const Icon = level.icon
                return (
                  <motion.button
                    key={level.value}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setRequirements({...requirements, supportLevel: level.value as any})}
                    className={`w-full p-4 rounded-lg border transition-all duration-200 flex items-center space-x-4 ${
                      requirements.supportLevel === level.value
                        ? 'border-white bg-white/10 text-white'
                        : 'border-gray-600 bg-transparent text-gray-300 hover:border-white/50'
                    }`}
                  >
                    <Icon className="w-6 h-6" />
                    <div className="text-left">
                      <div className="font-medium">{level.label}</div>
                    </div>
                  </motion.button>
                )
              })}
            </div>
          )}

          {currentStep === 5 && (
            <div className="space-y-4">
              {uptimeRequirements.map((uptime) => (
                <motion.button
                  key={uptime.value}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setRequirements({...requirements, uptimeRequirement: uptime.value as any})}
                  className={`w-full p-4 rounded-lg border transition-all duration-200 text-left ${
                    requirements.uptimeRequirement === uptime.value
                      ? 'border-white bg-white/10 text-white'
                      : 'border-gray-600 bg-transparent text-gray-300 hover:border-white/50'
                  }`}
                >
                  <div className="font-medium">{uptime.label}</div>
                  <div className="text-sm opacity-75">{uptime.description}</div>
                </motion.button>
              ))}
            </div>
          )}

          {/* Navigation */}
          <div className="flex justify-between mt-8">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleBack}
              disabled={currentStep === 0}
              className={`px-6 py-2 rounded-lg font-medium transition-all duration-200 ${
                currentStep === 0
                  ? 'text-gray-500 cursor-not-allowed'
                  : 'text-gray-300 hover:text-white hover:bg-gray-700'
              }`}
            >
              Back
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleNext}
              className="bg-white text-black px-8 py-2 rounded-lg font-medium hover:bg-gray-100 transition-all duration-300 flex items-center space-x-2"
            >
              <span>{currentStep === steps.length - 1 ? 'Get Recommendation' : 'Next'}</span>
              <ArrowRight className="w-4 h-4" />
            </motion.button>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
