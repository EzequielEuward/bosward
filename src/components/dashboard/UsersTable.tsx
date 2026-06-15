import {
    Box,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Chip,
    Typography,
    Paper,
    Skeleton,
    Alert,
    Avatar,
    useMediaQuery,
    useTheme,
} from '@mui/material'
import { useUsers } from '@/hooks/useUsers'
import { useAuth } from '@/contexts/AuthContext'

export default function UsersTable() {
    const { isAdmin } = useAuth()
    const { data: users, isLoading, isError } = useUsers()
    const theme = useTheme()
    const isMobile = useMediaQuery(theme.breakpoints.down('sm'))

    if (!isAdmin) {
        return <Alert severity="warning">No tenés permisos para ver esta sección.</Alert>
    }

    if (isLoading) {
        return (
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                {Array.from({ length: 5 }).map((_, i) => (
                    <Skeleton key={i} height={52} sx={{ borderRadius: 1 }} />
                ))}
            </Box>
        )
    }

    if (isError) {
        return <Alert severity="error">Error al cargar los usuarios.</Alert>
    }

    if (!users || users.length === 0) {
        return (
            <Box sx={{ py: 8, textAlign: 'center' }}>
                <Typography color="text.secondary">No hay usuarios registrados.</Typography>
            </Box>
        )
    }

    return (
        <TableContainer component={Paper} elevation={0} sx={{ border: 1, borderColor: 'divider', borderRadius: 3 }}>
            <Table size={isMobile ? 'small' : 'medium'}>
                <TableHead>
                    <TableRow sx={{ '& th': { fontWeight: 600, bgcolor: 'action.hover' } }}>
                        <TableCell>Usuario</TableCell>
                        {!isMobile && <TableCell>Email</TableCell>}
                        <TableCell align="center">Rol</TableCell>
                        {!isMobile && <TableCell>ID</TableCell>}
                    </TableRow>
                </TableHead>
                <TableBody>
                    {users.map((user) => (
                        <TableRow key={user.id} hover sx={{ '&:last-child td': { border: 0 } }}>
                            <TableCell>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                    <Avatar sx={{ width: 32, height: 32, fontSize: 13, bgcolor: 'primary.main' }}>
                                        {user.name?.[0]?.toUpperCase()}
                                    </Avatar>
                                    <Box>
                                        <Typography variant="body2" fontWeight={500}>
                                            {user.name}
                                        </Typography>
                                        {isMobile && (
                                            <Typography variant="caption" color="text.secondary">
                                                {user.email}
                                            </Typography>
                                        )}
                                    </Box>
                                </Box>
                            </TableCell>
                            {!isMobile && (
                                <TableCell>
                                    <Typography variant="body2" color="text.secondary">
                                        {user.email}
                                    </Typography>
                                </TableCell>
                            )}
                            <TableCell align="center">
                                <Chip
                                    label={user.role !== 'CLIENTE' ? 'Admin' : 'Usuario'}
                                    size="small"
                                    color={user.role !== 'CLIENTE' ? 'primary' : 'default'}
                                />
                            </TableCell>
                            {!isMobile && (
                                <TableCell>
                                    <Typography variant="body2" fontFamily="monospace" color="text.secondary">
                                        {user.id.slice(0, 8)}
                                    </Typography>
                                </TableCell>
                            )}
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </TableContainer>
    )
}
