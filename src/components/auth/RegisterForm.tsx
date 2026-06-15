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

export default function RegisterForm() {
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [showPassword, setShowPassword] = useState(false)
    const { mutate: register, isPending, error, isSuccess } = useRegister()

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
                        Creá tu cuenta
                    </Typography>
                </Box>

                {errorMessage && (
                    <Alert severity="error" sx={{ mb: 3 }}>
                        {errorMessage}
                    </Alert>
                )}

                {isSuccess && (
                    <Alert severity="success" sx={{ mb: 3 }}>
                        ¡Cuenta creada! Redirigiendo al inicio de sesión...
                    </Alert>
                )}

                <Box
                    component="form"
                    onSubmit={handleSubmit}
                    noValidate
                    sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}
                >
                    <TextField
                        label="Nombre completo"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        fullWidth
                        autoComplete="name"
                        autoFocus
                        disabled={isPending}
                        slotProps={{
                            input: {
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <PersonIcon fontSize="small" color="action" />
                                    </InputAdornment>
                                ),
                            },
                        }}
                    />

                    <TextField
                        label="Email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        fullWidth
                        autoComplete="email"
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
                        autoComplete="new-password"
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

                    <Button
                        type="submit"
                        variant="contained"
                        fullWidth
                        size="large"
                        disabled={isPending || !name || !email || !password}
                        sx={{ mt: 1, py: 1.5, fontWeight: 600, borderRadius: 2 }}
                    >
                        {isPending ? <CircularProgress size={22} color="inherit" /> : 'Crear cuenta'}
                    </Button>
                </Box>

                <Typography variant="body2" textAlign="center" mt={3} color="text.secondary">
                    ¿Ya tenés cuenta?{' '}
                    <Link to="/login" style={{ color: 'inherit', fontWeight: 600 }}>
                        Iniciá sesión
                    </Link>
                </Typography>
            </Paper>
        </Box>
    )
}
