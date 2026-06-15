import { createFileRoute, redirect } from '@tanstack/react-router'
import DashboardLayout from '@/layout/Dashboard/DashboardLayout'
import { auth } from '@/lib/firebase'

export const Route = createFileRoute('/_dashboard')({
  beforeLoad: async () => {
    if (typeof window === 'undefined') return

    await auth.authStateReady()
    const user = auth.currentUser
    if (!user) {
      throw redirect({ to: '/login' })
    }

    const { claims } = await user.getIdTokenResult()
    if (claims.role !== 'ADMINISTRADOR' && claims.role !== 'SUPERADMIN') {
      throw redirect({ to: '/' })
    }
  },
  component: DashboardLayout,
})
