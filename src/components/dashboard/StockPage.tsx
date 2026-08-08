import { useState, useMemo } from 'react'
import {
    Box,
    Button,
    Card,
    CardContent,
    Chip,
    Grid,
    IconButton,
    InputAdornment,
    LinearProgress,
    MenuItem,
    Paper,
    Select,
    Skeleton,
    Stack,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TablePagination,
    TableRow,
    TextField,
    Tooltip,
    Typography,
    Avatar,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Drawer,
    List,
    ListItem,
    Divider,
    useMediaQuery,
    useTheme,
} from '@mui/material'
import {
    Search as SearchIcon,
    Plus as PlusIcon,
    Minus as MinusIcon,
    History as HistoryIcon,
    ArrowUpRight as EntryIcon,
    ArrowDownRight as ExitIcon,
    RefreshCw as RefreshIcon,
    Boxes as StockIcon,
    AlertTriangle as WarningIcon,
    CheckCircle2 as OkIcon,
    XCircle as OutIcon,
    DollarSign as PriceIcon,
    X as CloseIcon,
} from 'lucide-react'
import { usePerfumes } from '@/hooks/usePerfumes'
import { useCreateStockMovement, useStockHistory } from '@/hooks/useStock'
import type { Perfume } from '@/types/perfume'
import type { StockMovementType } from '@/api/stock.api'
import { DEFAULT_FALLBACK_PRODUCTS } from '@/lib/perfumeToProduct'

function getStockBadge(stock: number) {
    if (stock === 0) {
        return {
            color: 'error' as const,
            label: 'Sin Stock',
            bgColor: '#fef2f2',
            textColor: '#991b1b',
            borderColor: '#fca5a5',
            progress: 0,
        }
    }
    if (stock < 5) {
        return {
            color: 'error' as const,
            label: 'Crítico',
            bgColor: '#fff1f2',
            textColor: '#be123c',
            borderColor: '#fecdd3',
            progress: Math.min((stock / 50) * 100, 100),
        }
    }
    if (stock < 15) {
        return {
            color: 'warning' as const,
            label: 'Bajo',
            bgColor: '#fffbe6',
            textColor: '#b45309',
            borderColor: '#fde68a',
            progress: Math.min((stock / 50) * 100, 100),
        }
    }
    return {
        color: 'success' as const,
        label: 'OK',
        bgColor: '#f0fdf4',
        textColor: '#15803d',
        borderColor: '#bbf7d0',
        progress: Math.min((stock / 50) * 100, 100),
    }
}

// Dialog for registering structured Stock Movement
function StockMovementModal({
    open,
    product,
    onClose,
}: {
    open: boolean
    product: Perfume | null
    onClose: () => void
}) {
    const createMovement = useCreateStockMovement()
    const [type, setType] = useState<StockMovementType>('ENTRY')
    const [quantity, setQuantity] = useState<number>(10)
    const [reason, setReason] = useState<string>('')

    if (!product) return null

    const handleSave = () => {
        if (!quantity || quantity <= 0) {
            alert('La cantidad debe ser mayor a 0')
            return
        }

        const finalReason = reason.trim() || (type === 'ENTRY' ? 'Recepción de mercadería' : type === 'EXIT' ? 'Salida por merma o retiro' : 'Ajuste de inventario manual')

        createMovement.mutate(
            {
                perfumeId: product.id,
                type,
                quantity: Number(quantity),
                reason: finalReason,
            },
            {
                onSuccess: () => {
                    setReason('')
                    onClose()
                },
            }
        )
    }

    const calculatedNewStock =
        type === 'ENTRY'
            ? product.stock + Number(quantity || 0)
            : type === 'EXIT'
            ? Math.max(0, product.stock - Number(quantity || 0))
            : Number(quantity || 0)

    return (
        <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth PaperProps={{ sx: { borderRadius: 0 } }}>
            <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', pb: 1 }}>
                <Box>
                    <Typography variant="h6" fontWeight={800} sx={{ color: '#09090b', lineHeight: 1.2 }}>
                        Cargar Movimiento de Stock
                    </Typography>
                    <Typography variant="caption" sx={{ color: '#71717a' }}>
                        {product.name} ({product.brand})
                    </Typography>
                </Box>
                <IconButton size="small" onClick={onClose} sx={{ color: '#71717a' }}>
                    <CloseIcon size={18} />
                </IconButton>
            </DialogTitle>
            <Divider />
            <DialogContent sx={{ py: 2.5 }}>
                <Stack spacing={2.5}>
                    <Box sx={{ p: 2, bgcolor: '#f4f4f5', border: '1px solid #e4e4e7', borderRadius: 0 }}>
                        <Stack direction="row" justifyContent="space-between" alignItems="center">
                            <Typography variant="body2" sx={{ color: '#71717a' }}>Stock Actual:</Typography>
                            <Typography variant="subtitle2" fontWeight={800} sx={{ color: '#09090b' }}>
                                {product.stock} unidades
                            </Typography>
                        </Stack>
                        <Stack direction="row" justifyContent="space-between" alignItems="center" mt={0.5}>
                            <Typography variant="body2" sx={{ color: '#71717a' }}>Stock Resultante:</Typography>
                            <Typography variant="subtitle2" fontWeight={800} sx={{ color: type === 'EXIT' && calculatedNewStock === 0 ? '#ef4444' : '#16a34a' }}>
                                {calculatedNewStock} unidades
                            </Typography>
                        </Stack>
                    </Box>

                    <TextField
                        select
                        label="Tipo de Movimiento"
                        value={type}
                        onChange={(e) => setType(e.target.value as StockMovementType)}
                        fullWidth
                        size="small"
                        InputProps={{ sx: { borderRadius: 0 } }}
                    >
                        <MenuItem value="ENTRY">➕ ENTRADA (Recepción / Compra)</MenuItem>
                        <MenuItem value="EXIT">➖ SALIDA (Merma / Retiro / Daño)</MenuItem>
                        <MenuItem value="ADJUSTMENT">🔄 AJUSTE DIRECTO (Fijar stock exacto)</MenuItem>
                    </TextField>

                    <TextField
                        label={type === 'ADJUSTMENT' ? 'Nuevo Stock Total' : 'Cantidad a modificar'}
                        type="number"
                        value={quantity}
                        onChange={(e) => setQuantity(Math.max(0, parseInt(e.target.value, 10) || 0))}
                        fullWidth
                        size="small"
                        inputProps={{ min: 0 }}
                        InputProps={{ sx: { borderRadius: 0 } }}
                    />

                    <TextField
                        label="Motivo / Observación"
                        placeholder="Ej: Remito N° 4582, conteo físico..."
                        value={reason}
                        onChange={(e) => setReason(e.target.value)}
                        fullWidth
                        size="small"
                        multiline
                        rows={2}
                        InputProps={{ sx: { borderRadius: 0 } }}
                    />
                </Stack>
            </DialogContent>
            <Divider />
            <DialogActions sx={{ p: 2, bgcolor: '#ffffff' }}>
                <Button onClick={onClose} variant="outlined" sx={{ borderRadius: 0, textTransform: 'none', color: '#000', borderColor: '#e4e4e7' }}>
                    Cancelar
                </Button>
                <Button
                    onClick={handleSave}
                    variant="contained"
                    disabled={createMovement.isPending}
                    sx={{ borderRadius: 0, textTransform: 'none', bgcolor: '#000000', color: '#ffffff', '&:hover': { bgcolor: '#27272a' } }}
                >
                    {createMovement.isPending ? 'Guardando...' : 'Registrar Movimiento'}
                </Button>
            </DialogActions>
        </Dialog>
    )
}

// Drawer for viewing stock history of a specific perfume
function StockHistoryDrawer({
    open,
    product,
    onClose,
}: {
    open: boolean
    product: Perfume | null
    onClose: () => void
}) {
    const { data: history, isLoading } = useStockHistory(product?.id || null)

    return (
        <Drawer anchor="right" open={open} onClose={onClose} PaperProps={{ sx: { width: { xs: '100%', sm: 420 }, borderRadius: 0 } }}>
            <Box sx={{ p: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #e4e4e7' }}>
                <Box>
                    <Typography variant="subtitle1" fontWeight={800} sx={{ color: '#09090b', lineHeight: 1.2 }}>
                        Historial de Movimientos
                    </Typography>
                    <Typography variant="caption" sx={{ color: '#71717a' }}>
                        {product?.name} ({product?.brand})
                    </Typography>
                </Box>
                <IconButton onClick={onClose} size="small" sx={{ color: '#71717a' }}>
                    <CloseIcon size={20} />
                </IconButton>
            </Box>

            <Box sx={{ p: 3, flexGrow: 1, overflowY: 'auto' }}>
                {isLoading ? (
                    <Stack spacing={2}>
                        <Skeleton height={60} variant="rectangular" />
                        <Skeleton height={60} variant="rectangular" />
                        <Skeleton height={60} variant="rectangular" />
                    </Stack>
                ) : !history || history.length === 0 ? (
                    <Box sx={{ py: 8, textAlign: 'center' }}>
                        <HistoryIcon size={36} color="#a1a1aa" style={{ marginBottom: 8 }} />
                        <Typography variant="body2" color="#71717a">
                            No hay movimientos de inventario registrados aún para este producto.
                        </Typography>
                    </Box>
                ) : (
                    <List disablePadding>
                        {history.map((m) => (
                            <ListItem
                                key={m.id}
                                sx={{
                                    mb: 1.5,
                                    p: 2,
                                    border: '1px solid #e4e4e7',
                                    borderRadius: 0,
                                    bgcolor: '#ffffff',
                                    display: 'block',
                                }}
                            >
                                <Stack direction="row" justifyContent="space-between" alignItems="center" mb={0.5}>
                                    <Chip
                                        icon={m.type === 'ENTRY' ? <EntryIcon size={14} /> : m.type === 'EXIT' ? <ExitIcon size={14} /> : <RefreshIcon size={14} />}
                                        label={m.type === 'ENTRY' ? `+${m.quantity} u. (Entrada)` : m.type === 'EXIT' ? `-${m.quantity} u. (Salida)` : `Ajuste (${m.quantity} u.)`}
                                        size="small"
                                        sx={{
                                            height: 22,
                                            fontSize: 11,
                                            fontWeight: 700,
                                            borderRadius: 0,
                                            bgcolor: m.type === 'ENTRY' ? '#f0fdf4' : m.type === 'EXIT' ? '#fef2f2' : '#f4f4f5',
                                            color: m.type === 'ENTRY' ? '#15803d' : m.type === 'EXIT' ? '#b91c1c' : '#18181b',
                                            border: '1px solid',
                                            borderColor: m.type === 'ENTRY' ? '#bbf7d0' : m.type === 'EXIT' ? '#fca5a5' : '#e4e4e7',
                                        }}
                                    />
                                    <Typography variant="caption" sx={{ color: '#71717a', fontSize: 11 }}>
                                        {new Date(m.createdAt).toLocaleDateString('es-AR', {
                                            day: '2-digit',
                                            month: 'short',
                                            hour: '2-digit',
                                            minute: '2-digit',
                                        })}
                                    </Typography>
                                </Stack>
                                <Typography variant="body2" sx={{ color: '#3f3f46', mt: 1, fontSize: 13 }}>
                                    {m.reason || 'Sin motivo especificado'}
                                </Typography>
                            </ListItem>
                        ))}
                    </List>
                )}
            </Box>
        </Drawer>
    )
}

export default function StockPage() {
    const { data: perfumesFromApi, isLoading, isError, refetch } = usePerfumes()
    const createMovement = useCreateStockMovement()

    const [search, setSearch] = useState('')
    const [statusFilter, setStatusFilter] = useState<'all' | 'ok' | 'low' | 'out'>('all')
    const [genderFilter, setGenderFilter] = useState<string>('all')
    const [typeFilter, setTypeFilter] = useState<string>('all')

    const [page, setPage] = useState(0)
    const [rowsPerPage, setRowsPerPage] = useState(10)

    // Inline edit state
    const [editingStockId, setEditingStockId] = useState<string | null>(null)
    const [editingStockValue, setEditingStockValue] = useState<string>('')

    // Modal / Drawer state
    const [movementModalTarget, setMovementModalTarget] = useState<Perfume | null>(null)
    const [historyDrawerTarget, setHistoryDrawerTarget] = useState<Perfume | null>(null)

    const theme = useTheme()
    const isMobile = useMediaQuery(theme.breakpoints.down('md'))

    const products = useMemo(() => {
        if (perfumesFromApi && perfumesFromApi.length > 0) return perfumesFromApi
        return DEFAULT_FALLBACK_PRODUCTS.map((p) => ({
            id: p.id,
            name: p.name,
            description: p.description,
            brand: p.brand,
            price: p.price,
            type: p.type,
            gender: p.category,
            containerMaterial: 'Vidrio',
            size: `${p.sizes?.[0]?.ml || 100}ml`,
            aromas: p.notes?.heart || [],
            stock: p.id === 'fallback-1' ? 25 : p.id === 'fallback-2' ? 4 : p.id === 'fallback-3' ? 0 : 18,
            imageUrl: p.image,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            orderItems: [],
        }))
    }, [perfumesFromApi])

    // KPI Metrics calculation
    const kpis = useMemo(() => {
        const totalProducts = products.length
        const totalUnits = products.reduce((acc, p) => acc + (p.stock || 0), 0)
        const okCount = products.filter((p) => p.stock >= 15).length
        const lowCount = products.filter((p) => p.stock > 0 && p.stock < 15).length
        const outCount = products.filter((p) => p.stock === 0).length
        const totalValuation = products.reduce((acc, p) => acc + (p.price || 0) * (p.stock || 0), 0)

        return { totalProducts, totalUnits, okCount, lowCount, outCount, totalValuation }
    }, [products])

    // Filtered products list
    const filteredProducts = useMemo(() => {
        return products.filter((p) => {
            const searchLower = search.toLowerCase()
            const matchSearch =
                p.name.toLowerCase().includes(searchLower) ||
                p.brand.toLowerCase().includes(searchLower) ||
                (p.id || '').toLowerCase().includes(searchLower)

            const matchGender = genderFilter === 'all' || p.gender === genderFilter
            const matchType = typeFilter === 'all' || p.type === typeFilter

            if (!matchSearch || !matchGender || !matchType) return false

            if (statusFilter === 'out') return p.stock === 0
            if (statusFilter === 'low') return p.stock > 0 && p.stock < 15
            if (statusFilter === 'ok') return p.stock >= 15
            return true
        })
    }, [products, search, statusFilter, genderFilter, typeFilter])

    const pagedProducts = useMemo(() => {
        return filteredProducts.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
    }, [filteredProducts, page, rowsPerPage])

    const handleChangePage = (_: unknown, newPage: number) => setPage(newPage)
    const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
        setRowsPerPage(parseInt(event.target.value, 10))
        setPage(0)
    }

    const handleQuickStockAdjust = (product: Perfume, delta: number) => {
        const newStock = Math.max(0, product.stock + delta)
        if (newStock === product.stock) return

        createMovement.mutate({
            perfumeId: product.id,
            type: delta > 0 ? 'ENTRY' : 'EXIT',
            quantity: Math.abs(delta),
            reason: `Ajuste rápido (${delta > 0 ? '+' : ''}${delta}) desde la tabla de stock`,
        })
    }

    const handleSaveInlineStock = (product: Perfume) => {
        const val = parseInt(editingStockValue, 10)
        if (!isNaN(val) && val >= 0 && val !== product.stock) {
            createMovement.mutate({
                perfumeId: product.id,
                type: 'ADJUSTMENT',
                quantity: val,
                reason: 'Ajuste directo de stock desde celda',
            })
        }
        setEditingStockId(null)
    }

    if (isLoading) {
        return (
            <Box sx={{ p: 3 }}>
                <Skeleton width={250} height={40} sx={{ mb: 2 }} />
                <Grid container spacing={2} mb={4}>
                    {[1, 2, 3, 4].map((i) => (
                        <Grid size={{ xs: 12, sm: 6, md: 3 }} key={i}>
                            <Skeleton variant="rectangular" height={100} sx={{ borderRadius: 0 }} />
                        </Grid>
                    ))}
                </Grid>
                <Skeleton variant="rectangular" height={400} sx={{ borderRadius: 0 }} />
            </Box>
        )
    }

    if (isError) {
        return (
            <Box sx={{ p: 4, textAlign: 'center' }}>
                <Typography color="error" variant="h6" mb={2}>Error al cargar el inventario de productos.</Typography>
                <Button variant="contained" onClick={() => refetch()} startIcon={<RefreshIcon size={16} />} sx={{ bgcolor: '#000', color: '#fff', borderRadius: 0 }}>
                    Reintentar
                </Button>
            </Box>
        )
    }

    return (
        <Box sx={{ py: 3, px: { xs: 2, md: 4 } }}>
            {/* Header */}
            <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" alignItems={{ xs: 'flex-start', sm: 'center' }} gap={2} sx={{ mb: 3 }}>
                <Box>
                    <Typography variant="h4" fontWeight={800} letterSpacing="-0.02em" sx={{ color: '#09090b', fontFamily: 'var(--font-sans)' }}>
                        Gestión de Inventario & Stock
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#71717a' }}>
                        Control exhaustivo de existencias paginado con movimientos e inventario en tiempo real.
                    </Typography>
                </Box>
                <Button
                    variant="outlined"
                    size="small"
                    startIcon={<RefreshIcon size={15} />}
                    onClick={() => refetch()}
                    sx={{
                        borderColor: '#18181b',
                        color: '#18181b',
                        borderRadius: 0,
                        fontWeight: 700,
                        fontSize: '0.75rem',
                        px: 2,
                        py: 0.6,
                        '&:hover': { bgcolor: '#18181b', color: '#ffffff' },
                    }}
                >
                    Actualizar Lista
                </Button>
            </Stack>

            {/* KPI Metric Cards */}
            <Grid container spacing={2} sx={{ mb: 3 }}>
                <Grid size={{ xs: 12, sm: 6, md: 2.4 }}>
                    <Card elevation={0} sx={{ border: '1px solid #e4e4e7', borderRadius: 0, bgcolor: '#ffffff' }}>
                        <CardContent sx={{ p: 2, '&:last-child': { pb: 2 } }}>
                            <Stack direction="row" justifyContent="space-between" alignItems="center" mb={1}>
                                <Typography variant="caption" fontWeight={700} sx={{ color: '#71717a', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                                    Total Productos
                                </Typography>
                                <StockIcon size={16} color="#71717a" />
                            </Stack>
                            <Typography variant="h5" fontWeight={800} sx={{ color: '#09090b' }}>
                                {kpis.totalProducts}
                            </Typography>
                            <Typography variant="caption" sx={{ color: '#a1a1aa' }}>
                                {kpis.totalUnits} unidades totales
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>

                <Grid size={{ xs: 12, sm: 6, md: 2.4 }}>
                    <Card elevation={0} sx={{ border: '1px solid #bbf7d0', borderRadius: 0, bgcolor: '#f0fdf4' }}>
                        <CardContent sx={{ p: 2, '&:last-child': { pb: 2 } }}>
                            <Stack direction="row" justifyContent="space-between" alignItems="center" mb={1}>
                                <Typography variant="caption" fontWeight={700} sx={{ color: '#15803d', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                                    Stock Normativo (OK)
                                </Typography>
                                <OkIcon size={16} color="#15803d" />
                            </Stack>
                            <Typography variant="h5" fontWeight={800} sx={{ color: '#166534' }}>
                                {kpis.okCount}
                            </Typography>
                            <Typography variant="caption" sx={{ color: '#15803d' }}>
                                Existencias normales
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>

                <Grid size={{ xs: 12, sm: 6, md: 2.4 }}>
                    <Card elevation={0} sx={{ border: '1px solid #fde68a', borderRadius: 0, bgcolor: '#fffbe6' }}>
                        <CardContent sx={{ p: 2, '&:last-child': { pb: 2 } }}>
                            <Stack direction="row" justifyContent="space-between" alignItems="center" mb={1}>
                                <Typography variant="caption" fontWeight={700} sx={{ color: '#b45309', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                                    Stock Bajo (&lt;15)
                                </Typography>
                                <WarningIcon size={16} color="#b45309" />
                            </Stack>
                            <Typography variant="h5" fontWeight={800} sx={{ color: '#92400e' }}>
                                {kpis.lowCount}
                            </Typography>
                            <Typography variant="caption" sx={{ color: '#b45309' }}>
                                Requieren reposición
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>

                <Grid size={{ xs: 12, sm: 6, md: 2.4 }}>
                    <Card elevation={0} sx={{ border: '1px solid #fca5a5', borderRadius: 0, bgcolor: '#fef2f2' }}>
                        <CardContent sx={{ p: 2, '&:last-child': { pb: 2 } }}>
                            <Stack direction="row" justifyContent="space-between" alignItems="center" mb={1}>
                                <Typography variant="caption" fontWeight={700} sx={{ color: '#991b1b', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                                    Sin Stock (0 u.)
                                </Typography>
                                <OutIcon size={16} color="#991b1b" />
                            </Stack>
                            <Typography variant="h5" fontWeight={800} sx={{ color: '#991b1b' }}>
                                {kpis.outCount}
                            </Typography>
                            <Typography variant="caption" sx={{ color: '#b91c1c' }}>
                                Agotados en catálogo
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>

                <Grid size={{ xs: 12, sm: 6, md: 2.4 }}>
                    <Card elevation={0} sx={{ border: '1px solid #e4e4e7', borderRadius: 0, bgcolor: '#ffffff' }}>
                        <CardContent sx={{ p: 2, '&:last-child': { pb: 2 } }}>
                            <Stack direction="row" justifyContent="space-between" alignItems="center" mb={1}>
                                <Typography variant="caption" fontWeight={700} sx={{ color: '#71717a', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                                    Valoración Stock
                                </Typography>
                                <PriceIcon size={16} color="#71717a" />
                            </Stack>
                            <Typography variant="h5" fontWeight={800} sx={{ color: '#09090b' }}>
                                ${kpis.totalValuation.toLocaleString('es-AR', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
                            </Typography>
                            <Typography variant="caption" sx={{ color: '#a1a1aa' }}>
                                Basado en precio lista
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>

            {/* Filter & Search Bar */}
            <Paper elevation={0} sx={{ mb: 3, p: 2, borderRadius: 0, border: '1px solid #e4e4e7', bgcolor: '#ffffff' }}>
                <Grid container spacing={2} alignItems="center">
                    <Grid size={{ xs: 12, md: 4 }}>
                        <TextField
                            fullWidth
                            placeholder="Buscar por producto, marca o SKU..."
                            value={search}
                            onChange={(e) => {
                                setSearch(e.target.value)
                                setPage(0)
                            }}
                            size="small"
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <SearchIcon size={16} color="#71717a" />
                                    </InputAdornment>
                                ),
                                sx: { borderRadius: 0 },
                            }}
                        />
                    </Grid>

                    <Grid size={{ xs: 12, md: 8 }}>
                        <Stack direction="row" gap={1.5} flexWrap="wrap" justifyContent={{ xs: 'flex-start', md: 'flex-end' }} alignItems="center">
                            <Stack direction="row" gap={0.5}>
                                <Chip
                                    label={`Todos (${products.length})`}
                                    onClick={() => { setStatusFilter('all'); setPage(0) }}
                                    variant={statusFilter === 'all' ? 'filled' : 'outlined'}
                                    sx={{
                                        fontWeight: 700,
                                        fontSize: 11,
                                        borderRadius: 0,
                                        bgcolor: statusFilter === 'all' ? '#000000' : 'transparent',
                                        color: statusFilter === 'all' ? '#ffffff' : '#000000',
                                        borderColor: '#000000',
                                    }}
                                />
                                <Chip
                                    label={`Stock OK (${kpis.okCount})`}
                                    onClick={() => { setStatusFilter('ok'); setPage(0) }}
                                    variant={statusFilter === 'ok' ? 'filled' : 'outlined'}
                                    sx={{
                                        fontWeight: 700,
                                        fontSize: 11,
                                        borderRadius: 0,
                                        bgcolor: statusFilter === 'ok' ? '#16a34a' : 'transparent',
                                        color: statusFilter === 'ok' ? '#ffffff' : '#16a34a',
                                        borderColor: '#16a34a',
                                    }}
                                />
                                <Chip
                                    label={`Stock Bajo (${kpis.lowCount})`}
                                    onClick={() => { setStatusFilter('low'); setPage(0) }}
                                    variant={statusFilter === 'low' ? 'filled' : 'outlined'}
                                    sx={{
                                        fontWeight: 700,
                                        fontSize: 11,
                                        borderRadius: 0,
                                        bgcolor: statusFilter === 'low' ? '#d97706' : 'transparent',
                                        color: statusFilter === 'low' ? '#ffffff' : '#d97706',
                                        borderColor: '#d97706',
                                    }}
                                />
                                <Chip
                                    label={`Sin Stock (${kpis.outCount})`}
                                    onClick={() => { setStatusFilter('out'); setPage(0) }}
                                    variant={statusFilter === 'out' ? 'filled' : 'outlined'}
                                    sx={{
                                        fontWeight: 700,
                                        fontSize: 11,
                                        borderRadius: 0,
                                        bgcolor: statusFilter === 'out' ? '#dc2626' : 'transparent',
                                        color: statusFilter === 'out' ? '#ffffff' : '#dc2626',
                                        borderColor: '#dc2626',
                                    }}
                                />
                            </Stack>

                            <Select
                                value={genderFilter}
                                onChange={(e) => { setGenderFilter(e.target.value); setPage(0) }}
                                size="small"
                                sx={{ borderRadius: 0, minWidth: 120, fontSize: 13 }}
                            >
                                <MenuItem value="all">Género: Todos</MenuItem>
                                <MenuItem value="hombre">Hombre</MenuItem>
                                <MenuItem value="mujer">Mujer</MenuItem>
                                <MenuItem value="unisex">Unisex</MenuItem>
                            </Select>

                            <Select
                                value={typeFilter}
                                onChange={(e) => { setTypeFilter(e.target.value); setPage(0) }}
                                size="small"
                                sx={{ borderRadius: 0, minWidth: 120, fontSize: 13 }}
                            >
                                <MenuItem value="all">Tipo: Todos</MenuItem>
                                <MenuItem value="original">Original</MenuItem>
                                <MenuItem value="replica">Réplica</MenuItem>
                            </Select>
                        </Stack>
                    </Grid>
                </Grid>
            </Paper>

            {/* Paginated Content View */}
            {isMobile ? (
                /* Mobile Card View */
                <Box>
                    <Stack spacing={2}>
                        {pagedProducts.map((p) => {
                            const badge = getStockBadge(p.stock)
                            return (
                                <Card key={p.id} elevation={0} sx={{ border: '1px solid #e4e4e7', borderRadius: 0, bgcolor: '#ffffff' }}>
                                    <CardContent sx={{ p: 2, '&:last-child': { pb: 2 } }}>
                                        <Stack direction="row" gap={2} alignItems="flex-start">
                                            <Avatar src={p.imageUrl} variant="square" sx={{ width: 56, height: 56, bgcolor: '#f4f4f5', borderRadius: 0, border: '1px solid #e4e4e7' }} />
                                            <Box sx={{ flexGrow: 1 }}>
                                                <Typography variant="subtitle2" fontWeight={700} sx={{ color: '#09090b' }}>
                                                    {p.name}
                                                </Typography>
                                                <Typography variant="caption" sx={{ color: '#71717a', textTransform: 'uppercase', fontWeight: 600 }}>
                                                    {p.brand}
                                                </Typography>
                                                <Stack direction="row" gap={1} mt={0.5}>
                                                    <Chip label={badge.label} size="small" sx={{ height: 18, fontSize: 10, fontWeight: 700, borderRadius: 0, bgcolor: badge.bgColor, color: badge.textColor, border: `1px solid ${badge.borderColor}` }} />
                                                    <Typography variant="caption" sx={{ color: '#09090b', fontWeight: 700 }}>
                                                        ${p.price}
                                                    </Typography>
                                                </Stack>
                                            </Box>
                                        </Stack>

                                        <Box sx={{ mt: 2, p: 1.5, bgcolor: '#fafafa', border: '1px solid #f4f4f5' }}>
                                            <Stack direction="row" justifyContent="space-between" alignItems="center">
                                                <Typography variant="caption" sx={{ color: '#71717a' }}>
                                                    Stock actual: <strong style={{ color: '#09090b' }}>{p.stock} u.</strong>
                                                </Typography>
                                                <Stack direction="row" gap={0.5} alignItems="center">
                                                    <IconButton size="small" onClick={() => handleQuickStockAdjust(p, -1)} sx={{ border: '1px solid #e4e4e7', borderRadius: 0, p: 0.5 }}>
                                                        <MinusIcon size={14} />
                                                    </IconButton>
                                                    <IconButton size="small" onClick={() => handleQuickStockAdjust(p, 1)} sx={{ border: '1px solid #e4e4e7', borderRadius: 0, p: 0.5 }}>
                                                        <PlusIcon size={14} />
                                                    </IconButton>
                                                </Stack>
                                            </Stack>
                                        </Box>

                                        <Stack direction="row" gap={1} mt={1.5}>
                                            <Button size="small" variant="contained" onClick={() => setMovementModalTarget(p)} sx={{ flex: 1, borderRadius: 0, textTransform: 'none', bgcolor: '#000000', color: '#ffffff', fontSize: 11 }}>
                                                + Cargar Movimiento
                                            </Button>
                                            <Button size="small" variant="outlined" onClick={() => setHistoryDrawerTarget(p)} sx={{ borderRadius: 0, textTransform: 'none', borderColor: '#18181b', color: '#18181b', fontSize: 11 }}>
                                                Historial
                                            </Button>
                                        </Stack>
                                    </CardContent>
                                </Card>
                            )
                        })}
                    </Stack>
                    <TablePagination
                        component="div"
                        count={filteredProducts.length}
                        page={page}
                        onPageChange={handleChangePage}
                        rowsPerPage={rowsPerPage}
                        onRowsPerPageChange={handleChangeRowsPerPage}
                        rowsPerPageOptions={[10, 25, 50, 100]}
                        labelRowsPerPage="Filas:"
                        labelDisplayedRows={({ from, to, count }) => `${from}-${to} de ${count}`}
                        sx={{ borderTop: '1px solid #e4e4e7', bgcolor: '#ffffff', mt: 2 }}
                    />
                </Box>
            ) : (
                /* Desktop Paginated Data Table */
                <Box>
                    <TableContainer component={Paper} elevation={0} sx={{ borderRadius: 0, border: '1px solid #e4e4e7' }}>
                        <Table size="medium">
                            <TableHead>
                                <TableRow sx={{ bgcolor: '#18181b' }}>
                                    <TableCell sx={{ color: '#ffffff', fontWeight: 700, fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Producto / Marca</TableCell>
                                    <TableCell sx={{ color: '#ffffff', fontWeight: 700, fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>SKU Código</TableCell>
                                    <TableCell sx={{ color: '#ffffff', fontWeight: 700, fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Clasificación</TableCell>
                                    <TableCell sx={{ color: '#ffffff', fontWeight: 700, fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Precio Unit.</TableCell>
                                    <TableCell align="center" sx={{ color: '#ffffff', fontWeight: 700, fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Estado & Nivel</TableCell>
                                    <TableCell align="center" sx={{ color: '#ffffff', fontWeight: 700, fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Stock Actual / Ajuste Rápido</TableCell>
                                    <TableCell align="right" sx={{ color: '#ffffff', fontWeight: 700, fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Acciones de Inventario</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {pagedProducts.map((p) => {
                                    const badge = getStockBadge(p.stock)
                                    const isEditing = editingStockId === p.id

                                    return (
                                        <TableRow key={p.id} hover sx={{ '&:last-child td': { border: 0 }, '&:hover': { bgcolor: '#f4f4f5' } }}>
                                            {/* Product info */}
                                            <TableCell>
                                                <Stack direction="row" alignItems="center" gap={2}>
                                                    <Avatar
                                                        src={p.imageUrl}
                                                        variant="square"
                                                        sx={{ width: 44, height: 44, bgcolor: '#f4f4f5', borderRadius: 0, border: '1px solid #e4e4e7' }}
                                                    />
                                                    <Box>
                                                        <Typography variant="subtitle2" fontWeight={700} sx={{ color: '#09090b', lineHeight: 1.2 }}>
                                                            {p.name}
                                                        </Typography>
                                                        <Typography variant="caption" sx={{ color: '#71717a', textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 600 }}>
                                                            {p.brand}
                                                        </Typography>
                                                    </Box>
                                                </Stack>
                                            </TableCell>

                                            {/* SKU */}
                                            <TableCell>
                                                <Typography variant="caption" sx={{ fontFamily: 'monospace', fontWeight: 700, color: '#3f3f46', bgcolor: '#f4f4f5', px: 1, py: 0.5, border: '1px solid #e4e4e7' }}>
                                                    WARD-{(p.id || '').slice(0, 8).toUpperCase()}
                                                </Typography>
                                            </TableCell>

                                            {/* Gender & Type */}
                                            <TableCell>
                                                <Stack direction="row" gap={0.5}>
                                                    <Chip
                                                        label={p.type === 'original' ? 'Original' : 'Réplica'}
                                                        size="small"
                                                        sx={{
                                                            fontSize: 10,
                                                            fontWeight: 700,
                                                            height: 20,
                                                            borderRadius: 0,
                                                            bgcolor: p.type === 'original' ? '#000000' : '#f4f4f5',
                                                            color: p.type === 'original' ? '#ffffff' : '#000000',
                                                            border: '1px solid #18181b',
                                                        }}
                                                    />
                                                    <Chip
                                                        label={p.gender}
                                                        size="small"
                                                        variant="outlined"
                                                        sx={{ fontSize: 10, textTransform: 'capitalize', height: 20, borderRadius: 0, borderColor: '#d4d4d8', color: '#3f3f46' }}
                                                    />
                                                </Stack>
                                            </TableCell>

                                            {/* Price */}
                                            <TableCell>
                                                <Typography variant="body2" fontWeight={800} sx={{ color: '#09090b' }}>
                                                    ${Number(p.price || 0).toLocaleString('es-AR')}
                                                </Typography>
                                            </TableCell>

                                            {/* Stock Status Badge & Progress */}
                                            <TableCell align="center">
                                                <Stack alignItems="center" gap={0.5}>
                                                    <Chip
                                                        label={badge.label}
                                                        size="small"
                                                        sx={{
                                                            fontSize: 10,
                                                            fontWeight: 700,
                                                            height: 20,
                                                            borderRadius: 0,
                                                            bgcolor: badge.bgColor,
                                                            color: badge.textColor,
                                                            border: `1px solid ${badge.borderColor}`,
                                                        }}
                                                    />
                                                    <Box sx={{ width: 80, mt: 0.5 }}>
                                                        <LinearProgress
                                                            variant="determinate"
                                                            value={badge.progress}
                                                            sx={{
                                                                height: 4,
                                                                borderRadius: 0,
                                                                bgcolor: '#e4e4e7',
                                                                '& .MuiLinearProgress-bar': {
                                                                    bgcolor: badge.textColor,
                                                                },
                                                            }}
                                                        />
                                                    </Box>
                                                </Stack>
                                            </TableCell>

                                            {/* Stock Actual / Quick Adjust */}
                                            <TableCell align="center">
                                                <Stack direction="row" alignItems="center" justifyContent="center" gap={0.5}>
                                                    <Tooltip title="Restar 1 unidad">
                                                        <IconButton
                                                            size="small"
                                                            onClick={() => handleQuickStockAdjust(p, -1)}
                                                            sx={{ borderRadius: 0, border: '1px solid #e4e4e7', p: 0.5, '&:hover': { bgcolor: '#f4f4f5' } }}
                                                        >
                                                            <MinusIcon size={13} />
                                                        </IconButton>
                                                    </Tooltip>

                                                    {isEditing ? (
                                                        <Stack direction="row" gap={0.5} alignItems="center">
                                                            <TextField
                                                                value={editingStockValue}
                                                                onChange={(e) => setEditingStockValue(e.target.value)}
                                                                size="small"
                                                                type="number"
                                                                autoFocus
                                                                inputProps={{ min: 0, style: { padding: '4px 6px', fontSize: 13, textAlign: 'center', width: 50 } }}
                                                                onKeyDown={(e) => {
                                                                    if (e.key === 'Enter') handleSaveInlineStock(p)
                                                                    if (e.key === 'Escape') setEditingStockId(null)
                                                                }}
                                                            />
                                                            <Button
                                                                size="small"
                                                                variant="contained"
                                                                onClick={() => handleSaveInlineStock(p)}
                                                                sx={{ minWidth: 0, px: 1, py: 0.4, borderRadius: 0, bgcolor: '#000', fontSize: 10 }}
                                                            >
                                                                OK
                                                            </Button>
                                                        </Stack>
                                                    ) : (
                                                        <Box
                                                            onClick={() => {
                                                                setEditingStockId(p.id)
                                                                setEditingStockValue(String(p.stock))
                                                            }}
                                                            sx={{
                                                                cursor: 'pointer',
                                                                px: 1.5,
                                                                py: 0.5,
                                                                border: '1px dashed #d4d4d8',
                                                                bgcolor: '#fafafa',
                                                                minWidth: 60,
                                                                textAlign: 'center',
                                                                '&:hover': { bgcolor: '#f4f4f5', borderColor: '#000' },
                                                            }}
                                                        >
                                                            <Typography variant="body2" fontWeight={800} sx={{ color: p.stock === 0 ? '#dc2626' : '#09090b' }}>
                                                                {p.stock} u.
                                                            </Typography>
                                                        </Box>
                                                    )}

                                                    <Tooltip title="Sumar 1 unidad">
                                                        <IconButton
                                                            size="small"
                                                            onClick={() => handleQuickStockAdjust(p, 1)}
                                                            sx={{ borderRadius: 0, border: '1px solid #e4e4e7', p: 0.5, '&:hover': { bgcolor: '#f4f4f5' } }}
                                                        >
                                                            <PlusIcon size={13} />
                                                        </IconButton>
                                                    </Tooltip>

                                                    <Tooltip title="Sumar 5 unidades">
                                                        <Button
                                                            size="small"
                                                            variant="outlined"
                                                            onClick={() => handleQuickStockAdjust(p, 5)}
                                                            sx={{ minWidth: 0, px: 0.75, py: 0.2, fontSize: 10, fontWeight: 700, borderRadius: 0, borderColor: '#e4e4e7', color: '#3f3f46' }}
                                                        >
                                                            +5
                                                        </Button>
                                                    </Tooltip>
                                                </Stack>
                                            </TableCell>

                                            {/* Actions */}
                                            <TableCell align="right">
                                                <Stack direction="row" justifyContent="flex-end" gap={1}>
                                                    <Button
                                                        size="small"
                                                        variant="contained"
                                                        startIcon={<PlusIcon size={13} />}
                                                        onClick={() => setMovementModalTarget(p)}
                                                        sx={{
                                                            borderRadius: 0,
                                                            bgcolor: '#000000',
                                                            color: '#ffffff',
                                                            fontWeight: 700,
                                                            fontSize: '0.75rem',
                                                            py: 0.4,
                                                            px: 1.5,
                                                            boxShadow: 'none',
                                                            '&:hover': { bgcolor: '#27272a' },
                                                        }}
                                                    >
                                                        Cargar
                                                    </Button>
                                                    <Button
                                                        size="small"
                                                        variant="outlined"
                                                        startIcon={<HistoryIcon size={13} />}
                                                        onClick={() => setHistoryDrawerTarget(p)}
                                                        sx={{
                                                            borderRadius: 0,
                                                            borderColor: '#18181b',
                                                            color: '#18181b',
                                                            fontWeight: 700,
                                                            fontSize: '0.75rem',
                                                            py: 0.4,
                                                            px: 1.5,
                                                            '&:hover': { bgcolor: '#f4f4f5' },
                                                        }}
                                                    >
                                                        Historial
                                                    </Button>
                                                </Stack>
                                            </TableCell>
                                        </TableRow>
                                    )
                                })}
                                {pagedProducts.length === 0 && (
                                    <TableRow>
                                        <TableCell colSpan={7} align="center" sx={{ py: 8 }}>
                                            <Typography color="#71717a">No se encontraron productos que coincidan con la búsqueda o filtro.</Typography>
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </TableContainer>

                    {/* Pagination Bar */}
                    <TablePagination
                        component="div"
                        count={filteredProducts.length}
                        page={page}
                        onPageChange={handleChangePage}
                        rowsPerPage={rowsPerPage}
                        onRowsPerPageChange={handleChangeRowsPerPage}
                        rowsPerPageOptions={[10, 25, 50, 100]}
                        labelRowsPerPage="Productos por página:"
                        labelDisplayedRows={({ from, to, count }) => `${from} - ${to} de ${count}`}
                        sx={{ border: '1px solid #e4e4e7', borderTop: 'none', bgcolor: '#ffffff' }}
                    />
                </Box>
            )}

            {/* Modals & Drawers */}
            <StockMovementModal
                open={Boolean(movementModalTarget)}
                product={movementModalTarget}
                onClose={() => setMovementModalTarget(null)}
            />

            <StockHistoryDrawer
                open={Boolean(historyDrawerTarget)}
                product={historyDrawerTarget}
                onClose={() => setHistoryDrawerTarget(null)}
            />
        </Box>
    )
}
