import { useState, useMemo } from 'react'
import {
    Box, Button, Card, CardContent, Chip, IconButton, InputAdornment, MenuItem, Select, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TextField, Tooltip, Typography, Stack, Avatar, TablePagination, useMediaQuery, useTheme, Alert, Skeleton, Grid, Divider
} from '@mui/material'
import { Plus as AddIcon, Pencil as EditIcon, Trash2 as DeleteIcon, Search as SearchIcon, Image as PhotoIcon } from 'lucide-react'
import type { Perfume, CreatePerfumeRequest } from '@/types/perfume'
import ProductForm from './ProductForm'
import { usePerfumes, useCreatePerfume, useUpdatePerfume, useDeletePerfume } from '@/hooks/usePerfumes'

const GENDERS = ['Todos', 'hombre', 'mujer', 'unisex']
const TYPES = ['Todos', 'original', 'replica']

interface ProductsTableProps {
    products: Perfume[]
    onEdit: (product: Perfume) => void
    onDelete: (id: string) => void
}

function ProductsList({ products, onEdit, onDelete }: ProductsTableProps) {
    const [page, setPage] = useState(0)
    const [rowsPerPage, setRowsPerPage] = useState(10)
    const theme = useTheme()
    const isMobile = useMediaQuery(theme.breakpoints.down('md'))

    const paged = products.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)

    const handleChangePage = (_: unknown, newPage: number) => setPage(newPage)
    const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
        setRowsPerPage(parseInt(event.target.value, 10))
        setPage(0)
    }

    // --- MOBILE VIEW (Cards) ---
    if (isMobile) {
        return (
            <Box>
                <Stack spacing={2} sx={{ p: 2 }}>
                    {paged.map((p) => (
                        <Card key={p.id} elevation={0}>
                            <CardContent sx={{ p: 2, '&:last-child': { pb: 2 } }}>
                                <Stack direction="row" gap={2}>
                                    <Avatar
                                        src={p.imageUrl}
                                        variant="rounded"
                                        sx={{ width: 80, height: 80, bgcolor: 'grey.100', borderRadius: 2 }}
                                    >
                                        <PhotoIcon size={24} color="#9ca3af" />
                                    </Avatar>
                                    <Box sx={{ flexGrow: 1 }}>
                                        <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                                            <Box>
                                                <Typography variant="subtitle2" fontWeight={700} lineHeight={1.2} mb={0.5}>{p.name}</Typography>
                                                <Typography variant="caption" color="text.secondary" sx={{ textTransform: 'uppercase', letterSpacing: 0.5 }}>{p.brand}</Typography>
                                            </Box>
                                            <Chip label={p.stock > 0 ? `${p.stock} un.` : 'Sin stock'} color={p.stock > 0 ? 'success' : 'error'} size="small" sx={{ height: 20, fontSize: 10, fontWeight: 600 }} />
                                        </Stack>
                                        <Stack direction="row" alignItems="center" gap={1} mt={1}>
                                            <Typography variant="body2" fontWeight={700} color="primary.main">${p.price}</Typography>
                                        </Stack>
                                        <Stack direction="row" gap={0.5} mt={1} flexWrap="wrap">
                                            <Chip label={p.type} size="small" variant="outlined" sx={{ height: 20, fontSize: 10, textTransform: 'capitalize' }} />
                                            <Chip label={p.gender} size="small" variant="outlined" sx={{ height: 20, fontSize: 10, textTransform: 'capitalize' }} />
                                        </Stack>
                                    </Box>
                                </Stack>
                                <Divider sx={{ my: 1.5 }} />
                                <Stack direction="row" justifyContent="space-between" alignItems="center">
                                    <Typography variant="caption" color="text.secondary">ID: {p.id.slice(0, 6)}</Typography>
                                    <Stack direction="row" gap={1}>
                                        <Button size="small" variant="outlined" onClick={() => onEdit(p)} sx={{ textTransform: 'none', borderRadius: 2, py: 0.5, px: 2 }}>Editar</Button>
                                        <Button size="small" variant="outlined" color="error" onClick={() => onDelete(p.id)} sx={{ minWidth: 0, p: 0.5, borderRadius: 2 }}>
                                            <DeleteIcon size={16} />
                                        </Button>
                                    </Stack>
                                </Stack>
                            </CardContent>
                        </Card>
                    ))}
                </Stack>
                <TablePagination
                    component="div"
                    count={products.length}
                    page={page}
                    onPageChange={handleChangePage}
                    rowsPerPage={rowsPerPage}
                    onRowsPerPageChange={handleChangeRowsPerPage}
                    labelDisplayedRows={({ from, to, count }) => `${from}-${to} de ${count}`}
                    sx={{ borderTop: '1px solid', borderColor: 'divider' }}
                />
            </Box>
        )
    }

    // --- DESKTOP VIEW (Table) ---
    return (
        <Box>
            <TableContainer>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>Producto</TableCell>
                            <TableCell>Clasificación</TableCell>
                            <TableCell>Precio</TableCell>
                            <TableCell align="center">Stock</TableCell>
                            <TableCell align="right">Acciones</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {paged.map((p) => (
                            <TableRow key={p.id} hover sx={{ '&:last-child td': { border: 0 } }}>
                                <TableCell>
                                    <Stack direction="row" alignItems="center" gap={2}>
                                        <Avatar
                                            src={p.imageUrl}
                                            variant="rounded"
                                            sx={{ width: 56, height: 56, bgcolor: '#f3f4f6', borderRadius: 2, border: '1px solid #e5e7eb' }}
                                        >
                                            <PhotoIcon size={24} color="#9ca3af" />
                                        </Avatar>
                                        <Box>
                                            <Typography variant="subtitle2" fontWeight={700}>{p.name}</Typography>
                                            <Typography variant="caption" sx={{ color: '#6b7280', textTransform: 'uppercase', letterSpacing: 0.5, fontWeight: 500 }}>{p.brand}</Typography>
                                        </Box>
                                    </Stack>
                                </TableCell>
                                <TableCell>
                                    <Stack gap={0.5} alignItems="flex-start">
                                        <Stack direction="row" gap={0.5}>
                                            <Chip label={p.type} size="small" color={p.type === 'original' ? 'primary' : 'default'} sx={{ fontSize: 11, textTransform: 'capitalize', height: 22 }} />
                                            <Chip label={p.gender} size="small" variant="outlined" sx={{ fontSize: 11, textTransform: 'capitalize', height: 22 }} />
                                        </Stack>
                                        <Typography variant="caption" sx={{ color: '#6b7280', textTransform: 'capitalize' }}>Envase: {p.containerMaterial || 'N/A'} - {p.size || 'N/A'}</Typography>
                                    </Stack>
                                </TableCell>
                                <TableCell>
                                    <Typography variant="body2" fontWeight={700}>${p.price}</Typography>
                                </TableCell>
                                <TableCell align="center">
                                    <Chip
                                        label={p.stock > 0 ? `${p.stock} u.` : '0 u.'}
                                        color={p.stock > 0 ? 'success' : 'error'}
                                        size="small"
                                        sx={{ fontSize: 11, fontWeight: 600, height: 24, borderRadius: 1 }}
                                    />
                                </TableCell>
                                <TableCell align="right">
                                    <Stack direction="row" justifyContent="flex-end" gap={0.5}>
                                        <Tooltip title="Editar perfume">
                                            <IconButton onClick={() => onEdit(p)} sx={{ color: '#3b82f6', bgcolor: '#eff6ff', '&:hover': { bgcolor: '#dbeafe' }, borderRadius: 1.5 }}>
                                                <EditIcon size={18} />
                                            </IconButton>
                                        </Tooltip>
                                        <Tooltip title="Eliminar">
                                            <IconButton onClick={() => onDelete(p.id)} sx={{ color: '#ef4444', bgcolor: '#fef2f2', '&:hover': { bgcolor: '#fee2e2' }, borderRadius: 1.5 }}>
                                                <DeleteIcon size={18} />
                                            </IconButton>
                                        </Tooltip>
                                    </Stack>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
            <TablePagination
                component="div"
                count={products.length}
                page={page}
                onPageChange={handleChangePage}
                rowsPerPage={rowsPerPage}
                onRowsPerPageChange={handleChangeRowsPerPage}
                rowsPerPageOptions={[10, 25, 50]}
                labelRowsPerPage="Productos por página:"
                labelDisplayedRows={({ from, to, count }) => `${from} - ${to} de ${count}`}
                sx={{ borderTop: '1px solid', borderColor: 'divider' }}
            />
        </Box>
    )
}

export default function ProductsPage() {
    const { data: products, isLoading, isError } = usePerfumes()
    const createMutation = useCreatePerfume()
    const updateMutation = useUpdatePerfume()
    const deleteMutation = useDeletePerfume()

    const [search, setSearch] = useState('')
    const [gender, setGender] = useState('Todos')
    const [type, setType] = useState('Todos')
    const [formOpen, setFormOpen] = useState(false)
    const [editTarget, setEditTarget] = useState<Perfume | null>(null)

    const filtered = useMemo(() => {
        if (!products) return []
        return products.filter((p) => {
            const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.brand.toLowerCase().includes(search.toLowerCase())
            const matchGender = gender === 'Todos' || p.gender === gender
            const matchType = type === 'Todos' || p.type === type
            return matchSearch && matchGender && matchType
        })
    }, [products, search, gender, type])

    const handleSave = (data: CreatePerfumeRequest & { id?: string }) => {
        if (data.id) {
            updateMutation.mutate({ id: data.id, data })
        } else {
            createMutation.mutate(data)
        }
        setFormOpen(false)
        setEditTarget(null)
    }

    const handleEdit = (product: Perfume) => {
        setEditTarget(product)
        setFormOpen(true)
    }

    const handleDelete = (id: string) => {
        if (window.confirm('¿Estás seguro que querés eliminar este producto de forma permanente?')) {
            deleteMutation.mutate(id)
        }
    }

    const handleNew = () => {
        setEditTarget(null)
        setFormOpen(true)
    }

    if (isLoading) return (
        <Box sx={{ p: 3 }}>
            <Stack direction="row" justifyContent="space-between" mb={3}>
                <Skeleton width={150} height={40} />
                <Skeleton width={150} height={40} />
            </Stack>
            <Skeleton variant="rectangular" height={100} sx={{ borderRadius: 3, mb: 2 }} />
            <Skeleton variant="rectangular" height={400} sx={{ borderRadius: 3 }} />
        </Box>
    )

    if (isError) return <Alert severity="error" sx={{ borderRadius: 3 }}>Ha ocurrido un error al cargar el catálogo de productos. Verificá tu conexión o contactá a soporte.</Alert>

    return (
        <Box>
            {/* Header */}
            <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" alignItems={{ xs: 'flex-start', sm: 'center' }} gap={2} sx={{ mb: 3 }}>
                <Box>
                    <Typography variant="h5" fontWeight={800} letterSpacing="-0.5px" sx={{ color: '#111827' }}>Catálogo de Productos</Typography>
                    <Typography variant="body2" sx={{ color: '#6b7280' }}>Administrá el inventario, precios y estado de todos tus perfumes ({products?.length || 0} en total).</Typography>
                </Box>
                <Button variant="contained" startIcon={<AddIcon size={18} />} onClick={handleNew} sx={{ borderRadius: 2, fontWeight: 600, textTransform: 'none', px: 3, py: 1 }} disabled={createMutation.isPending || updateMutation.isPending}>
                    Crear Perfume
                </Button>
            </Stack>

            {/* Filters */}
            <Card elevation={0} sx={{ mb: 3 }}>
                <CardContent sx={{ p: '16px !important' }}>
                    <Grid container spacing={2}>
                        <Grid size={{ xs: 12, md: 6 }}>
                            <TextField fullWidth placeholder="Buscar por perfume o marca..." value={search} onChange={(e) => setSearch(e.target.value)} size="small" InputProps={{ startAdornment: (<InputAdornment position="start"> <SearchIcon size={18} color="#9ca3af" /> </InputAdornment>), sx: { borderRadius: 2 } }} />
                        </Grid>
                        <Grid size={{ xs: 6, md: 3 }}>
                            <Select fullWidth value={gender} onChange={(e) => setGender(e.target.value)} size="small" sx={{ borderRadius: 2 }}>
                                {GENDERS.map((g) => <MenuItem key={g} value={g} sx={{ textTransform: 'capitalize' }}>Género: {g}</MenuItem>)}
                            </Select>
                        </Grid>
                        <Grid size={{ xs: 6, md: 3 }}>
                            <Select fullWidth value={type} onChange={(e) => setType(e.target.value)} size="small" sx={{ borderRadius: 2 }}>
                                {TYPES.map((t) => <MenuItem key={t} value={t} sx={{ textTransform: 'capitalize' }}>Tipo: {t}</MenuItem>)}
                            </Select>
                        </Grid>
                    </Grid>
                </CardContent>
            </Card>

            {/* Table / List */}
            <Card elevation={0}>
                <ProductsList products={filtered} onEdit={handleEdit} onDelete={handleDelete} />
            </Card>

            {/* Form Modal */}
            <ProductForm
                open={formOpen}
                product={editTarget}
                onClose={() => { setFormOpen(false); setEditTarget(null) }}
                onSave={handleSave}
            />
        </Box>
    )
}
