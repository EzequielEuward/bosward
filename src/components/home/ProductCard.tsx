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
import { useWishlist } from "@/contexts/WishlistContext"
import { Heart } from "lucide-react"

interface ProductCardProps {
    product: Product
    variant?: "light" | "dark"
}

const MotionBox = motion(Box)

export const ProductCard = ({ product, variant = "light" }: ProductCardProps) => {
    const { addItem } = useCart()
    const { isInWishlist, toggleWishlist } = useWishlist()
    const isWishlisted = isInWishlist(product.id)
    const theme = useTheme()
    const isDark = variant === "dark"

    const textColor = isDark ? "#FFFFFF" : "#000000"
    const secondaryTextColor = isDark ? alpha("#FFFFFF", 0.6) : theme.palette.text.secondary
    const goldColor = "#D4AF37"

    const heartNotes = product.notes?.heart || ['Flores Blancas', 'Jazmín']
    const baseNotes = product.notes?.base || ['Ámbar', 'Madera de Cedro']
    const productPrice = Number(product.price || product.sizes?.[0]?.price || 0)

    return (
        <MotionBox
            whileHover={{ y: -4 }}
            transition={{ duration: 0.3 }}
            sx={{
                display: 'flex',
                flexDirection: 'column',
                position: 'relative',
                height: '100%',
                '&:hover .product-overlay': { opacity: 1 },
                '&:hover .product-image': { transform: 'scale(1.05)' }
            }}
        >
            <Box
                sx={{
                    position: 'relative',
                    aspectRatio: '3/4',
                    overflow: 'hidden',
                    borderRadius: 2,
                    bgcolor: 'grey.100',
                    display: 'block'
                }}
            >
                <Link
                    to="/producto/$productId"
                    params={{ productId: product.id }}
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
                                objectFit: 'cover',
                                transition: 'opacity 0.4s ease',
                                '.product-image:hover &': {
                                    opacity: product.secondaryImage ? 0 : 1,
                                }
                            }}
                        />
                        {product.secondaryImage && (
                            <Box
                                component="img"
                                src={product.secondaryImage}
                                alt={`${product.name} - Vista 2`}
                                sx={{
                                    position: 'absolute',
                                    inset: 0,
                                    width: '100%',
                                    height: '100%',
                                    objectFit: 'cover',
                                    opacity: 0,
                                    transition: 'opacity 0.4s ease',
                                    '.product-image:hover &': {
                                        opacity: 1,
                                    }
                                }}
                            />
                        )}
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
                            fontWeight: 700,
                            borderRadius: 1,
                            bgcolor: product.type === "original" ? 'common.black' : goldColor,
                            color: product.type === "original" ? 'common.white' : 'common.black',
                            '& .MuiChip-label': { px: 1 }
                        }}
                    />
                </Box>

                <Box sx={{ position: 'absolute', top: 12, right: 12, zIndex: 4 }}>
                    <IconButton
                        size="small"
                        onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            toggleWishlist(product.id);
                        }}
                        sx={{
                            bgcolor: 'rgba(255, 255, 255, 0.9)',
                            color: isWishlisted ? '#ef4444' : '#000000',
                            p: 0.75,
                            borderRadius: 0,
                            boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
                            transition: 'all 0.2s ease',
                            '&:hover': {
                                bgcolor: '#ffffff',
                                transform: 'scale(1.1)',
                            },
                        }}
                        aria-label="Agregar a favoritos"
                    >
                        <Heart size={16} fill={isWishlisted ? '#ef4444' : 'none'} />
                    </IconButton>
                </Box>

                <Box
                    className="product-overlay"
                    sx={{
                        position: 'absolute',
                        inset: 0,
                        bgcolor: alpha('#000000', 0.85),
                        opacity: 0,
                        transition: 'opacity 0.4s ease',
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
                        {heartNotes.map((note) => (
                            <Box
                                key={note}
                                sx={{
                                    color: alpha('#FFFFFF', 0.9),
                                    fontSize: '0.75rem',
                                    border: `1px solid ${alpha('#FFFFFF', 0.25)}`,
                                    px: 1.2,
                                    py: 0.5,
                                    borderRadius: 1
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
                        {baseNotes.map((note) => (
                            <Box
                                key={note}
                                sx={{
                                    color: alpha('#FFFFFF', 0.9),
                                    fontSize: '0.75rem',
                                    border: `1px solid ${alpha('#FFFFFF', 0.25)}`,
                                    px: 1.2,
                                    py: 0.5,
                                    borderRadius: 1
                                }}
                            >
                                {note}
                            </Box>
                        ))}
                    </Stack>
                </Box>
            </Box>

            <Box sx={{ mt: 2, display: 'flex', flexDirection: 'column', gap: 0.5, flexGrow: 1 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Typography sx={{ fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase', color: secondaryTextColor }}>
                        {product.family || 'Aromático'}
                    </Typography>
                    <Stack direction="row" alignItems="center" spacing={0.5}>
                        <StarIcon sx={{ fontSize: 13, color: goldColor }} />
                        <Typography sx={{ fontSize: '0.75rem', fontWeight: 600, color: secondaryTextColor }}>
                            {product.rating || 4.8}
                        </Typography>
                    </Stack>
                </Box>

                <Link
                    to="/producto/$productId"
                    params={{ productId: product.id }}
                    style={{ textDecoration: 'none' }}
                >
                    <Typography
                        sx={{
                            fontFamily: 'var(--font-serif)',
                            fontSize: '1.05rem',
                            fontWeight: 600,
                            color: textColor,
                            transition: 'color 0.3s',
                            '&:hover': { color: goldColor }
                        }}
                    >
                        {product.name}
                    </Typography>
                </Link>

                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 'auto', pt: 1 }}>
                    <Typography sx={{ fontSize: '1rem', fontWeight: 700, color: textColor }}>
                        ${productPrice.toFixed(2)}
                    </Typography>

                    <IconButton
                        size="small"
                        onClick={() => addItem(product, product.sizes?.[0] || { ml: 100, price: productPrice })}
                        sx={{
                            borderRadius: 1.5,
                            bgcolor: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.05)',
                            color: textColor,
                            transition: 'all 0.3s',
                            '&:hover': {
                                bgcolor: goldColor,
                                color: '#000000'
                            }
                        }}
                        aria-label={`Agregar ${product.name} al carrito`}
                    >
                        <ShoppingBagIcon sx={{ fontSize: 18 }} />
                    </IconButton>
                </Box>

                {product.inspiredBy && (
                    <Typography sx={{ fontSize: '10px', mt: 0.5, color: alpha(textColor, 0.5), fontStyle: 'italic' }}>
                        {"Inspirado en: " + product.inspiredBy}
                    </Typography>
                )}
            </Box>
        </MotionBox>
    )
}
