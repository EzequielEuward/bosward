import React, { useState } from 'react';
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
  Checkbox,
  FormControlLabel,
  Divider,
} from '@mui/material';
import {
  Visibility,
  VisibilityOff,
  Email as EmailIcon,
  Lock as LockIcon,
} from '@mui/icons-material';
import { Link } from '@tanstack/react-router';
import { useGoogleLogin, useLogin } from '@/hooks/useLogin';
import { authErrorMessage } from '@/lib/authErrors';
import { useSiteAssets } from '@/contexts/SiteAssetsContext';

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden>
      <path fill="#FFC107" d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z" />
      <path fill="#FF3D00" d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691z" />
      <path fill="#4CAF50" d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238C29.211 35.091 26.715 36 24 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z" />
      <path fill="#1976D2" d="M43.611 20.083H42V20H24v8h11.303c-.792 2.237-2.231 4.166-4.087 5.571.001-.001.002-.001.003-.002l6.19 5.238C36.971 39.205 44 34 44 24c0-1.341-.138-2.65-.389-3.917z" />
    </svg>
  );
}

export default function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const { mutate: login, isPending, error } = useLogin(rememberMe);
  const { mutate: googleLogin, isPending: isGooglePending, error: googleError } = useGoogleLogin();
  const { getAssetUrl } = useSiteAssets();

  const logoUrl = getAssetUrl('logo_main', '/ward-logo.png');

  const errorMessage = authErrorMessage(
    error ?? googleError,
    'Credenciales inválidas. Verificá tu email y contraseña.'
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) return;
    login({ email, password });
  };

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
        {/* Header Logo */}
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
            Iniciar Sesión
          </Typography>
          <Typography variant="body2" color="text.secondary" mt={0.5}>
            Ingresá a tu cuenta de BOSWARD
          </Typography>
        </Box>

        {errorMessage && (
          <Alert severity="error" sx={{ mb: 3, borderRadius: 0 }}>
            {errorMessage}
          </Alert>
        )}

        <Box
          component="form"
          onSubmit={handleSubmit}
          noValidate
          sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}
        >
          <TextField
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            fullWidth
            size="small"
            autoComplete="email"
            autoFocus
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
            autoComplete="current-password"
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

          <FormControlLabel
            control={
              <Checkbox
                color="primary"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                disabled={isPending}
                sx={{ '&.Mui-checked': { color: '#000000' } }}
              />
            }
            label={
              <Typography variant="body2" color="text.secondary">
                Recordarme en este equipo
              </Typography>
            }
            sx={{ mt: -0.5 }}
          />

          <Button
            type="submit"
            variant="contained"
            fullWidth
            size="large"
            disabled={isPending || isGooglePending || !email || !password}
            sx={{
              py: 1.25,
              fontWeight: 700,
              borderRadius: 0,
              bgcolor: '#000000',
              color: '#ffffff',
              boxShadow: 'none',
              '&:hover': { bgcolor: '#27272a' },
            }}
          >
            {isPending ? <CircularProgress size={22} color="inherit" /> : 'Iniciar Sesión'}
          </Button>

          <Divider sx={{ my: 0.5, color: 'text.secondary', fontSize: 12 }}>o continuar con</Divider>

          <Button
            type="button"
            variant="outlined"
            fullWidth
            size="large"
            onClick={() => googleLogin()}
            disabled={isPending || isGooglePending}
            startIcon={!isGooglePending ? <GoogleIcon /> : undefined}
            sx={{
              py: 1.25,
              fontWeight: 600,
              borderRadius: 0,
              color: '#09090b',
              borderColor: '#e4e4e7',
              '&:hover': { borderColor: '#000000', bgcolor: '#fafafa' },
            }}
          >
            {isGooglePending ? <CircularProgress size={22} color="inherit" /> : 'Continuar con Google'}
          </Button>
        </Box>

        <Typography variant="body2" textAlign="center" mt={3} color="text.secondary">
          ¿No tenés cuenta aún?{' '}
          <Link to="/register" style={{ color: '#000000', fontWeight: 700, textDecoration: 'underline' }}>
            Registrate gratis
          </Link>
        </Typography>
      </Paper>
    </Box>
  );
}
