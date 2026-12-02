// Client-side persistent store for interactive portfolio & GitHub Pages demo mode
// Automatically powers all dashboard, proxy, firewall, billing, support, and admin features
// without requiring a live backend server.

export interface DemoProxy {
  id: string
  name: string
  listenport: number
  ip: string
  port: number
  proxyIp: string
  status: 'active' | 'inactive' | 'maintenance'
  proxyprotocol: boolean
  bandwidth: string
  attacksBlocked: number
  uptime: number
  playersOnline: number
  maxPlayers: number
  region: string
  latencyMs: number
  lastActivity: string
}

export interface DemoFirewallConfig {
  name: string
  antibotenabled: boolean
  antibotblockedversions: string
  ddosblockedversions: string
  ddosenablesynflood: boolean
  ddosmaxrequestpersecond: number
  proxyprotocol: boolean
}

export interface DemoSubscription {
  plan_id: string
  plan_name: string
  status: 'active' | 'cancelled' | 'trial'
  price_display: string
  location: string
  limits: {
    proxies: number
    bandwidth: string
    players: number
  }
  next_billing_date: string
}

export interface DemoTicketMessage {
  id: string
  content: string
  sender: 'user' | 'support'
  timestamp: string
}

export interface DemoTicket {
  id: string
  userId: string
  subject: string
  description: string
  status: 'open' | 'in_progress' | 'closed'
  priority: 'low' | 'medium' | 'high'
  category: string
  createdAt: string
  updatedAt: string
  messages: DemoTicketMessage[]
}

export interface DemoAlertEvent {
  id: string
  type: 'ddos_mitigated' | 'bot_wave' | 'syn_flood' | 'config_updated'
  severity: 'info' | 'warning' | 'critical'
  proxyName: string
  message: string
  packetsDropped: string
  timestamp: string
}

export interface DemoAlertConfig {
  email: string
  discordWebhook: string
  enableEmail: boolean
  enableDiscord: boolean
  minSeverity: 'all' | 'warning' | 'critical'
  autoMitigateNotify: boolean
}

export interface DemoApiKey {
  id: string
  label: string
  prefix: string
  createdAt: string
  lastUsed: string
}

export interface DemoAdminUser {
  id: string
  email: string
  name: string
  plan: string
  status: 'active' | 'inactive' | 'banned'
  proxies: number
  joinedAt: string
  lastActive: string | null
  emailConfirmed: boolean
  user_metadata?: {
    subscription?: {
      isActive: boolean
      plan: string
      expiresAt: string
      isTrial: boolean
    }
  }
}

export interface PlanDefinition {
  id: string
  name: string
  price: number
  currency: string
  priceDisplay: string
  basePrice: number
  description: string
  popular?: boolean
  location?: string
  features: string[]
  limits: {
    proxies: number
    bandwidth: string
    players: number
  }
}

const STORAGE_KEY = 'mcshield_demo_state_v1'
const AUTH_STORAGE_KEY = 'mcshield_demo_auth_v1'

export const PLAN_CATALOG: PlanDefinition[] = [
  {
    id: 'plan-starter',
    name: 'Starter Plan',
    price: 999,
    currency: 'INR',
    priceDisplay: '₹999',
    basePrice: 999,
    description: 'Perfect for small servers',
    features: [
      '1 x Proxy (TCP/UDP)',
      '2 TB Bandwidth',
      '50 player slot',
      '1x PoP (Mumbai/Delhi/Singapore/Germany/USA/NA)',
      'Anti Bot',
      'Anti Null Ping',
      'Anti Proxy Exploits',
      'Fully Protected Proxy (No need for custom forks)',
      'L2/L3/L4/L7 - DDoS Protection',
      'Tier 1 OVH VAC',
      'High-end XDP Packet Filter',
      'Instant Mitigation Module',
      'Custom Proxy Software',
      '10G Port per PoP',
      '14Tbit/s Scrubbing Capacity',
      '200 Million+ Packet Filter Capacity',
      '99.75% Uptime',
      'SLA Guaranteed',
      'Business Days Support',
    ],
    limits: { proxies: 1, bandwidth: '2TB', players: 50 },
  },
  {
    id: 'plan-pro',
    name: 'Pro Plan',
    price: 2499,
    currency: 'INR',
    priceDisplay: '₹2,499',
    basePrice: 2499,
    description: 'For growing communities',
    popular: true,
    features: [
      '3 x Proxies (TCP/UDP)',
      '5 TB Bandwidth',
      '100 player slot',
      '2x PoP (Mumbai/Delhi/Singapore/Germany/USA/NA)',
      'Anti Bot',
      'Anti Null Ping',
      'Anti Proxy Exploits',
      'Fully Protected Proxy (No need for custom forks)',
      'L2/L3/L4/L7 - DDoS Protection',
      'Tier 1 OVH VAC',
      'High-end XDP Packet Filter',
      'Instant Mitigation Module',
      'Custom Proxy Software',
      '10G Port per PoP',
      '14Tbit/s Scrubbing Capacity',
      '200 Million+ Packet Filter Capacity',
      '99.9% Uptime',
      'SLA Guaranteed',
      'Priority Support',
    ],
    limits: { proxies: 3, bandwidth: '5TB', players: 100 },
  },
  {
    id: 'plan-network',
    name: 'Network Plan',
    price: 3999,
    currency: 'INR',
    priceDisplay: '₹3,999',
    basePrice: 3999,
    description: 'For large networks & real-time analytics',
    features: [
      '10 x Proxies (TCP/UDP)',
      '8 TB Bandwidth',
      '150 player slot',
      'Multi-PoP Anycast Routing',
      'Real-time Traffic Analytics Dashboard',
      'Anti Bot & Behavioral ML Filtering',
      'Anti Null Ping & Proxy Exploits',
      'L2/L3/L4/L7 - DDoS Protection',
      'High-end XDP Packet Filter',
      'Instant Mitigation Module',
      '10G Port per PoP',
      '14Tbit/s Scrubbing Capacity',
      '200 Million+ Packet Filter Capacity',
      '99.95% Uptime SLA Guaranteed',
      '24/7 Priority Support',
    ],
    limits: { proxies: 10, bandwidth: '8TB', players: 150 },
  },
  {
    id: 'plan-enterprise',
    name: 'Enterprise Plan',
    price: 5999,
    currency: 'INR',
    priceDisplay: '₹5,999',
    basePrice: 5999,
    description: 'For enterprise deployments',
    features: [
      'Unlimited Proxies (TCP/UDP)',
      '15 TB Bandwidth',
      '300+ player slot',
      'Global Anycast PoP Mesh',
      'Full Analytics + Custom Alerts',
      'Anti Bot & Custom Firewall Rules',
      'L2/L3/L4/L7 - DDoS Protection',
      'High-end XDP Packet Filter',
      'Dedicated Mitigation Engineer',
      'Custom Proxy Software & API Access',
      '10G Port per PoP',
      '14Tbit/s Scrubbing Capacity',
      '99.99% Uptime SLA Guaranteed',
      '24/7 Dedicated Support',
    ],
    limits: { proxies: 99, bandwidth: '15TB', players: 300 },
  },
]

interface DemoState {
  proxies: DemoProxy[]
  firewallConfigs: Record<string, DemoFirewallConfig>
  subscription: DemoSubscription
  tickets: DemoTicket[]
  alerts: DemoAlertEvent[]
  alertConfig: DemoAlertConfig
  accountProfile: {
    displayName: string
    organization: string
    twoFactorEnabled: boolean
  }
  apiKeys: DemoApiKey[]
  adminUsers: DemoAdminUser[]
  newsletterEmails: string[]
  contactSubmissions: Array<{ id: string; name: string; email: string; subject: string; createdAt: string }>
}

function getDefaultState(): DemoState {
  const nextMonth = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString()

  return {
    proxies: [
      {
        id: 'proxy-1',
        name: 'survival-smp-eu',
        listenport: 25565,
        ip: '10.42.18.101',
        port: 25565,
        proxyIp: 'eu-fra.mcshield.net',
        status: 'active',
        proxyprotocol: true,
        bandwidth: '2.4 TB',
        attacksBlocked: 1428,
        uptime: 99.98,
        playersOnline: 118,
        maxPlayers: 150,
        region: 'Frankfurt (DE)',
        latencyMs: 18,
        lastActivity: '2 minutes ago',
      },
      {
        id: 'proxy-2',
        name: 'skyblock-main-in',
        listenport: 25566,
        ip: '10.42.19.44',
        port: 25565,
        proxyIp: 'in-bom.mcshield.net',
        status: 'active',
        proxyprotocol: true,
        bandwidth: '1.8 TB',
        attacksBlocked: 892,
        uptime: 99.95,
        playersOnline: 86,
        maxPlayers: 150,
        region: 'Mumbai (IN)',
        latencyMs: 22,
        lastActivity: '5 minutes ago',
      },
      {
        id: 'proxy-3',
        name: 'bedwars-lobby-na',
        listenport: 25567,
        ip: '10.42.20.89',
        port: 25577,
        proxyIp: 'us-nyc.mcshield.net',
        status: 'active',
        proxyprotocol: false,
        bandwidth: '940 GB',
        attacksBlocked: 514,
        uptime: 99.91,
        playersOnline: 64,
        maxPlayers: 100,
        region: 'New York (US)',
        latencyMs: 27,
        lastActivity: '12 minutes ago',
      },
    ],
    firewallConfigs: {
      __global__: {
        name: '',
        antibotenabled: true,
        antibotblockedversions: '1.8-1.12.2, 1.16.5',
        ddosblockedversions: '1.7.10',
        ddosenablesynflood: true,
        ddosmaxrequestpersecond: 250,
        proxyprotocol: true,
      },
      'survival-smp-eu': {
        name: 'survival-smp-eu',
        antibotenabled: true,
        antibotblockedversions: '1.8.9, 1.12.2',
        ddosblockedversions: '1.7.10',
        ddosenablesynflood: true,
        ddosmaxrequestpersecond: 300,
        proxyprotocol: true,
      },
      'skyblock-main-in': {
        name: 'skyblock-main-in',
        antibotenabled: true,
        antibotblockedversions: '1.8.8',
        ddosblockedversions: '',
        ddosenablesynflood: true,
        ddosmaxrequestpersecond: 200,
        proxyprotocol: true,
      },
      'bedwars-lobby-na': {
        name: 'bedwars-lobby-na',
        antibotenabled: false,
        antibotblockedversions: '',
        ddosblockedversions: '',
        ddosenablesynflood: true,
        ddosmaxrequestpersecond: 150,
        proxyprotocol: false,
      },
    },
    subscription: {
      plan_id: 'plan-network',
      plan_name: 'Network Plan',
      status: 'active',
      price_display: '₹3,999',
      location: 'india',
      limits: { proxies: 10, bandwidth: '8TB', players: 150 },
      next_billing_date: nextMonth,
    },
    tickets: [
      {
        id: 'TKT-4821',
        userId: 'demo-user-001',
        subject: 'Enabling Velocity Proxy Protocol v2 on survival-smp-eu',
        description: 'Want to verify real player IPs pass cleanly through our EU Frankfurt PoP.',
        status: 'in_progress',
        priority: 'medium',
        category: 'technical',
        createdAt: new Date(Date.now() - 36 * 3600 * 1000).toISOString(),
        updatedAt: new Date(Date.now() - 4 * 3600 * 1000).toISOString(),
        messages: [
          {
            id: 'msg-1',
            content: 'We enabled haproxy-protocol = true on Velocity. Can you confirm PoP forwarding is active?',
            sender: 'user',
            timestamp: new Date(Date.now() - 36 * 3600 * 1000).toISOString(),
          },
          {
            id: 'msg-2',
            content: 'Confirmed! Proxy Protocol v2 is active on eu-fra.mcshield.net:25565 and passing client IPs cleanly.',
            sender: 'support',
            timestamp: new Date(Date.now() - 4 * 3600 * 1000).toISOString(),
          },
        ],
      },
      {
        id: 'TKT-4790',
        userId: 'demo-user-001',
        subject: 'Bot flood mitigation report from last weekend',
        description: 'Requesting packet capture summary for the 140k/s null-ping spike.',
        status: 'closed',
        priority: 'high',
        category: 'security',
        createdAt: new Date(Date.now() - 5 * 24 * 3600 * 1000).toISOString(),
        updatedAt: new Date(Date.now() - 4 * 24 * 3600 * 1000).toISOString(),
        messages: [
          {
            id: 'msg-3',
            content: 'XDP dropped 100% of malformed handshake packets at line rate with zero player disconnects.',
            sender: 'support',
            timestamp: new Date(Date.now() - 4 * 24 * 3600 * 1000).toISOString(),
          },
        ],
      },
    ],
    alerts: [
      {
        id: 'alt-1',
        type: 'ddos_mitigated',
        severity: 'critical',
        proxyName: 'survival-smp-eu',
        message: 'Volumetric UDP/TCP SYN flood mitigated automatically at Frankfurt edge.',
        packetsDropped: '1.42M pps',
        timestamp: new Date(Date.now() - 14 * 60 * 1000).toISOString(),
      },
      {
        id: 'alt-2',
        type: 'bot_wave',
        severity: 'warning',
        proxyName: 'skyblock-main-in',
        message: 'Minecraft login bot wave (4,200 bots) challenged and blocked by Anti-Bot ML.',
        packetsDropped: '48.2K pps',
        timestamp: new Date(Date.now() - 52 * 60 * 1000).toISOString(),
      },
      {
        id: 'alt-3',
        type: 'syn_flood',
        severity: 'info',
        proxyName: 'bedwars-lobby-na',
        message: 'SYN cookie threshold triggered; legitimate player traffic unaffected (27ms avg).',
        packetsDropped: '19.5K pps',
        timestamp: new Date(Date.now() - 3 * 3600 * 1000).toISOString(),
      },
    ],
    alertConfig: {
      email: 'ops@yourserver.net',
      discordWebhook: '',
      enableEmail: true,
      enableDiscord: false,
      minSeverity: 'warning',
      autoMitigateNotify: true,
    },
    accountProfile: {
      displayName: 'Demo Operator',
      organization: 'MCShield Showcase Network',
      twoFactorEnabled: true,
    },
    apiKeys: [
      {
        id: 'key-1',
        label: 'CI/CD Proxy Sync',
        prefix: 'mcs_live_89a4...f31c',
        createdAt: new Date(Date.now() - 18 * 24 * 3600 * 1000).toISOString(),
        lastUsed: '12 minutes ago',
      },
    ],
    adminUsers: [
      {
        id: 'demo-user-001',
        email: 'demo@mcshield.dev',
        name: 'Demo Operator',
        plan: 'Network',
        status: 'active',
        proxies: 3,
        joinedAt: new Date(Date.now() - 45 * 24 * 3600 * 1000).toISOString(),
        lastActive: new Date().toISOString(),
        emailConfirmed: true,
        user_metadata: {
          subscription: {
            isActive: true,
            plan: 'Network',
            expiresAt: nextMonth,
            isTrial: false,
          },
        },
      },
      {
        id: 'usr-102',
        email: 'aria@pixelrealms.gg',
        name: 'Aria Patel',
        plan: 'Enterprise',
        status: 'active',
        proxies: 7,
        joinedAt: new Date(Date.now() - 90 * 24 * 3600 * 1000).toISOString(),
        lastActive: new Date(Date.now() - 1800 * 1000).toISOString(),
        emailConfirmed: true,
        user_metadata: {
          subscription: {
            isActive: true,
            plan: 'Enterprise',
            expiresAt: nextMonth,
            isTrial: false,
          },
        },
      },
      {
        id: 'usr-103',
        email: 'liam@craftcore.net',
        name: 'Liam Weber',
        plan: 'Professional',
        status: 'active',
        proxies: 2,
        joinedAt: new Date(Date.now() - 22 * 24 * 3600 * 1000).toISOString(),
        lastActive: new Date(Date.now() - 6 * 3600 * 1000).toISOString(),
        emailConfirmed: true,
        user_metadata: {
          subscription: {
            isActive: true,
            plan: 'Professional',
            expiresAt: nextMonth,
            isTrial: false,
          },
        },
      },
      {
        id: 'usr-104',
        email: 'noah@skyforge.io',
        name: 'Noah Takahashi',
        plan: 'Starter',
        status: 'inactive',
        proxies: 1,
        joinedAt: new Date(Date.now() - 12 * 24 * 3600 * 1000).toISOString(),
        lastActive: new Date(Date.now() - 4 * 24 * 3600 * 1000).toISOString(),
        emailConfirmed: true,
        user_metadata: {
          subscription: {
            isActive: false,
            plan: 'Starter',
            expiresAt: '',
            isTrial: false,
          },
        },
      },
    ],
    newsletterEmails: [],
    contactSubmissions: [],
  }
}

function readState(): DemoState {
  if (typeof window === 'undefined') {
    return getDefaultState()
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) {
      const initial = getDefaultState()
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(initial))
      return initial
    }
    return { ...getDefaultState(), ...JSON.parse(raw) }
  } catch {
    return getDefaultState()
  }
}

function writeState(state: DemoState): void {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    window.dispatchEvent(new CustomEvent('mcshield:state-updated'))
  } catch {
    // Ignore storage quota errors
  }
}

export function getDemoAuthUser(): { id: string; email: string; name: string; role: string } | null {
  if (typeof window === 'undefined') return null
  try {
    const raw = window.localStorage.getItem(AUTH_STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function setDemoAuthUser(user: { id: string; email: string; name: string; role: string } | null): void {
  if (typeof window === 'undefined') return
  if (user) {
    window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user))
  } else {
    window.localStorage.removeItem(AUTH_STORAGE_KEY)
  }
}

export const demoStore = {
  resetDemo: () => {
    const fresh = getDefaultState()
    writeState(fresh)
    return fresh
  },

  // Plans & Subscriptions
  getPlans: (location: string = 'india'): PlanDefinition[] => {
    return PLAN_CATALOG.map((plan) => {
      const price = location === 'germany' ? Math.round(plan.basePrice * 0.8) : plan.basePrice
      return {
        ...plan,
        price,
        priceDisplay: `₹${price.toLocaleString()}`,
        location,
      }
    })
  },

  getSubscription: (): DemoSubscription => {
    return readState().subscription
  },

  purchasePlan: (planId: string, location: string = 'india') => {
    const state = readState()
    const plan = PLAN_CATALOG.find((p) => p.id === planId || p.name.toLowerCase().includes(planId.toLowerCase())) || PLAN_CATALOG[2]
    const price = location === 'germany' ? Math.round(plan.basePrice * 0.8) : plan.basePrice
    const nextBilling = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString()

    state.subscription = {
      plan_id: plan.id,
      plan_name: plan.name,
      status: 'active',
      price_display: `₹${price.toLocaleString()}`,
      location,
      limits: plan.limits,
      next_billing_date: nextBilling,
    }
    writeState(state)
    return { success: true, data: state.subscription }
  },

  updateAdminUserSubscription: (userId: string, subData: { isActive: boolean; plan: string; expiresAt: string; isTrial: boolean }) => {
    const state = readState()
    state.adminUsers = state.adminUsers.map((u) =>
      u.id === userId
        ? {
            ...u,
            plan: subData.plan,
            status: subData.isActive ? 'active' : 'inactive',
            user_metadata: { ...u.user_metadata, subscription: subData },
          }
        : u
    )
    if (userId === 'demo-user-001') {
      state.subscription = {
        ...state.subscription,
        plan_name: subData.plan.includes('Plan') ? subData.plan : `${subData.plan} Plan`,
        status: subData.isActive ? 'active' : 'cancelled',
        next_billing_date: subData.expiresAt || state.subscription.next_billing_date,
      }
    }
    writeState(state)
    return { success: true }
  },

  // Proxies
  getProxies: () => {
    const state = readState()
    return { success: true, data: state.proxies }
  },

  getProxyByName: (name: string) => {
    const state = readState()
    const proxy = state.proxies.find((p) => p.name === name)
    if (!proxy) {
      return { success: false, error: `Proxy "${name}" not found` }
    }
    return { success: true, data: proxy }
  },

  createProxy: (payload: { name: string; listenport: number; ip: string; port: number; proxyprotocol?: boolean }) => {
    const state = readState()
    if (state.proxies.some((p) => p.name.toLowerCase() === payload.name.toLowerCase())) {
      return { success: false, error: `Proxy name "${payload.name}" already exists.` }
    }
    if (state.proxies.some((p) => p.listenport === payload.listenport)) {
      return { success: false, error: `Port ${payload.listenport} is already in use.` }
    }

    const regions = [
      { label: 'Mumbai (IN)', host: 'in-bom.mcshield.net', latency: 21 },
      { label: 'Frankfurt (DE)', host: 'eu-fra.mcshield.net', latency: 17 },
      { label: 'Singapore (SG)', host: 'ap-sgp.mcshield.net', latency: 29 },
      { label: 'New York (US)', host: 'us-nyc.mcshield.net', latency: 25 },
    ]
    const picked = regions[state.proxies.length % regions.length]

    const created: DemoProxy = {
      id: `proxy-${Date.now()}`,
      name: payload.name,
      listenport: payload.listenport,
      ip: payload.ip,
      port: payload.port,
      proxyIp: picked.host,
      status: 'active',
      proxyprotocol: Boolean(payload.proxyprotocol),
      bandwidth: '0.1 GB',
      attacksBlocked: 0,
      uptime: 100,
      playersOnline: 0,
      maxPlayers: state.subscription.limits.players || 150,
      region: picked.label,
      latencyMs: picked.latency,
      lastActivity: 'Just now',
    }

    state.proxies = [created, ...state.proxies]
    state.firewallConfigs[created.name] = {
      name: created.name,
      antibotenabled: true,
      antibotblockedversions: '',
      ddosblockedversions: '',
      ddosenablesynflood: true,
      ddosmaxrequestpersecond: 200,
      proxyprotocol: Boolean(payload.proxyprotocol),
    }
    writeState(state)
    return { success: true, data: created }
  },

  updateProxy: (name: string, updates: { listenport?: number; ip?: string; port?: number; proxyprotocol?: boolean }) => {
    const state = readState()
    const idx = state.proxies.findIndex((p) => p.name === name)
    if (idx === -1) {
      return { success: false, error: `Proxy "${name}" not found` }
    }
    if (
      updates.listenport &&
      state.proxies.some((p, i) => i !== idx && p.listenport === updates.listenport)
    ) {
      return { success: false, error: `Port ${updates.listenport} is already in use.` }
    }

    state.proxies[idx] = {
      ...state.proxies[idx],
      ...updates,
      lastActivity: 'Updated just now',
    }
    if (state.firewallConfigs[name] && typeof updates.proxyprotocol === 'boolean') {
      state.firewallConfigs[name].proxyprotocol = updates.proxyprotocol
    }
    writeState(state)
    return { success: true, data: state.proxies[idx] }
  },

  deleteProxy: (name: string) => {
    const state = readState()
    state.proxies = state.proxies.filter((p) => p.name !== name)
    delete state.firewallConfigs[name]
    writeState(state)
    return { success: true }
  },

  // Network Stats
  getNetworkStatus: () => {
    const state = readState()
    const totalProxies = state.proxies.length
    const activeProxies = state.proxies.filter((p) => p.status === 'active').length
    const blockedAttacks = state.proxies.reduce((sum, p) => sum + p.attacksBlocked, 0)
    return {
      success: true,
      data: {
        totalProxies,
        activeProxies,
        blockedAttacks,
        uptime: 99.97,
        totalBandwidth: '5.14 TB',
        protectedServers: activeProxies,
        servers: state.proxies,
      },
    }
  },

  // Firewall / Config
  getConfig: (name?: string) => {
    const state = readState()
    const key = name && name.trim() ? name : '__global__'
    const config = state.firewallConfigs[key] || {
      name: name || '',
      antibotenabled: true,
      antibotblockedversions: '',
      ddosblockedversions: '',
      ddosenablesynflood: true,
      ddosmaxrequestpersecond: 200,
      proxyprotocol: false,
    }
    return { success: true, data: config }
  },

  updateConfig: (configData: Partial<DemoFirewallConfig>) => {
    const state = readState()
    const key = configData.name && configData.name.trim() ? configData.name : '__global__'
    const existing = state.firewallConfigs[key] || {
      name: configData.name || '',
      antibotenabled: false,
      antibotblockedversions: '',
      ddosblockedversions: '',
      ddosenablesynflood: false,
      ddosmaxrequestpersecond: 100,
      proxyprotocol: false,
    }
    state.firewallConfigs[key] = { ...existing, ...configData }
    state.alerts.unshift({
      id: `alt-${Date.now()}`,
      type: 'config_updated',
      severity: 'info',
      proxyName: configData.name || 'Global Policy',
      message: `Firewall rule updated (Anti-Bot: ${state.firewallConfigs[key].antibotenabled ? 'ON' : 'OFF'}, RPS limit: ${state.firewallConfigs[key].ddosmaxrequestpersecond}).`,
      packetsDropped: '0 pps',
      timestamp: new Date().toISOString(),
    })
    writeState(state)
    return { success: true, data: state.firewallConfigs[key] }
  },

  // Alerts
  getAlertConfig: () => readState().alertConfig,
  saveAlertConfig: (cfg: DemoAlertConfig) => {
    const state = readState()
    state.alertConfig = cfg
    writeState(state)
    return { success: true, data: cfg }
  },
  getAlerts: () => readState().alerts,
  triggerSimulatedAlert: () => {
    const state = readState()
    const proxy = state.proxies[0]?.name || 'survival-smp-eu'
    const newAlert: DemoAlertEvent = {
      id: `alt-${Date.now()}`,
      type: 'ddos_mitigated',
      severity: 'warning',
      proxyName: proxy,
      message: 'Simulated test alert: 85,000 bot join attempts blocked cleanly via XDP challenge.',
      packetsDropped: '85.0K pps',
      timestamp: new Date().toISOString(),
    }
    state.alerts = [newAlert, ...state.alerts].slice(0, 20)
    writeState(state)
    return newAlert
  },

  // Account & API Keys
  getAccountProfile: () => readState().accountProfile,
  saveAccountProfile: (profile: DemoState['accountProfile']) => {
    const state = readState()
    state.accountProfile = profile
    writeState(state)
    return { success: true, data: profile }
  },
  getApiKeys: () => readState().apiKeys,
  createApiKey: (label: string) => {
    const state = readState()
    const randomHex = Math.random().toString(16).slice(2, 10)
    const fullKey = `mcs_live_${randomHex}_${Date.now().toString(36)}`
    const item: DemoApiKey = {
      id: `key-${Date.now()}`,
      label: label || 'Server Automation Key',
      prefix: `${fullKey.slice(0, 14)}...${fullKey.slice(-4)}`,
      createdAt: new Date().toISOString(),
      lastUsed: 'Never',
    }
    state.apiKeys = [item, ...state.apiKeys]
    writeState(state)
    return { item, fullKey }
  },
  deleteApiKey: (id: string) => {
    const state = readState()
    state.apiKeys = state.apiKeys.filter((k) => k.id !== id)
    writeState(state)
  },

  // Support Tickets
  getTickets: () => ({ success: true, data: readState().tickets }),
  createTicket: (payload: { subject: string; description: string; priority: 'low' | 'medium' | 'high'; category: string }, userId = 'demo-user-001') => {
    const state = readState()
    const now = new Date().toISOString()
    const ticket: DemoTicket = {
      id: `TKT-${Math.floor(1000 + Math.random() * 9000)}`,
      userId,
      subject: payload.subject,
      description: payload.description,
      status: 'open',
      priority: payload.priority,
      category: payload.category,
      createdAt: now,
      updatedAt: now,
      messages: [
        {
          id: `msg-${Date.now()}`,
          content: payload.description,
          sender: 'user',
          timestamp: now,
        },
      ],
    }
    state.tickets = [ticket, ...state.tickets]
    writeState(state)
    return { success: true, data: ticket }
  },
  addTicketMessage: (ticketId: string, content: string, sender: 'user' | 'support' = 'user') => {
    const state = readState()
    const idx = state.tickets.findIndex((t) => t.id === ticketId)
    if (idx === -1) return { success: false, error: 'Ticket not found' }
    const now = new Date().toISOString()
    state.tickets[idx].messages.push({
      id: `msg-${Date.now()}`,
      content,
      sender,
      timestamp: now,
    })
    state.tickets[idx].updatedAt = now
    writeState(state)
    return { success: true, data: state.tickets[idx] }
  },
  updateTicketStatus: (ticketId: string, status: DemoTicket['status']) => {
    const state = readState()
    const idx = state.tickets.findIndex((t) => t.id === ticketId)
    if (idx === -1) return { success: false, error: 'Ticket not found' }
    state.tickets[idx].status = status
    state.tickets[idx].updatedAt = new Date().toISOString()
    writeState(state)
    return { success: true, data: state.tickets[idx] }
  },

  // Admin
  getAdminStats: () => {
    const state = readState()
    const activeProxies = state.proxies.filter((p) => p.status === 'active').length
    const blockedAttacks = state.proxies.reduce((s, p) => s + p.attacksBlocked, 0) + 12840
    const openTickets = state.tickets.filter((t) => t.status !== 'closed').length
    return {
      success: true,
      data: {
        totalUsers: state.adminUsers.length,
        activeUsers: state.adminUsers.filter((u) => u.status === 'active').length,
        totalProxies: state.proxies.length + 11,
        activeProxies: activeProxies + 10,
        networkUptime: 99.97,
        blockedAttacks,
        totalBandwidth: '24.8 TB',
        protectedServers: activeProxies + 10,
        totalRevenue: 48920,
        monthlyRevenue: 13496,
        supportTickets: state.tickets.length,
        openTickets,
      },
    }
  },

  getAdminUsers: (search?: string) => {
    const state = readState()
    const q = (search || '').trim().toLowerCase()
    const list = q
      ? state.adminUsers.filter(
          (u) =>
            u.name.toLowerCase().includes(q) ||
            u.email.toLowerCase().includes(q) ||
            u.plan.toLowerCase().includes(q)
        )
      : state.adminUsers
    return { success: true, data: list }
  },

  createAdminUser: (userData: { email: string; password: string; name: string; plan?: string }) => {
    const state = readState()
    const newUser: DemoAdminUser = {
      id: `usr-${Date.now()}`,
      email: userData.email,
      name: userData.name,
      plan: userData.plan || 'Starter',
      status: 'active',
      proxies: 0,
      joinedAt: new Date().toISOString(),
      lastActive: new Date().toISOString(),
      emailConfirmed: true,
    }
    state.adminUsers = [newUser, ...state.adminUsers]
    writeState(state)
    return { success: true, data: newUser }
  },

  updateAdminUser: (userId: string, userData: { name?: string; plan?: string; banned?: boolean }) => {
    const state = readState()
    state.adminUsers = state.adminUsers.map((u) =>
      u.id === userId
        ? {
            ...u,
            name: userData.name ?? u.name,
            plan: userData.plan ?? u.plan,
            status: typeof userData.banned === 'boolean' ? (userData.banned ? 'banned' : 'active') : u.status,
          }
        : u
    )
    writeState(state)
    return { success: true }
  },

  deleteAdminUser: (userId: string) => {
    const state = readState()
    state.adminUsers = state.adminUsers.filter((u) => u.id !== userId)
    writeState(state)
    return { success: true }
  },

  // Contact & Newsletter
  submitContact: (payload: { name: string; email: string; subject: string; message: string }) => {
    const state = readState()
    state.contactSubmissions.unshift({
      id: `cnt-${Date.now()}`,
      name: payload.name,
      email: payload.email,
      subject: payload.subject,
      createdAt: new Date().toISOString(),
    })
    writeState(state)
    return { success: true, remaining: 4, resetTime: new Date(Date.now() + 3600 * 1000).toISOString() }
  },

  subscribeNewsletter: (email: string) => {
    const state = readState()
    if (!state.newsletterEmails.includes(email)) {
      state.newsletterEmails.push(email)
      writeState(state)
    }
    return { success: true }
  },
}
