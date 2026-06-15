import { useState } from 'react'
import {
    Box,
    Card,
    CardContent,
    Chip,
    Collapse,
    IconButton,
    MenuItem,
    Select,
    Stack,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Typography,
    Avatar,
    CircularProgress,
    Alert,
} from '@mui/material'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { useOrders, useUpdateOrderStatus } from '@/hooks/useOrders'
import type { Order, OrderStatus } from '@/types/order'

const STATUS_CONFIG: Record<OrderStatus, { label: string; dotColor: string }> = {
    PENDING: { label: 'Pendiente', dotColor: '#f59e0b' },
    PAID: { label: 'Pagado', dotColor: '#3b82f6' },
    SHIPPED: { label: 'Enviado', dotColor: '#10b981' },
    CANCELLED: { label: 'Cancelado', dotColor: '#ef4444' },
}

const ALL_STATUSES: OrderStatus[] = ['PENDING', 'PAID', 'SHIPPED', 'CANCELLED']

function OrderRow({ order, onStatusChange }: { order: Order; onStatusChange: (id: string, status: OrderStatus) => void }) {
    const [expanded, setExpanded] = useState(false)
    const s = STATUS_CONFIG[order.status]
    const userName = order.user?.name ?? 'Cliente'
    const userEmail = order.user?.email ?? ''

    return (
        <>
            <TableRow hover sx={{ '& td': { borderBottom: expanded ? 'none' : undefined }, cursor: 'pointer' }}>
                <TableCell>
                    <IconButton size="small" onClick={() => setExpanded(!expanded)} sx={{ color: '#6b7280' }}>
                        {expanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                    </IconButton>
                </TableCell>
                <TableCell>
                    <Typography variant="body2" fontFamily="monospace" color="text.secondary" fontSize={12}>
                        #{order.id.split('-')[0] ?? order.id}
                    </Typography>
                </TableCell>
                <TableCell>
                    <Stack direction="row" alignItems="center" gap={1.5}>
                        <Avatar sx={{ width: 32, height: 32, fontSize: 13, bgcolor: '#f3f4f6', color: '#111827', border: '1px solid #e5e7eb' }}>
                            {userName[0]?.toUpperCase()}
                        </Avatar>
                        <Box sx={{ display: { xs: 'none', sm: 'block' } }}>
                            <Typography variant="body2" fontWeight={500} fontSize={13} sx={{ color: '#111827' }}>{userName}</Typography>
                            <Typography variant="caption" color="text.secondary">{userEmail}</Typography>
                        </Box>
                    </Stack>
                </TableCell>
                <TableCell sx={{ display: { xs: 'none', md: 'table-cell' } }}>
                    <Typography variant="caption" color="text.secondary">
                        {new Date(order.createdAt).toLocaleDateString('es-AR', { day: '2-digit', month: '2-digit', year: 'numeric' })}
                    </Typography>
                </TableCell>
                <TableCell align="right">
                    <Typography variant="body2" fontWeight={700} sx={{ color: '#111827' }}>${Number(order.totalAmount).toLocaleString()}</Typography>
                </TableCell>
                <TableCell>
                    <Select
                        value={order.status}
                        onChange={(e) => onStatusChange(order.id, e.target.value as OrderStatus)}
                        size="small"
                        variant="standard"
                        disableUnderline
                        renderValue={() => (
                            <Chip label={s.label} size="small" sx={{ bgcolor: `${s.dotColor}15`, color: s.dotColor, fontWeight: 600, borderRadius: '6px', border: `1px solid ${s.dotColor}30`, cursor: 'pointer' }} />
                        )}
                        sx={{ '& .MuiSelect-select': { p: 0 } }}
                    >
                        {ALL_STATUSES.map((st) => (
                            <MenuItem key={st} value={st}>
                                <Chip label={STATUS_CONFIG[st].label} size="small" sx={{ bgcolor: `${STATUS_CONFIG[st].dotColor}15`, color: STATUS_CONFIG[st].dotColor, fontWeight: 600, borderRadius: '6px', fontSize: 11 }} />
                            </MenuItem>
                        ))}
                    </Select>
                </TableCell>
            </TableRow>
            <TableRow>
                <TableCell colSpan={6} sx={{ py: 0 }}>
                    <Collapse in={expanded} timeout="auto" unmountOnExit>
                        <Box sx={{ py: 2, px: 1 }}>
                            <Typography variant="caption" fontWeight={700} color="text.secondary" sx={{ textTransform: 'uppercase', letterSpacing: 1, fontSize: 10 }}>
                                Productos de la orden
                            </Typography>
                            <Table size="small" sx={{ mt: 1 }}>
                                <TableHead>
                                    <TableRow>
                                        <TableCell sx={{ fontWeight: 600, fontSize: 11, color: 'text.secondary' }}>Producto</TableCell>
                                        <TableCell align="center" sx={{ fontWeight: 600, fontSize: 11, color: 'text.secondary' }}>Cantidad</TableCell>
                                        <TableCell align="right" sx={{ fontWeight: 600, fontSize: 11, color: 'text.secondary' }}>Precio unit.</TableCell>
                                        <TableCell align="right" sx={{ fontWeight: 600, fontSize: 11, color: 'text.secondary' }}>Subtotal</TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {order.items.map((item) => (
                                        <TableRow key={item.id} sx={{ '&:last-child td': { border: 0 } }}>
                                            <TableCell><Typography variant="body2" fontSize={13} sx={{ color: '#111827' }}>{item.perfume?.name ?? 'Producto'}</Typography></TableCell>
                                            <TableCell align="center"><Typography variant="body2" fontSize={13}>{item.quantity}</Typography></TableCell>
                                            <TableCell align="right"><Typography variant="body2" fontSize={13}>${Number(item.unitPrice).toLocaleString()}</Typography></TableCell>
                                            <TableCell align="right"><Typography variant="body2" fontWeight={600} fontSize={13} sx={{ color: '#111827' }}>${(item.quantity * Number(item.unitPrice)).toLocaleString()}</Typography></TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </Box>
                    </Collapse>
                </TableCell>
            </TableRow>
        </>
    )
}

export default function OrdersPage() {
    const { data: orders, isLoading, isError } = useOrders()
    const updateStatus = useUpdateOrderStatus()
    const [statusFilter, setStatusFilter] = useState<OrderStatus | 'all'>('all')

    const handleStatusChange = (id: string, status: OrderStatus) => {
        updateStatus.mutate({ id, status })
    }

    if (isLoading) return <Box sx={{ display: 'flex', justifyContent: 'center', p: 5 }}><CircularProgress /></Box>
    if (isError) return <Alert severity="error">Error al cargar las órdenes.</Alert>

    const allOrders = orders ?? []
    const filtered = statusFilter === 'all' ? allOrders : allOrders.filter((o) => o.status === statusFilter)

    return (
        <Box>
            <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" alignItems={{ xs: 'flex-start', sm: 'center' }} gap={2} sx={{ mb: 3 }}>
                <Box>
                    <Typography variant="h5" fontWeight={800} sx={{ color: '#111827', letterSpacing: '-0.5px' }}>Órdenes Recientes</Typography>
                    <Typography variant="body2" color="text.secondary">{allOrders.length} órdenes en total</Typography>
                </Box>
                <Stack direction="row" gap={1} flexWrap="wrap">
                    {(['all', ...ALL_STATUSES] as const).map((st) => (
                        <Chip
                            key={st}
                            label={st === 'all' ? 'Todas' : STATUS_CONFIG[st].label}
                            onClick={() => setStatusFilter(st)}
                            color={statusFilter === st ? 'primary' : 'default'}
                            variant={statusFilter === st ? 'filled' : 'outlined'}
                            size="small"
                            sx={{ fontWeight: 600 }}
                        />
                    ))}
                </Stack>
            </Stack>

            <Card elevation={0}>
                <CardContent sx={{ p: 0, '&:last-child': { pb: 0 } }}>
                    <TableContainer>
                        <Table>
                            <TableHead>
                                <TableRow>
                                    <TableCell width={48} />
                                    <TableCell>ID</TableCell>
                                    <TableCell>Cliente</TableCell>
                                    <TableCell sx={{ display: { xs: 'none', md: 'table-cell' } }}>Fecha</TableCell>
                                    <TableCell align="right">Total</TableCell>
                                    <TableCell>Estado</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {filtered.map((order) => (
                                    <OrderRow key={order.id} order={order} onStatusChange={handleStatusChange} />
                                ))}
                                {filtered.length === 0 && (
                                    <TableRow>
                                        <TableCell colSpan={6} align="center" sx={{ py: 6 }}>
                                            <Typography color="text.secondary">No hay órdenes con este estado.</Typography>
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </TableContainer>
                </CardContent>
            </Card>
        </Box>
    )
}
