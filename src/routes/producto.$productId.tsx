import { createFileRoute, Link, useNavigate } from '@tanstack/react-router'
import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, ShoppingBag, Star } from 'lucide-react'
import { usePerfumes } from '@/hooks/usePerfumes'
import { perfumeToProduct } from '@/lib/perfumeToProduct'
import type { Product } from '@/data/products'
import ProductCard from '@/components/products/Products'
import { useCart } from '@/contexts/CartContext'
import {
    Container,
    Grid,
    Box,
    Typography,
    Button,
    Chip,
    Stack,
    Divider,
    CircularProgress,
    useTheme,
    alpha,
} from '@mui/material'

export const Route = createFileRoute('/producto/$productId')({
    component: ProductDetail,
})

function ProductDetail() {
    const { productId } = Route.useParams()
    const navigate = useNavigate()
    const { addItem } = useCart()
    const theme = useTheme()

    const { data: perfumes, isLoading } = usePerfumes()

    const perfume = useMemo(
        () => (perfumes ?? []).find((p) => p.id === productId),
        [perfumes, productId],
    )
    const product = useMemo(() => (perfume ? perfumeToProduct(perfume) : undefined), [perfume])

    const related = useMemo(() => {
        if (!product || !perfumes) return []
        const out: Product[] = []
        for (const p of perfumes) {
            if (p.id === product.id) continue
            const mapped = perfumeToProduct(p)
            if (mapped.category === product.category) {
                out.push(mapped)
                if (out.length >= 4) break
            }
        }
        return out
    }, [perfumes, product])

    const [selectedSize, setSelectedSize] = useState<{ ml: number; price: number } | null>(null)

    useEffect(() => {
        if (product) setSelectedSize(product.sizes[0])
    }, [product])

    useEffect(() => {
        if (!isLoading && !perfume) {
            navigate({ to: '/catalogo' })
        }
    }, [isLoading, perfume, navigate])

    if (isLoading) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
                <CircularProgress />
            </Box>
        )
    }

    if (!product || !selectedSize) return null

    const categoryLabel: Record<string, string> = {
        hombre: 'Hombre',
        mujer: 'Mujer',
        unisex: 'Unisex',
    }

    return (
        <Box component="main" sx={{ bgcolor: 'background.default', minHeight: '100vh' }}>
            <Container maxWidth="xl" sx={{ pt: { xs: 10, md: 12 }, pb: 10 }}>

                {/* ── Hero ───────────────────────────────────────────── */}
                <Grid container spacing={{ xs: 4, md: 8 }} alignItems="flex-start">

                    {/* Left – image */}
                    <Grid size={{ xs: 12, md: 5 }}>
                        <Box
                            component={motion.div}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5 }}
                            sx={{ position: { md: 'sticky' }, top: { md: 100 } }}
                        >
                            <Box
                                sx={{
                                    position: 'relative',
                                    aspectRatio: '1/1',
                                    overflow: 'hidden',
                                    border: 1,
                                    borderColor: 'divider',
                                }}
                            >
                                <Box
                                    component="img"
                                    src={product.image}
                                    alt={product.name}
                                    sx={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                />
                                {/* Type badge */}
                                <Chip
                                    label={product.type === 'original' ? 'Original' : 'Réplica'}
                                    size="small"
                                    sx={{
                                        position: 'absolute',
                                        top: 14,
                                        left: 14,
                                        borderRadius: 0,
                                        height: 24,
                                        fontSize: '10px',
                                        fontFamily: 'var(--font-sans)',
                                        letterSpacing: '0.08em',
                                        textTransform: 'uppercase',
                                        fontWeight: 700,
                                        bgcolor:
                                            product.type === 'original'
                                                ? theme.palette.gold.main
                                                : alpha(theme.palette.common.black, 0.75),
                                        color:
                                            product.type === 'original'
                                                ? theme.palette.common.black
                                                : theme.palette.common.white,
                                    }}
                                />
                                {product.new && (
                                    <Chip
                                        label="Nuevo"
                                        size="small"
                                        sx={{
                                            position: 'absolute',
                                            top: 14,
                                            right: 14,
                                            borderRadius: 0,
                                            height: 24,
                                            fontSize: '10px',
                                            fontFamily: 'var(--font-sans)',
                                            letterSpacing: '0.08em',
                                            textTransform: 'uppercase',
                                            fontWeight: 700,
                                            bgcolor: alpha(theme.palette.gold.main, 0.15),
                                            color: theme.palette.gold.main,
                                            border: `1px solid ${alpha(theme.palette.gold.main, 0.35)}`,
                                        }}
                                    />
                                )}
                            </Box>
                        </Box>
                    </Grid>

                    {/* Right – info */}
                    <Grid size={{ xs: 12, md: 7 }}>
                        <Box
                            component={motion.div}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                        >
                            {/* Back link */}
                            <Link to="/catalogo" style={{ textDecoration: 'none' }}>
                                <Stack
                                    direction="row"
                                    alignItems="center"
                                    spacing={0.75}
                                    sx={{
                                        color: 'text.disabled',
                                        mb: 3,
                                        fontSize: '0.8rem',
                                        fontFamily: 'var(--font-sans)',
                                        letterSpacing: '0.06em',
                                        textTransform: 'uppercase',
                                        transition: 'color 0.2s',
                                        '&:hover': { color: theme.palette.gold.main },
                                        width: 'fit-content',
                                    }}
                                >
                                    <ArrowLeft size={14} />
                                    <span>Volver al catálogo</span>
                                </Stack>
                            </Link>

                            {/* Brand */}
                            <Typography
                                variant="overline"
                                sx={{
                                    fontFamily: 'var(--font-sans)',
                                    letterSpacing: '0.18em',
                                    color: 'text.secondary',
                                    fontSize: '0.7rem',
                                    display: 'block',
                                }}
                            >
                                {product.brand}
                            </Typography>

                            {/* Name */}
                            <Typography
                                variant="h2"
                                sx={{
                                    fontFamily: 'var(--font-serif)',
                                    fontSize: { xs: '2rem', md: '2.75rem' },
                                    fontWeight: 400,
                                    lineHeight: 1.15,
                                    mt: 0.5,
                                    mb: 1.5,
                                }}
                            >
                                {product.name}
                            </Typography>

                            {/* Inspired by (replicas) */}
                            {product.inspiredBy && (
                                <Typography
                                    variant="body2"
                                    sx={{
                                        fontStyle: 'italic',
                                        color: 'text.disabled',
                                        mb: 2,
                                        fontSize: '0.875rem',
                                    }}
                                >
                                    Inspirado en {product.inspiredBy}
                                    {product.inspiredByBrand ? ` de ${product.inspiredByBrand}` : ''}
                                </Typography>
                            )}

                            {/* Rating */}
                            <Stack direction="row" alignItems="center" spacing={0.75} mb={2.5}>
                                {Array.from({ length: 5 }).map((_, i) => (
                                    <Star
                                        key={i}
                                        size={15}
                                        fill={
                                            i < Math.floor(product.rating)
                                                ? theme.palette.gold.main
                                                : 'none'
                                        }
                                        color={
                                            i < Math.floor(product.rating)
                                                ? theme.palette.gold.main
                                                : alpha(theme.palette.common.black, 0.2)
                                        }
                                    />
                                ))}
                                <Typography
                                    variant="caption"
                                    color="text.disabled"
                                    sx={{ fontSize: '0.8rem' }}
                                >
                                    {product.rating} ({product.reviewCount} reseñas)
                                </Typography>
                            </Stack>

                            {/* Attribute chips */}
                            <Stack direction="row" flexWrap="wrap" gap={1} mb={3}>
                                {[
                                    product.concentration,
                                    product.family,
                                    categoryLabel[product.category],
                                ].map((attr) => (
                                    <Chip
                                        key={attr}
                                        label={attr}
                                        size="small"
                                        variant="outlined"
                                        sx={{
                                            borderRadius: 0,
                                            fontFamily: 'var(--font-sans)',
                                            fontSize: '0.7rem',
                                            letterSpacing: '0.06em',
                                            textTransform: 'uppercase',
                                            borderColor: 'divider',
                                            color: 'text.secondary',
                                        }}
                                    />
                                ))}
                            </Stack>

                            <Divider sx={{ mb: 3 }} />

                            {/* Size selector */}
                            <Typography
                                variant="caption"
                                sx={{
                                    display: 'block',
                                    fontFamily: 'var(--font-sans)',
                                    letterSpacing: '0.12em',
                                    textTransform: 'uppercase',
                                    color: 'text.secondary',
                                    mb: 1.5,
                                    fontSize: '0.7rem',
                                }}
                            >
                                Tamaño
                            </Typography>
                            <Stack direction="row" flexWrap="wrap" gap={1.5} mb={3}>
                                {product.sizes.map((size) => {
                                    const active = selectedSize.ml === size.ml
                                    return (
                                        <Button
                                            key={size.ml}
                                            variant="outlined"
                                            onClick={() => setSelectedSize(size)}
                                            sx={{
                                                borderRadius: 0,
                                                borderColor: active
                                                    ? theme.palette.gold.main
                                                    : 'divider',
                                                color: active
                                                    ? theme.palette.gold.main
                                                    : 'text.secondary',
                                                bgcolor: active
                                                    ? alpha(theme.palette.gold.main, 0.06)
                                                    : 'transparent',
                                                fontFamily: 'var(--font-sans)',
                                                fontSize: '0.75rem',
                                                letterSpacing: '0.06em',
                                                textTransform: 'uppercase',
                                                px: 2,
                                                py: 1,
                                                minWidth: 80,
                                                '&:hover': {
                                                    borderColor: theme.palette.gold.main,
                                                    bgcolor: alpha(theme.palette.gold.main, 0.06),
                                                },
                                            }}
                                        >
                                            {size.ml} ml
                                        </Button>
                                    )
                                })}
                            </Stack>

                            {/* Price + CTA */}
                            <Stack direction="row" alignItems="center" spacing={2} mb={2}>
                                <Typography
                                    variant="h4"
                                    sx={{
                                        color: theme.palette.gold.main,
                                        fontFamily: 'var(--font-serif)',
                                        fontWeight: 600,
                                    }}
                                >
                                    ${selectedSize.price}
                                </Typography>
                                <Typography variant="body2" color="text.disabled">
                                    / {selectedSize.ml} ml
                                </Typography>
                            </Stack>

                            <Button
                                variant="contained"
                                size="large"
                                fullWidth
                                onClick={() => addItem(product, selectedSize)}
                                startIcon={<ShoppingBag size={18} />}
                                sx={{
                                    borderRadius: 0,
                                    bgcolor: theme.palette.gold.main,
                                    color: theme.palette.common.black,
                                    fontFamily: 'var(--font-sans)',
                                    fontSize: '0.8rem',
                                    letterSpacing: '0.1em',
                                    textTransform: 'uppercase',
                                    py: 1.75,
                                    fontWeight: 700,
                                    '&:hover': {
                                        bgcolor: alpha(theme.palette.gold.main, 0.85),
                                    },
                                }}
                            >
                                Añadir al carrito
                            </Button>
                        </Box>
                    </Grid>
                </Grid>

                {/* ── Sections ───────────────────────────────────────── */}
                <Box
                    component={motion.div}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.25 }}
                    sx={{ mt: { xs: 6, md: 10 } }}
                >
                    <Grid container spacing={6}>

                        {/* Descripción */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <SectionTitle>Descripción</SectionTitle>
                            <Typography
                                variant="body1"
                                color="text.secondary"
                                sx={{ lineHeight: 1.9, fontSize: '0.95rem' }}
                            >
                                {product.description}
                            </Typography>
                        </Grid>

                        {/* Notas olfativas */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <SectionTitle>Notas Olfativas</SectionTitle>
                            <Stack spacing={3}>
                                {[
                                    { label: 'Salida', notes: product.notes.top },
                                    { label: 'Corazón', notes: product.notes.heart },
                                    { label: 'Base', notes: product.notes.base },
                                ].map(({ label, notes }) => (
                                    <Box key={label}>
                                        <Typography
                                            variant="caption"
                                            sx={{
                                                display: 'block',
                                                fontFamily: 'var(--font-sans)',
                                                letterSpacing: '0.14em',
                                                textTransform: 'uppercase',
                                                color: theme.palette.gold.main,
                                                fontSize: '0.65rem',
                                                mb: 1,
                                            }}
                                        >
                                            {label}
                                        </Typography>
                                        <Stack direction="row" flexWrap="wrap" gap={1}>
                                            {notes.map((note) => (
                                                <Chip
                                                    key={note}
                                                    label={note}
                                                    size="small"
                                                    sx={{
                                                        borderRadius: 0,
                                                        fontFamily: 'var(--font-sans)',
                                                        fontSize: '0.72rem',
                                                        bgcolor: alpha(theme.palette.gold.main, 0.07),
                                                        color: 'text.primary',
                                                        border: `1px solid ${alpha(theme.palette.gold.main, 0.2)}`,
                                                    }}
                                                />
                                            ))}
                                        </Stack>
                                    </Box>
                                ))}
                            </Stack>
                        </Grid>

                        {/* Perfil Olfativo */}
                        {product.olfactoryProfile && product.olfactoryProfile.length > 0 && (
                            <Grid size={{ xs: 12, md: 6 }}>
                                <SectionTitle>Perfil Olfativo</SectionTitle>
                                <Stack spacing={2.5}>
                                    {product.olfactoryProfile.map((item) => (
                                        <Box key={item.note}>
                                            <Box
                                                sx={{
                                                    display: 'flex',
                                                    justifyContent: 'space-between',
                                                    mb: 0.75,
                                                }}
                                            >
                                                <Typography
                                                    variant="body2"
                                                    sx={{ fontWeight: 500, fontSize: '0.85rem' }}
                                                >
                                                    {item.note}
                                                </Typography>
                                                <Typography
                                                    variant="body2"
                                                    sx={{
                                                        color: theme.palette.gold.main,
                                                        fontSize: '0.85rem',
                                                    }}
                                                >
                                                    {item.intensity}%
                                                </Typography>
                                            </Box>
                                            <Box
                                                sx={{
                                                    width: '100%',
                                                    height: 3,
                                                    bgcolor: alpha(theme.palette.common.black, 0.08),
                                                    borderRadius: 1,
                                                }}
                                            >
                                                <Box
                                                    component={motion.div}
                                                    initial={{ width: 0 }}
                                                    animate={{ width: `${item.intensity}%` }}
                                                    transition={{ duration: 0.8, delay: 0.4 }}
                                                    sx={{
                                                        height: '100%',
                                                        bgcolor: theme.palette.gold.main,
                                                        borderRadius: 1,
                                                    }}
                                                />
                                            </Box>
                                        </Box>
                                    ))}
                                </Stack>
                            </Grid>
                        )}

                        {/* Ficha técnica */}
                        <Grid size={{ xs: 12, md: product.olfactoryProfile ? 6 : 6 }}>
                            <SectionTitle>Ficha Técnica</SectionTitle>
                            <Stack
                                component="dl"
                                spacing={0}
                                sx={{ m: 0 }}
                                divider={<Divider />}
                            >
                                {[
                                    {
                                        label: 'Tipo',
                                        value:
                                            product.type === 'original' ? 'Original' : 'Réplica de lujo',
                                    },
                                    { label: 'Concentración', value: product.concentration },
                                    { label: 'Familia olfativa', value: product.family },
                                    { label: 'Categoría', value: categoryLabel[product.category] },
                                    { label: 'Marca', value: product.brand },
                                ].map(({ label, value }) => (
                                    <Box
                                        key={label}
                                        sx={{
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            alignItems: 'center',
                                            py: 1.5,
                                        }}
                                    >
                                        <Typography
                                            component="dt"
                                            variant="caption"
                                            sx={{
                                                fontFamily: 'var(--font-sans)',
                                                letterSpacing: '0.08em',
                                                textTransform: 'uppercase',
                                                color: 'text.disabled',
                                                fontSize: '0.7rem',
                                            }}
                                        >
                                            {label}
                                        </Typography>
                                        <Typography
                                            component="dd"
                                            variant="body2"
                                            sx={{ fontWeight: 500, m: 0 }}
                                        >
                                            {value}
                                        </Typography>
                                    </Box>
                                ))}
                            </Stack>
                        </Grid>
                    </Grid>

                    {/* ── Related products ─────────────────────────────── */}
                    {related.length > 0 && (
                        <Box sx={{ mt: { xs: 8, md: 12 } }}>
                            <Divider sx={{ mb: 6 }} />
                            <SectionTitle>Productos Relacionados</SectionTitle>
                            <Grid container spacing={3} sx={{ mt: 0 }}>
                                {related.map((p, i) => (
                                    <Grid key={p.id} size={{ xs: 12, sm: 6, lg: 3 }}>
                                        <Box
                                            component={motion.div}
                                            initial={{ opacity: 0, y: 16 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ duration: 0.4, delay: i * 0.08 }}
                                        >
                                            <ProductCard product={p} />
                                        </Box>
                                    </Grid>
                                ))}
                            </Grid>
                        </Box>
                    )}
                </Box>
            </Container>
        </Box>
    )
}

function SectionTitle({ children }: { children: React.ReactNode }) {
    const theme = useTheme()
    return (
        <Typography
            variant="h6"
            sx={{
                fontFamily: 'var(--font-serif)',
                fontWeight: 400,
                fontSize: '1.2rem',
                mb: 3,
                pb: 1.5,
                borderBottom: `1px solid ${alpha(theme.palette.gold.main, 0.25)}`,
                color: 'text.primary',
            }}
        >
            {children}
        </Typography>
    )
}
