import { createContext, useContext, useEffect, useState } from 'react'
import { onAuthStateChanged, signOut } from 'firebase/auth'
import type { User } from '@/types/auth'
import { auth } from '@/lib/firebase'
import { getMeApi } from '@/api/auth.api'
import { queryClient } from '@/lib/queryClient'

interface AuthContextValue {
    user: User | null
    isAuthenticated: boolean
    isAdmin: boolean
    isSuperAdmin: boolean
    isLoading: boolean
    logout: () => Promise<void>
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null)
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
            if (firebaseUser) {
                try {
                    setUser(await getMeApi())
                } catch (err) {
                    console.warn('[AuthContext] Backend /auth/me error (revisar VITE_API_URL / CORS):', err)
                    // Si el backend falla puntualmente, no desloguear: usar los claims del token
                    const { claims } = await firebaseUser.getIdTokenResult()
                    setUser({
                        id: '',
                        name: firebaseUser.displayName ?? firebaseUser.email ?? 'Usuario',
                        email: firebaseUser.email ?? '',
                        role: (claims.role as User['role']) ?? 'CLIENTE',
                    })
                }
            } else {
                setUser(null)
            }
            setIsLoading(false)
        })
        return () => unsubscribe()
    }, [])

    const isAuthenticated = !!user
    const isAdmin = user?.role === 'ADMINISTRADOR' || user?.role === 'SUPERADMIN'
    const isSuperAdmin = user?.role === 'SUPERADMIN'

    const logout = async () => {
        await signOut(auth)
        setUser(null)
        queryClient.clear()
        if (typeof window !== 'undefined') {
            window.location.href = '/login'
        }
    }

    return (
        <AuthContext.Provider
            value={{ user, isAuthenticated, isAdmin, isSuperAdmin, isLoading, logout }}
        >
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth(): AuthContextValue {
    const ctx = useContext(AuthContext)
    if (!ctx) throw new Error('useAuth must be used within an AuthProvider')
    return ctx
}
