import { useState } from 'react'
import {
    Box,
    Card,
    CardContent,
    Chip,
    Grid,
    InputAdornment,
    LinearProgress,
    Stack,
    TextField,
    Typography,
    Avatar,
    IconButton,
    Tooltip,
    CircularProgress,
    Alert,
} from '@mui/material'
import { Search as SearchIcon, Pencil as EditIcon } from 'lucide-react'
import { usePerfumes } from '@/hooks/usePerfumes'
import { useCreateStockMovement } from '@/hooks/useStock'
import type { Perfume } from '@/types/perfume'

function getStockLevel(stock: number): { color: 'error' | 'warning' | 'success'; label: string; progress: number } {
    if (stock === 0) return { color: 'error', label: 'Sin stock', progress: 0 }
    if (stock < 5) return { color: 'error', label: 'Crítico', progress: (stock / 60) * 100 }
    if (stock < 15) return { color: 'warning', label: 'Bajo', progress: (stock / 60) * 100 }
    return { color: 'success', label: 'OK', progress: Math.min((stock / 60) * 100, 100) }
}

function StockCard({ product, onUpdateStock, saving }: { product: Perfume; onUpdateStock: (id: string, stock: number) => void; saving: boolean }) {
    const [editing, setEditing] = useState(false)
    const [value, setValue] = useState(String(product.stock))
    const level = getStockLevel(product.stock)

    const handleSave = () => {
        const n = parseInt(value, 10)
        if (!isNaN(n) && n >= 0 && n !== product.stock) {
            onUpdateStock(product.id, n)
        }
        setEditing(false)
    }

    return (
        <Card
            elevation={0}
            sx={{
                border: '1px solid',
                borderColor: product.stock === 0 ? 'error.light' : product.stock < 10 ? 'warning.light' : 'divider',
                transition: 'border-color 0.2s, box-shadow 0.2s',
                '&:hover': { borderColor: 'primary.main' },
            }}
        >
            <CardContent sx={{ p: 2.5 }}>
                <Stack direction="row" gap={1.5} alignItems="flex-start">
                    <Avatar src={product.imageUrl} variant="rounded" sx={{ width: 48, height: 48, bgcolor: '#f3f4f6', border: '1px solid #e5e7eb', flexShrink: 0 }} />
                    <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                        <Typography variant="body2" fontWeight={700} noWrap sx={{ color: '#111827' }}>{product.name}</Typography>
                        <Typography variant="caption" sx={{ color: '#6b7280' }} noWrap>{product.brand}</Typography>
                    </Box>
                    <Chip label={level.label} color={level.color} size="small" sx={{ fontSize: 11, fontWeight: 600, flexShrink: 0, borderRadius: '6px' }} />
                </Stack>

                <Box sx={{ mt: 2 }}>
                    <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 0.5 }}>
                        <Typography variant="caption" sx={{ color: '#6b7280' }}>Stock actual</Typography>
                        {editing ? (
                            <Stack direction="row" gap={0.5} alignItems="center">
                                <TextField
                                    value={value}
                                    onChange={(e) => setValue(e.target.value)}
                                    size="small"
                                    type="number"
                                    sx={{ width: 70 }}
                                    inputProps={{ min: 0, style: { padding: '4px 8px', fontSize: 13 } }}
                                    autoFocus
                                    onKeyDown={(e) => { if (e.key === 'Enter') handleSave(); if (e.key === 'Escape') setEditing(false) }}
                                />
                                <Chip label="OK" size="small" color="primary" onClick={handleSave} sx={{ cursor: 'pointer', fontSize: 11, borderRadius: '4px' }} />
                            </Stack>
                        ) : (
                            <Stack direction="row" gap={0.5} alignItems="center">
                                <Typography variant="subtitle2" fontWeight={700} sx={{ color: '#111827' }}>{product.stock} uds</Typography>
                                {saving ? (
                                    <CircularProgress size={14} />
                                ) : (
                                    <Tooltip title="Editar stock">
                                        <IconButton size="small" onClick={() => { setValue(String(product.stock)); setEditing(true) }} sx={{ p: 0.25, color: '#9ca3af', '&:hover': { color: '#3b82f6' } }}>
                                            <EditIcon size={14} />
                                        </IconButton>
                                    </Tooltip>
                                )}
                            </Stack>
                        )}
                    </Stack>
                    <LinearProgress variant="determinate" value={level.progress} color={level.color} sx={{ height: 6, borderRadius: 3, bgcolor: '#f3f4f6' }} />
                </Box>

                <Stack direction="row" justifyContent="space-between" sx={{ mt: 1.5 }}>
                    <Chip label={product.gender || product.type || 'perfume'} size="small" variant="outlined" sx={{ fontSize: 10, textTransform: 'capitalize', borderRadius: '4px' }} />
                    <Typography variant="caption" sx={{ color: '#6b7280' }}>${Number(product.price).toLocaleString()}</Typography>
                </Stack>
            </CardContent>
        </Card>
    )
}

export default function StockPage() {
    const { data: perfumes, isLoading, isError } = usePerfumes()
    const createMovement = useCreateStockMovement()
    const [savingId, setSavingId] = useState<string | null>(null)
    const [search, setSearch] = useState('')
    const [filter, setFilter] = useState<'all' | 'low' | 'out'>('all')

    const handleUpdateStock = (id: string, stock: number) => {
        setSavingId(id)
        createMovement.mutate(
            { perfumeId: id, type: 'ADJUSTMENT', quantity: stock, reason: 'Ajuste manual desde el panel' },
            { onSettled: () => setSavingId(null) },
        )
    }

    if (isLoading) return <Box sx={{ display: 'flex', justifyContent: 'center', p: 5 }}><CircularProgress /></Box>
    if (isError) return <Alert severity="error">Error al cargar el inventario.</Alert>

    const products = perfumes ?? []

    const filtered = products.filter((p) => {
        const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.brand.toLowerCase().includes(search.toLowerCase())
        if (filter === 'out') return matchSearch && p.stock === 0
        if (filter === 'low') return matchSearch && p.stock > 0 && p.stock < 15
        return matchSearch
    })

    const outCount = products.filter((p) => p.stock === 0).length
    const lowCount = products.filter((p) => p.stock > 0 && p.stock < 15).length

    return (
        <Box>
            <Box sx={{ mb: 3 }}>
                <Typography variant="h5" fontWeight={800} sx={{ color: '#111827', letterSpacing: '-0.5px' }}>Stock</Typography>
                <Typography variant="body2" sx={{ color: '#6b7280' }}>
                    Gestión rápida de inventario de {products.length} productos
                </Typography>
            </Box>

            <Stack direction="row" gap={1.5} sx={{ mb: 3 }} flexWrap="wrap">
                <Chip label={`Todos (${products.length})`} onClick={() => setFilter('all')} color={filter === 'all' ? 'primary' : 'default'} variant={filter === 'all' ? 'filled' : 'outlined'} sx={{ fontWeight: 600, borderRadius: '6px' }} />
                <Chip label={`Stock bajo (${lowCount})`} onClick={() => setFilter('low')} color={filter === 'low' ? 'warning' : 'default'} variant={filter === 'low' ? 'filled' : 'outlined'} sx={{ fontWeight: 600, borderRadius: '6px' }} />
                <Chip label={`Sin stock (${outCount})`} onClick={() => setFilter('out')} color={filter === 'out' ? 'error' : 'default'} variant={filter === 'out' ? 'filled' : 'outlined'} sx={{ fontWeight: 600, borderRadius: '6px' }} />
            </Stack>

            <TextField
                placeholder="Buscar producto..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                size="small"
                fullWidth
                sx={{ mb: 3, maxWidth: 420 }}
                InputProps={{
                    startAdornment: <InputAdornment position="start"><SearchIcon size={18} color="#9ca3af" /></InputAdornment>,
                    sx: { borderRadius: '8px' },
                }}
            />

            <Grid container spacing={2}>
                {filtered.map((p) => (
                    <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }} key={p.id}>
                        <StockCard product={p} onUpdateStock={handleUpdateStock} saving={savingId === p.id} />
                    </Grid>
                ))}
                {filtered.length === 0 && (
                    <Grid size={12}>
                        <Box sx={{ py: 8, textAlign: 'center' }}>
                            <Typography sx={{ color: '#6b7280' }}>No hay productos que coincidan.</Typography>
                        </Box>
                    </Grid>
                )}
            </Grid>
        </Box>
    )
}
