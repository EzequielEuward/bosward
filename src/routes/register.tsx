import { createFileRoute, redirect } from '@tanstack/react-router'
import RegisterForm from '@/components/auth/RegisterForm'
import { auth } from '@/lib/firebase'

export const Route = createFileRoute('/register')({
    beforeLoad: async () => {
        if (typeof window === 'undefined') return
        await auth.authStateReady()
        if (auth.currentUser) {
            throw redirect({ to: '/' })
        }
    },
    component: RegisterForm,
})
