import { useMutation } from '@tanstack/react-query'
import { useRouter } from '@tanstack/react-router'
import { loginApi, loginWithGoogleApi } from '@/api/auth.api'
import type { LoginRequest, User } from '@/types/auth'

export function useLogin(rememberMe: boolean = false) {
    const router = useRouter()

    return useMutation<User, Error, LoginRequest>({
        mutationFn: (data) => loginApi(data, rememberMe),
        onSuccess: (user) => {
            router.navigate({ to: user.role === 'CLIENTE' ? '/' : '/dashboard' })
        },
    })
}

export function useGoogleLogin() {
    const router = useRouter()

    return useMutation<User, Error, void>({
        mutationFn: loginWithGoogleApi,
        onSuccess: (user) => {
            router.navigate({ to: user.role === 'CLIENTE' ? '/' : '/dashboard' })
        },
    })
}
