import { useState } from 'react'
import {
    Box,
    Drawer,
    List,
    ListItem,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    Divider,
    Typography,
    Avatar,
    IconButton,
    useMediaQuery,
    useTheme,
} from '@mui/material'
import {
    LayoutDashboard as DashboardIcon,
    Package as ProductsIcon,
    Boxes as StockIcon,
    ShoppingBag as OrdersIcon,
    Users as UsersIcon,
    Store as StoreIcon,
    LogOut as LogoutIcon,
    UserCircle as ProfileIcon,
    Menu as MenuIcon,
    X as CloseIcon,
} from 'lucide-react'
import { Link, useRouterState } from '@tanstack/react-router'
import { useAuth } from '@/contexts/AuthContext'

export const DRAWER_WIDTH = 260

interface NavItem {
    label: string
    to: string
    icon: React.ReactNode
    adminOnly?: boolean
}

const NAV_ITEMS: NavItem[] = [
    { label: 'Dashboard', to: '/dashboard', icon: <DashboardIcon size={20} strokeWidth={2} /> },
    { label: 'Productos', to: '/dashboard/productos', icon: <ProductsIcon size={20} strokeWidth={2} /> },
    { label: 'Stock', to: '/dashboard/stock', icon: <StockIcon size={20} strokeWidth={2} /> },
    { label: 'Órdenes', to: '/dashboard/orders', icon: <OrdersIcon size={20} strokeWidth={2} /> },
    { label: 'Usuarios', to: '/dashboard/users', icon: <UsersIcon size={20} strokeWidth={2} />, adminOnly: true },
]

const BOTTOM_ITEMS: NavItem[] = [
    { label: 'Ver tienda', to: '/', icon: <StoreIcon size={20} strokeWidth={2} /> },
    { label: 'Mi perfil', to: '/dashboard/perfil', icon: <ProfileIcon size={20} strokeWidth={2} /> },
]

export default function Sidebar() {
    const [open, setOpen] = useState(false)
    const { user, logout, isAdmin } = useAuth()
    const routerState = useRouterState()
    const currentPath = routerState.location.pathname
    const theme = useTheme()
    const isMobile = useMediaQuery(theme.breakpoints.down('md'))

    const visibleItems = NAV_ITEMS.filter((item) => !item.adminOnly || isAdmin)

    const isActive = (to: string) =>
        to === '/dashboard' ? currentPath === '/dashboard' : currentPath.startsWith(to)

    const drawerContent = (
        <Box
            sx={{
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                bgcolor: '#ffffff',
                color: '#111827',
            }}
        >
            {/* Header — Logo */}
            <Box sx={{ px: 3, pt: 3, pb: 2, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box>
                    <Typography variant="h5" fontWeight={700} sx={{ color: '#111827', letterSpacing: '-0.02em' }}>
                        WARD.
                    </Typography>
                </Box>
                {isMobile && (
                    <IconButton size="small" onClick={() => setOpen(false)} sx={{ color: '#6b7280' }}>
                        <CloseIcon size={20} />
                    </IconButton>
                )}
            </Box>

            <Box sx={{ px: 3, pb: 2 }}>
                <Typography variant="caption" sx={{ color: '#9ca3af', letterSpacing: '0.05em', fontSize: 10, textTransform: 'uppercase', fontWeight: 600 }}>
                    Administración
                </Typography>
            </Box>

            <Divider sx={{ borderColor: '#f3f4f6' }} />

            {/* Main nav */}
            <List sx={{ px: 2, py: 2, flexGrow: 1 }}>
                {visibleItems.map((item) => {
                    const active = isActive(item.to)
                    return (
                        <ListItem key={item.to} disablePadding sx={{ mb: 0.5 }}>
                            <ListItemButton
                                component={Link}
                                to={item.to}
                                onClick={() => (isMobile ? setOpen(false) : undefined)}
                                sx={{
                                    borderRadius: '8px',
                                    color: active ? '#111827' : '#6b7280',
                                    bgcolor: active ? '#f3f4f6' : 'transparent',
                                    '&:hover': {
                                        bgcolor: active ? '#f3f4f6' : '#f9fafb',
                                        color: '#111827',
                                    },
                                    py: 1,
                                    px: 1.5,
                                }}
                            >
                                <ListItemIcon
                                    sx={{
                                        minWidth: 32,
                                        color: active ? '#111827' : '#9ca3af',
                                    }}
                                >
                                    {item.icon}
                                </ListItemIcon>
                                <ListItemText
                                    primary={item.label}
                                    slotProps={{ primary: { fontSize: 14, fontWeight: active ? 600 : 500 } }}
                                />
                            </ListItemButton>
                        </ListItem>
                    )
                })}
            </List>

            <Divider sx={{ borderColor: '#f3f4f6', mx: 2 }} />

            {/* Bottom nav */}
            <List sx={{ px: 2, py: 2 }}>
                {BOTTOM_ITEMS.map((item) => {
                    const active = isActive(item.to)
                    return (
                        <ListItem key={item.to} disablePadding sx={{ mb: 0.5 }}>
                            <ListItemButton
                                component={Link}
                                to={item.to}
                                onClick={() => (isMobile ? setOpen(false) : undefined)}
                                sx={{
                                    borderRadius: '8px',
                                    color: active ? '#111827' : '#6b7280',
                                    bgcolor: active ? '#f3f4f6' : 'transparent',
                                    '&:hover': { bgcolor: active ? '#f3f4f6' : '#f9fafb', color: '#111827' },
                                    py: 1,
                                    px: 1.5,
                                }}
                            >
                                <ListItemIcon sx={{ minWidth: 32, color: active ? '#111827' : '#9ca3af' }}>
                                    {item.icon}
                                </ListItemIcon>
                                <ListItemText primary={item.label} slotProps={{ primary: { fontSize: 14, fontWeight: active ? 600 : 500 } }} />
                            </ListItemButton>
                        </ListItem>
                    )
                })}
                <ListItem disablePadding>
                    <ListItemButton
                        onClick={logout}
                        sx={{
                            borderRadius: '8px',
                            color: '#ef4444',
                            '&:hover': { bgcolor: '#fef2f2', color: '#dc2626' },
                            py: 1,
                            px: 1.5,
                        }}
                    >
                        <ListItemIcon sx={{ minWidth: 32, color: '#ef4444' }}>
                            <LogoutIcon size={20} strokeWidth={2} />
                        </ListItemIcon>
                        <ListItemText primary="Cerrar sesión" slotProps={{ primary: { fontSize: 14, fontWeight: 500 } }} />
                    </ListItemButton>
                </ListItem>
            </List>

            <Divider sx={{ borderColor: '#f3f4f6' }} />

            {/* User footer */}
            <Box sx={{ px: 3, py: 2.5, display: 'flex', alignItems: 'center', gap: 1.5, bgcolor: '#f9fafb' }}>
                <Avatar sx={{ width: 36, height: 36, fontSize: 13, fontWeight: 600, bgcolor: '#111827', color: '#ffffff' }}>
                    {user?.name?.[0]?.toUpperCase() ?? '?'}
                </Avatar>
                <Box sx={{ minWidth: 0, flexGrow: 1 }}>
                    <Typography variant="body2" fontWeight={600} noWrap sx={{ color: '#111827', fontSize: 14 }}>
                        {user?.name}
                    </Typography>
                    <Typography variant="caption" sx={{ color: '#6b7280', fontSize: 12 }}>
                        {user?.email}
                    </Typography>
                </Box>
            </Box>
        </Box>
    )

    return (
        <>
            {isMobile && (
                <IconButton
                    onClick={() => setOpen(true)}
                    sx={{
                        position: 'fixed',
                        top: 12,
                        left: 12,
                        zIndex: 1300,
                        bgcolor: '#ffffff',
                        color: '#111827',
                        width: 44,
                        height: 44,
                        border: '1px solid #e5e7eb',
                        boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
                        '&:hover': { bgcolor: '#f9fafb' },
                    }}
                >
                    <MenuIcon size={20} />
                </IconButton>
            )}

            {isMobile ? (
                <Drawer
                    variant="temporary"
                    open={open}
                    onClose={() => setOpen(false)}
                    ModalProps={{ keepMounted: true }}
                    sx={{ '& .MuiDrawer-paper': { width: DRAWER_WIDTH, borderRight: 'none' } }}
                >
                    {drawerContent}
                </Drawer>
            ) : (
                <Drawer
                    variant="permanent"
                    sx={{
                        width: DRAWER_WIDTH,
                        flexShrink: 0,
                        '& .MuiDrawer-paper': {
                            width: DRAWER_WIDTH,
                            boxSizing: 'border-box',
                            borderRight: '1px solid #e5e7eb',
                            bgcolor: '#ffffff'
                        },
                    }}
                    open
                >
                    {drawerContent}
                </Drawer>
            )}
        </>
    )
}
