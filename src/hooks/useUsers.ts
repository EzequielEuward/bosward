import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getUsersApi, createUserApi, updateUserRoleApi, deleteUserApi } from '@/api/users.api'
import { useAuth } from '@/contexts/AuthContext'

export const userKeys = {
    all: ['users'] as const,
    detail: (id: string) => ['users', id] as const,
}

export function useUsers() {
    const { isAdmin } = useAuth()

    return useQuery({
        queryKey: userKeys.all,
        queryFn: getUsersApi,
        enabled: isAdmin,
    })
}

export function useCreateUser() {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: createUserApi,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: userKeys.all })
        }
    })
}

export function useUpdateUserRole() {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: ({ id, role }: { id: string, role: string }) => updateUserRoleApi(id, role),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: userKeys.all })
        }
    })
}

export function useDeleteUser() {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: deleteUserApi,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: userKeys.all })
        }
    })
}
