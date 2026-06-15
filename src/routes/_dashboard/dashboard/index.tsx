import {
  Box,
  Card,
  CardContent,
  Grid,
  Typography,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Avatar,
  Stack,
} from '@mui/material'
import { TrendingUp, ShoppingBag, Package, AlertTriangle } from 'lucide-react'
import { createFileRoute } from '@tanstack/react-router'
import { useAuth } from '@/contexts/AuthContext'
import { useOrders } from '@/hooks/useOrders'
import { usePerfumes } from '@/hooks/usePerfumes'
import type { OrderStatus } from '@/types/order'

export const Route = createFileRoute('/_dashboard/dashboard/')({
  component: DashboardOverview,
})

const STATUS_CONFIG: Record<OrderStatus, { label: string; dotColor: string }> = {
  PENDING: { label: 'Pendiente', dotColor: '#f59e0b' },
  PAID: { label: 'Pagado', dotColor: '#3b82f6' },
  SHIPPED: { label: 'Enviado', dotColor: '#10b981' },
  CANCELLED: { label: 'Cancelado', dotColor: '#ef4444' },
}

interface StatCardProps {
  label: string
  value: string | number
  icon: React.ReactNode
  iconColor: string
  subtitle?: string
}

function StatCard({ label, value, icon, iconColor, subtitle }: StatCardProps) {
  return (
    <Card elevation={0}>
      <CardContent sx={{ p: 3, pb: '24px !important' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1.5 }}>
          <Typography variant="body2" color="text.secondary" fontWeight={500}>{label}</Typography>
          <Box sx={{ color: iconColor, display: 'flex' }}>{icon}</Box>
        </Box>
        <Typography variant="h4" fontWeight={700} sx={{ mb: 1, letterSpacing: '-0.02em', color: '#111827' }}>{value}</Typography>
        {subtitle && <Typography variant="caption" sx={{ color: '#6b7280' }}>{subtitle}</Typography>}
      </CardContent>
    </Card>
  )
}

function DashboardOverview() {
  const { user } = useAuth()
  const { data: orders } = useOrders()
  const { data: perfumes } = usePerfumes()

  const allOrders = orders ?? []
  const allPerfumes = perfumes ?? []

  const totalRevenue = allOrders.filter((o) => o.status !== 'CANCELLED').reduce((sum, o) => sum + Number(o.totalAmount), 0)
  const pendingOrders = allOrders.filter((o) => o.status === 'PENDING').length
  const activeProducts = allPerfumes.filter((p) => p.stock > 0).length
  const outOfStock = allPerfumes.filter((p) => p.stock === 0).length
  const lowStockProducts = allPerfumes.filter((p) => p.stock > 0 && p.stock < 10).length

  const recentOrders = [...allOrders]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5)

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h5" fontWeight={700} sx={{ mb: 0.5, color: '#111827' }}>
          Bienvenido, {user?.name?.split(' ')[0]} 👋
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Resumen general — {new Date().toLocaleDateString('es-AR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </Typography>
      </Box>

      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid size={{ xs: 12, sm: 6, xl: 3 }}>
          <StatCard label="Revenue total" value={`$${totalRevenue.toLocaleString()}`} icon={<TrendingUp size={20} />} iconColor="#10b981" subtitle="Órdenes no canceladas" />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, xl: 3 }}>
          <StatCard label="Órdenes totales" value={allOrders.length} icon={<ShoppingBag size={20} />} iconColor="#3b82f6" subtitle={`${pendingOrders} pendientes`} />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, xl: 3 }}>
          <StatCard label="Productos activos" value={activeProducts} icon={<Package size={20} />} iconColor="#6366f1" subtitle={`${outOfStock} sin stock`} />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, xl: 3 }}>
          <StatCard label="Stock bajo" value={lowStockProducts} icon={<AlertTriangle size={20} />} iconColor="#f59e0b" subtitle="Requieren atención" />
        </Grid>
      </Grid>

      <Card elevation={0}>
        <CardContent sx={{ p: 0, '&:last-child': { pb: 0 } }}>
          <Box sx={{ p: 3, borderBottom: '1px solid', borderColor: 'divider' }}>
            <Typography variant="subtitle1" fontWeight={600} sx={{ color: '#111827' }}>Órdenes recientes</Typography>
          </Box>
          <TableContainer>
            <Table sx={{ minWidth: 600 }}>
              <TableHead>
                <TableRow>
                  <TableCell sx={{ pl: 3 }}>Cliente</TableCell>
                  <TableCell>Nº Orden</TableCell>
                  <TableCell align="right">Total</TableCell>
                  <TableCell align="center" sx={{ pr: 3 }}>Estado</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {recentOrders.map((order) => {
                  const s = STATUS_CONFIG[order.status]
                  const userName = order.user?.name ?? 'Cliente'
                  return (
                    <TableRow key={order.id} hover sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                      <TableCell sx={{ pl: 3 }}>
                        <Stack direction="row" alignItems="center" gap={1.5}>
                          <Avatar sx={{ width: 32, height: 32, fontSize: 13, bgcolor: '#f3f4f6', color: '#111827', border: '1px solid #e5e7eb' }}>
                            {userName[0]?.toUpperCase()}
                          </Avatar>
                          <Box>
                            <Typography variant="body2" fontWeight={500} sx={{ color: '#111827' }}>{userName}</Typography>
                            <Typography variant="caption" color="text.secondary">{order.user?.email ?? ''}</Typography>
                          </Box>
                        </Stack>
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2" fontFamily="monospace" color="text.secondary">
                          #{order.id.split('-')[0] ?? order.id}
                        </Typography>
                      </TableCell>
                      <TableCell align="right">
                        <Typography variant="body2" fontWeight={600} sx={{ color: '#111827' }}>${Number(order.totalAmount).toLocaleString()}</Typography>
                      </TableCell>
                      <TableCell align="center" sx={{ pr: 3 }}>
                        <Chip label={s.label} size="small" sx={{ bgcolor: `${s.dotColor}15`, color: s.dotColor, fontWeight: 600, borderRadius: '6px', border: `1px solid ${s.dotColor}30` }} />
                      </TableCell>
                    </TableRow>
                  )
                })}
                {recentOrders.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={4} align="center" sx={{ py: 6 }}>
                      <Typography color="text.secondary">Todavía no hay órdenes.</Typography>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>
    </Box>
  )
}
