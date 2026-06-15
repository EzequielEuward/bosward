import {
    Box,
    Avatar,
    Card,
    CardContent,
    Chip,
    Divider,
    Grid,
    Stack,
    Typography,
} from '@mui/material'
import {
    Mail as EmailIcon,
    User as PersonIcon,
    Shield as ShieldIcon,
} from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'

export default function ProfilePage() {
    const { user } = useAuth()

    if (!user) return null

    return (
        <Box>
            <Typography variant="h5" fontWeight={800} sx={{ mb: 3, letterSpacing: '-0.5px', color: '#111827' }}>Mi perfil</Typography>

            <Grid container spacing={3} maxWidth={700}>
                {/* Avatar card */}
                <Grid size={12}>
                    <Card elevation={0}>
                        <CardContent sx={{ p: 4, display: 'flex', alignItems: 'center', gap: 3 }}>
                            <Avatar
                                sx={{
                                    width: 80, height: 80, fontSize: 32, fontWeight: 700,
                                    bgcolor: '#111827',
                                    color: '#ffffff',
                                    flexShrink: 0,
                                }}
                            >
                                {user.name?.[0]?.toUpperCase()}
                            </Avatar>
                            <Box>
                                <Typography variant="h5" fontWeight={700} sx={{ color: '#111827' }}>{user.name}</Typography>
                                <Typography variant="body2" sx={{ color: '#6b7280', mb: 1.5 }}>{user.email}</Typography>
                                <Chip
                                    icon={<ShieldIcon size={14} />}
                                    label={user.role !== 'CLIENTE' ? 'Administrador' : 'Usuario'}
                                    color={user.role !== 'CLIENTE' ? 'primary' : 'default'}
                                    size="small"
                                    sx={{ fontWeight: 600, borderRadius: '6px' }}
                                />
                            </Box>
                        </CardContent>
                    </Card>
                </Grid>

                {/* Info card */}
                <Grid size={12}>
                    <Card elevation={0}>
                        <CardContent sx={{ p: 0 }}>
                            <Box sx={{ p: 3, borderBottom: '1px solid #e5e7eb' }}>
                                <Typography variant="subtitle1" fontWeight={600} sx={{ color: '#111827' }}>Información de cuenta</Typography>
                            </Box>
                            <Stack gap={0} sx={{ px: 3, pb: 1 }}>
                                <Stack direction="row" alignItems="center" gap={2} sx={{ py: 2.5 }}>
                                    <PersonIcon size={20} color="#9ca3af" />
                                    <Box>
                                        <Typography variant="caption" sx={{ color: '#6b7280' }}>Nombre completo</Typography>
                                        <Typography variant="body2" fontWeight={500} sx={{ color: '#111827' }}>{user.name}</Typography>
                                    </Box>
                                </Stack>
                                <Divider />
                                <Stack direction="row" alignItems="center" gap={2} sx={{ py: 2.5 }}>
                                    <EmailIcon size={20} color="#9ca3af" />
                                    <Box>
                                        <Typography variant="caption" sx={{ color: '#6b7280' }}>Email</Typography>
                                        <Typography variant="body2" fontWeight={500} sx={{ color: '#111827' }}>{user.email}</Typography>
                                    </Box>
                                </Stack>
                                <Divider />
                                <Stack direction="row" alignItems="center" gap={2} sx={{ py: 2.5 }}>
                                    <ShieldIcon size={20} color="#9ca3af" />
                                    <Box>
                                        <Typography variant="caption" sx={{ color: '#6b7280' }}>Rol</Typography>
                                        <Typography variant="body2" fontWeight={500} sx={{ textTransform: 'capitalize', color: '#111827' }}>{user.role}</Typography>
                                    </Box>
                                </Stack>
                            </Stack>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>
        </Box>
    )
}
