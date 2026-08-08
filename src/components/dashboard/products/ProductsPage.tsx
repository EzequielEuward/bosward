import { useState, useMemo } from 'react'
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  IconButton,
  InputAdornment,
  MenuItem,
  Select,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Tooltip,
  Typography,
  Stack,
  Avatar,
  TablePagination,
  useMediaQuery,
  useTheme,
  Skeleton,
  Grid,
  Divider,
  Paper,
} from '@mui/material'
import { Plus as AddIcon, Pencil as EditIcon, Trash2 as DeleteIcon, Search as SearchIcon, Image as PhotoIcon } from 'lucide-react'
import type { Perfume, CreatePerfumeRequest } from '@/types/perfume'
import ProductForm from './ProductForm'
import { usePerfumes, useCreatePerfume, useUpdatePerfume, useDeletePerfume } from '@/hooks/usePerfumes'
import { DEFAULT_FALLBACK_PRODUCTS } from '@/lib/perfumeToProduct'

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

  // --- MOBILE VIEW ---
  if (isMobile) {
    return (
      <Box>
        <Stack spacing={2} sx={{ p: 2 }}>
          {paged.map((p) => (
            <Card key={p.id} elevation={0} sx={{ borderRadius: 0, border: '1px solid #e4e4e7', bgcolor: '#ffffff' }}>
              <CardContent sx={{ p: 2, '&:last-child': { pb: 2 } }}>
                <Stack direction="row" gap={2}>
                  <Avatar
                    src={p.imageUrl}
                    variant="square"
                    sx={{ width: 72, height: 72, bgcolor: '#f4f4f5', borderRadius: 0, border: '1px solid #e4e4e7' }}
                  >
                    <PhotoIcon size={22} color="#71717a" />
                  </Avatar>
                  <Box sx={{ flexGrow: 1 }}>
                    <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                      <Box>
                        <Typography variant="subtitle2" fontWeight={700} lineHeight={1.2} mb={0.5} sx={{ color: '#09090b' }}>
                          {p.name}
                        </Typography>
                        <Typography variant="caption" sx={{ color: '#71717a', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>
                          {p.brand}
                        </Typography>
                      </Box>
                      <Chip
                        label={p.stock > 0 ? `${p.stock} un.` : 'Sin stock'}
                        size="small"
                        sx={{
                          height: 20,
                          fontSize: 10,
                          fontWeight: 700,
                          borderRadius: 0,
                          bgcolor: p.stock > 0 ? '#000000' : '#ef4444',
                          color: '#ffffff',
                        }}
                      />
                    </Stack>
                    <Stack direction="row" alignItems="center" gap={1} mt={1}>
                      <Typography variant="body2" fontWeight={700} sx={{ color: '#09090b' }}>
                        ${p.price}
                      </Typography>
                    </Stack>
                    <Stack direction="row" gap={0.5} mt={1} flexWrap="wrap">
                      <Chip label={p.type} size="small" variant="outlined" sx={{ height: 20, fontSize: 10, textTransform: 'capitalize', borderRadius: 0, borderColor: '#d4d4d8' }} />
                      <Chip label={p.gender} size="small" variant="outlined" sx={{ height: 20, fontSize: 10, textTransform: 'capitalize', borderRadius: 0, borderColor: '#d4d4d8' }} />
                    </Stack>
                  </Box>
                </Stack>
                <Divider sx={{ my: 1.5 }} />
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Typography variant="caption" sx={{ color: '#71717a', fontFamily: 'monospace' }}>
                    SKU: WARD-{(p.id || '').slice(0, 6).toUpperCase()}
                  </Typography>
                  <Stack direction="row" gap={1}>
                    <Button size="small" variant="outlined" onClick={() => onEdit(p)} sx={{ textTransform: 'none', borderRadius: 0, py: 0.5, px: 2, borderColor: '#000000', color: '#000000' }}>
                      Editar
                    </Button>
                    <Button size="small" variant="outlined" color="error" onClick={() => onDelete(p.id)} sx={{ minWidth: 0, p: 0.5, borderRadius: 0 }}>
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
          rowsPerPageOptions={[10, 25, 50, 100]}
          labelRowsPerPage="Filas:"
          labelDisplayedRows={({ from, to, count }) => `${from}-${to} de ${count}`}
          sx={{ borderTop: '1px solid', borderColor: '#e4e4e7', bgcolor: '#ffffff' }}
        />
      </Box>
    )
  }

  // --- DESKTOP FORMAL MONOCHROME TABLE LIST ---
  return (
    <Box>
      <TableContainer component={Paper} elevation={0} sx={{ borderRadius: 0, border: '1px solid #e4e4e7' }}>
        <Table size="medium">
          <TableHead>
            <TableRow sx={{ bgcolor: '#18181b' }}>
              <TableCell sx={{ color: '#ffffff', fontWeight: 700, fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Producto / Marca</TableCell>
              <TableCell sx={{ color: '#ffffff', fontWeight: 700, fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>SKU</TableCell>
              <TableCell sx={{ color: '#ffffff', fontWeight: 700, fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Tipo & Clasificación</TableCell>
              <TableCell sx={{ color: '#ffffff', fontWeight: 700, fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Precio</TableCell>
              <TableCell align="center" sx={{ color: '#ffffff', fontWeight: 700, fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Stock</TableCell>
              <TableCell align="right" sx={{ color: '#ffffff', fontWeight: 700, fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Acciones</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {paged.map((p) => (
              <TableRow key={p.id} hover sx={{ '&:last-child td': { border: 0 }, '&:hover': { bgcolor: '#f4f4f5' } }}>
                <TableCell>
                  <Stack direction="row" alignItems="center" gap={2}>
                    <Avatar
                      src={p.imageUrl}
                      variant="square"
                      sx={{ width: 44, height: 44, bgcolor: '#f4f4f5', borderRadius: 0, border: '1px solid #e4e4e7' }}
                    >
                      <PhotoIcon size={20} color="#71717a" />
                    </Avatar>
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

                <TableCell>
                  <Typography variant="caption" sx={{ fontFamily: 'monospace', fontWeight: 700, color: '#3f3f46', bgcolor: '#f4f4f5', px: 1, py: 0.5, border: '1px solid #e4e4e7' }}>
                    WARD-{(p.id || '').slice(0, 8).toUpperCase()}
                  </Typography>
                </TableCell>

                <TableCell>
                  <Stack gap={0.5} alignItems="flex-start">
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
                  </Stack>
                </TableCell>

                <TableCell>
                  <Typography variant="body2" fontWeight={800} sx={{ color: '#09090b' }}>
                    ${Number(p.price || 0).toFixed(2)}
                  </Typography>
                </TableCell>

                <TableCell align="center">
                  <Chip
                    label={p.stock > 0 ? `${p.stock} u.` : 'Sin stock'}
                    size="small"
                    sx={{
                      fontSize: 10,
                      fontWeight: 700,
                      height: 22,
                      borderRadius: 0,
                      bgcolor: p.stock > 0 ? '#000000' : '#ef4444',
                      color: '#ffffff',
                    }}
                  />
                </TableCell>

                <TableCell align="right">
                  <Stack direction="row" justifyContent="flex-end" gap={1}>
                    <Tooltip title="Editar Producto">
                      <Button
                        size="small"
                        variant="outlined"
                        onClick={() => onEdit(p)}
                        startIcon={<EditIcon size={14} />}
                        sx={{
                          borderRadius: 0,
                          borderColor: '#18181b',
                          color: '#18181b',
                          fontWeight: 700,
                          fontSize: '0.75rem',
                          py: 0.4,
                          px: 1.5,
                          '&:hover': { bgcolor: '#000000', color: '#ffffff', borderColor: '#000000' },
                        }}
                      >
                        Editar
                      </Button>
                    </Tooltip>
                    <Tooltip title="Eliminar Producto">
                      <IconButton
                        size="small"
                        onClick={() => onDelete(p.id)}
                        sx={{
                          color: '#ef4444',
                          border: '1px solid #fecaca',
                          bgcolor: '#fff5f5',
                          borderRadius: 0,
                          '&:hover': { bgcolor: '#ef4444', color: '#ffffff' },
                        }}
                      >
                        <DeleteIcon size={15} />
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
        rowsPerPageOptions={[10, 25, 50, 100]}
        labelRowsPerPage="Productos por página:"
        labelDisplayedRows={({ from, to, count }) => `${from} - ${to} de ${count}`}
        sx={{ border: '1px solid #e4e4e7', borderTop: 'none', bgcolor: '#ffffff' }}
      />
    </Box>
  )
}

export default function ProductsPage() {
  const { data: perfumesFromApi, isLoading } = usePerfumes()
  const createMutation = useCreatePerfume()
  const updateMutation = useUpdatePerfume()
  const deleteMutation = useDeletePerfume()

  const [search, setSearch] = useState('')
  const [gender, setGender] = useState('Todos')
  const [type, setType] = useState('Todos')
  const [formOpen, setFormOpen] = useState(false)
  const [editTarget, setEditTarget] = useState<Perfume | null>(null)

  const products = useMemo(() => {
    if (perfumesFromApi && perfumesFromApi.length > 0) return perfumesFromApi;
    return DEFAULT_FALLBACK_PRODUCTS.map((p) => ({
      id: p.id,
      name: p.name,
      description: p.description,
      brand: p.brand,
      price: p.price,
      type: p.type,
      gender: p.category,
      containerMaterial: 'Cristal',
      size: `${p.sizes?.[0]?.ml || 100}ml`,
      aromas: p.notes?.heart || [],
      stock: 25,
      imageUrl: p.image,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      orderItems: [],
    }));
  }, [perfumesFromApi]);

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.brand.toLowerCase().includes(search.toLowerCase())
      const matchGender = gender === 'Todos' || p.gender === gender
      const matchType = type === 'Todos' || p.type === type
      return matchSearch && matchGender && matchType
    })
  }, [products, search, gender, type])

  const handleSave = (data: CreatePerfumeRequest & { id?: string }) => {
    const { id, ...payload } = data
    if (id) {
      updateMutation.mutate({ id, data: payload })
    } else {
      createMutation.mutate(payload)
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
        <Skeleton width={200} height={40} />
        <Skeleton width={150} height={40} />
      </Stack>
      <Skeleton variant="rectangular" height={80} sx={{ borderRadius: 0, mb: 2 }} />
      <Skeleton variant="rectangular" height={450} sx={{ borderRadius: 0 }} />
    </Box>
  )

  return (
    <Box sx={{ py: 3, px: { xs: 2, md: 4 } }}>
      {/* Header */}
      <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" alignItems={{ xs: 'flex-start', sm: 'center' }} gap={2} sx={{ mb: 3 }}>
        <Box>
          <Typography variant="h4" fontWeight={800} letterSpacing="-0.02em" sx={{ color: '#09090b', fontFamily: 'var(--font-sans)' }}>
            Catálogo de Productos
          </Typography>
          <Typography variant="body2" sx={{ color: '#71717a' }}>
            Listado completo de inventario paginado ({products.length} productos registrados).
          </Typography>
        </Box>

        <Button
          variant="contained"
          size="small"
          startIcon={<AddIcon size={15} />}
          onClick={handleNew}
          sx={{
            bgcolor: '#000000',
            color: '#ffffff',
            borderRadius: 0,
            fontWeight: 700,
            fontSize: '0.75rem',
            px: 2,
            py: 0.6,
            boxShadow: 'none',
            '&:hover': { bgcolor: '#27272a' },
          }}
          disabled={createMutation.isPending || updateMutation.isPending}
        >
          Crear Producto
        </Button>
      </Stack>

      {/* Search & Filters */}
      <Paper elevation={0} sx={{ mb: 3, p: 2, borderRadius: 0, border: '1px solid #e4e4e7', bgcolor: '#ffffff' }}>
        <Grid container spacing={2}>
          <Grid size={{ xs: 12, md: 6 }}>
            <TextField
              fullWidth
              placeholder="Buscar por producto, marca o SKU..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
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
          <Grid size={{ xs: 6, md: 3 }}>
            <Select fullWidth value={gender} onChange={(e) => setGender(e.target.value)} size="small" sx={{ borderRadius: 0 }}>
              {GENDERS.map((g) => <MenuItem key={g} value={g} sx={{ textTransform: 'capitalize' }}>Género: {g}</MenuItem>)}
            </Select>
          </Grid>
          <Grid size={{ xs: 6, md: 3 }}>
            <Select fullWidth value={type} onChange={(e) => setType(e.target.value)} size="small" sx={{ borderRadius: 0 }}>
              {TYPES.map((t) => <MenuItem key={t} value={t} sx={{ textTransform: 'capitalize' }}>Tipo: {t}</MenuItem>)}
            </Select>
          </Grid>
        </Grid>
      </Paper>

      {/* Paginated List */}
      <ProductsList products={filtered} onEdit={handleEdit} onDelete={handleDelete} />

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
