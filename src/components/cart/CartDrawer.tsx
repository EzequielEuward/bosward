import React, { useState } from 'react';
import { useCart } from '@/contexts/CartContext';
import { useNavigate } from '@tanstack/react-router';
import {
  Box,
  Drawer,
  Typography,
  IconButton,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Avatar,
  Button,
  Divider,
  Stack,
  Snackbar,
  Alert,
} from '@mui/material';
import { X, Minus, Plus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';

const CartDrawer: React.FC = () => {
  const { isOpen, setIsOpen, items, removeItem, updateQuantity, total, clearCart } = useCart();
  const navigate = useNavigate();
  const [checkoutSnackbar, setCheckoutSnackbar] = useState(false);

  const handleViewCatalog = () => {
    navigate({ to: '/catalogo' });
    setIsOpen(false);
  };

  const handleCheckout = () => {
    setIsOpen(false);
    navigate({ to: '/checkout' });
  };

  return (
    <>
      <Drawer
        anchor="right"
        open={isOpen}
        onClose={() => setIsOpen(false)}
        elevation={0}
        PaperProps={{
          sx: { width: { xs: '100%', sm: 400 }, maxWidth: '100vw' },
        }}
      >
        <Box
          sx={{
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          {/* Header */}
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              px: 2.5,
              py: 2,
              borderBottom: 1,
              borderColor: 'divider',
            }}
          >
            <Stack direction="row" alignItems="center" spacing={1.25}>
              <ShoppingBag size={18} />
              <Typography
                variant="h6"
                sx={{ fontFamily: 'var(--font-serif)', fontWeight: 600, fontSize: '1.0625rem' }}
              >
                Tu Carrito
              </Typography>
              {items.length > 0 && (
                <Typography
                  variant="caption"
                  sx={{
                    bgcolor: 'var(--color-gold)',
                    color: 'black',
                    fontWeight: 700,
                    px: 0.875,
                    py: 0.25,
                    borderRadius: 0.5,
                    fontSize: '11px',
                  }}
                >
                  {items.reduce((s, i) => s + i.quantity, 0)}
                </Typography>
              )}
            </Stack>
            <IconButton size="small" onClick={() => setIsOpen(false)} aria-label="Cerrar carrito">
              <X size={18} />
            </IconButton>
          </Box>

          {/* Items */}
          <Box sx={{ flex: 1, overflowY: 'auto' }}>
            {items.length === 0 ? (
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  height: '100%',
                  gap: 2,
                  px: 4,
                  textAlign: 'center',
                }}
              >
                <ShoppingBag size={56} style={{ color: '#d1d5db' }} />
                <Box>
                  <Typography variant="h6" sx={{ fontFamily: 'var(--font-serif)', mb: 0.5 }}>
                    Tu carrito está vacío
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Explora nuestro catálogo y encuentra tu fragancia ideal.
                  </Typography>
                </Box>
                <Button
                  variant="outlined"
                  onClick={handleViewCatalog}
                  endIcon={<ArrowRight size={15} />}
                  sx={{
                    mt: 1,
                    borderRadius: 0,
                    borderColor: 'var(--color-gold)',
                    color: 'var(--color-gold)',
                    textTransform: 'none',
                    fontFamily: 'var(--font-sans)',
                    '&:hover': {
                      borderColor: 'var(--color-gold-dark)',
                      bgcolor: 'rgba(212,175,55,0.05)',
                    },
                  }}
                >
                  Ver Catálogo
                </Button>
              </Box>
            ) : (
              <List disablePadding>
                {items.map((item) => (
                  <React.Fragment key={`${item.id}-${item.selectedSize.ml}`}>
                    <ListItem alignItems="flex-start" sx={{ px: 2.5, py: 2 }}>
                      <ListItemAvatar>
                        <Avatar
                          variant="square"
                          src={item.image}
                          alt={item.name}
                          sx={{ width: 72, height: 72, mr: 1.5, borderRadius: 0.5 }}
                        />
                      </ListItemAvatar>
                      <ListItemText
                        disableTypography
                        primary={
                          <Typography
                            sx={{ fontFamily: 'var(--font-serif)', fontWeight: 600, fontSize: '0.9375rem', lineHeight: 1.3 }}
                          >
                            {item.name}
                          </Typography>
                        }
                        secondary={
                          <Box component="div">
                            <Typography
                              variant="caption"
                              sx={{ color: 'text.secondary', textTransform: 'uppercase', letterSpacing: '0.05em', display: 'block', mt: 0.25 }}
                            >
                              {item.brand}
                            </Typography>
                            <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.25, fontSize: '0.8125rem' }}>
                              {item.selectedSize.ml}ml
                            </Typography>
                            <Box
                              sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mt: 1.25 }}
                            >
                              <Box
                                sx={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  border: 1,
                                  borderColor: 'divider',
                                  borderRadius: 0.5,
                                }}
                              >
                                <IconButton
                                  size="small"
                                  onClick={() => updateQuantity(item.id, item.selectedSize.ml, item.quantity - 1)}
                                  disabled={item.quantity <= 1}
                                  sx={{ borderRadius: 0 }}
                                >
                                  <Minus size={11} />
                                </IconButton>
                                <Typography
                                  variant="body2"
                                  sx={{ px: 1.25, minWidth: 28, textAlign: 'center', fontWeight: 500 }}
                                >
                                  {item.quantity}
                                </Typography>
                                <IconButton
                                  size="small"
                                  onClick={() => updateQuantity(item.id, item.selectedSize.ml, item.quantity + 1)}
                                  sx={{ borderRadius: 0 }}
                                >
                                  <Plus size={11} />
                                </IconButton>
                              </Box>
                              <Stack direction="row" alignItems="center" spacing={1}>
                                <Typography variant="body2" sx={{ fontWeight: 600, color: 'text.primary' }}>
                                  ${(item.selectedSize.price * item.quantity).toFixed(2)}
                                </Typography>
                                <IconButton
                                  size="small"
                                  onClick={() => removeItem(item.id, item.selectedSize.ml)}
                                  aria-label={`Eliminar ${item.name}`}
                                  sx={{ color: 'text.disabled', '&:hover': { color: 'error.main' } }}
                                >
                                  <Trash2 size={14} />
                                </IconButton>
                              </Stack>
                            </Box>
                          </Box>
                        }
                      />
                    </ListItem>
                    <Divider component="li" />
                  </React.Fragment>
                ))}
              </List>
            )}
          </Box>

          {/* Footer */}
          {items.length > 0 && (
            <Box
              sx={{
                px: 2.5,
                py: 2.5,
                borderTop: 1,
                borderColor: 'divider',
                bgcolor: 'background.paper',
              }}
            >
              <Stack spacing={1} sx={{ mb: 2 }}>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Typography variant="body2" color="text.secondary">
                    Subtotal
                  </Typography>
                  <Typography variant="body1" sx={{ fontWeight: 600 }}>
                    ${total.toFixed(2)}
                  </Typography>
                </Stack>
                {total < 100 && (
                  <Typography variant="caption" color="text.secondary" sx={{ textAlign: 'right' }}>
                    Añade ${(100 - total).toFixed(2)} más para envío gratis
                  </Typography>
                )}
                {total >= 100 && (
                  <Typography variant="caption" sx={{ color: 'success.main', textAlign: 'right', fontWeight: 500 }}>
                    ¡Envío gratuito!
                  </Typography>
                )}
              </Stack>

              <Button
                variant="contained"
                fullWidth
                size="large"
                disableElevation
                onClick={handleCheckout}
                sx={{
                  bgcolor: 'var(--color-gold)',
                  color: 'black',
                  borderRadius: 0,
                  py: 1.5,
                  fontFamily: 'var(--font-sans)',
                  fontWeight: 600,
                  fontSize: '0.8125rem',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  '&:hover': { bgcolor: 'var(--color-gold-dark)' },
                }}
              >
                Finalizar Compra
              </Button>
              <Button
                size="small"
                fullWidth
                onClick={clearCart}
                sx={{
                  mt: 1,
                  color: 'text.disabled',
                  textTransform: 'none',
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.75rem',
                  '&:hover': { color: 'error.main' },
                }}
              >
                Vaciar carrito
              </Button>
            </Box>
          )}
        </Box>
      </Drawer>

      <Snackbar
        open={checkoutSnackbar}
        autoHideDuration={3500}
        onClose={() => setCheckoutSnackbar(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          onClose={() => setCheckoutSnackbar(false)}
          severity="info"
          variant="filled"
          sx={{ borderRadius: 0.5, fontFamily: 'var(--font-sans)' }}
        >
          Checkout próximamente disponible
        </Alert>
      </Snackbar>
    </>
  );
};

export default CartDrawer;
