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

export const adminApi = {
  getStats: async () => {
    if (shouldUseDemoStore()) {
      return demoStore.getAdminStats()
    }
    const headers = await getAuthHeaders()
    const base = API_BASE_URL || '/api'
    const response = await fetch(`${base}/admin/stats`, { headers })
    if (!response.ok) {
      throw new Error(`Failed to fetch admin stats: ${response.statusText}`)
    }
    return response.json()
  },

  getUsers: async (params: { page?: number; limit?: number; search?: string } = {}) => {
    if (shouldUseDemoStore()) {
      return demoStore.getAdminUsers(params.search)
    }
    const headers = await getAuthHeaders()
    const base = API_BASE_URL || '/api'
    const searchParams = new URLSearchParams()
    if (params.page) searchParams.set('page', params.page.toString())
    if (params.limit) searchParams.set('limit', params.limit.toString())
    if (params.search) searchParams.set('search', params.search)
    const response = await fetch(`${base}/admin/users?${searchParams}`, { headers })
    if (!response.ok) {
      throw new Error(`Failed to fetch users: ${response.statusText}`)
    }
    return response.json()
  },

  getUser: async (userId: string) => {
    if (shouldUseDemoStore()) {
      const users = demoStore.getAdminUsers().data
      return { success: true, data: users.find((u) => u.id === userId) || null }
    }
    const headers = await getAuthHeaders()
    const base = API_BASE_URL || '/api'
    const response = await fetch(`${base}/admin/users/${userId}`, { headers })
    if (!response.ok) {
      throw new Error(`Failed to fetch user: ${response.statusText}`)
    }
    return response.json()
  },

  createUser: async (userData: { email: string; password: string; name: string; plan?: string }) => {
    if (shouldUseDemoStore()) {
      return demoStore.createAdminUser(userData)
    }
    const headers = await getAuthHeaders()
    const base = API_BASE_URL || '/api'
    const response = await fetch(`${base}/admin/users`, {
      method: 'POST',
      headers,
      body: JSON.stringify(userData),
    })
    if (!response.ok) {
      throw new Error(`Failed to create user: ${response.statusText}`)
    }
    return response.json()
  },

  updateUser: async (userId: string, userData: { name?: string; plan?: string; banned?: boolean }) => {
    if (shouldUseDemoStore()) {
      return demoStore.updateAdminUser(userId, userData)
    }
    const headers = await getAuthHeaders()
    const base = API_BASE_URL || '/api'
    const response = await fetch(`${base}/admin/users/${userId}`, {
      method: 'PUT',
      headers,
      body: JSON.stringify(userData),
    })
    if (!response.ok) {
      throw new Error(`Failed to update user: ${response.statusText}`)
    }
    return response.json()
  },

  deleteUser: async (userId: string) => {
    if (shouldUseDemoStore()) {
      return demoStore.deleteAdminUser(userId)
    }
    const headers = await getAuthHeaders()
    const base = API_BASE_URL || '/api'
    const response = await fetch(`${base}/admin/users/${userId}`, {
      method: 'DELETE',
      headers,
    })
    if (!response.ok) {
      throw new Error(`Failed to delete user: ${response.statusText}`)
    }
    return response.json()
  },

  getNetworkStatus: async () => {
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

  getAllProxies: async () => {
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
}

export const api = {
  admin: adminApi,
}
