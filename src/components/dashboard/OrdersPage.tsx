import React, { useState } from 'react'
import {
    Alert,
    Avatar,
    Box,
    Button,
    Card,
    CardContent,
    Chip,
    CircularProgress,
    Collapse,
    Divider,
    Grid,
    IconButton,
    InputAdornment,
    MenuItem,
    Paper,
    Select,
    Stack,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    TextField,
    Typography,
} from '@mui/material'
import {
    ChevronDown,
    ChevronUp,
    ExternalLink,
    MapPin,
    MessageCircle,
    Package,
    Search,
    Truck,
} from 'lucide-react'
import { useOrders, useUpdateOrderStatus, useUpdateOrderTracking } from '@/hooks/useOrders'
import type { Order, OrderStatus } from '@/types/order'

const STATUS_CONFIG: Record<OrderStatus, { label: string; dotColor: string }> = {
    PENDING: { label: 'Pendiente', dotColor: '#f59e0b' },
    CONFIRMED: { label: 'Pago Coordinado', dotColor: '#2563eb' },
    PREPARING: { label: 'En Preparación', dotColor: '#7c3aed' },
    READY_TO_SHIP: { label: 'Listo p/ Enviar', dotColor: '#0284c7' },
    SHIPPED: { label: 'En Tránsito', dotColor: '#059669' },
    DELIVERED: { label: 'Entregado', dotColor: '#16a34a' },
    CANCELLED: { label: 'Cancelado', dotColor: '#ef4444' },
}

const ALL_STATUSES: OrderStatus[] = [
    'PENDING',
    'CONFIRMED',
    'PREPARING',
    'READY_TO_SHIP',
    'SHIPPED',
    'DELIVERED',
    'CANCELLED',
]

function OrderRow({
    order,
    onStatusChange,
}: {
    order: Order
    onStatusChange: (id: string, status: OrderStatus, note?: string) => void
}) {
    const [expanded, setExpanded] = useState(false)
    const updateTrackingMutation = useUpdateOrderTracking()

    // Tracking state
    const [trackingCode, setTrackingCode] = useState(order.trackingCode || '')
    const [trackingUrl, setTrackingUrl] = useState(order.trackingUrl || '')
    const [companyName, setCompanyName] = useState(order.shippingCompanyName || '')

    const s = STATUS_CONFIG[order.status] || { label: order.status, dotColor: '#6b7280' }
    const customerName = order.customerName || order.user?.name || 'Cliente'
    const customerEmail = order.customerEmail || order.user?.email || ''

    const handleSaveTracking = () => {
        updateTrackingMutation.mutate({
            id: order.id,
            data: {
                trackingCode,
                trackingUrl,
                shippingCompanyName: companyName,
                note: `Tracking actualizado a ${trackingCode}`,
            },
        })
    }

    return (
        <>
            <TableRow hover sx={{ '& td': { borderBottom: expanded ? 'none' : undefined }, cursor: 'pointer' }}>
                <TableCell width={48}>
                    <IconButton size="small" onClick={() => setExpanded(!expanded)} sx={{ color: '#6b7280' }}>
                        {expanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                    </IconButton>
                </TableCell>

                <TableCell>
                    <Typography variant="body2" fontFamily="monospace" fontWeight={700} color="black">
                        #{order.orderNumber || order.id.split('-')[0]}
                    </Typography>
                </TableCell>

                <TableCell>
                    <Stack direction="row" alignItems="center" gap={1.5}>
                        <Avatar sx={{ width: 32, height: 32, fontSize: 13, bgcolor: '#f3f4f6', color: '#111827', border: '1px solid #e5e7eb' }}>
                            {customerName[0]?.toUpperCase()}
                        </Avatar>
                        <Box>
                            <Typography variant="body2" fontWeight={600} fontSize={13} sx={{ color: '#111827' }}>
                                {customerName}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">{customerEmail}</Typography>
                        </Box>
                    </Stack>
                </TableCell>

                <TableCell sx={{ display: { xs: 'none', md: 'table-cell' } }}>
                    <Typography variant="caption" color="text.secondary">
                        {new Date(order.createdAt).toLocaleDateString('es-AR', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
                    </Typography>
                </TableCell>

                <TableCell align="right">
                    <Typography variant="body2" fontWeight={700} sx={{ color: '#111827' }}>
                        ${Number(order.totalAmount).toLocaleString('es-AR')}
                    </Typography>
                </TableCell>

                <TableCell>
                    <Select
                        value={order.status}
                        onChange={(e) => onStatusChange(order.id, e.target.value as OrderStatus)}
                        size="small"
                        variant="standard"
                        disableUnderline
                        renderValue={() => (
                            <Chip
                                label={s.label}
                                size="small"
                                sx={{
                                    bgcolor: `${s.dotColor}15`,
                                    color: s.dotColor,
                                    fontWeight: 700,
                                    borderRadius: '6px',
                                    border: `1px solid ${s.dotColor}30`,
                                    cursor: 'pointer',
                                }}
                            />
                        )}
                        sx={{ '& .MuiSelect-select': { p: 0 } }}
                    >
                        {ALL_STATUSES.map((st) => (
                            <MenuItem key={st} value={st}>
                                <Chip
                                    label={STATUS_CONFIG[st]?.label || st}
                                    size="small"
                                    sx={{
                                        bgcolor: `${STATUS_CONFIG[st]?.dotColor}15`,
                                        color: STATUS_CONFIG[st]?.dotColor,
                                        fontWeight: 700,
                                        borderRadius: '6px',
                                        fontSize: 11,
                                    }}
                                />
                            </MenuItem>
                        ))}
                    </Select>
                </TableCell>
            </TableRow>

            {/* Fila desplegable con detalle de la orden */}
            <TableRow>
                <TableCell colSpan={6} sx={{ py: 0, bg: '#fafafa' }}>
                    <Collapse in={expanded} timeout="auto" unmountOnExit>
                        <Box sx={{ py: 3, px: 2 }}>
                            <Grid container spacing={3}>
                                {/* Detalle del Cliente y Entrega */}
                                <Grid item xs={12} md={6}>
                                    <Paper elevation={0} sx={{ p: 2, borderRadius: 1.5, border: '1px solid #e5e7eb', mb: 2 }}>
                                        <Typography variant="subtitle2" fontWeight={700} mb={1}>
                                            Datos del Cliente y Dirección
                                        </Typography>
                                        <Typography variant="body2"><strong>Teléfono:</strong> {order.customerPhone || '-'}</Typography>
                                        {order.customerDocument && <Typography variant="body2"><strong>DNI:</strong> {order.customerDocument}</Typography>}
                                        <Typography variant="body2" mt={1}><strong>Dirección:</strong> {order.shippingAddress || '-'}</Typography>
                                        <Typography variant="body2">
                                            <strong>Localidad:</strong> {order.shippingCity}, {order.shippingProvince} (CP {order.shippingPostalCode})
                                        </Typography>
                                        {order.shippingNotes && (
                                            <Typography variant="caption" color="text.secondary" display="block" mt={1}>
                                                <strong>Notas:</strong> {order.shippingNotes}
                                            </Typography>
                                        )}
                                        {order.whatsappUrl && (
                                            <Button
                                                size="small"
                                                variant="outlined"
                                                href={order.whatsappUrl}
                                                target="_blank"
                                                startIcon={<MessageCircle size={14} />}
                                                sx={{ mt: 1.5, borderColor: '#25D366', color: '#128C7E' }}
                                            >
                                                Abrir Chat WhatsApp
                                            </Button>
                                        )}
                                    </Paper>
                                </Grid>

                                {/* Gestión de Tracking / Logística */}
                                <Grid item xs={12} md={6}>
                                    <Paper elevation={0} sx={{ p: 2, borderRadius: 1.5, border: '1px solid #e5e7eb', mb: 2 }}>
                                        <Typography variant="subtitle2" fontWeight={700} mb={1.5}>
                                            Logística y Código de Tracking
                                        </Typography>

                                        <Stack spacing={1.5}>
                                            <TextField
                                                label="Empresa de Transporte"
                                                size="small"
                                                fullWidth
                                                value={companyName}
                                                onChange={(e) => setCompanyName(e.target.value)}
                                            />
                                            <TextField
                                                label="Código de Seguimiento (Tracking)"
                                                size="small"
                                                fullWidth
                                                value={trackingCode}
                                                onChange={(e) => setTrackingCode(e.target.value)}
                                            />
                                            <TextField
                                                label="URL Directa de Seguimiento"
                                                size="small"
                                                fullWidth
                                                value={trackingUrl}
                                                onChange={(e) => setTrackingUrl(e.target.value)}
                                            />
                                            <Button
                                                variant="contained"
                                                size="small"
                                                onClick={handleSaveTracking}
                                                disabled={updateTrackingMutation.isPending}
                                                sx={{ bgcolor: 'black', color: 'white', fontWeight: 700 }}
                                            >
                                                Guardar Datos de Tracking
                                            </Button>
                                        </Stack>
                                    </Paper>
                                </Grid>

                                {/* Tabla de Productos */}
                                <Grid item xs={12}>
                                    <Typography variant="subtitle2" fontWeight={700} mb={1}>
                                        Productos de la Orden
                                    </Typography>
                                    <Table size="small" sx={{ border: '1px solid #e5e7eb', borderRadius: 1 }}>
                                        <TableHead>
                                            <TableRow sx={{ bg: '#f3f4f6' }}>
                                                <TableCell sx={{ fontWeight: 700, fontSize: 11 }}>Producto</TableCell>
                                                <TableCell align="center" sx={{ fontWeight: 700, fontSize: 11 }}>Cantidad</TableCell>
                                                <TableCell align="right" sx={{ fontWeight: 700, fontSize: 11 }}>Precio Unitario</TableCell>
                                                <TableCell align="right" sx={{ fontWeight: 700, fontSize: 11 }}>Subtotal</TableCell>
                                            </TableRow>
                                        </TableHead>
                                        <TableBody>
                                            {order.items.map((item) => (
                                                <TableRow key={item.id}>
                                                    <TableCell><Typography variant="body2" fontSize={13}>{item.perfume?.name || 'Producto'}</Typography></TableCell>
                                                    <TableCell align="center"><Typography variant="body2" fontSize={13}>{item.quantity}</Typography></TableCell>
                                                    <TableCell align="right"><Typography variant="body2" fontSize={13}>${Number(item.unitPrice).toLocaleString('es-AR')}</Typography></TableCell>
                                                    <TableCell align="right"><Typography variant="body2" fontWeight={700} fontSize={13}>${(item.quantity * Number(item.unitPrice)).toLocaleString('es-AR')}</Typography></TableCell>
                                                </TableRow>
                                            ))}
                                            <TableRow>
                                                <TableCell colSpan={3} align="right"><Typography variant="body2" color="text.secondary">Subtotal:</Typography></TableCell>
                                                <TableCell align="right"><Typography variant="body2" fontWeight={600}>${Number(order.subtotalAmount || order.totalAmount).toLocaleString('es-AR')}</Typography></TableCell>
                                            </TableRow>
                                            <TableRow>
                                                <TableCell colSpan={3} align="right"><Typography variant="body2" color="text.secondary">Envío ({order.shippingMethodName || 'Transporte'}):</Typography></TableCell>
                                                <TableCell align="right"><Typography variant="body2" fontWeight={600}>${Number(order.shippingCost || 0).toLocaleString('es-AR')}</Typography></TableCell>
                                            </TableRow>
                                            <TableRow>
                                                <TableCell colSpan={3} align="right"><Typography variant="subtitle2" fontWeight={800}>Total Final:</Typography></TableCell>
                                                <TableCell align="right"><Typography variant="subtitle1" fontWeight={800} color="black">${Number(order.totalAmount).toLocaleString('es-AR')}</Typography></TableCell>
                                            </TableRow>
                                        </TableBody>
                                    </Table>
                                </Grid>
                            </Grid>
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
    const [searchTerm, setSearchTerm] = useState('')

    const handleStatusChange = (id: string, status: OrderStatus, note?: string) => {
        updateStatus.mutate({ id, status, note })
    }

    if (isLoading) return <Box sx={{ display: 'flex', justifyContent: 'center', p: 5 }}><CircularProgress /></Box>
    if (isError) return <Alert severity="error">Error al cargar las órdenes.</Alert>

    const allOrders = orders ?? []
    const filtered = allOrders.filter((o) => {
        const matchesStatus = statusFilter === 'all' || o.status === statusFilter
        const matchesSearch =
            !searchTerm ||
            o.orderNumber?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            o.customerName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            o.customerEmail?.toLowerCase().includes(searchTerm.toLowerCase())
        return matchesStatus && matchesSearch
    })

    return (
        <Box>
            <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" alignItems={{ xs: 'flex-start', sm: 'center' }} gap={2} sx={{ mb: 3 }}>
                <Box>
                    <Typography variant="h5" fontWeight={800} sx={{ color: '#111827', letterSpacing: '-0.5px' }}>
                        Gestión de Órdenes y Envíos
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        {allOrders.length} órdenes registradas en total
                    </Typography>
                </Box>

                <TextField
                    size="small"
                    placeholder="Buscar por orden, cliente o email..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    InputProps={{
                        startAdornment: (
                            <InputAdornment position="start">
                                <Search size={16} />
                            </InputAdornment>
                        ),
                    }}
                    sx={{ width: { xs: '100%', sm: 280 } }}
                />
            </Stack>

            <Stack direction="row" gap={1} flexWrap="wrap" mb={3}>
                {(['all', ...ALL_STATUSES] as const).map((st) => (
                    <Chip
                        key={st}
                        label={st === 'all' ? 'Todas' : STATUS_CONFIG[st]?.label || st}
                        onClick={() => setStatusFilter(st)}
                        color={statusFilter === st ? 'primary' : 'default'}
                        variant={statusFilter === st ? 'filled' : 'outlined'}
                        size="small"
                        sx={{ fontWeight: 700 }}
                    />
                ))}
            </Stack>

            <Card elevation={0} sx={{ borderRadius: 2, border: '1px solid #e5e7eb' }}>
                <CardContent sx={{ p: 0, '&:last-child': { pb: 0 } }}>
                    <TableContainer>
                        <Table>
                            <TableHead>
                                <TableRow>
                                    <TableCell width={48} />
                                    <TableCell>Número Orden</TableCell>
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
                                            <Typography color="text.secondary">No se encontraron órdenes con estos filtros.</Typography>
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
