import React, { useEffect, useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Button,
  CircularProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Stack,
  Divider,
} from '@mui/material';
import { Package, ShoppingBag, Eye, Calendar, CreditCard, Truck, AlertCircle } from 'lucide-react';
import { apiClient } from '@/lib/axios';

export interface OrderItem {
  id: string;
  perfumeId: string;
  name: string;
  quantity: number;
  unitPrice: number;
  imageUrl?: string;
}

export interface Order {
  id: string;
  createdAt: string;
  total: number;
  status: 'PENDIENTE' | 'PROCESANDO' | 'ENVIADO' | 'ENTREGADO' | 'CANCELADO';
  paymentMethod?: string;
  shippingAddress?: string;
  city?: string;
  items: OrderItem[];
}

export function UserOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const response = await apiClient.get<Order[]>('/orders/my-orders');
      setOrders(response.data || []);
    } catch (error) {
      console.error('Error fetching user orders:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const getStatusChip = (status: Order['status']) => {
    switch (status) {
      case 'ENTREGADO':
        return <Chip label="ENTREGADO" size="small" sx={{ bgcolor: '#10b981', color: '#ffffff', fontWeight: 800, fontSize: '10px', borderRadius: 0 }} />;
      case 'ENVIADO':
        return <Chip label="ENVIADO" size="small" sx={{ bgcolor: '#3b82f6', color: '#ffffff', fontWeight: 800, fontSize: '10px', borderRadius: 0 }} />;
      case 'PROCESANDO':
        return <Chip label="PROCESANDO" size="small" sx={{ bgcolor: '#f59e0b', color: '#ffffff', fontWeight: 800, fontSize: '10px', borderRadius: 0 }} />;
      case 'CANCELADO':
        return <Chip label="CANCELADO" size="small" sx={{ bgcolor: '#ef4444', color: '#ffffff', fontWeight: 800, fontSize: '10px', borderRadius: 0 }} />;
      default:
        return <Chip label="PENDIENTE" size="small" sx={{ bgcolor: '#71717a', color: '#ffffff', fontWeight: 800, fontSize: '10px', borderRadius: 0 }} />;
    }
  };

  return (
    <Box sx={{ py: 4, px: { xs: 2, md: 4 }, bgcolor: '#f4f4f5', minHeight: '100vh' }}>
      <Container maxWidth="xl" disableGutters>
        {/* Header */}
        <Box sx={{ mb: 4 }}>
          <Stack direction="row" alignItems="center" spacing={1.5} sx={{ mb: 0.5 }}>
            <Package size={24} style={{ color: '#000000' }} />
            <Typography variant="h4" fontWeight={800} sx={{ letterSpacing: '-0.02em', color: '#09090b', fontFamily: 'var(--font-sans)' }}>
              Mis Órdenes & Pedidos
            </Typography>
          </Stack>
          <Typography variant="body2" color="text.secondary">
            Historial de compras realizadas, estados de envío y facturación detallada.
          </Typography>
        </Box>

        {loading ? (
          <Box sx={{ py: 10, textAlign: 'center' }}>
            <CircularProgress size={36} sx={{ color: '#000000', mb: 2 }} />
            <Typography variant="body2" color="text.secondary">
              Cargando tu historial de compras...
            </Typography>
          </Box>
        ) : orders.length === 0 ? (
          <Paper elevation={0} sx={{ p: 6, textAlign: 'center', borderRadius: 0, border: '1px solid #e4e4e7', bgcolor: '#ffffff' }}>
            <ShoppingBag size={48} style={{ color: '#a1a1aa', marginBottom: 16 }} />
            <Typography variant="h6" fontWeight={700} sx={{ color: '#09090b', mb: 1 }}>
              Aún no tenés compras registradas
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              Explorá nuestro catálogo de fragancias originales y réplicas VIP.
            </Typography>
            <Button
              variant="contained"
              size="small"
              href="/catalogo"
              sx={{ bgcolor: '#000000', color: '#ffffff', fontWeight: 700, borderRadius: 0, px: 3, py: 0.8 }}
            >
              Explorar Catálogo
            </Button>
          </Paper>
        ) : (
          <TableContainer component={Paper} elevation={0} sx={{ borderRadius: 0, border: '1px solid #e4e4e7', bgcolor: '#ffffff' }}>
            <Table size="small">
              <TableHead>
                <TableRow sx={{ bgcolor: '#18181b' }}>
                  <TableCell sx={{ color: '#ffffff', fontWeight: 700, fontSize: '0.75rem', textTransform: 'uppercase' }}>
                    ID de Orden
                  </TableCell>
                  <TableCell sx={{ color: '#ffffff', fontWeight: 700, fontSize: '0.75rem', textTransform: 'uppercase' }}>
                    Fecha
                  </TableCell>
                  <TableCell sx={{ color: '#ffffff', fontWeight: 700, fontSize: '0.75rem', textTransform: 'uppercase' }}>
                    Productos
                  </TableCell>
                  <TableCell sx={{ color: '#ffffff', fontWeight: 700, fontSize: '0.75rem', textTransform: 'uppercase' }}>
                    Total
                  </TableCell>
                  <TableCell align="center" sx={{ color: '#ffffff', fontWeight: 700, fontSize: '0.75rem', textTransform: 'uppercase' }}>
                    Estado
                  </TableCell>
                  <TableCell align="right" sx={{ color: '#ffffff', fontWeight: 700, fontSize: '0.75rem', textTransform: 'uppercase' }}>
                    Acción
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {orders.map((order) => (
                  <TableRow key={order.id} hover sx={{ '&:hover': { bgcolor: '#f4f4f5' } }}>
                    <TableCell>
                      <Typography variant="caption" sx={{ fontFamily: 'monospace', fontWeight: 700, color: '#09090b' }}>
                        #{order.id.slice(0, 8)}
                      </Typography>
                    </TableCell>

                    <TableCell>
                      <Typography variant="body2" sx={{ fontSize: '0.8125rem', color: '#52525b' }}>
                        {new Date(order.createdAt).toLocaleDateString('es-AR', {
                          day: '2-digit',
                          month: 'short',
                          year: 'numeric',
                        })}
                      </Typography>
                    </TableCell>

                    <TableCell>
                      <Typography variant="body2" fontWeight={600} sx={{ color: '#09090b', fontSize: '0.8125rem' }}>
                        {order.items?.length || 1} producto(s)
                      </Typography>
                    </TableCell>

                    <TableCell>
                      <Typography variant="body2" fontWeight={800} sx={{ color: '#09090b', fontSize: '0.875rem' }}>
                        ${Number(order.total).toLocaleString('es-AR')}
                      </Typography>
                    </TableCell>

                    <TableCell align="center">
                      {getStatusChip(order.status)}
                    </TableCell>

                    <TableCell align="right">
                      <Button
                        size="small"
                        variant="outlined"
                        onClick={() => setSelectedOrder(order)}
                        startIcon={<Eye size={14} />}
                        sx={{
                          borderRadius: 0,
                          borderColor: '#000000',
                          color: '#000000',
                          fontWeight: 700,
                          fontSize: '0.75rem',
                          py: 0.4,
                          px: 1.5,
                          '&:hover': { bgcolor: '#000000', color: '#ffffff' },
                        }}
                      >
                        Ver Detalle
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}

        {/* Order Details Invoice Modal */}
        <Dialog
          open={Boolean(selectedOrder)}
          onClose={() => setSelectedOrder(null)}
          maxWidth="sm"
          fullWidth
          PaperProps={{ sx: { borderRadius: 0 } }}
        >
          {selectedOrder && (
            <>
              <DialogTitle sx={{ fontWeight: 800, borderBottom: '1px solid #e4e4e7', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Box>
                  <Typography variant="h6" fontWeight={800} sx={{ color: '#09090b', lineHeight: 1.2 }}>
                    Detalle de Orden #{selectedOrder.id.slice(0, 8)}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Realizada el {new Date(selectedOrder.createdAt).toLocaleString('es-AR')}
                  </Typography>
                </Box>
                {getStatusChip(selectedOrder.status)}
              </DialogTitle>

              <DialogContent dividers sx={{ p: 3 }}>
                <Typography variant="subtitle2" fontWeight={700} sx={{ mb: 1.5, color: '#09090b' }}>
                  Ítems Comprados
                </Typography>

                <Stack spacing={1.5} sx={{ mb: 3 }}>
                  {selectedOrder.items?.map((item, idx) => (
                    <Box key={idx} sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', p: 1.5, bgcolor: '#f4f4f5' }}>
                      <Box>
                        <Typography variant="body2" fontWeight={700} sx={{ color: '#09090b' }}>
                          {item.name || 'Perfume Exclusivo'}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          Cantidad: {item.quantity} x ${Number(item.unitPrice).toLocaleString('es-AR')}
                        </Typography>
                      </Box>
                      <Typography variant="subtitle2" fontWeight={800} sx={{ color: '#09090b' }}>
                        ${(item.quantity * item.unitPrice).toLocaleString('es-AR')}
                      </Typography>
                    </Box>
                  ))}
                </Stack>

                <Divider sx={{ my: 2 }} />

                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Typography variant="subtitle1" fontWeight={800} sx={{ color: '#09090b' }}>
                    Total Abonado:
                  </Typography>
                  <Typography variant="h5" fontWeight={800} sx={{ color: '#09090b' }}>
                    ${Number(selectedOrder.total).toLocaleString('es-AR')}
                  </Typography>
                </Box>
              </DialogContent>

              <DialogActions sx={{ p: 2, bgcolor: '#fafafa' }}>
                <Button onClick={() => setSelectedOrder(null)} sx={{ borderRadius: 0, color: '#000000', fontWeight: 700 }}>
                  Cerrar
                </Button>
              </DialogActions>
            </>
          )}
        </Dialog>
      </Container>
    </Box>
  );
}

export default UserOrdersPage;
