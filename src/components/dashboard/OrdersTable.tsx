import {
    Box,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Chip,
    Typography,
    Paper,
    Skeleton,
    Alert,
} from '@mui/material'
import { useOrders } from '@/hooks/useOrders'
import type { OrderStatus } from '@/types/order'

const STATUS_MAP: Record<OrderStatus, { label: string; color: 'default' | 'warning' | 'info' | 'success' | 'error' }> = {
    PENDING: { label: 'Pendiente', color: 'warning' },
    PAID: { label: 'Pagado', color: 'info' },
    SHIPPED: { label: 'Enviado', color: 'success' },
    CANCELLED: { label: 'Cancelado', color: 'error' },
}

export default function OrdersTable() {
    const { data: orders, isLoading, isError } = useOrders()

    if (isLoading) {
        return (
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                {Array.from({ length: 5 }).map((_, i) => (
                    <Skeleton key={i} height={52} sx={{ borderRadius: 1 }} />
                ))}
            </Box>
        )
    }

    if (isError) {
        return <Alert severity="error">Error al cargar las órdenes. Verificá tu conexión o intentá de nuevo.</Alert>
    }

    if (!orders || orders.length === 0) {
        return (
            <Box sx={{ py: 8, textAlign: 'center' }}>
                <Typography color="text.secondary">No hay órdenes registradas aún.</Typography>
            </Box>
        )
    }

    return (
        <TableContainer component={Paper} elevation={0} sx={{ border: 1, borderColor: 'divider', borderRadius: 3 }}>
            <Table>
                <TableHead>
                    <TableRow sx={{ '& th': { fontWeight: 600, bgcolor: 'action.hover' } }}>
                        <TableCell>ID</TableCell>
                        <TableCell>Usuario</TableCell>
                        <TableCell align="right">Total</TableCell>
                        <TableCell align="center">Estado</TableCell>
                        <TableCell>Fecha</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {orders.map((order) => {
                        const status = STATUS_MAP[order.status]
                        return (
                            <TableRow
                                key={order.id}
                                hover
                                sx={{ '&:last-child td': { border: 0 } }}
                            >
                                <TableCell>
                                    <Typography variant="body2" fontFamily="monospace" color="text.secondary">
                                        #{order.id.slice(0, 8)}
                                    </Typography>
                                </TableCell>
                                <TableCell>
                                    <Typography variant="body2">{order.user?.email ?? order.user?.name ?? '—'}</Typography>
                                </TableCell>
                                <TableCell align="right">
                                    <Typography variant="body2" fontWeight={600}>
                                        ${Number(order.totalAmount).toFixed(2)}
                                    </Typography>
                                </TableCell>
                                <TableCell align="center">
                                    <Chip label={status.label} color={status.color} size="small" />
                                </TableCell>
                                <TableCell>
                                    <Typography variant="body2" color="text.secondary">
                                        {new Date(order.createdAt).toLocaleDateString('es-AR')}
                                    </Typography>
                                </TableCell>
                            </TableRow>
                        )
                    })}
                </TableBody>
            </Table>
        </TableContainer>
    )
}
