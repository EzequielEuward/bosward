import React from 'react';
import { Link } from '@tanstack/react-router';
import { motion } from 'framer-motion';
import { ShoppingBag, Star, Heart } from 'lucide-react';
import type { Product } from '@/data/products';
import { useCart } from '@/contexts/CartContext';
import { useWishlist } from '@/contexts/WishlistContext';
import {
  Card,
  CardContent,
  Typography,
  Box,
  Button,
  Chip,
  IconButton,
  Stack,
  useTheme,
  alpha,
} from '@mui/material';

interface ProductCardProps {
  product: Product;
}

const GOLD_COLOR = '#D4AF37';

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addItem } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const isWishlisted = isInWishlist(product.id);
  const theme = useTheme();

  return (
    <Card
      elevation={0}
      sx={{
        position: 'relative',
        borderRadius: 2,
        border: 1,
        borderColor: 'divider',
        bgcolor: 'background.paper',
        overflow: 'hidden',
        transition: 'border-color 0.25s, box-shadow 0.25s',
        '&:hover': {
          borderColor: alpha(GOLD_COLOR, 0.5),
          boxShadow: `0 4px 20px ${alpha(GOLD_COLOR, 0.1)}`,
        },
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Image */}
      <Box sx={{ position: 'relative', aspectRatio: '1/1', overflow: 'hidden' }}>
        <Link
          to="/producto/$slug"
          params={{ slug: product.slug || product.id }}
          style={{ display: 'block', width: '100%', height: '100%', position: 'relative' }}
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
              transition: 'opacity 0.4s ease, transform 0.6s ease',
              '.MuiCard-root:hover &': {
                transform: 'scale(1.06)',
                opacity: product.secondaryImage ? 0 : 1,
              },
            }}
          />
          {product.secondaryImage && (
            <Box
              component="img"
              src={product.secondaryImage}
              alt={`${product.name} - Vista 2`}
              loading="lazy"
              sx={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                opacity: 0,
                transition: 'opacity 0.4s ease, transform 0.6s ease',
                '.MuiCard-root:hover &': {
                  opacity: 1,
                  transform: 'scale(1.06)',
                },
              }}
            />
          )}
        </Link>

        {/* Badges */}
        <Chip
          label={product.type === 'original' ? 'Original' : 'Réplica'}
          size="small"
          sx={{
            position: 'absolute',
            top: 10,
            left: 10,
            borderRadius: 1,
            height: 22,
            fontSize: '10px',
            fontFamily: 'var(--font-sans)',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            fontWeight: 700,
            bgcolor: product.type === 'original' ? GOLD_COLOR : alpha(theme.palette.common.black, 0.75),
            color: product.type === 'original' ? theme.palette.common.black : theme.palette.common.white,
            backdropFilter: 'blur(4px)',
            pointerEvents: 'none',
            zIndex: 2,
          }}
        />

        {product.new && (
          <Chip
            label="Nuevo"
            size="small"
            sx={{
              position: 'absolute',
              top: 36,
              left: 10,
              borderRadius: 1,
              height: 22,
              fontSize: '10px',
              fontFamily: 'var(--font-sans)',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              fontWeight: 700,
              bgcolor: alpha(GOLD_COLOR, 0.15),
              color: GOLD_COLOR,
              border: `1px solid ${alpha(GOLD_COLOR, 0.35)}`,
              pointerEvents: 'none',
              zIndex: 2,
            }}
          />
        )}

        {/* Wishlist Heart Button */}
        <IconButton
          size="small"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          sx={{
            position: 'absolute',
            top: 10,
            right: 10,
            zIndex: 10,
            bgcolor: 'rgba(255, 255, 255, 0.9)',
            color: isWishlisted ? '#ef4444' : '#000000',
            p: 0.75,
            borderRadius: '50%',
            boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
            transition: 'all 0.2s ease',
            '&:hover': {
              bgcolor: '#ffffff',
              transform: 'scale(1.1)',
            },
          }}
          aria-label="Agregar a favoritos"
        >
          <Heart size={16} fill={isWishlisted ? '#ef4444' : 'none'} color={isWishlisted ? '#ef4444' : '#000000'} />
        </IconButton>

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
                      <Typography variant="caption" sx={{ color: GOLD_COLOR, fontSize: '11px' }}>
                        {item.intensity}%
                      </Typography>
                    </Box>
                    <Box sx={{ width: '100%', height: 2, bgcolor: alpha(theme.palette.common.white, 0.1), borderRadius: 1 }}>
                      <Box
                        sx={{
                          width: `${item.intensity}%`,
                          height: '100%',
                          bgcolor: GOLD_COLOR,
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
                  <Typography variant="caption" sx={{ color: GOLD_COLOR, letterSpacing: '0.12em', textTransform: 'uppercase', fontSize: '10px', display: 'block', mb: 0.25 }}>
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
      </Box>

      {/* Info */}
      <CardContent sx={{ p: 2, '&:last-child': { pb: 2 }, flex: 1, display: 'flex', flexDirection: 'column' }}>
        {/* Stars */}
        <Stack direction="row" alignItems="center" spacing={0.5} mb={0.75}>
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              size={11}
              fill={i < Math.floor(product.rating || 5) ? GOLD_COLOR : 'none'}
              color={i < Math.floor(product.rating || 5) ? GOLD_COLOR : alpha(theme.palette.common.black, 0.18)}
            />
          ))}
          <Typography variant="caption" color="text.disabled" sx={{ ml: 0.25, fontSize: '11px' }}>
            ({product.reviewCount || 12})
          </Typography>
        </Stack>

        <Typography
          variant="caption"
          sx={{ color: 'text.secondary', fontFamily: 'var(--font-sans)', textTransform: 'uppercase', letterSpacing: '0.06em', fontSize: '10px' }}
        >
          {product.brand}
        </Typography>

        <Link to="/producto/$slug" params={{ slug: product.slug || product.id }} style={{ textDecoration: 'none', color: 'inherit' }}>
          <Typography
            variant="subtitle1"
            component="h3"
            sx={{
              fontFamily: 'var(--font-serif)',
              fontSize: '1rem',
              fontWeight: 600,
              mt: 0.375,
              lineHeight: 1.3,
              transition: 'color 0.2s',
              '&:hover': { color: GOLD_COLOR },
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
              sx={{ color: GOLD_COLOR, fontFamily: 'var(--font-serif)', fontSize: '1.0625rem', fontWeight: 600 }}
            >
              ${product.sizes?.[0]?.price || product.price}
            </Typography>
            {product.sizes?.[0]?.ml && (
              <Typography variant="caption" color="text.disabled" sx={{ ml: 0.5, fontSize: '11px' }}>
                / {product.sizes[0].ml}ml
              </Typography>
            )}
          </Box>

          <Button
            variant="outlined"
            size="small"
            onClick={() => addItem(product, product.sizes?.[0] || { ml: 100, price: product.price })}
            startIcon={<ShoppingBag size={13} />}
            sx={{
              borderColor: 'divider',
              color: 'text.primary',
              fontFamily: 'var(--font-sans)',
              fontSize: '0.75rem',
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              borderRadius: 2,
              py: 0.625,
              '&:hover': {
                borderColor: GOLD_COLOR,
                color: GOLD_COLOR,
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
