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
    Checkbox,
    FormControlLabel,
    Divider,
} from '@mui/material'
import {
    Visibility,
    VisibilityOff,
    Email as EmailIcon,
    Lock as LockIcon,
} from '@mui/icons-material'
import { Link } from '@tanstack/react-router'
import { useGoogleLogin, useLogin } from '@/hooks/useLogin'
import { authErrorMessage } from '@/lib/authErrors'

function GoogleIcon() {
    return (
        <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden>
            <path fill="#FFC107" d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z" />
            <path fill="#FF3D00" d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691z" />
            <path fill="#4CAF50" d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238C29.211 35.091 26.715 36 24 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z" />
            <path fill="#1976D2" d="M43.611 20.083H42V20H24v8h11.303c-.792 2.237-2.231 4.166-4.087 5.571.001-.001.002-.001.003-.002l6.19 5.238C36.971 39.205 44 34 44 24c0-1.341-.138-2.65-.389-3.917z" />
        </svg>
    )
}

export default function LoginForm() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [showPassword, setShowPassword] = useState(false)
    const [rememberMe, setRememberMe] = useState(false)
    const { mutate: login, isPending, error } = useLogin(rememberMe)
    const { mutate: googleLogin, isPending: isGooglePending, error: googleError } = useGoogleLogin()

    const errorMessage = authErrorMessage(error ?? googleError, 'Credenciales inválidas. Verificá tu email y contraseña.')

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        if (!email.trim() || !password.trim()) return
        login({ email, password })
    }

    return (
        <Box
            sx={{
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                bgcolor: 'background.default',
                px: 2,
            }}
        >
            <Paper
                elevation={0}
                sx={{
                    width: '100%',
                    maxWidth: 420,
                    p: { xs: 3, sm: 5 },
                    border: 1,
                    borderColor: 'divider',
                    borderRadius: 3,
                }}
            >
                {/* Brand */}
                <Box sx={{ textAlign: 'center', mb: 4 }}>
                    <Typography
                        variant="h4"
                        fontWeight={800}
                        letterSpacing={4}
                        sx={{ color: 'primary.main', fontFamily: 'var(--font-serif, serif)' }}
                    >
                        WARD
                    </Typography>
                    <Typography variant="body2" color="text.secondary" mt={0.5}>
                        Iniciá sesión para continuar
                    </Typography>
                </Box>

                {errorMessage && (
                    <Alert severity="error" sx={{ mb: 3 }}>
                        {errorMessage}
                    </Alert>
                )}

                <Box component="form" onSubmit={handleSubmit} noValidate sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
                    <TextField
                        label="Email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        fullWidth
                        autoComplete="email"
                        autoFocus
                        disabled={isPending}
                        slotProps={{
                            input: {
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <EmailIcon fontSize="small" color="action" />
                                    </InputAdornment>
                                ),
                            },
                        }}
                    />

                    <TextField
                        label="Contraseña"
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        fullWidth
                        autoComplete="current-password"
                        disabled={isPending}
                        slotProps={{
                            input: {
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
                            },
                        }}
                    />

                    <FormControlLabel
                        control={
                            <Checkbox
                                color="primary"
                                checked={rememberMe}
                                onChange={(e) => setRememberMe(e.target.checked)}
                                disabled={isPending}
                            />
                        }
                        label={
                            <Typography variant="body2" color="text.secondary">
                                Recordarme en este equipo
                            </Typography>
                        }
                        sx={{ mt: -1 }}
                    />

                    <Button
                        type="submit"
                        variant="contained"
                        fullWidth
                        size="large"
                        disabled={isPending || isGooglePending || !email || !password}
                        sx={{ mt: 1, py: 1.5, fontWeight: 600, borderRadius: 2 }}
                    >
                        {isPending ? <CircularProgress size={22} color="inherit" /> : 'Iniciar sesión'}
                    </Button>

                    <Divider sx={{ my: 0.5, color: 'text.secondary', fontSize: 13 }}>o</Divider>

                    <Button
                        type="button"
                        variant="outlined"
                        fullWidth
                        size="large"
                        onClick={() => googleLogin()}
                        disabled={isPending || isGooglePending}
                        startIcon={!isGooglePending ? <GoogleIcon /> : undefined}
                        sx={{ py: 1.5, fontWeight: 600, borderRadius: 2, color: 'text.primary', borderColor: 'divider' }}
                    >
                        {isGooglePending ? <CircularProgress size={22} color="inherit" /> : 'Continuar con Google'}
                    </Button>
                </Box>

                <Typography variant="body2" textAlign="center" mt={3} color="text.secondary">
                    ¿No tenés cuenta?{' '}
                    <Link
                        to="/register"
                        style={{ color: 'inherit', fontWeight: 600 }}
                    >
                        Registrate
                    </Link>
                </Typography>
            </Paper>
        </Box>
    )
}
