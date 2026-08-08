import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Paper,
  TextField,
  Button,
  Grid,
  Stack,
  Avatar,
  Chip,
  Alert,
  Snackbar,
  Divider,
  CircularProgress,
} from '@mui/material';
import { User as UserIcon, Save, ShieldCheck, Mail, Phone, MapPin, Building, Lock } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { apiClient } from '@/lib/axios';

export function PerfilPage() {
  const { user, refreshUser } = useAuth();

  const [name, setName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [address, setAddress] = useState<string>('');
  const [city, setCity] = useState<string>('');
  const [postalCode, setPostalCode] = useState<string>('');

  const [saving, setSaving] = useState<boolean>(false);
  const [toastMsg, setToastMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  useEffect(() => {
    if (user) {
      setName(user.name || '');
      setPhone(user.phone || '');
      setAddress(user.address || '');
      setCity(user.city || '');
      setPostalCode(user.postalCode || '');
    }
  }, [user]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setSaving(true);
    try {
      await apiClient.patch(`/users/${user.id}`, {
        name,
        phone,
        address,
        city,
        postalCode,
      });

      if (refreshUser) await refreshUser();

      setToastMsg({
        type: 'success',
        text: '¡Perfil y datos de envío actualizados correctamente!',
      });
    } catch (error: any) {
      console.error('Error al actualizar perfil:', error);
      setToastMsg({
        type: 'error',
        text: 'Ocurrió un error al guardar los datos del perfil.',
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <Box sx={{ py: 4, px: { xs: 2, md: 4 }, bgcolor: '#f4f4f5', minHeight: '100vh' }}>
      <Container maxWidth="lg" disableGutters>
        {/* Header */}
        <Box sx={{ mb: 4 }}>
          <Stack direction="row" alignItems="center" spacing={1.5} sx={{ mb: 0.5 }}>
            <UserIcon size={24} style={{ color: '#000000' }} />
            <Typography variant="h4" fontWeight={800} sx={{ letterSpacing: '-0.02em', color: '#09090b', fontFamily: 'var(--font-sans)' }}>
              Mi Perfil de Usuario
            </Typography>
          </Stack>
          <Typography variant="body2" color="text.secondary">
            Administra tu información personal, datos de contacto y dirección predeterminada de despacho.
          </Typography>
        </Box>

        <Grid container spacing={4}>
          {/* Left Column: Account Card */}
          <Grid size={{ xs: 12, md: 4 }}>
            <Paper elevation={0} sx={{ p: 4, borderRadius: 0, border: '1px solid #e4e4e7', bgcolor: '#ffffff', textAlign: 'center' }}>
              <Avatar
                sx={{
                  width: 80,
                  height: 80,
                  fontSize: 32,
                  fontWeight: 800,
                  bgcolor: '#000000',
                  color: '#ffffff',
                  borderRadius: 0,
                  mx: 'auto',
                  mb: 2,
                  boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                }}
              >
                {user?.name?.[0]?.toUpperCase() ?? '?'}
              </Avatar>

              <Typography variant="h6" fontWeight={800} sx={{ color: '#09090b', lineHeight: 1.2 }}>
                {user?.name || 'Usuario'}
              </Typography>

              <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.5, mb: 2 }}>
                {user?.email}
              </Typography>

              <Chip
                icon={<ShieldCheck size={14} style={{ color: '#ffffff' }} />}
                label={user?.role?.toUpperCase() || 'CLIENTE'}
                size="small"
                sx={{ bgcolor: '#000000', color: '#ffffff', fontWeight: 800, fontSize: '10px', borderRadius: 0, px: 1 }}
              />

              <Divider sx={{ my: 3 }} />

              <Stack spacing={1.5} textAling="left">
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Mail size={15} style={{ color: '#71717a' }} />
                  <Typography variant="caption" color="text.secondary" noWrap>
                    {user?.email}
                  </Typography>
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Phone size={15} style={{ color: '#71717a' }} />
                  <Typography variant="caption" color="text.secondary">
                    {user?.phone || 'Sin teléfono registrado'}
                  </Typography>
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <MapPin size={15} style={{ color: '#71717a' }} />
                  <Typography variant="caption" color="text.secondary">
                    {user?.address ? `${user.address}, ${user.city || ''}` : 'Sin dirección guardada'}
                  </Typography>
                </Box>
              </Stack>
            </Paper>
          </Grid>

          {/* Right Column: Editable Profile Form */}
          <Grid size={{ xs: 12, md: 8 }}>
            <Paper elevation={0} sx={{ p: 4, borderRadius: 0, border: '1px solid #e4e4e7', bgcolor: '#ffffff' }}>
              <Typography variant="h6" fontWeight={700} sx={{ mb: 3, color: '#09090b' }}>
                Datos de Cuenta y Envío Predeterminado
              </Typography>

              <Box component="form" onSubmit={handleSave}>
                <Grid container spacing={3}>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField
                      label="Nombre Completo"
                      fullWidth
                      size="small"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      InputProps={{ sx: { borderRadius: 0 } }}
                    />
                  </Grid>

                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField
                      label="Correo Electrónico (Google / Firebase)"
                      fullWidth
                      size="small"
                      value={user?.email || ''}
                      disabled
                      helperText="El correo está vinculado a tu autenticación."
                      InputProps={{ sx: { borderRadius: 0 } }}
                    />
                  </Grid>

                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField
                      label="Teléfono de Contacto"
                      fullWidth
                      size="small"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+54 9 11 1234-5678"
                      InputProps={{ sx: { borderRadius: 0 } }}
                    />
                  </Grid>

                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField
                      label="Código Postal"
                      fullWidth
                      size="small"
                      value={postalCode}
                      onChange={(e) => setPostalCode(e.target.value)}
                      placeholder="C1000"
                      InputProps={{ sx: { borderRadius: 0 } }}
                    />
                  </Grid>

                  <Grid size={{ xs: 12, sm: 8 }}>
                    <TextField
                      label="Dirección de Calle y Número"
                      fullWidth
                      size="small"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Av. Santa Fe 1234, Piso 4 Dep B"
                      InputProps={{ sx: { borderRadius: 0 } }}
                    />
                  </Grid>

                  <Grid size={{ xs: 12, sm: 4 }}>
                    <TextField
                      label="Ciudad / Localidad"
                      fullWidth
                      size="small"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="Buenos Aires"
                      InputProps={{ sx: { borderRadius: 0 } }}
                    />
                  </Grid>
                </Grid>

                <Box sx={{ mt: 4, pt: 3, borderTop: '1px solid #e4e4e7', display: 'flex', justifyContent: 'flex-end' }}>
                  <Button
                    type="submit"
                    variant="contained"
                    size="small"
                    disabled={saving}
                    startIcon={saving ? <CircularProgress size={14} color="inherit" /> : <Save size={15} />}
                    sx={{
                      bgcolor: '#000000',
                      color: '#ffffff',
                      fontWeight: 700,
                      fontSize: '0.75rem',
                      px: 3,
                      py: 0.8,
                      borderRadius: 0,
                      boxShadow: 'none',
                      '&:hover': { bgcolor: '#27272a' },
                    }}
                  >
                    {saving ? 'Guardando...' : 'Guardar Cambios de Perfil'}
                  </Button>
                </Box>
              </Box>
            </Paper>
          </Grid>
        </Grid>

        {toastMsg && (
          <Snackbar
            open={Boolean(toastMsg)}
            autoHideDuration={4000}
            onClose={() => setToastMsg(null)}
            anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
          >
            <Alert onClose={() => setToastMsg(null)} severity={toastMsg.type} sx={{ width: '100%', borderRadius: 0 }}>
              {toastMsg.text}
            </Alert>
          </Snackbar>
        )}
      </Container>
    </Box>
  );
}

export default PerfilPage;
