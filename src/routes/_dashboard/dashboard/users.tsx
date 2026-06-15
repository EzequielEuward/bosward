import { useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import {
  Avatar, Box, Card, CardContent, Chip, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, Typography, Stack, Button,
  Dialog, DialogTitle, DialogContent, DialogActions, TextField, MenuItem,
  IconButton, Menu, CircularProgress, Alert
} from '@mui/material'
import { Plus, MoreVertical, Trash2 } from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'
import type { UserRole } from '@/types/auth'
import { useUsers, useCreateUser, useUpdateUserRole, useDeleteUser } from '@/hooks/useUsers'

export const Route = createFileRoute('/_dashboard/dashboard/users')({
  component: UsersPage,
})

function UsersPage() {
  const { isAdmin, isSuperAdmin } = useAuth()
  
  const { data: users, isLoading, isError } = useUsers()
  const createUser = useCreateUser()
  const updateUserRole = useUpdateUserRole()
  const deleteUser = useDeleteUser()
  
  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [newUser, setNewUser] = useState({ name: '', email: '', password: '', role: 'CLIENTE' as UserRole })

  // Action Menu State
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null)
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null)

  if (!isAdmin) {
    return (
      <Box sx={{ textAlign: 'center', py: 10 }}>
        <Typography variant="h6" color="error">Acceso denegado</Typography>
        <Typography variant="body2" color="text.secondary">Esta sección es solo para administradores.</Typography>
      </Box>
    )
  }

  if (isLoading) return <Box sx={{ display: 'flex', justifyContent: 'center', p: 5 }}><CircularProgress /></Box>
  if (isError) return <Alert severity="error">Error al cargar usuarios</Alert>

  const validUsers = users || []
  // Admin filter: Hide SUPERADMINs if the logged user is not a SUPERADMIN
  const displayedUsers = validUsers.filter((u) => isSuperAdmin ? true : u.role !== 'SUPERADMIN')

  const handleCreateUser = () => {
    if (!newUser.name || !newUser.email || !newUser.password) return
    
    createUser.mutate(newUser, {
      onSuccess: () => {
        setIsModalOpen(false)
        setNewUser({ name: '', email: '', password: '', role: 'CLIENTE' as UserRole })
      }
    })
  }

  const handleOpenMenu = (event: React.MouseEvent<HTMLButtonElement>, id: string) => {
    setAnchorEl(event.currentTarget)
    setSelectedUserId(id)
  }

  const handleCloseMenu = () => {
    setAnchorEl(null)
    setSelectedUserId(null)
  }

  const handleChangeRole = (newRole: string) => {
    if (selectedUserId) {
      updateUserRole.mutate({ id: selectedUserId, role: newRole })
    }
    handleCloseMenu()
  }

  const handleDelete = () => {
    if (selectedUserId && window.confirm('¿Eliminar usuario irreversiblemente?')) {
      deleteUser.mutate(selectedUserId)
    }
    handleCloseMenu()
  }

  return (
    <Box>
      <Box sx={{ mb: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box>
          <Typography variant="h5" fontWeight={700}>Usuarios</Typography>
          <Typography variant="body2" color="text.secondary">{displayedUsers.length} usuarios registrados</Typography>
        </Box>
        {isSuperAdmin && (
          <Button
            variant="contained"
            color="primary"
            startIcon={<Plus size={18} />}
            sx={{ textTransform: 'none', borderRadius: 2, px: 2, boxShadow: 'none' }}
            onClick={() => setIsModalOpen(true)}
          >
            Nuevo Usuario
          </Button>
        )}
      </Box>

      <Card elevation={0} sx={{ border: '1px solid #e5e7eb', borderRadius: 2 }}>
        <CardContent sx={{ p: 0, '&:last-child': { pb: 0 } }}>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow sx={{ bgcolor: '#f9fafb' }}>
                  <TableCell sx={{ fontWeight: 600, color: '#6b7280' }}>Usuario</TableCell>
                  <TableCell sx={{ display: { xs: 'none', sm: 'table-cell' }, fontWeight: 600, color: '#6b7280' }}>Email</TableCell>
                  <TableCell align="center" sx={{ fontWeight: 600, color: '#6b7280' }}>Rol</TableCell>
                  <TableCell sx={{ display: { xs: 'none', md: 'table-cell' }, fontWeight: 600, color: '#6b7280' }}>Desde</TableCell>
                  {isSuperAdmin && <TableCell align="right" sx={{ fontWeight: 600, color: '#6b7280' }}>Acciones</TableCell>}
                </TableRow>
              </TableHead>
              <TableBody>
                {displayedUsers.map((u) => (
                  <TableRow key={u.id} hover sx={{ '&:last-child td': { border: 0 } }}>
                    <TableCell>
                      <Stack direction="row" alignItems="center" gap={1.5}>
                        <Avatar sx={{ width: 34, height: 34, fontSize: 13, fontWeight: 700, bgcolor: u.role === 'SUPERADMIN' ? '#111827' : u.role === 'ADMINISTRADOR' ? 'primary.main' : 'grey.400', color: '#fff' }}>
                          {u.name?.[0]?.toUpperCase()}
                        </Avatar>
                        <Box>
                          <Typography variant="body2" fontWeight={600} fontSize={14} color="#111827">{u.name}</Typography>
                          <Typography variant="caption" color="text.secondary" sx={{ display: { xs: 'block', sm: 'none' } }}>{u.email}</Typography>
                        </Box>
                      </Stack>
                    </TableCell>
                    <TableCell sx={{ display: { xs: 'none', sm: 'table-cell' } }}>
                      <Typography variant="body2" color="text.secondary" fontSize={13}>{u.email}</Typography>
                    </TableCell>
                    <TableCell align="center">
                      <Chip
                        label={u.role === 'SUPERADMIN' ? 'Súper Admin' : u.role === 'ADMINISTRADOR' ? 'Admin' : 'Cliente'}
                        size="small"
                        sx={{
                          fontWeight: 600,
                          fontSize: 11,
                          bgcolor: u.role === 'SUPERADMIN' ? '#f3f4f6' : u.role === 'ADMINISTRADOR' ? '#eff6ff' : '#f8fafc',
                          color: u.role === 'SUPERADMIN' ? '#111827' : u.role === 'ADMINISTRADOR' ? '#1d4ed8' : '#64748b',
                          border: '1px solid',
                          borderColor: u.role === 'SUPERADMIN' ? '#d1d5db' : u.role === 'ADMINISTRADOR' ? '#bfdbfe' : '#e2e8f0'
                        }}
                      />
                    </TableCell>
                    <TableCell sx={{ display: { xs: 'none', md: 'table-cell' } }}>
                      <Typography variant="caption" color="text.secondary">
                        {u.createdAt ? new Date(u.createdAt).toLocaleDateString('es-AR') : '-'}
                      </Typography>
                    </TableCell>
                    {isSuperAdmin && (
                      <TableCell align="right">
                        <IconButton size="small" onClick={(e) => handleOpenMenu(e, u.id)}>
                          <MoreVertical size={16} />
                        </IconButton>
                      </TableCell>
                    )}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>

      <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleCloseMenu} elevation={3} sx={{ '& .MuiPaper-root': { borderRadius: 2, minWidth: 160 } }}>
        <MenuItem onClick={() => handleChangeRole('CLIENTE')} sx={{ fontSize: 13, py: 1.5 }}>Convertir a Cliente</MenuItem>
        <MenuItem onClick={() => handleChangeRole('ADMINISTRADOR')} sx={{ fontSize: 13, py: 1.5 }}>Convertir a Administrador</MenuItem>
        <MenuItem onClick={() => handleChangeRole('SUPERADMIN')} sx={{ fontSize: 13, py: 1.5 }}>Convertir a Súper Admin</MenuItem>
        <MenuItem onClick={handleDelete} sx={{ fontSize: 13, py: 1.5, color: '#dc2626', gap: 1 }}>
          <Trash2 size={14} /> Eliminar usuario
        </MenuItem>
      </Menu>

      <Dialog open={isModalOpen} onClose={() => setIsModalOpen(false)} maxWidth="sm" fullWidth PaperProps={{ sx: { borderRadius: 3 } }}>
        <DialogTitle sx={{ fontWeight: 700, fontSize: 18, pb: 1 }}>Cargar Nuevo Usuario</DialogTitle>
        <DialogContent>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            Ingresa los datos para registrar un usuario manualmente en la plataforma.
          </Typography>
          <Stack spacing={2.5}>
            <TextField
              label="Nombre completo"
              fullWidth size="small" InputProps={{ sx: { borderRadius: 1.5 } }}
              value={newUser.name} onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
            />
            <TextField
              label="Correo electrónico" type="email"
              fullWidth size="small" InputProps={{ sx: { borderRadius: 1.5 } }}
              value={newUser.email} onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
            />
            <TextField
              label="Contraseña temporal" type="password"
              fullWidth size="small" InputProps={{ sx: { borderRadius: 1.5 } }}
              value={newUser.password} onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
            />
            <TextField
              select label="Rol del usuario"
              fullWidth size="small" InputProps={{ sx: { borderRadius: 1.5 } }}
              value={newUser.role} onChange={(e) => setNewUser({ ...newUser, role: e.target.value as UserRole })}
            >
              <MenuItem value="CLIENTE">Cliente</MenuItem>
              <MenuItem value="ADMINISTRADOR">Administrador</MenuItem>
              <MenuItem value="SUPERADMIN">Súper Admin</MenuItem>
            </TextField>
          </Stack>
        </DialogContent>
        <DialogActions sx={{ p: 2.5, pt: 1 }}>
          <Button onClick={() => setIsModalOpen(false)} sx={{ color: 'text.secondary', textTransform: 'none', fontWeight: 600 }}>
            Cancelar
          </Button>
          <Button onClick={handleCreateUser} disabled={createUser.isPending} variant="contained" disableElevation sx={{ textTransform: 'none', borderRadius: 1.5, fontWeight: 600, px: 3 }}>
            {createUser.isPending ? 'Creando...' : 'Crear Usuario'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  )
}
