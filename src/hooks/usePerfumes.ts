import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getPerfumesApi, createPerfumeApi, updatePerfumeApi, deletePerfumeApi } from '@/api/perfumes.api'
import type { CreatePerfumeRequest } from '@/types/perfume'

export const perfumeKeys = {
    all: ['perfumes'] as const,
    detail: (id: string) => ['perfumes', id] as const,
}

export function usePerfumes() {
    return useQuery({
        queryKey: perfumeKeys.all,
        queryFn: getPerfumesApi,
    })
}

export function useCreatePerfume() {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: (data: CreatePerfumeRequest) => createPerfumeApi(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: perfumeKeys.all })
        },
    })
}

export function useUpdatePerfume() {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: ({ id, data }: { id: string; data: Partial<CreatePerfumeRequest> }) => updatePerfumeApi(id, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: perfumeKeys.all })
        },
    })
}

export function useDeletePerfume() {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: deletePerfumeApi,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: perfumeKeys.all })
        },
    })
}
