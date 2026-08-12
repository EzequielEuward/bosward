import {
    Alert,
    Box,
    Button,
    Card,
    CardContent,
    Chip,
    CircularProgress,
    Container,
    Divider,
    Grid,
    Paper,
    Stack,
    Step,
    StepLabel,
    Stepper,
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableRow,
    Typography,
} from '@mui/material'
import {
    ArrowLeft,
    CheckCircle2,
    Clock,
    ExternalLink,
    MapPin,
    MessageCircle,
    Package,
    Truck,
    XCircle,
} from 'lucide-react'
import { useOrderTracking } from '@/hooks/useOrders'
import type { OrderStatus } from '@/types/order'
import { Link, useParams } from '@tanstack/react-router'

const STATUS_STEPS: { status: OrderStatus; label: string }[] = [
    { status: 'PENDING', label: 'Pedido Creado' },
    { status: 'CONFIRMED', label: 'Pago Coordinado' },
    { status: 'PREPARING', label: 'En Preparación' },
    { status: 'READY_TO_SHIP', label: 'Listo para Enviar' },
    { status: 'SHIPPED', label: 'En Tránsito' },
    { status: 'DELIVERED', label: 'Entregado' },
]

const STATUS_CONFIG: Record<OrderStatus, { label: string; color: string; bg: string }> = {
    PENDING: { label: 'Pendiente', color: '#d97706', bg: '#fef3c7' },
    CONFIRMED: { label: 'Pago Coordinado', color: '#2563eb', bg: '#dbeafe' },
    PREPARING: { label: 'En Preparación', color: '#7c3aed', bg: '#ede9fe' },
    READY_TO_SHIP: { label: 'Listo para Despacho', color: '#0284c7', bg: '#e0f2fe' },
    SHIPPED: { label: 'En Tránsito / Despachado', color: '#059669', bg: '#d1fae5' },
    DELIVERED: { label: 'Entregado', color: '#16a34a', bg: '#dcfce7' },
    CANCELLED: { label: 'Cancelado', color: '#dc2626', bg: '#fee2e2' },
}

export default function OrderTrackingPage() {
    const { orderNumber } = useParams({ from: '/orden/$orderNumber' })
    const { data: order, isLoading, isError } = useOrderTracking(orderNumber)

    if (isLoading) {
        return (
            <Box display="flex" justifyContent="center" alignItems="center" minHeight="60vh">
                <CircularProgress />
            </Box>
        )
    }

    if (isError || !order) {
        return (
            <Container maxWidth="sm" sx={{ py: 8 }}>
                <Alert severity="error" sx={{ borderRadius: 1 }}>
                    No se encontró la orden especificada (#{orderNumber}). Verificá el código e intentá nuevamente.
                </Alert>
                <Box mt={3} textAlign="center">
                    <Button component={Link} to="/catalogo" variant="contained" sx={{ bgcolor: 'black' }}>
                        Volver al Catálogo
                    </Button>
                </Box>
            </Container>
        )
    }

    const currentStatusIndex = STATUS_STEPS.findIndex((s) => s.status === order.status)
    const activeStep = currentStatusIndex !== -1 ? currentStatusIndex : 0
    const statusCfg = STATUS_CONFIG[order.status]

    return (
        <Box sx={{ bgcolor: '#f9fafb', minHeight: '100vh', py: 5 }}>
            <Container maxWidth="lg">
                {/* Header back button */}
                <Box mb={3} display="flex" alignItems="center" justifyContent="space-between">
                    <Button component={Link} to="/" startIcon={<ArrowLeft size={18} />} sx={{ color: 'text.secondary', textTransform: 'none' }}>
                        Inicio
                    </Button>
                    <Typography variant="body2" color="text.secondary">
                        Fecha: {new Date(order.createdAt).toLocaleDateString('es-AR', { day: '2-digit', month: 'long', year: 'numeric' })}
                    </Typography>
                </Box>

                {/* Card principal con Header de la Orden */}
                <Paper elevation={0} sx={{ p: { xs: 3, md: 4 }, borderRadius: 2, border: '1px solid #e5e7eb', mb: 4 }}>
                    <Grid container spacing={3} alignItems="center" justifyContent="space-between">
                        <Grid item xs={12} sm={8}>
                            <Stack direction="row" alignItems="center" spacing={2} mb={1}>
                                <Package size={28} />
                                <Typography variant="h4" fontWeight={800} sx={{ letterSpacing: '-0.02em', fontFamily: 'var(--font-serif)' }}>
                                    Pedido #{order.orderNumber}
                                </Typography>
                            </Stack>
                            <Typography variant="body2" color="text.secondary">
                                Destinatario: <Typography component="span" fontWeight={600} color="black">{order.customerName}</Typography> ({order.customerEmail})
                            </Typography>
                        </Grid>

                        <Grid item xs={12} sm={4} textAlign={{ xs: 'left', sm: 'right' }}>
                            <Chip
                                label={statusCfg.label}
                                sx={{
                                    bgcolor: statusCfg.bg,
                                    color: statusCfg.color,
                                    fontWeight: 700,
                                    fontSize: '0.875rem',
                                    py: 2,
                                    px: 1,
                                    borderRadius: 1,
                                }}
                            />
                        </Grid>
                    </Grid>

                    {/* Timeline de Estado */}
                    <Box mt={4} pt={3} borderTop="1px solid #f3f4f6">
                        {order.status === 'CANCELLED' ? (
                            <Alert severity="error" icon={<XCircle size={22} />} sx={{ borderRadius: 1 }}>
                                Este pedido fue cancelado. Ponte en contacto con nuestro equipo si requieres más información.
                            </Alert>
                        ) : (
                            <Stepper activeStep={activeStep} alternativeLabel>
                                {STATUS_STEPS.map((step) => (
                                    <Step key={step.status}>
                                        <StepLabel>{step.label}</StepLabel>
                                    </Step>
                                ))}
                            </Stepper>
                        )}
                    </Box>
                </Paper>

                <Grid container spacing={4}>
                    {/* Detalles de envío y tracking */}
                    <Grid item xs={12} md={6}>
                        <Card variant="outlined" sx={{ borderRadius: 2, mb: 3 }}>
                            <CardContent sx={{ p: 3 }}>
                                <Stack direction="row" alignItems="center" spacing={1.5} mb={2}>
                                    <Truck size={22} />
                                    <Typography variant="h6" fontWeight={700}>
                                        Información de Envío
                                    </Typography>
                                </Stack>

                                <Stack spacing={2} divider={<Divider />}>
                                    <Box>
                                        <Typography variant="caption" color="text.secondary" display="block">Transportista & Método</Typography>
                                        <Typography variant="body1" fontWeight={600}>
                                            {order.shippingCompanyName || 'Transporte local'} — {order.shippingMethodName || 'Envío'}
                                        </Typography>
                                    </Box>

                                    <Box>
                                        <Typography variant="caption" color="text.secondary" display="block">Dirección de Entrega</Typography>
                                        <Typography variant="body1" fontWeight={600}>{order.shippingAddress}</Typography>
                                        <Typography variant="body2" color="text.secondary">
                                            {order.shippingCity}, {order.shippingProvince} (CP {order.shippingPostalCode}), {order.shippingCountry}
                                        </Typography>
                                    </Box>

                                    {/* Bloque de Tracking */}
                                    <Box>
                                        <Typography variant="caption" color="text.secondary" display="block">Código de Seguimiento</Typography>
                                        {order.trackingCode ? (
                                            <Stack direction="row" alignItems="center" spacing={2} mt={0.5}>
                                                <Typography variant="h6" fontWeight={800} sx={{ fontFamily: 'monospace', letterSpacing: 1 }}>
                                                    {order.trackingCode}
                                                </Typography>
                                                {order.trackingUrl && (
                                                    <Button
                                                        variant="contained"
                                                        size="small"
                                                        href={order.trackingUrl}
                                                        target="_blank"
                                                        endIcon={<ExternalLink size={14} />}
                                                        sx={{ bgcolor: 'black', color: 'white', textTransform: 'none', fontWeight: 600 }}
                                                    >
                                                        Ver Seguimiento
                                                    </Button>
                                                )}
                                            </Stack>
                                        ) : (
                                            <Typography variant="body2" color="text.secondary" italic mt={0.5}>
                                                El código de seguimiento se asignará una vez que el pedido sea despachado.
                                            </Typography>
                                        )}
                                    </Box>

                                    {order.estimatedDeliveryDate && (
                                        <Box display="flex" alignItems="center" gap={1}>
                                            <Clock size={18} style={{ color: '#0284c7' }} />
                                            <Typography variant="body2">
                                                Entrega estimada: <strong>{new Date(order.estimatedDeliveryDate).toLocaleDateString('es-AR')}</strong>
                                            </Typography>
                                        </Box>
                                    )}
                                </Stack>
                            </CardContent>
                        </Card>

                        {/* Botón WhatsApp de ayuda */}
                        {order.whatsappUrl && (
                            <Paper elevation={0} sx={{ p: 3, borderRadius: 2, border: '1px solid #e5e7eb', textAlign: 'center' }}>
                                <Typography variant="subtitle1" fontWeight={700} mb={1}>
                                    ¿Tenés dudas sobre tu pedido?
                                </Typography>
                                <Typography variant="body2" color="text.secondary" mb={2}>
                                    Coordiná directamente con nuestro equipo de atención por WhatsApp.
                                </Typography>
                                <Button
                                    variant="contained"
                                    href={order.whatsappUrl}
                                    target="_blank"
                                    startIcon={<MessageCircle size={18} />}
                                    sx={{ bgcolor: '#25D366', color: 'white', fontWeight: 700, px: 3 }}
                                >
                                    Consultar por WhatsApp
                                </Button>
                            </Paper>
                        )}
                    </Grid>

                    {/* Resumen de Productos y Totales */}
                    <Grid item xs={12} md={6}>
                        <Card variant="outlined" sx={{ borderRadius: 2, mb: 3 }}>
                            <CardContent sx={{ p: 3 }}>
                                <Typography variant="h6" fontWeight={700} mb={2}>
                                    Productos Solicitados
                                </Typography>

                                <Stack spacing={2} mb={3} divider={<Divider />}>
                                    {order.items.map((item) => (
                                        <Stack key={item.id} direction="row" justifyContent="space-between" alignItems="center">
                                            <Box>
                                                <Typography variant="body2" fontWeight={600}>
                                                    {item.perfume?.name || 'Producto'}
                                                </Typography>
                                                <Typography variant="caption" color="text.secondary">
                                                    Cantidad: {item.quantity} × ${Number(item.unitPrice).toLocaleString('es-AR')}
                                                </Typography>
                                            </Box>
                                            <Typography variant="body2" fontWeight={700}>
                                                ${(item.quantity * Number(item.unitPrice)).toLocaleString('es-AR')}
                                            </Typography>
                                        </Stack>
                                    ))}
                                </Stack>

                                <Divider sx={{ mb: 2 }} />

                                <Stack spacing={1}>
                                    <Stack direction="row" justifyContent="space-between">
                                        <Typography variant="body2" color="text.secondary">Subtotal</Typography>
                                        <Typography variant="body2" fontWeight={600}>${Number(order.subtotalAmount).toLocaleString('es-AR')}</Typography>
                                    </Stack>
                                    <Stack direction="row" justifyContent="space-between">
                                        <Typography variant="body2" color="text.secondary">Costo de Envío</Typography>
                                        <Typography variant="body2" fontWeight={600}>${Number(order.shippingCost).toLocaleString('es-AR')}</Typography>
                                    </Stack>
                                    <Divider sx={{ my: 1 }} />
                                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                                        <Typography variant="subtitle1" fontWeight={800}>Total Orden</Typography>
                                        <Typography variant="h5" fontWeight={800} color="black">
                                            ${Number(order.totalAmount).toLocaleString('es-AR')}
                                        </Typography>
                                    </Stack>
                                </Stack>
                            </CardContent>
                        </Card>

                        {/* Historial de Novedades */}
                        {order.statusHistory && order.statusHistory.length > 0 && (
                            <Card variant="outlined" sx={{ borderRadius: 2 }}>
                                <CardContent sx={{ p: 3 }}>
                                    <Typography variant="h6" fontWeight={700} mb={2}>
                                        Historial de Novedades
                                    </Typography>
                                    <Table size="small">
                                        <TableHead>
                                            <TableRow>
                                                <TableCell sx={{ fontWeight: 700, fontSize: 12 }}>Fecha</TableCell>
                                                <TableCell sx={{ fontWeight: 700, fontSize: 12 }}>Estado</TableCell>
                                                <TableCell sx={{ fontWeight: 700, fontSize: 12 }}>Detalle / Nota</TableCell>
                                            </TableRow>
                                        </TableHead>
                                        <TableBody>
                                            {order.statusHistory.map((h) => (
                                                <TableRow key={h.id}>
                                                    <TableCell sx={{ fontSize: 12, color: 'text.secondary' }}>
                                                        {new Date(h.createdAt).toLocaleDateString('es-AR', {
                                                            day: '2-digit',
                                                            month: '2-digit',
                                                            hour: '2-digit',
                                                            minute: '2-digit',
                                                        })}
                                                    </TableCell>
                                                    <TableCell>
                                                        <Chip
                                                            label={STATUS_CONFIG[h.status]?.label || h.status}
                                                            size="small"
                                                            sx={{
                                                                bgcolor: STATUS_CONFIG[h.status]?.bg || '#eee',
                                                                color: STATUS_CONFIG[h.status]?.color || '#333',
                                                                fontWeight: 700,
                                                                fontSize: 11,
                                                            }}
                                                        />
                                                    </TableCell>
                                                    <TableCell sx={{ fontSize: 12 }}>{h.note || '-'}</TableCell>
                                                </TableRow>
                                            ))}
                                        </TableBody>
                                    </Table>
                                </CardContent>
                            </Card>
                        )}
                    </Grid>
                </Grid>
            </Container>
        </Box>
    )
}
