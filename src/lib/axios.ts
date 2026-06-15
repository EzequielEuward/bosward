import axios from 'axios'
import type { InternalAxiosRequestConfig } from 'axios'
import { auth } from './firebase'

type RetriableConfig = InternalAxiosRequestConfig & { _retry?: boolean }

export const apiClient = axios.create({
    baseURL: import.meta.env.VITE_API_URL ?? 'http://localhost:3000',
})

apiClient.interceptors.request.use(async (config) => {
    await auth.authStateReady()
    const user = auth.currentUser
    if (user) {
        const token = await user.getIdToken()
        config.headers.Authorization = `Bearer ${token}`
    }
    return config
})

apiClient.interceptors.response.use(
    (response) => response,
    async (error) => {
        const original = error.config as RetriableConfig | undefined
        const user = auth.currentUser
        if (error.response?.status === 401 && user && original && !original._retry) {
            original._retry = true
            const freshToken = await user.getIdToken(true).catch(() => null)
            if (freshToken) {
                original.headers = original.headers ?? {}
                original.headers.Authorization = `Bearer ${freshToken}`
                return apiClient(original)
            }
        }
        return Promise.reject(error)
    },
)
