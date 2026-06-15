import { createFileRoute, redirect } from '@tanstack/react-router'
import LoginForm from '@/components/auth/LoginForm'
import { auth } from '@/lib/firebase'

export const Route = createFileRoute('/login')({
    beforeLoad: async () => {
        if (typeof window === 'undefined') return
        await auth.authStateReady()
        if (auth.currentUser) {
            throw redirect({ to: '/' })
        }
    },
    component: LoginForm,
})
