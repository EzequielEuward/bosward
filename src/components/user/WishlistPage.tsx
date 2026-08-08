import {
  Box,
  Container,
  Typography,
  Grid,
  Paper,
  Button,
  Stack,
  IconButton,
  Chip,
  CircularProgress,
} from '@mui/material';
import { Heart, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';
import { Link } from '@tanstack/react-router';
import { useWishlist } from '@/contexts/WishlistContext';
import { useCart } from '@/contexts/CartContext';
import { perfumeToProduct } from '@/lib/perfumeToProduct';

export function WishlistPage() {
  const { wishlist, loading, toggleWishlist } = useWishlist();
  const { addItem } = useCart();

  return (
    <Box sx={{ py: 6, px: { xs: 2, md: 4 }, bgcolor: '#f4f4f5', minHeight: '100vh' }}>
      <Container maxWidth="lg">
        {/* Header */}
        <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
          <Box>
            <Stack direction="row" alignItems="center" spacing={1.5} sx={{ mb: 0.5 }}>
              <Heart size={26} style={{ color: '#ef4444', fill: '#ef4444' }} />
              <Typography variant="h4" fontWeight={800} sx={{ letterSpacing: '-0.02em', color: '#09090b', fontFamily: 'var(--font-sans)' }}>
                Mi Lista de Deseos (Wishlist)
              </Typography>
            </Stack>
            <Typography variant="body2" color="text.secondary">
              Fragancias y réplicas VIP guardadas en tu lista de favoritos.
            </Typography>
          </Box>

          <Button
            component={Link}
            to="/catalogo"
            variant="outlined"
            size="small"
            endIcon={<ArrowRight size={15} />}
            sx={{ borderRadius: 0, borderColor: '#000000', color: '#000000', fontWeight: 700, px: 2, py: 0.75 }}
          >
            Explorar Catálogo
          </Button>
        </Box>

        {loading ? (
          <Box sx={{ py: 10, textAlign: 'center' }}>
            <CircularProgress size={36} sx={{ color: '#000000', mb: 2 }} />
            <Typography variant="body2" color="text.secondary">
              Cargando tu lista de favoritos...
            </Typography>
          </Box>
        ) : wishlist.length === 0 ? (
          <Paper elevation={0} sx={{ p: 6, textAlign: 'center', borderRadius: 0, border: '1px solid #e4e4e7', bgcolor: '#ffffff' }}>
            <Heart size={48} style={{ color: '#d4d4d8', marginBottom: 16 }} />
            <Typography variant="h6" fontWeight={700} sx={{ color: '#09090b', mb: 1 }}>
              Tu Lista de Deseos está vacía
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              Guardá tus fragancias preferidas haciendo clic en el ícono de corazón de cualquier producto.
            </Typography>
            <Button
              component={Link}
              to="/catalogo"
              variant="contained"
              size="small"
              sx={{ bgcolor: '#000000', color: '#ffffff', fontWeight: 700, borderRadius: 0, px: 3, py: 0.8 }}
            >
              Explorar Perfumes
            </Button>
          </Paper>
        ) : (
          <Grid container spacing={3}>
            {wishlist.map((item) => {
              const perfume = item.perfume;
              if (!perfume) return null;
              const product = perfumeToProduct(perfume);

              return (
                <Grid key={item.id} size={{ xs: 12, sm: 6, md: 4 }}>
                  <Paper
                    elevation={0}
                    sx={{
                      borderRadius: 0,
                      border: '1px solid #e4e4e7',
                      bgcolor: '#ffffff',
                      overflow: 'hidden',
                      position: 'relative',
                      transition: 'all 0.2s ease',
                      '&:hover': { boxShadow: '0 8px 24px rgba(0,0,0,0.06)' },
                    }}
                  >
                    {/* Delete button */}
                    <IconButton
                      size="small"
                      onClick={() => toggleWishlist(perfume.id)}
                      sx={{
                        position: 'absolute',
                        top: 10,
                        right: 10,
                        bgcolor: 'rgba(255,255,255,0.9)',
                        color: '#ef4444',
                        zIndex: 2,
                        borderRadius: 0,
                        '&:hover': { bgcolor: '#ef4444', color: '#ffffff' },
                      }}
                    >
                      <Trash2 size={16} />
                    </IconButton>

                    {/* Image */}
                    <Link
                      to="/producto/$productId"
                      params={{ productId: perfume.id }}
                      style={{ display: 'block', textDecoration: 'none' }}
                    >
                      <Box
                        sx={{
                          height: 220,
                          bgcolor: '#fafafa',
                          p: 2,
                          textAlign: 'center',
                        }}
                      >
                        <Box
                          component="img"
                          src={product.image}
                          alt={product.name}
                          sx={{
                            maxWidth: '100%',
                            maxHeight: '100%',
                            objectFit: 'contain',
                            mx: 'auto',
                          }}
                        />
                      </Box>
                    </Link>

                    {/* Info */}
                    <Box sx={{ p: 2.5 }}>
                      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
                        <Typography variant="caption" sx={{ color: '#71717a', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 700 }}>
                          {product.brand}
                        </Typography>
                        <Chip
                          label={product.type === 'replica' ? 'RÉPLICA VIP' : 'ORIGINAL'}
                          size="small"
                          sx={{
                            fontSize: '9px',
                            fontWeight: 800,
                            borderRadius: 0,
                            bgcolor: product.type === 'replica' ? '#000000' : '#f4f4f5',
                            color: product.type === 'replica' ? '#ffffff' : '#000000',
                            height: 18,
                          }}
                        />
                      </Stack>

                      <Link
                        to="/producto/$productId"
                        params={{ productId: perfume.id }}
                        style={{ textDecoration: 'none', display: 'block' }}
                      >
                        <Typography
                          variant="subtitle1"
                          fontWeight={700}
                          noWrap
                          sx={{
                            color: '#09090b',
                            mb: 1,
                            '&:hover': { color: 'var(--color-gold)' },
                          }}
                        >
                          {product.name}
                        </Typography>
                      </Link>

                      <Typography variant="h6" fontWeight={800} sx={{ color: '#09090b', mb: 2 }}>
                        ${product.price.toLocaleString('es-AR')}
                      </Typography>

                      <Button
                        fullWidth
                        variant="contained"
                        size="small"
                        startIcon={<ShoppingBag size={15} />}
                        onClick={() => addItem(product, product.sizes?.[0] || { ml: 100, price: product.price })}
                        sx={{
                          bgcolor: '#000000',
                          color: '#ffffff',
                          fontWeight: 700,
                          fontSize: '0.75rem',
                          borderRadius: 0,
                          py: 0.8,
                          '&:hover': { bgcolor: '#27272a' },
                        }}
                      >
                        Añadir al Carrito
                      </Button>
                    </Box>
                  </Paper>
                </Grid>
              );
            })}
          </Grid>
        )}
      </Container>
    </Box>
  );
}

export default WishlistPage;
