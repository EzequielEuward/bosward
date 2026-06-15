import { Link } from "@tanstack/react-router"
import { motion } from "framer-motion"
import ShoppingBagIcon from "@mui/icons-material/ShoppingBag"
import StarIcon from "@mui/icons-material/Star"
import {
    Box,
    Typography,
    IconButton,
    Chip,
    Stack,
    useTheme,
    alpha
} from "@mui/material"
import type { Product } from "@/data/products"
import { useCart } from "@/contexts/CartContext"

interface ProductCardProps {
    product: Product
    variant?: "light" | "dark"
}

const MotionBox = motion(Box)

export const ProductCard = ({ product, variant = "light" }: ProductCardProps) => {
    const { addItem } = useCart()
    const theme = useTheme()
    const isDark = variant === "dark"

    // Colores dinámicos basados en la variante
    const textColor = isDark ? "#FFFFFF" : "#000000"
    const secondaryTextColor = isDark ? alpha("#FFFFFF", 0.5) : theme.palette.text.secondary
    const goldColor = "#D4AF37"

    return (
        <MotionBox
            whileHover={{ y: -4 }}
            transition={{ duration: 0.3 }}
            sx={{
                display: 'flex',
                flexDirection: 'column',
                position: 'relative',
                '&:hover .product-overlay': { opacity: 1 },
                '&:hover .product-image': { transform: 'scale(1.05)' }
            }}
        >
            <Box
                sx={{
                    position: 'relative',
                    aspectRatio: '3/4',
                    overflow: 'hidden',
                    borderRadius: 0.5,
                    bgcolor: 'grey.100',
                    display: 'block'
                }}
            >
                <Link
                    to={`/catalogo`}
                    search={{ brand: product.brand }}
                    style={{ display: 'block', width: '100%', height: '100%' }}
                >
                    <Box
                        className="product-image"
                        sx={{
                            position: 'relative',
                            width: '100%',
                            height: '100%',
                            transition: 'transform 0.7s ease-in-out'
                        }}
                    >
                        <Box
                            component="img"
                            src={product.image}
                            alt={product.name}
                            sx={{
                                width: '100%',
                                height: '100%',
                                objectFit: 'cover'
                            }}
                        />
                    </Box>
                </Link>

                <Box sx={{ position: 'absolute', top: 12, left: 12, zIndex: 2, pointerEvents: 'none' }}>
                    <Chip
                        label={product.type === "original" ? "Original" : "Replica Premium"}
                        size="small"
                        sx={{
                            height: 24,
                            fontSize: '10px',
                            textTransform: 'uppercase',
                            letterSpacing: '0.1em',
                            fontWeight: 600,
                            borderRadius: 0.5,
                            bgcolor: product.type === "original" ? 'common.black' : goldColor,
                            color: product.type === "original" ? 'common.white' : 'common.black',
                            '& .MuiChip-label': { px: 1 }
                        }}
                    />
                </Box>

                <Box
                    className="product-overlay"
                    sx={{
                        position: 'absolute',
                        inset: 0,
                        bgcolor: alpha('#000000', 0.8),
                        opacity: 0,
                        transition: 'opacity 0.5s ease',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        p: 3,
                        textAlign: 'center',
                        zIndex: 3,
                        pointerEvents: 'none'
                    }}
                >
                    <Typography sx={{ color: goldColor, fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase', mb: 1.5 }}>
                        Notas de Corazón
                    </Typography>
                    <Stack direction="row" flexWrap="wrap" justifyContent="center" gap={1} mb={2.5}>
                        {product.notes.heart.map((note) => (
                            <Box
                                key={note}
                                sx={{
                                    color: alpha('#FFFFFF', 0.8),
                                    fontSize: '0.75rem',
                                    border: `1px solid ${alpha('#FFFFFF', 0.2)}`,
                                    px: 1.2,
                                    py: 0.5,
                                    borderRadius: 0.5
                                }}
                            >
                                {note}
                            </Box>
                        ))}
                    </Stack>

                    <Typography sx={{ color: goldColor, fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase', mb: 1.5 }}>
                        Notas de Base
                    </Typography>
                    <Stack direction="row" flexWrap="wrap" justifyContent="center" gap={1}>
                        {product.notes.base.map((note) => (
                            <Box
                                key={note}
                                sx={{
                                    color: alpha('#FFFFFF', 0.8),
                                    fontSize: '0.75rem',
                                    border: `1px solid ${alpha('#FFFFFF', 0.2)}`,
                                    px: 1.2,
                                    py: 0.5,
                                    borderRadius: 0.5
                                }}
                            >
                                {note}
                            </Box>
                        ))}
                    </Stack>
                </Box>
            </Box>

            <Box sx={{ mt: 2, display: 'flex', flexDirection: 'column', gap: 0.5 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Typography sx={{ fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase', color: secondaryTextColor }}>
                        {product.family}
                    </Typography>
                    <Stack direction="row" alignItems="center" spacing={0.5}>
                        <StarIcon sx={{ fontSize: 12, color: goldColor }} />
                        <Typography sx={{ fontSize: '0.75rem', color: secondaryTextColor }}>
                            {product.rating}
                        </Typography>
                    </Stack>
                </Box>

                <Link
                    to={`/catalogo`}
                    search={{ brand: product.brand }}
                    style={{ textDecoration: 'none' }}
                >
                    <Typography
                        sx={{
                            fontFamily: 'serif',
                            fontSize: '1rem',
                            fontWeight: 600,
                            color: textColor,
                            transition: 'color 0.3s',
                            '&:hover': { color: goldColor }
                        }}
                    >
                        {product.name}
                    </Typography>
                </Link>

                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 0.5 }}>
                    <Stack direction="row" alignItems="center" spacing={1}>
                        <Typography sx={{ fontSize: '0.875rem', fontWeight: 600, color: textColor }}>
                            ${product.price.toFixed(2)}
                        </Typography>
                        {/* originalPrice removed as it is not in the data type */}
                    </Stack>

                    <IconButton
                        size="small"
                        onClick={() => addItem(product, product.sizes[0])}
                        sx={{
                            borderRadius: 0.5,
                            color: secondaryTextColor,
                            transition: 'all 0.3s',
                            '&:hover': {
                                bgcolor: isDark ? alpha('#FFFFFF', 0.1) : 'grey.200',
                                color: textColor
                            }
                        }}
                        aria-label={`Agregar ${product.name} al carrito`}
                    >
                        <ShoppingBagIcon sx={{ fontSize: 18 }} />
                    </IconButton>
                </Box>

                {product.inspiredBy && (
                    <Typography sx={{ fontSize: '10px', mt: 0.5, color: alpha(textColor, 0.4), fontStyle: 'italic' }}>
                        {"Inspirado en: " + product.inspiredBy}
                    </Typography>
                )}
            </Box>
        </MotionBox>
    )
}
