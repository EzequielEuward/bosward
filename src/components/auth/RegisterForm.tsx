import React, { useState } from 'react'
import {
  Box,
  Button,
  TextField,
  Typography,
  Paper,
  Alert,
  CircularProgress,
  InputAdornment,
  IconButton,
} from '@mui/material'
import {
  Visibility,
  VisibilityOff,
  Email as EmailIcon,
  Lock as LockIcon,
  Person as PersonIcon,
} from '@mui/icons-material'
import { Link } from '@tanstack/react-router'
import { useRegister } from '@/hooks/useRegister'
import { authErrorMessage } from '@/lib/authErrors'
import { useSiteAssets } from '@/contexts/SiteAssetsContext'

export default function RegisterForm() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const { mutate: register, isPending, error, isSuccess } = useRegister()
  const { getAssetUrl } = useSiteAssets()

  const logoUrl = getAssetUrl('logo_main', '/ward-logo.png')
  const errorMessage = authErrorMessage(error, 'Error al registrarse. Por favor intentá de nuevo.')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !email.trim() || !password.trim()) return
    register({ name, email, password })
  }

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        bgcolor: '#f4f4f5',
        p: { xs: 2, sm: 4 },
      }}
    >
      <Paper
        elevation={0}
        sx={{
          width: '100%',
          maxWidth: 420,
          p: { xs: 3, sm: 4 },
          bgcolor: '#ffffff',
          borderRadius: 0,
          border: '1px solid #e4e4e7',
          boxShadow: '0 4px 20px rgba(0,0,0,0.03)',
        }}
      >
        {/* Brand Header */}
        <Box sx={{ textAlign: 'center', mb: 3 }}>
          <Link to="/" style={{ textDecoration: 'none', display: 'inline-block' }}>
            <Box
              component="img"
              src={logoUrl}
              alt="BOSWARD Logo"
              sx={{ height: 42, objectFit: 'contain', mb: 1.5 }}
            />
          </Link>
          <Typography
            variant="h5"
            fontWeight={800}
            sx={{ color: '#09090b', letterSpacing: '-0.02em', fontFamily: 'var(--font-sans)' }}
          >
            Crear Cuenta
          </Typography>
          <Typography variant="body2" color="text.secondary" mt={0.5}>
            Registrate en BOSWARD para acceder a beneficios exclusivos
          </Typography>
        </Box>

        {errorMessage && (
          <Alert severity="error" sx={{ mb: 3, borderRadius: 0 }}>
            {errorMessage}
          </Alert>
        )}

        {isSuccess && (
          <Alert severity="success" sx={{ mb: 3, borderRadius: 0 }}>
            ¡Cuenta creada! Redirigiendo al inicio de sesión...
          </Alert>
        )}

        <Box
          component="form"
          onSubmit={handleSubmit}
          noValidate
          sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}
        >
          <TextField
            label="Nombre completo"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            fullWidth
            size="small"
            autoComplete="name"
            autoFocus
            disabled={isPending}
            InputProps={{
              sx: { borderRadius: 0 },
              startAdornment: (
                <InputAdornment position="start">
                  <PersonIcon fontSize="small" color="action" />
                </InputAdornment>
              ),
            }}
          />

          <TextField
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            fullWidth
            size="small"
            autoComplete="email"
            disabled={isPending}
            InputProps={{
              sx: { borderRadius: 0 },
              startAdornment: (
                <InputAdornment position="start">
                  <EmailIcon fontSize="small" color="action" />
                </InputAdornment>
              ),
            }}
          />

          <TextField
            label="Contraseña"
            type={showPassword ? 'text' : 'password'}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            fullWidth
            size="small"
            autoComplete="new-password"
            disabled={isPending}
            InputProps={{
              sx: { borderRadius: 0 },
              startAdornment: (
                <InputAdornment position="start">
                  <LockIcon fontSize="small" color="action" />
                </InputAdornment>
              ),
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    onClick={() => setShowPassword((v) => !v)}
                    edge="end"
                    size="small"
                    disabled={isPending}
                  >
                    {showPassword ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />

          <Button
            type="submit"
            variant="contained"
            fullWidth
            size="large"
            disabled={isPending || !name || !email || !password}
            sx={{
              mt: 1,
              py: 1.25,
              fontWeight: 700,
              borderRadius: 0,
              bgcolor: '#000000',
              color: '#ffffff',
              boxShadow: 'none',
              '&:hover': { bgcolor: '#27272a' },
            }}
          >
            {isPending ? <CircularProgress size={22} color="inherit" /> : 'Crear Cuenta'}
          </Button>
        </Box>

        <Typography variant="body2" textAlign="center" mt={3} color="text.secondary">
          ¿Ya tenés cuenta?{' '}
          <Link to="/login" style={{ color: '#000000', fontWeight: 700, textDecoration: 'underline' }}>
            Iniciá sesión
          </Link>
        </Typography>
      </Paper>
    </Box>
  )
}
