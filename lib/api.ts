import { supabase, isSupabaseConfigured } from './supabase'
import { demoStore } from './demo-store'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || ''

const shouldUseDemoStore = () => !API_BASE_URL && !isSupabaseConfigured()

const getAuthHeaders = async () => {
  const { data: { session } } = await supabase.auth.getSession()
  return {
    'Authorization': `Bearer ${session?.access_token}`,
    'Content-Type': 'application/json',
  }
}

export const proxyApi = {
  getAll: async () => {
    if (shouldUseDemoStore()) {
      return demoStore.getProxies()
    }
    const headers = await getAuthHeaders()
    const base = API_BASE_URL || '/api'
    const response = await fetch(`${base}/proxies`, { headers })
    if (!response.ok) {
      throw new Error(`Failed to fetch proxies: ${response.statusText}`)
    }
    return response.json()
  },

  getById: async (name: string) => {
    if (shouldUseDemoStore()) {
      return demoStore.getProxyByName(name)
    }
    const headers = await getAuthHeaders()
    const base = API_BASE_URL || '/api'
    const response = await fetch(`${base}/network/servers/${encodeURIComponent(name)}/status`, { headers })
    if (!response.ok) {
      throw new Error(`Failed to fetch proxy: ${response.statusText}`)
    }
    return response.json()
  },

  create: async (proxyData: {
    name: string
    listenport: number
    ip: string
    port: number
    proxyprotocol?: boolean
  }) => {
    if (shouldUseDemoStore()) {
      return demoStore.createProxy(proxyData)
    }
    const headers = await getAuthHeaders()
    const base = API_BASE_URL || '/api'
    const response = await fetch(`${base}/proxies`, {
      method: 'POST',
      headers,
      body: JSON.stringify(proxyData),
    })
    if (!response.ok) {
      const errorText = await response.text()
      throw new Error(`Failed to create proxy: ${response.statusText} - ${errorText}`)
    }
    return response.json()
  },

  update: async (name: string, proxyData: {
    listenport?: number
    ip?: string
    port?: number
    proxyprotocol?: boolean
  }) => {
    if (shouldUseDemoStore()) {
      return demoStore.updateProxy(name, proxyData)
    }
    const headers = await getAuthHeaders()
    const base = API_BASE_URL || '/api'
    const response = await fetch(`${base}/proxies/${encodeURIComponent(name)}`, {
      method: 'PUT',
      headers,
      body: JSON.stringify(proxyData),
    })
    if (!response.ok) {
      const errorText = await response.text()
      throw new Error(`Failed to update proxy: ${response.statusText} - ${errorText}`)
    }
    return response.json()
  },

  delete: async (name: string) => {
    if (shouldUseDemoStore()) {
      return demoStore.deleteProxy(name)
    }
    const headers = await getAuthHeaders()
    const base = API_BASE_URL || '/api'
    const response = await fetch(`${base}/proxies/${encodeURIComponent(name)}`, {
      method: 'DELETE',
      headers,
    })
    if (!response.ok) {
      const errorText = await response.text()
      throw new Error(`Failed to delete proxy: ${response.statusText} - ${errorText}`)
    }
    return response.json()
  },

  getConfig: async (name: string) => {
    if (shouldUseDemoStore()) {
      return demoStore.getConfig(name)
    }
    const headers = await getAuthHeaders()
    const base = API_BASE_URL || '/api'
    const response = await fetch(`${base}/proxies/config?name=${encodeURIComponent(name)}`, { headers })
    if (!response.ok) {
      throw new Error(`Failed to fetch config: ${response.statusText}`)
    }
    return response.json()
  },

  updateConfig: async (configData: {
    name: string
    antibotenabled?: boolean
    antibotblockedversions?: string
    ddosblockedversions?: string
    ddosenablesynflood?: boolean
    ddosmaxrequestpersecond?: number
  }) => {
    if (shouldUseDemoStore()) {
      return demoStore.updateConfig(configData)
    }
    const headers = await getAuthHeaders()
    const base = API_BASE_URL || '/api'
    const response = await fetch(`${base}/proxies/config`, {
      method: 'POST',
      headers,
      body: JSON.stringify(configData),
    })
    if (!response.ok) {
      throw new Error(`Failed to update config: ${response.statusText}`)
    }
    return response.json()
  },
}

export const networkApi = {
  getStatus: async () => {
    if (shouldUseDemoStore()) {
      return demoStore.getNetworkStatus()
    }
    const headers = await getAuthHeaders()
    const base = API_BASE_URL || '/api'
    const response = await fetch(`${base}/network/status`, { headers })
    if (!response.ok) {
      throw new Error(`Failed to fetch network status: ${response.statusText}`)
    }
    return response.json()
  },

  getServerStatus: async (serverName: string) => {
    if (shouldUseDemoStore()) {
      return demoStore.getProxyByName(serverName)
    }
    const headers = await getAuthHeaders()
    const base = API_BASE_URL || '/api'
    const response = await fetch(`${base}/network/servers/${encodeURIComponent(serverName)}/status`, { headers })
    if (!response.ok) {
      throw new Error(`Failed to fetch server status: ${response.statusText}`)
    }
    return response.json()
  },
}

export const configApi = {
  get: async (name?: string) => {
    if (shouldUseDemoStore()) {
      return demoStore.getConfig(name)
    }
    const headers = await getAuthHeaders()
    const base = API_BASE_URL || '/api'
    const url = name
      ? `${base}/config?name=${encodeURIComponent(name)}`
      : `${base}/config`
    const response = await fetch(url, { headers })
    if (!response.ok) {
      throw new Error(`Failed to fetch config: ${response.statusText}`)
    }
    return response.json()
  },

  update: async (configData: {
    name?: string
    antibotenabled?: boolean
    antibotblockedversions?: string
    ddosblockedversions?: string
    ddosenablesynflood?: boolean
    ddosmaxrequestpersecond?: number
    proxyprotocol?: boolean
  }) => {
    if (shouldUseDemoStore()) {
      return demoStore.updateConfig(configData)
    }
    const headers = await getAuthHeaders()
    const base = API_BASE_URL || '/api'
    const response = await fetch(`${base}/config`, {
      method: 'POST',
      headers,
      body: JSON.stringify(configData),
    })
    if (!response.ok) {
      throw new Error(`Failed to update config: ${response.statusText}`)
    }
    return response.json()
  },
}

export const api = {
  proxies: proxyApi,
  network: networkApi,
  config: configApi,
}
