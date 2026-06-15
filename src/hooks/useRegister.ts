import { useMutation } from '@tanstack/react-query'
import { useRouter } from '@tanstack/react-router'
import { registerApi } from '@/api/auth.api'
import type { RegisterRequest, User } from '@/types/auth'

export function useRegister() {
    const router = useRouter()

    return useMutation<User, Error, RegisterRequest>({
        mutationFn: registerApi,
        onSuccess: () => {
            router.navigate({ to: '/' })
        },
    })
}
