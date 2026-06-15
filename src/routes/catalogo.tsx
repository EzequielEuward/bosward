import { createFileRoute, Link, useNavigate } from '@tanstack/react-router'
import { z } from 'zod'
import { usePerfumes } from '@/hooks/usePerfumes'
import { perfumeToProduct } from '@/lib/perfumeToProduct'
import ProductCard from '@/components/products/Products'
import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Filter, X } from 'lucide-react'
import {
    Container,
    Grid,
    Box,
    Typography,
    Button,
    Drawer,
    IconButton,
    Stack,
    Select,
    MenuItem,
    FormControl,
    Chip,
    Divider,
    InputLabel,
} from '@mui/material'

const catalogSearchSchema = z.object({
    type: z.enum(['original', 'replica']).optional(),
    category: z.enum(['hombre', 'mujer', 'unisex']).optional(),
    brand: z.string().optional(),
    family: z.string().optional(),
    sort: z.enum(['price_asc', 'price_desc', 'rating', 'name']).optional(),
    q: z.string().optional(),
})

type CatalogSearch = z.infer<typeof catalogSearchSchema>

export const Route = createFileRoute('/catalogo')({
    validateSearch: (search) => catalogSearchSchema.parse(search),
    component: Catalog,
})

// ─── FilterContent extracted outside to avoid remount on every render ──────────
interface FilterContentProps {
    search: CatalogSearch
    isFilterOpen: boolean
    onClose: () => void
    activeFilterCount: number
}

function FilterContent({ search, onClose, activeFilterCount }: FilterContentProps) {
    return (
        <Box sx={{ width: { xs: 280, md: 210 }, p: { xs: 3, md: 0 } }}>
            {/* Mobile header */}
            <Box
                sx={{
                    display: { xs: 'flex', md: 'none' },
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    mb: 3,
                }}
            >
                <Typography variant="h6" sx={{ fontFamily: 'var(--font-serif)', fontWeight: 600 }}>
                    Filtros
                </Typography>
                <IconButton size="small" onClick={onClose}>
                    <X size={18} />
                </IconButton>
            </Box>

            <Stack spacing={0} divider={<Divider />}>
                {/* Type */}
                <Box sx={{ pb: 3 }}>
                    <Typography
                        sx={{
                            fontSize: '0.6875rem',
                            letterSpacing: '0.14em',
                            textTransform: 'uppercase',
                            fontWeight: 700,
                            color: 'text.secondary',
                            mb: 1.5,
                            fontFamily: 'var(--font-sans)',
                        }}
                    >
                        Tipo
                    </Typography>
                    <Stack spacing={0.25}>
                        <FilterLink to="/catalogo" search={{ ...search, type: undefined }} active={!search.type}>
                            Todos
                        </FilterLink>
                        <FilterLink
                            to="/catalogo"
                            search={{ ...search, type: 'original' }}
                            active={search.type === 'original'}
                        >
                            Originales
                        </FilterLink>
                        <FilterLink
                            to="/catalogo"
                            search={{ ...search, type: 'replica' }}
                            active={search.type === 'replica'}
                        >
                            Réplicas Premium
                        </FilterLink>
                    </Stack>
                </Box>

                {/* Category */}
                <Box sx={{ py: 3 }}>
                    <Typography
                        sx={{
                            fontSize: '0.6875rem',
                            letterSpacing: '0.14em',
                            textTransform: 'uppercase',
                            fontWeight: 700,
                            color: 'text.secondary',
                            mb: 1.5,
                            fontFamily: 'var(--font-sans)',
                        }}
                    >
                        Género
                    </Typography>
                    <Stack spacing={0.25}>
                        <FilterLink to="/catalogo" search={{ ...search, category: undefined }} active={!search.category}>
                            Todos
                        </FilterLink>
                        <FilterLink
                            to="/catalogo"
                            search={{ ...search, category: 'hombre' }}
                            active={search.category === 'hombre'}
                        >
                            Hombre
                        </FilterLink>
                        <FilterLink
                            to="/catalogo"
                            search={{ ...search, category: 'mujer' }}
                            active={search.category === 'mujer'}
                        >
                            Mujer
                        </FilterLink>
                        <FilterLink
                            to="/catalogo"
                            search={{ ...search, category: 'unisex' }}
                            active={search.category === 'unisex'}
                        >
                            Unisex
                        </FilterLink>
                    </Stack>
                </Box>

            </Stack>

            {activeFilterCount > 0 && (
                <Box sx={{ mt: 4 }}>
                    <Link to="/catalogo" style={{ textDecoration: 'none' }}>
                        <Button
                            size="small"
                            fullWidth
                            variant="outlined"
                            sx={{
                                borderRadius: 0,
                                textTransform: 'none',
                                fontFamily: 'var(--font-sans)',
                                fontSize: '0.8125rem',
                                borderColor: 'divider',
                                color: 'text.secondary',
                                '&:hover': { borderColor: 'text.secondary', color: 'text.primary' },
                            }}
                        >
                            Limpiar filtros ({activeFilterCount})
                        </Button>
                    </Link>
                </Box>
            )}
        </Box>
    )
}

// ─── Main component ────────────────────────────────────────────────────────────
function Catalog() {
    const search = Route.useSearch()
    const navigate = useNavigate()
    const [isFilterOpen, setIsFilterOpen] = useState(false)

    const { data: perfumes } = usePerfumes()
    const products = useMemo(() => (perfumes ?? []).map(perfumeToProduct), [perfumes])

    const filteredProducts = useMemo(() => {
        return products.filter((product) => {
            if (search.type && product.type !== search.type) return false
            if (search.category && product.category !== search.category) return false
            if (search.brand && product.brand !== search.brand) return false
            if (search.family && product.family !== search.family) return false
            if (search.q) {
                const q = search.q.toLowerCase()
                const matchesName = product.name.toLowerCase().includes(q)
                const matchesBrand = product.brand.toLowerCase().includes(q)
                const matchesDesc = product.description.toLowerCase().includes(q)
                if (!matchesName && !matchesBrand && !matchesDesc) return false
            }
            return true
        })
    }, [products, search])

    const sortedProducts = useMemo(() => {
        const sorted = [...filteredProducts]
        switch (search.sort) {
            case 'price_asc': return sorted.sort((a, b) => a.price - b.price)
            case 'price_desc': return sorted.sort((a, b) => b.price - a.price)
            case 'rating': return sorted.sort((a, b) => b.rating - a.rating)
            case 'name': return sorted.sort((a, b) => a.name.localeCompare(b.name, 'es'))
            default: return sorted
        }
    }, [filteredProducts, search.sort])

    const activeFilterCount = [search.type, search.category, search.family, search.brand, search.q].filter(Boolean).length

    const handleSortChange = (val: string) => {
        navigate({
            to: '/catalogo',
            search: { ...search, sort: (val as CatalogSearch['sort']) || undefined },
        })
    }

    const clearFilter = (key: keyof CatalogSearch) => {
        const next = { ...search }
        delete next[key]
        navigate({ to: '/catalogo', search: next })
    }

    const getTitle = () => {
        if (search.q) return `Resultados para "${search.q}"`
        if (search.type === 'original') return 'Perfumes Originales'
        if (search.type === 'replica') return 'Réplicas Premium'
        if (search.category === 'hombre') return 'Perfumes para Hombre'
        if (search.category === 'mujer') return 'Perfumes para Mujer'
        if (search.category === 'unisex') return 'Perfumes Unisex'
        if (search.family) return `Familia ${search.family}`
        if (search.brand) return search.brand
        return 'Todos los Productos'
    }

    return (
        <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
            {/* Page header */}
            <Box
                sx={{
                    bgcolor: 'background.paper',
                    borderBottom: 1,
                    borderColor: 'divider',
                    py: { xs: 3, md: 4 },
                }}
            >
                <Container maxWidth="xl" sx={{ px: { xs: 2, md: 4 } }}>
                    <Typography
                        variant="overline"
                        sx={{
                            color: 'var(--color-gold)',
                            letterSpacing: '0.2em',
                            display: 'block',
                            mb: 0.5,
                            fontFamily: 'var(--font-sans)',
                        }}
                    >
                        WARD Perfumería
                    </Typography>
                    <Typography
                        variant="h4"
                        component="h1"
                        sx={{ fontFamily: 'var(--font-serif)', fontWeight: 600, color: 'text.primary' }}
                    >
                        {getTitle()}
                    </Typography>
                </Container>
            </Box>

            <Container maxWidth="xl" sx={{ py: { xs: 3, md: 5 }, px: { xs: 2, md: 4 } }}>
                <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: { xs: 2, md: 5 } }}>

                    {/* Mobile: filter + sort bar */}
                    <Box sx={{ display: { xs: 'flex', md: 'none' }, gap: 1.5 }}>
                        <Button
                            variant="outlined"
                            startIcon={<Filter size={14} />}
                            onClick={() => setIsFilterOpen(true)}
                            sx={{
                                flex: 1,
                                justifyContent: 'flex-start',
                                color: 'text.primary',
                                borderColor: 'divider',
                                borderRadius: 0,
                                textTransform: 'none',
                                fontFamily: 'var(--font-sans)',
                                fontSize: '0.875rem',
                            }}
                        >
                            Filtros
                            {activeFilterCount > 0 && (
                                <Box
                                    component="span"
                                    sx={{
                                        ml: 1,
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        width: 18,
                                        height: 18,
                                        bgcolor: 'var(--color-gold)',
                                        color: 'black',
                                        borderRadius: '50%',
                                        fontSize: '10px',
                                        fontWeight: 700,
                                    }}
                                >
                                    {activeFilterCount}
                                </Box>
                            )}
                        </Button>

                        <FormControl size="small" sx={{ minWidth: 150 }}>
                            <Select
                                value={search.sort ?? ''}
                                displayEmpty
                                onChange={(e) => handleSortChange(e.target.value)}
                                sx={{ borderRadius: 0, fontFamily: 'var(--font-sans)', fontSize: '0.875rem' }}
                            >
                                <MenuItem value="">Relevancia</MenuItem>
                                <MenuItem value="price_asc">Precio ↑</MenuItem>
                                <MenuItem value="price_desc">Precio ↓</MenuItem>
                                <MenuItem value="rating">Valoración</MenuItem>
                                <MenuItem value="name">Nombre A–Z</MenuItem>
                            </Select>
                        </FormControl>
                    </Box>

                    {/* Desktop sidebar */}
                    <Box sx={{ display: { xs: 'none', md: 'block' }, width: 210, flexShrink: 0 }}>
                        <FilterContent
                            search={search}
                            isFilterOpen={false}
                            onClose={() => setIsFilterOpen(false)}
                            activeFilterCount={activeFilterCount}
                        />
                    </Box>

                    {/* Mobile filter drawer */}
                    <Drawer
                        anchor="left"
                        open={isFilterOpen}
                        onClose={() => setIsFilterOpen(false)}
                        ModalProps={{ keepMounted: true }}
                    >
                        <FilterContent
                            search={search}
                            isFilterOpen={isFilterOpen}
                            onClose={() => setIsFilterOpen(false)}
                            activeFilterCount={activeFilterCount}
                        />
                    </Drawer>

                    {/* Product area */}
                    <Box component="main" sx={{ flex: 1, minWidth: 0 }}>
                        {/* Desktop result bar */}
                        <Box
                            sx={{
                                display: { xs: 'none', md: 'flex' },
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                mb: 3,
                            }}
                        >
                            <Stack direction="row" alignItems="center" spacing={1.5} flexWrap="wrap">
                                <Typography variant="body2" color="text.secondary">
                                    {sortedProducts.length}{' '}
                                    {sortedProducts.length === 1 ? 'resultado' : 'resultados'}
                                </Typography>

                                {search.type && (
                                    <Chip
                                        size="small"
                                        label={search.type === 'original' ? 'Originales' : 'Réplicas'}
                                        onDelete={() => clearFilter('type')}
                                        sx={{ borderRadius: 0.5, height: 24, fontSize: '11px', fontFamily: 'var(--font-sans)' }}
                                    />
                                )}
                                {search.category && (
                                    <Chip
                                        size="small"
                                        label={{ hombre: 'Hombre', mujer: 'Mujer', unisex: 'Unisex' }[search.category]}
                                        onDelete={() => clearFilter('category')}
                                        sx={{ borderRadius: 0.5, height: 24, fontSize: '11px', fontFamily: 'var(--font-sans)' }}
                                    />
                                )}
                                {search.family && (
                                    <Chip
                                        size="small"
                                        label={search.family}
                                        onDelete={() => clearFilter('family')}
                                        sx={{ borderRadius: 0.5, height: 24, fontSize: '11px', fontFamily: 'var(--font-sans)' }}
                                    />
                                )}
                                {search.brand && (
                                    <Chip
                                        size="small"
                                        label={search.brand}
                                        onDelete={() => clearFilter('brand')}
                                        sx={{ borderRadius: 0.5, height: 24, fontSize: '11px', fontFamily: 'var(--font-sans)' }}
                                    />
                                )}
                                {search.q && (
                                    <Chip
                                        size="small"
                                        label={`"${search.q}"`}
                                        onDelete={() => clearFilter('q')}
                                        sx={{ borderRadius: 0.5, height: 24, fontSize: '11px', fontFamily: 'var(--font-sans)' }}
                                    />
                                )}
                            </Stack>

                            <FormControl size="small">
                                <InputLabel sx={{ fontFamily: 'var(--font-sans)', fontSize: '0.875rem' }}>
                                    Ordenar
                                </InputLabel>
                                <Select
                                    value={search.sort ?? ''}
                                    label="Ordenar"
                                    onChange={(e) => handleSortChange(e.target.value)}
                                    sx={{
                                        minWidth: 190,
                                        borderRadius: 0,
                                        fontFamily: 'var(--font-sans)',
                                        fontSize: '0.875rem',
                                    }}
                                >
                                    <MenuItem value="">Relevancia</MenuItem>
                                    <MenuItem value="price_asc">Precio: menor a mayor</MenuItem>
                                    <MenuItem value="price_desc">Precio: mayor a menor</MenuItem>
                                    <MenuItem value="rating">Mejor valorados</MenuItem>
                                    <MenuItem value="name">Nombre A–Z</MenuItem>
                                </Select>
                            </FormControl>
                        </Box>

                        {sortedProducts.length > 0 ? (
                            <Grid container spacing={3}>
                                {sortedProducts.map((product, idx) => (
                                    <Grid size={{ xs: 12, sm: 6, lg: 4 }} key={product.id}>
                                        <motion.div
                                            initial={{ opacity: 0, y: 16 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{
                                                duration: 0.35,
                                                delay: Math.min(idx * 0.04, 0.3),
                                            }}
                                            style={{ height: '100%' }}
                                        >
                                            <ProductCard product={product} />
                                        </motion.div>
                                    </Grid>
                                ))}
                            </Grid>
                        ) : (
                            <Box sx={{ py: 14, textAlign: 'center' }}>
                                <Typography
                                    variant="h6"
                                    sx={{ fontFamily: 'var(--font-serif)', mb: 1, color: 'text.primary' }}
                                >
                                    Sin resultados
                                </Typography>
                                <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                                    No se encontraron productos con los filtros seleccionados.
                                </Typography>
                                <Link to="/catalogo" style={{ textDecoration: 'none' }}>
                                    <Button
                                        variant="outlined"
                                        sx={{
                                            borderRadius: 0,
                                            textTransform: 'none',
                                            fontFamily: 'var(--font-sans)',
                                            borderColor: 'var(--color-gold)',
                                            color: 'var(--color-gold)',
                                            px: 3,
                                            '&:hover': {
                                                borderColor: 'var(--color-gold-dark)',
                                                bgcolor: 'rgba(212,175,55,0.05)',
                                            },
                                        }}
                                    >
                                        Limpiar todos los filtros
                                    </Button>
                                </Link>
                            </Box>
                        )}
                    </Box>
                </Box>
            </Container>
        </Box>
    )
}

// ─── Helper ────────────────────────────────────────────────────────────────────
function FilterLink({
    to,
    search,
    active,
    children,
}: {
    to: string
    search: Record<string, unknown>
    active: boolean
    children: React.ReactNode
}) {
    return (
        <Link
            to={to}
            search={search as any}
            style={{
                display: 'block',
                fontSize: '0.875rem',
                fontFamily: 'var(--font-sans)',
                textDecoration: 'none',
                paddingLeft: '10px',
                paddingTop: '5px',
                paddingBottom: '5px',
                borderLeft: active ? '2px solid var(--color-gold)' : '2px solid transparent',
                color: active ? 'var(--color-gold)' : 'var(--color-muted-foreground)',
                fontWeight: active ? 500 : 400,
                transition: 'all 0.15s',
            }}
        >
            {children}
        </Link>
    )
}
