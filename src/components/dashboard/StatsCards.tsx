import React from 'react'
import {
    Box,
    Card,
    CardContent,
    Typography,
    Grid,
    Skeleton,
    Avatar,
} from '@mui/material'
import {
    ShoppingBag as OrdersIcon,
    Spa as PerfumeIcon,
    People as UsersIcon,
} from '@mui/icons-material'
import { useAuth } from '@/contexts/AuthContext'
import { useOrders } from '@/hooks/useOrders'
import { usePerfumes } from '@/hooks/usePerfumes'
import { useUsers } from '@/hooks/useUsers'

interface StatCardProps {
    label: string
    value: number | string
    icon: React.ReactNode
    color: string
    loading?: boolean
}

function StatCard({ label, value, icon, color, loading }: StatCardProps) {
    return (
        <Card
            elevation={0}
            sx={{
                border: 1,
                borderColor: 'divider',
                borderRadius: 3,
                transition: 'box-shadow 0.2s',
                '&:hover': { boxShadow: 4 },
            }}
        >
            <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 2, p: 3 }}>
                <Avatar sx={{ width: 52, height: 52, bgcolor: `${color}20`, color }}>
                    {icon}
                </Avatar>
                <Box>
                    <Typography variant="body2" color="text.secondary" fontWeight={500}>
                        {label}
                    </Typography>
                    {loading ? (
                        <Skeleton width={60} height={36} />
                    ) : (
                        <Typography variant="h5" fontWeight={700}>
                            {value}
                        </Typography>
                    )}
                </Box>
            </CardContent>
        </Card>
    )
}

export default function StatsCards() {
    const { user, isAdmin } = useAuth()
    const { data: orders, isLoading: ordersLoading } = useOrders()
    const { data: perfumes, isLoading: perfumesLoading } = usePerfumes()
    const { data: users, isLoading: usersLoading } = useUsers()

    const stats = [
        {
            label: 'Órdenes totales',
            value: orders?.length ?? 0,
            icon: <OrdersIcon />,
            color: '#6366f1',
            loading: ordersLoading,
        },
        {
            label: 'Perfumes en catálogo',
            value: perfumes?.length ?? 0,
            icon: <PerfumeIcon />,
            color: '#f59e0b',
            loading: perfumesLoading,
        },
        ...(isAdmin
            ? [
                {
                    label: 'Usuarios registrados',
                    value: users?.length ?? 0,
                    icon: <UsersIcon />,
                    color: '#10b981',
                    loading: usersLoading,
                },
            ]
            : []),
    ]

    return (
        <Box>
            {/* Welcome header */}
            <Box sx={{ mb: 4 }}>
                <Typography variant="h5" fontWeight={700}>
                    Bienvenido, {user?.name?.split(' ')[0]} 👋
                </Typography>
                <Typography variant="body2" color="text.secondary">
                    Aquí tenés un resumen de tu actividad.
                </Typography>
            </Box>

            {/* Stat cards */}
            <Grid container spacing={3}>
                {stats.map((stat) => (
                    <Grid size={{ xs: 12, sm: 6, lg: 4 }} key={stat.label}>
                        <StatCard {...stat} />
                    </Grid>
                ))}
            </Grid>
        </Box>
    )
}
