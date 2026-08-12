import React, { useEffect, useState } from 'react'
import {
    Alert,
    Avatar,
    Box,
    Button,
    Card,
    CardContent,
    CircularProgress,
    Container,
    Divider,
    Grid,
    InputAdornment,
    Paper,
    Radio,
    Stack,
    Step,
    StepLabel,
    Stepper,
    TextField,
    Typography,
} from '@mui/material'
import {
    ArrowLeft,
    CheckCircle2,
    Clock,
    CreditCard,
    MapPin,
    MessageCircle,
    Package,
    ShieldCheck,
    Truck,
    User as UserIcon,
} from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'
import { useCart } from '@/contexts/CartContext'
import { useCustomerMe } from '@/hooks/useCustomer'
import { useGoogleLogin } from '@/hooks/useLogin'
import { useCreateOrder } from '@/hooks/useOrders'
import { useCalculateShipping } from '@/hooks/useShipping'
import type { CalculatedShippingOption } from '@/types/shipping'
import type { Order } from '@/types/order'
import { Link, useNavigate } from '@tanstack/react-router'

const STEPS = ['Cliente', 'Dirección', 'Envío', 'Resumen']
const GOLD_COLOR = '#D4AF37'

function GoogleIcon() {
    return (
        <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden>
            <path fill="#FFC107" d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z" />
            <path fill="#FF3D00" d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691z" />
            <path fill="#4CAF50" d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238C29.211 35.091 26.715 36 24 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z" />
            <path fill="#1976D2" d="M43.611 20.083H42V20H24v8h11.303c-.792 2.237-2.231 4.166-4.087 5.571.001-.001.002-.001.003-.002l6.19 5.238C36.971 39.205 44 34 44 24c0-1.341-.138-2.65-.389-3.917z" />
        </svg>
    )
}

function buildWhatsAppOrderUrl(order: Order, cartItems: any[]): string {
    if (order.whatsappUrl) return order.whatsappUrl

    const phone = import.meta.env.VITE_WHATSAPP_NUMBER || '5493543563758'
    const cleanPhone = phone.replace(/[^0-9]/g, '')

    const itemList = (order.items && order.items.length > 0)
        ? order.items.map((i) => {
            const name = i.perfume?.name || 'Producto'
            const qty = i.quantity
            const price = Number(i.unitPrice || 0)
            return `• ${name} x${qty} - $${(price * qty).toLocaleString('es-AR')}`
          }).join('\n')
        : cartItems.map((i) => {
            const price = i.selectedSize?.price || i.price
            return `• ${i.name} (${i.selectedSize?.ml}ml) x${i.quantity} - $${(price * i.quantity).toLocaleString('es-AR')}`
          }).join('\n')

    const total = Number(order.totalAmount).toLocaleString('es-AR')
    const shipping = order.shippingMethodName ? `${order.shippingCompanyName || ''} - ${order.shippingMethodName}` : 'Envío a coordinar'

    const message = 
`🛍️ *NUEVO PEDIDO BOSWARD #${order.orderNumber}*

👤 *Cliente:* ${order.customerName}
📧 *Email:* ${order.customerEmail}
📱 *Teléfono:* ${order.customerPhone}
📍 *Dirección de envío:* ${order.shippingAddress}, ${order.shippingCity}, ${order.shippingProvince} (CP ${order.shippingPostalCode})
🚚 *Transporte:* ${shipping}

📦 *Productos:*
${itemList}

💰 *TOTAL A PAGAR:* $${total}

Hola BOSWARD! Acabo de realizar el pedido #${order.orderNumber} en la web. Adjunto los datos para coordinar el pago y el envío. ¡Muchas gracias!`

    return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`
}

export default function CheckoutPage() {
    const navigate = useNavigate()
    const { items, total: subtotal, clearCart } = useCart()
    const { user, isAuthenticated } = useAuth()
    const { data: customerProfile } = useCustomerMe(isAuthenticated)
    const { mutate: googleLogin, isPending: isGooglePending } = useGoogleLogin()
    const createOrderMutation = useCreateOrder()

    const [activeStep, setActiveStep] = useState(0)

    // Form Client Info
    const [customerName, setCustomerName] = useState('')
    const [customerEmail, setCustomerEmail] = useState('')
    const [customerPhone, setCustomerPhone] = useState('')
    const [customerDocument, setCustomerDocument] = useState('')

    // Form Shipping Address
    const [shippingAddress, setShippingAddress] = useState('')
    const [shippingCity, setShippingCity] = useState('')
    const [shippingProvince, setShippingProvince] = useState('')
    const [shippingPostalCode, setShippingPostalCode] = useState('')
    const [shippingCountry, setShippingCountry] = useState('Argentina')
    const [shippingNotes, setShippingNotes] = useState('')

    // Selected Shipping Option
    const [selectedShipping, setSelectedShipping] = useState<CalculatedShippingOption | null>(null)

    // Completed Order State
    const [completedOrder, setCompletedOrder] = useState<Order | null>(null)

    // Fetch Shipping options
    const { data: shippingOptions, isLoading: isShippingLoading } = useCalculateShipping(
        subtotal,
        shippingPostalCode,
        shippingProvince
    )

    // Prefill data when user or customer Profile is loaded
    useEffect(() => {
        if (user) {
            if (user.name) setCustomerName((prev) => prev || user.name)
            if (user.email) setCustomerEmail((prev) => prev || user.email)
        }
        if (customerProfile) {
            if (customerProfile.phone) setCustomerPhone((prev) => prev || customerProfile.phone || '')
            if (customerProfile.documentId) setCustomerDocument((prev) => prev || customerProfile.documentId || '')
            if (customerProfile.addressLine) setShippingAddress((prev) => prev || customerProfile.addressLine || '')
            if (customerProfile.city) setShippingCity((prev) => prev || customerProfile.city || '')
            if (customerProfile.province) setShippingProvince((prev) => prev || customerProfile.province || '')
            if (customerProfile.postalCode) setShippingPostalCode((prev) => prev || customerProfile.postalCode || '')
            if (customerProfile.country) setShippingCountry((prev) => prev || customerProfile.country || 'Argentina')
        }
    }, [user, customerProfile])

    // Auto-select first shipping option if available
    useEffect(() => {
        if (shippingOptions && shippingOptions.length > 0 && !selectedShipping) {
            setSelectedShipping(shippingOptions[0])
        }
    }, [shippingOptions, selectedShipping])

    // If cart is empty and order is not created, redirect
    if (items.length === 0 && !completedOrder) {
        return (
            <Container maxWidth="sm" sx={{ py: 10, textAlign: 'center' }}>
                <Paper elevation={0} sx={{ p: 4, borderRadius: 0, border: '1px solid #e4e4e7', bgcolor: '#ffffff' }}>
                    <Package size={48} style={{ color: '#9ca3af', marginBottom: 16 }} />
                    <Typography variant="h5" sx={{ fontFamily: 'var(--font-serif)', fontWeight: 700 }} gutterBottom>
                        Tu carrito está vacío
                    </Typography>
                    <Typography color="text.secondary" mb={3} sx={{ fontFamily: 'var(--font-sans)' }}>
                        Agrega productos antes de realizar el checkout.
                    </Typography>
                    <Button
                        variant="contained"
                        onClick={() => navigate({ to: '/catalogo' })}
                        sx={{ bgcolor: '#000000', color: '#ffffff', borderRadius: 0, fontWeight: 700, px: 3, py: 1 }}
                    >
                        Explorar Catálogo
                    </Button>
                </Paper>
            </Container>
        )
    }

    const shippingCost = selectedShipping ? selectedShipping.price : 0
    const grandTotal = subtotal + shippingCost

    const isStep1Valid = Boolean(customerName.trim() && customerEmail.trim() && customerPhone.trim())
    const isStep2Valid = Boolean(shippingAddress.trim() && shippingCity.trim() && shippingProvince.trim() && shippingPostalCode.trim())
    const isStep3Valid = Boolean(selectedShipping)

    const handleNext = () => {
        if (activeStep === 0 && !isStep1Valid) return
        if (activeStep === 1 && !isStep2Valid) return
        if (activeStep === 2 && !isStep3Valid) return
        setActiveStep((prev) => prev + 1)
    }

    const handleBack = () => {
        setActiveStep((prev) => prev - 1)
    }

    const handleConfirmOrder = () => {
        if (!selectedShipping) return

        const currentItems = [...items]
        const orderItemsDto = currentItems.map((item) => ({
            perfumeId: item.id,
            quantity: item.quantity,
        }))

        createOrderMutation.mutate(
            {
                items: orderItemsDto,
                customerName,
                customerEmail,
                customerPhone,
                customerDocument,
                shippingAddress,
                shippingCity,
                shippingProvince,
                shippingPostalCode,
                shippingCountry,
                shippingMethodId: selectedShipping.id,
                shippingNotes,
            },
            {
                onSuccess: (order) => {
                    setCompletedOrder(order)
                    clearCart()
                    const whatsappUrl = buildWhatsAppOrderUrl(order, currentItems)
                    if (whatsappUrl) {
                        window.open(whatsappUrl, '_blank')
                    }
                },
            }
        )
    }

    if (completedOrder) {
        const waUrl = buildWhatsAppOrderUrl(completedOrder, [])

        return (
            <Container maxWidth="md" sx={{ py: 8 }}>
                <Paper elevation={0} sx={{ p: { xs: 3, md: 5 }, borderRadius: 0, border: '1px solid #e4e4e7', bgcolor: '#ffffff', textAlign: 'center' }}>
                    <CheckCircle2 size={64} style={{ color: '#10b981', marginBottom: 16 }} />
                    <Typography variant="h4" sx={{ fontFamily: 'var(--font-serif)', fontWeight: 800, letterSpacing: '-0.02em', mb: 1, color: '#09090b' }}>
                        ¡Pedido #{completedOrder.orderNumber} Registrado!
                    </Typography>
                    <Typography variant="body1" color="text.secondary" mb={3} sx={{ fontFamily: 'var(--font-sans)' }}>
                        Tu orden ha sido guardada. Enviá el número de orden por WhatsApp para coordinar el pago y envío.
                    </Typography>

                    <Alert severity="info" sx={{ mb: 4, textAlign: 'left', borderRadius: 0, bgcolor: '#f4f4f5', borderColor: '#e4e4e7', color: '#18181b' }}>
                        Se ha intentado abrir WhatsApp automáticamente. Si no se abrió la ventana, hacé clic en el botón verde a continuación para enviar los detalles del pedido.
                    </Alert>

                    <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent="center" mb={4}>
                        <Button
                            variant="contained"
                            size="large"
                            href={waUrl}
                            target="_blank"
                            startIcon={<MessageCircle size={20} />}
                            sx={{
                                bgcolor: '#25D366',
                                color: '#ffffff',
                                borderRadius: 0,
                                py: 1.5,
                                px: 4,
                                fontWeight: 700,
                                textTransform: 'none',
                                fontSize: '1rem',
                                '&:hover': { bgcolor: '#128C7E' },
                            }}
                        >
                            Enviar orden #{completedOrder.orderNumber} por WhatsApp
                        </Button>

                        <Button
                            variant="outlined"
                            size="large"
                            component={Link}
                            to={`/orden/${completedOrder.orderNumber}`}
                            sx={{
                                borderRadius: 0,
                                borderColor: '#000000',
                                color: '#000000',
                                py: 1.5,
                                px: 3,
                                fontWeight: 700,
                                textTransform: 'none',
                                '&:hover': { bgcolor: '#f4f4f5' },
                            }}
                        >
                            Ver Seguimiento de Orden
                        </Button>
                    </Stack>

                    <Divider sx={{ my: 4 }} />

                    <Box sx={{ textAlign: 'left', bgcolor: '#fafafa', p: 3, border: '1px solid #e4e4e7' }}>
                        <Typography variant="subtitle2" sx={{ fontFamily: 'var(--font-serif)', fontWeight: 700, textTransform: 'uppercase', color: GOLD_COLOR, mb: 2, letterSpacing: '0.1em' }}>
                            Resumen del Pedido #{completedOrder.orderNumber}
                        </Typography>

                        <Grid container spacing={2}>
                            <Grid item xs={12} sm={6}>
                                <Typography variant="caption" color="text.secondary" display="block" fontWeight={600}>Cliente</Typography>
                                <Typography variant="body2" fontWeight={700}>{completedOrder.customerName}</Typography>
                                <Typography variant="body2" color="text.secondary">{completedOrder.customerEmail} | {completedOrder.customerPhone}</Typography>
                            </Grid>
                            <Grid item xs={12} sm={6}>
                                <Typography variant="caption" color="text.secondary" display="block" fontWeight={600}>Dirección de Entrega</Typography>
                                <Typography variant="body2" fontWeight={700}>{completedOrder.shippingAddress}</Typography>
                                <Typography variant="body2" color="text.secondary">{completedOrder.shippingCity}, {completedOrder.shippingProvince} (CP {completedOrder.shippingPostalCode})</Typography>
                            </Grid>
                            <Grid item xs={12} sm={6}>
                                <Typography variant="caption" color="text.secondary" display="block" fontWeight={600}>Transporte</Typography>
                                <Typography variant="body2" fontWeight={700}>{completedOrder.shippingCompanyName || 'Transporte'} - {completedOrder.shippingMethodName || 'Envío'}</Typography>
                            </Grid>
                            <Grid item xs={12} sm={6}>
                                <Typography variant="caption" color="text.secondary" display="block" fontWeight={600}>Monto Total</Typography>
                                <Typography variant="h5" sx={{ fontFamily: 'var(--font-serif)', fontWeight: 800, color: GOLD_COLOR }}>
                                    ${Number(completedOrder.totalAmount).toLocaleString('es-AR')}
                                </Typography>
                            </Grid>
                        </Grid>
                    </Box>
                </Paper>
            </Container>
        )
    }

    return (
        <Box sx={{ bgcolor: '#f4f4f5', minHeight: '100vh', py: 5 }}>
            <Container maxWidth="lg">
                {/* Top Nav / Back button */}
                <Box mb={3} display="flex" alignItems="center" justifyContent="space-between">
                    <Button
                        startIcon={<ArrowLeft size={18} />}
                        onClick={() => navigate({ to: '/catalogo' })}
                        sx={{ color: '#000000', textTransform: 'none', fontWeight: 600 }}
                    >
                        Volver al catálogo
                    </Button>
                    <Typography variant="h6" sx={{ fontFamily: 'var(--font-serif)', fontWeight: 800, letterSpacing: '0.1em' }}>
                        BOSWARD CHECKOUT
                    </Typography>
                </Box>

                {/* Stepper */}
                <Paper elevation={0} sx={{ p: 3, mb: 4, borderRadius: 0, border: '1px solid #e4e4e7', bgcolor: '#ffffff' }}>
                    <Stepper activeStep={activeStep} alternativeLabel>
                        {STEPS.map((label) => (
                            <Step key={label}>
                                <StepLabel sx={{ '& .MuiStepLabel-label': { fontFamily: 'var(--font-sans)', fontWeight: 600 } }}>
                                    {label}
                                </StepLabel>
                            </Step>
                        ))}
                    </Stepper>
                </Paper>

                <Grid container spacing={4}>
                    {/* Left Form Column */}
                    <Grid item xs={12} md={7}>
                        <Paper elevation={0} sx={{ p: { xs: 2.5, sm: 4 }, borderRadius: 0, border: '1px solid #e4e4e7', bgcolor: '#ffffff' }}>
                            {/* STEP 0: DATOS DEL CLIENTE */}
                            {activeStep === 0 && (
                                <Box>
                                    <Stack direction="row" alignItems="center" spacing={1.5} mb={2}>
                                        <UserIcon size={22} style={{ color: '#000' }} />
                                        <Typography variant="h6" sx={{ fontFamily: 'var(--font-serif)', fontWeight: 700 }}>
                                            1. Datos Personales y Contacto
                                        </Typography>
                                    </Stack>

                                    {!isAuthenticated && (
                                        <Alert severity="info" sx={{ mb: 3, borderRadius: 0, bgcolor: '#fafafa', border: '1px solid #e4e4e7' }}>
                                            <Typography variant="body2">
                                                ¿Tenés cuenta? Iniciar sesión te permite usar tus datos guardados.{' '}
                                            </Typography>
                                            <Button
                                                size="small"
                                                variant="outlined"
                                                onClick={() => googleLogin()}
                                                disabled={isGooglePending}
                                                startIcon={!isGooglePending ? <GoogleIcon /> : undefined}
                                                sx={{ mt: 1, borderColor: '#e4e4e7', textTransform: 'none', bgcolor: '#fff', color: '#000', borderRadius: 0 }}
                                            >
                                                Continuar con Google
                                            </Button>
                                        </Alert>
                                    )}

                                    {isAuthenticated && (
                                        <Box sx={{ mb: 3, p: 2, bgcolor: '#f4f4f5', border: '1px solid #e4e4e7', display: 'flex', alignItems: 'center', gap: 2 }}>
                                            <Avatar sx={{ bgcolor: 'black' }}>{user?.name?.[0] || 'U'}</Avatar>
                                            <Box>
                                                <Typography variant="body2" fontWeight={700}>Sesión activa: {user?.name}</Typography>
                                                <Typography variant="caption" color="text.secondary">{user?.email}</Typography>
                                            </Box>
                                        </Box>
                                    )}

                                    <Grid container spacing={2}>
                                        <Grid item xs={12}>
                                            <TextField
                                                label="Nombre Completo *"
                                                fullWidth
                                                size="small"
                                                value={customerName}
                                                onChange={(e) => setCustomerName(e.target.value)}
                                                InputProps={{ sx: { borderRadius: 0 } }}
                                            />
                                        </Grid>
                                        <Grid item xs={12} sm={6}>
                                            <TextField
                                                label="Email *"
                                                type="email"
                                                fullWidth
                                                size="small"
                                                value={customerEmail}
                                                onChange={(e) => setCustomerEmail(e.target.value)}
                                                InputProps={{ sx: { borderRadius: 0 } }}
                                            />
                                        </Grid>
                                        <Grid item xs={12} sm={6}>
                                            <TextField
                                                label="Teléfono / WhatsApp *"
                                                fullWidth
                                                size="small"
                                                placeholder="+54 11 1234 5678"
                                                value={customerPhone}
                                                onChange={(e) => setCustomerPhone(e.target.value)}
                                                InputProps={{ sx: { borderRadius: 0 } }}
                                            />
                                        </Grid>
                                        <Grid item xs={12}>
                                            <TextField
                                                label="DNI / Documento (Opcional)"
                                                fullWidth
                                                size="small"
                                                value={customerDocument}
                                                onChange={(e) => setCustomerDocument(e.target.value)}
                                                InputProps={{ sx: { borderRadius: 0 } }}
                                            />
                                        </Grid>
                                    </Grid>
                                </Box>
                            )}

                            {/* STEP 1: DIRECCIÓN DE ENVÍO */}
                            {activeStep === 1 && (
                                <Box>
                                    <Stack direction="row" alignItems="center" spacing={1.5} mb={2}>
                                        <MapPin size={22} style={{ color: '#000' }} />
                                        <Typography variant="h6" sx={{ fontFamily: 'var(--font-serif)', fontWeight: 700 }}>
                                            2. Dirección de Envío
                                        </Typography>
                                    </Stack>

                                    <Grid container spacing={2}>
                                        <Grid item xs={12}>
                                            <TextField
                                                label="Calle y Número *"
                                                fullWidth
                                                size="small"
                                                placeholder="Ej. Av. Santa Fe 1234, Piso 2 Dpto B"
                                                value={shippingAddress}
                                                onChange={(e) => setShippingAddress(e.target.value)}
                                                InputProps={{ sx: { borderRadius: 0 } }}
                                            />
                                        </Grid>
                                        <Grid item xs={12} sm={6}>
                                            <TextField
                                                label="Ciudad / Localidad *"
                                                fullWidth
                                                size="small"
                                                value={shippingCity}
                                                onChange={(e) => setShippingCity(e.target.value)}
                                                InputProps={{ sx: { borderRadius: 0 } }}
                                            />
                                        </Grid>
                                        <Grid item xs={12} sm={6}>
                                            <TextField
                                                label="Provincia / Estado *"
                                                fullWidth
                                                size="small"
                                                value={shippingProvince}
                                                onChange={(e) => setShippingProvince(e.target.value)}
                                                InputProps={{ sx: { borderRadius: 0 } }}
                                            />
                                        </Grid>
                                        <Grid item xs={12} sm={6}>
                                            <TextField
                                                label="Código Postal *"
                                                fullWidth
                                                size="small"
                                                value={shippingPostalCode}
                                                onChange={(e) => setShippingPostalCode(e.target.value)}
                                                InputProps={{ sx: { borderRadius: 0 } }}
                                            />
                                        </Grid>
                                        <Grid item xs={12} sm={6}>
                                            <TextField
                                                label="País *"
                                                fullWidth
                                                size="small"
                                                value={shippingCountry}
                                                onChange={(e) => setShippingCountry(e.target.value)}
                                                InputProps={{ sx: { borderRadius: 0 } }}
                                            />
                                        </Grid>
                                        <Grid item xs={12}>
                                            <TextField
                                                label="Notas adicionales para la entrega (Opcional)"
                                                fullWidth
                                                multiline
                                                rows={2}
                                                size="small"
                                                placeholder="Entre calles, timbre, dejar en portería, etc."
                                                value={shippingNotes}
                                                onChange={(e) => setShippingNotes(e.target.value)}
                                                InputProps={{ sx: { borderRadius: 0 } }}
                                            />
                                        </Grid>
                                    </Grid>
                                </Box>
                            )}

                            {/* STEP 2: MÉTODO DE TRANSPORTE */}
                            {activeStep === 2 && (
                                <Box>
                                    <Stack direction="row" alignItems="center" spacing={1.5} mb={2}>
                                        <Truck size={22} style={{ color: '#000' }} />
                                        <Typography variant="h6" sx={{ fontFamily: 'var(--font-serif)', fontWeight: 700 }}>
                                            3. Opciones de Transporte
                                        </Typography>
                                    </Stack>

                                    {isShippingLoading && (
                                        <Box display="flex" justifyContent="center" py={4}>
                                            <CircularProgress />
                                        </Box>
                                    )}

                                    {!isShippingLoading && (!shippingOptions || shippingOptions.length === 0) && (
                                        <Alert severity="warning" sx={{ borderRadius: 0 }}>
                                            No se encontraron opciones de envío automáticas. Podrás acordar la entrega por WhatsApp.
                                        </Alert>
                                    )}

                                    <Stack spacing={2} mt={2}>
                                        {shippingOptions?.map((option) => {
                                            const isSelected = selectedShipping?.id === option.id
                                            return (
                                                <Card
                                                    key={option.id}
                                                    elevation={0}
                                                    onClick={() => setSelectedShipping(option)}
                                                    sx={{
                                                        cursor: 'pointer',
                                                        borderRadius: 0,
                                                        borderColor: isSelected ? '#000000' : '#e4e4e7',
                                                        borderWidth: isSelected ? 2 : 1,
                                                        borderStyle: 'solid',
                                                        bgcolor: isSelected ? '#fafafa' : '#ffffff',
                                                        transition: 'all 0.2s',
                                                    }}
                                                >
                                                    <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 2, p: 2 }}>
                                                        <Radio checked={isSelected} color="default" />
                                                        <Box flex={1}>
                                                            <Stack direction="row" alignItems="center" spacing={1}>
                                                                <Typography variant="subtitle2" fontWeight={700}>
                                                                    {option.name}
                                                                </Typography>
                                                                <Typography variant="caption" color="text.secondary" sx={{ bgcolor: '#f4f4f5', px: 1, py: 0.2, borderRadius: 0 }}>
                                                                    {option.companyName}
                                                                </Typography>
                                                            </Stack>
                                                            {option.description && (
                                                                <Typography variant="body2" color="text.secondary" fontSize={13} mt={0.5}>
                                                                    {option.description}
                                                                </Typography>
                                                            )}
                                                            {option.estimatedDeliveryDays && (
                                                                <Stack direction="row" alignItems="center" spacing={0.5} mt={0.5}>
                                                                    <Clock size={14} style={{ color: '#71717a' }} />
                                                                    <Typography variant="caption" color="text.secondary">
                                                                        Entrega estimada: {option.estimatedDeliveryDays}
                                                                    </Typography>
                                                                </Stack>
                                                            )}
                                                        </Box>
                                                        <Typography variant="subtitle1" sx={{ fontFamily: 'var(--font-serif)', fontWeight: 800, color: option.isFree ? 'success.main' : '#000000' }}>
                                                            {option.isFree ? 'GRATIS' : `$${option.price.toLocaleString('es-AR')}`}
                                                        </Typography>
                                                    </CardContent>
                                                </Card>
                                            )
                                        })}
                                    </Stack>
                                </Box>
                            )}

                            {/* STEP 3: RESUMEN FINAL Y ENVIAR WHATSAPP */}
                            {activeStep === 3 && (
                                <Box>
                                    <Stack direction="row" alignItems="center" spacing={1.5} mb={2}>
                                        <CreditCard size={22} style={{ color: '#000' }} />
                                        <Typography variant="h6" sx={{ fontFamily: 'var(--font-serif)', fontWeight: 700 }}>
                                            4. Confirmar y Enviar Pedido por WhatsApp
                                        </Typography>
                                    </Stack>

                                    <Alert severity="success" icon={<ShieldCheck size={20} />} sx={{ mb: 3, borderRadius: 0, bgcolor: '#f0fdf4', borderColor: '#bbf7d0', color: '#166534' }}>
                                        <Typography variant="body2">
                                            Al hacer clic en <strong>Enviar Número de Orden por WhatsApp</strong>, se registrará tu pedido en el sistema y serás redirigido a WhatsApp con el mensaje pre-completado para finalizar la venta.
                                        </Typography>
                                    </Alert>

                                    <Stack spacing={2} divider={<Divider />}>
                                        <Box>
                                            <Typography variant="caption" color="text.secondary" fontWeight={700} textTransform="uppercase">Cliente</Typography>
                                            <Typography variant="body2" fontWeight={700}>{customerName} ({customerEmail})</Typography>
                                            <Typography variant="body2" color="text.secondary">Teléfono: {customerPhone}</Typography>
                                        </Box>

                                        <Box>
                                            <Typography variant="caption" color="text.secondary" fontWeight={700} textTransform="uppercase">Dirección de Entrega</Typography>
                                            <Typography variant="body2" fontWeight={700}>{shippingAddress}</Typography>
                                            <Typography variant="body2" color="text.secondary">{shippingCity}, {shippingProvince} (CP {shippingPostalCode})</Typography>
                                        </Box>

                                        <Box>
                                            <Typography variant="caption" color="text.secondary" fontWeight={700} textTransform="uppercase">Método de Transporte</Typography>
                                            <Typography variant="body2" fontWeight={700}>{selectedShipping?.companyName} - {selectedShipping?.name}</Typography>
                                            <Typography variant="body2" color="text.secondary">Costo: {selectedShipping?.isFree ? 'GRATIS' : `$${selectedShipping?.price.toLocaleString('es-AR')}`}</Typography>
                                        </Box>
                                    </Stack>
                                </Box>
                            )}

                            {/* Action Navigation Buttons */}
                            <Box display="flex" justifyContent="space-between" mt={4} pt={2} borderTop="1px solid #e4e4e7">
                                <Button
                                    disabled={activeStep === 0 || createOrderMutation.isPending}
                                    onClick={handleBack}
                                    variant="outlined"
                                    sx={{ borderColor: '#e4e4e7', color: '#000000', borderRadius: 0, textTransform: 'none', fontWeight: 600 }}
                                >
                                    Anterior
                                </Button>

                                {activeStep < 3 ? (
                                    <Button
                                        variant="contained"
                                        onClick={handleNext}
                                        disabled={
                                            (activeStep === 0 && !isStep1Valid) ||
                                            (activeStep === 1 && !isStep2Valid) ||
                                            (activeStep === 2 && !isStep3Valid)
                                        }
                                        sx={{ bgcolor: '#000000', color: '#ffffff', borderRadius: 0, px: 4, fontWeight: 700, textTransform: 'none' }}
                                    >
                                        Continuar
                                    </Button>
                                ) : (
                                    <Button
                                        variant="contained"
                                        onClick={handleConfirmOrder}
                                        disabled={createOrderMutation.isPending}
                                        startIcon={createOrderMutation.isPending ? <CircularProgress size={18} color="inherit" /> : <MessageCircle size={20} />}
                                        sx={{
                                            bgcolor: '#25D366',
                                            color: '#ffffff',
                                            borderRadius: 0,
                                            px: 3.5,
                                            py: 1.25,
                                            fontWeight: 700,
                                            textTransform: 'none',
                                            fontSize: '0.9375rem',
                                            '&:hover': { bgcolor: '#128C7E' },
                                        }}
                                    >
                                        Enviar número de orden por WhatsApp
                                    </Button>
                                )}
                            </Box>
                        </Paper>
                    </Grid>

                    {/* Right Summary Column */}
                    <Grid item xs={12} md={5}>
                        <Paper elevation={0} sx={{ p: 3, borderRadius: 0, border: '1px solid #e4e4e7', bgcolor: '#ffffff' }}>
                            <Typography variant="h6" sx={{ fontFamily: 'var(--font-serif)', fontWeight: 700, mb: 2 }}>
                                Resumen de Compra
                            </Typography>

                            <Stack spacing={2} mb={3} divider={<Divider />}>
                                {items.map((item) => (
                                    <Stack key={`${item.id}-${item.selectedSize.ml}`} direction="row" spacing={2} alignItems="center">
                                        {item.image && (
                                            <Box
                                                component="img"
                                                src={item.image}
                                                alt={item.name}
                                                sx={{ width: 48, height: 48, objectFit: 'cover', borderRadius: 0, border: '1px solid #e4e4e7' }}
                                            />
                                        )}
                                        <Box flex={1}>
                                            <Typography variant="body2" fontWeight={700}>{item.name}</Typography>
                                            <Typography variant="caption" color="text.secondary">
                                                {item.selectedSize.ml}ml × {item.quantity}
                                            </Typography>
                                        </Box>
                                        <Typography variant="body2" sx={{ fontFamily: 'var(--font-serif)', fontWeight: 700 }}>
                                            ${(item.selectedSize.price * item.quantity).toLocaleString('es-AR')}
                                        </Typography>
                                    </Stack>
                                ))}
                            </Stack>

                            <Divider sx={{ mb: 2 }} />

                            <Stack spacing={1} mb={2}>
                                <Stack direction="row" justifyContent="space-between">
                                    <Typography variant="body2" color="text.secondary">Subtotal productos</Typography>
                                    <Typography variant="body2" fontWeight={600}>${subtotal.toLocaleString('es-AR')}</Typography>
                                </Stack>
                                <Stack direction="row" justifyContent="space-between">
                                    <Typography variant="body2" color="text.secondary">Costo de Envío</Typography>
                                    <Typography variant="body2" fontWeight={600} color={selectedShipping?.isFree ? 'success.main' : 'text.primary'}>
                                        {selectedShipping ? (selectedShipping.isFree ? 'GRATIS' : `$${selectedShipping.price.toLocaleString('es-AR')}`) : 'Por calcular'}
                                    </Typography>
                                </Stack>
                                <Divider sx={{ my: 1 }} />
                                <Stack direction="row" justifyContent="space-between" alignItems="center">
                                    <Typography variant="subtitle1" fontWeight={800}>Total</Typography>
                                    <Typography variant="h5" sx={{ fontFamily: 'var(--font-serif)', fontWeight: 800, color: GOLD_COLOR }}>
                                        ${grandTotal.toLocaleString('es-AR')}
                                    </Typography>
                                </Stack>
                            </Stack>
                        </Paper>
                    </Grid>
                </Grid>
            </Container>
        </Box>
    )
}

