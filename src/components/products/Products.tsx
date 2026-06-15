import React from 'react';
import { Link } from '@tanstack/react-router';
import { motion } from 'framer-motion';
import { ShoppingBag, Star } from 'lucide-react';
import type { Product } from '@/data/products';
import { useCart } from '@/contexts/CartContext';
import {
    Card,
    CardContent,
    Typography,
    Box,
    Button,
    Chip,
    Stack,
    useTheme,
    alpha,
} from '@mui/material';

interface ProductCardProps {
    product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
    const { addItem } = useCart();
    const theme = useTheme();

    return (
        <Card
            elevation={0}
            sx={{
                position: 'relative',
                borderRadius: 0.5,
                border: 1,
                borderColor: 'divider',
                bgcolor: 'background.paper',
                overflow: 'hidden',
                transition: 'border-color 0.25s, box-shadow 0.25s',
                '&:hover': {
                    borderColor: alpha(theme.palette.gold.main, 0.5),
                    boxShadow: `0 4px 20px ${alpha(theme.palette.gold.main, 0.1)}`,
                },
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
            }}
        >
            {/* Image */}
            <Link
                to="/producto/$productId"
                params={{ productId: product.id }}
                style={{ display: 'block', position: 'relative', aspectRatio: '1/1', overflow: 'hidden' }}
            >
                <Box
                    component="img"
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    sx={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        transition: 'transform 0.6s ease',
                        '.MuiCard-root:hover &': { transform: 'scale(1.06)' },
                    }}
                />

                {/* Badges: type badge top-left, "Nuevo" top-right */}
                <Chip
                    label={product.type === 'original' ? 'Original' : 'Réplica'}
                    size="small"
                    sx={{
                        position: 'absolute',
                        top: 10,
                        left: 10,
                        borderRadius: 0,
                        height: 22,
                        fontSize: '10px',
                        fontFamily: 'var(--font-sans)',
                        letterSpacing: '0.08em',
                        textTransform: 'uppercase',
                        fontWeight: 700,
                        bgcolor: product.type === 'original' ? theme.palette.gold.main : alpha(theme.palette.common.black, 0.75),
                        color: product.type === 'original' ? theme.palette.common.black : theme.palette.common.white,
                        backdropFilter: 'blur(4px)',
                    }}
                />

                {product.new && (
                    <Chip
                        label="Nuevo"
                        size="small"
                        sx={{
                            position: 'absolute',
                            top: 10,
                            right: 10,
                            borderRadius: 0,
                            height: 22,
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

                {/* Hover overlay with olfactory notes */}
                <Box
                    component={motion.div}
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    sx={{
                        position: 'absolute',
                        inset: 0,
                        bgcolor: alpha(theme.palette.common.black, 0.88),
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        p: 3,
                        pointerEvents: 'none',
                    }}
                >
                    {product.olfactoryProfile ? (
                        <Box sx={{ width: '100%' }}>
                            <Typography
                                variant="caption"
                                sx={{
                                    display: 'block',
                                    color: alpha(theme.palette.common.white, 0.45),
                                    fontFamily: 'var(--font-sans)',
                                    letterSpacing: '0.2em',
                                    textTransform: 'uppercase',
                                    mb: 2.5,
                                    textAlign: 'center',
                                }}
                            >
                                Perfil Olfativo
                            </Typography>
                            <Stack spacing={1.5} sx={{ width: '100%' }}>
                                {product.olfactoryProfile.map((item, index) => (
                                    <Box key={index}>
                                        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                                            <Typography variant="caption" sx={{ color: 'white', fontSize: '11px', fontWeight: 500 }}>
                                                {item.note}
                                            </Typography>
                                            <Typography variant="caption" sx={{ color: theme.palette.gold.main, fontSize: '11px' }}>
                                                {item.intensity}%
                                            </Typography>
                                        </Box>
                                        <Box sx={{ width: '100%', height: 2, bgcolor: alpha(theme.palette.common.white, 0.1), borderRadius: 1 }}>
                                            <Box
                                                sx={{
                                                    width: `${item.intensity}%`,
                                                    height: '100%',
                                                    bgcolor: theme.palette.gold.main,
                                                    borderRadius: 1,
                                                }}
                                            />
                                        </Box>
                                    </Box>
                                ))}
                            </Stack>
                        </Box>
                    ) : (
                        <Stack spacing={1.5} textAlign="center">
                            {[
                                { label: 'Salida', notes: product.notes.top },
                                { label: 'Corazón', notes: product.notes.heart },
                                { label: 'Base', notes: product.notes.base },
                            ].map(({ label, notes }) => (
                                <Box key={label}>
                                    <Typography variant="caption" sx={{ color: theme.palette.gold.main, letterSpacing: '0.12em', textTransform: 'uppercase', fontSize: '10px', display: 'block', mb: 0.25 }}>
                                        {label}
                                    </Typography>
                                    <Typography variant="caption" sx={{ color: 'white', fontSize: '12px', lineHeight: 1.4 }}>
                                        {notes.slice(0, 3).join(' · ')}
                                    </Typography>
                                </Box>
                            ))}
                        </Stack>
                    )}
                </Box>
            </Link>

            {/* Info */}
            <CardContent sx={{ p: 2, '&:last-child': { pb: 2 }, flex: 1, display: 'flex', flexDirection: 'column' }}>
                {/* Stars */}
                <Stack direction="row" alignItems="center" spacing={0.5} mb={0.75}>
                    {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                            key={i}
                            size={11}
                            fill={i < Math.floor(product.rating) ? theme.palette.gold.main : 'none'}
                            color={i < Math.floor(product.rating) ? theme.palette.gold.main : alpha(theme.palette.common.black, 0.18)}
                        />
                    ))}
                    <Typography variant="caption" color="text.disabled" sx={{ ml: 0.25, fontSize: '11px' }}>
                        ({product.reviewCount})
                    </Typography>
                </Stack>

                <Typography
                    variant="caption"
                    sx={{ color: 'text.secondary', fontFamily: 'var(--font-sans)', textTransform: 'uppercase', letterSpacing: '0.06em', fontSize: '10px' }}
                >
                    {product.brand}
                </Typography>

                <Link to="/producto/$productId" params={{ productId: product.id }} style={{ textDecoration: 'none', color: 'inherit' }}>
                    <Typography
                        variant="subtitle1"
                        component="h3"
                        sx={{
                            fontFamily: 'var(--font-serif)',
                            fontSize: '1rem',
                            fontWeight: 500,
                            mt: 0.375,
                            lineHeight: 1.3,
                            transition: 'color 0.2s',
                            '&:hover': { color: theme.palette.gold.main },
                        }}
                    >
                        {product.name}
                    </Typography>
                </Link>

                {product.inspiredBy && (
                    <Typography variant="caption" color="text.disabled" sx={{ fontStyle: 'italic', mt: 0.375, fontSize: '11px' }}>
                        Inspirado en {product.inspiredBy}
                    </Typography>
                )}

                <Box sx={{ mt: 'auto', pt: 1.75, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <Box>
                        <Typography
                            variant="h6"
                            component="span"
                            sx={{ color: theme.palette.gold.main, fontFamily: 'var(--font-serif)', fontSize: '1.0625rem', fontWeight: 600 }}
                        >
                            ${product.sizes[0].price}
                        </Typography>
                        <Typography variant="caption" color="text.disabled" sx={{ ml: 0.5, fontSize: '11px' }}>
                            / {product.sizes[0].ml}ml
                        </Typography>
                    </Box>

                    <Button
                        variant="outlined"
                        size="small"
                        onClick={() => addItem(product, product.sizes[0])}
                        startIcon={<ShoppingBag size={13} />}
                        sx={{
                            borderColor: 'divider',
                            color: 'text.primary',
                            fontFamily: 'var(--font-sans)',
                            fontSize: '0.75rem',
                            letterSpacing: '0.06em',
                            textTransform: 'uppercase',
                            borderRadius: 0,
                            py: 0.625,
                            '&:hover': {
                                borderColor: theme.palette.gold.main,
                                color: theme.palette.gold.main,
                                bgcolor: 'transparent',
                            },
                        }}
                    >
                        Añadir
                    </Button>
                </Box>
            </CardContent>
        </Card>
    );
};

export default ProductCard;
