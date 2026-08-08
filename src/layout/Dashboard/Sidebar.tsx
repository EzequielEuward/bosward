import React, { useState, useCallback, useMemo } from 'react'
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
  Chip,
  Tooltip,
  Collapse,
} from '@mui/material'
import {
  LayoutDashboard as DashboardIcon,
  Package as ProductsIcon,
  Boxes as StockIcon,
  Layers as CategoryIcon,
  Award as AwardIcon,
  ShoppingBag as OrdersIcon,
  Users as UsersIcon,
  Image as ImageIcon,
  LogOut as LogoutIcon,
  UserCircle as ProfileIcon,
  Menu as MenuIcon,
  X as CloseIcon,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Sliders as ConfigIcon,
  Layout as HeaderIcon,
  Megaphone as AnnouncementIcon,
  SlidersHorizontal,
} from 'lucide-react'
import { Link, useRouterState } from '@tanstack/react-router'
import { useAuth } from '@/contexts/AuthContext'

export const DRAWER_WIDTH = 210
export const DRAWER_WIDTH_COLLAPSED = 68

interface NavItem {
  label: string
  to: string
  icon: React.ReactNode
  adminOnly?: boolean
  badge?: string
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Dashboard', to: '/dashboard', icon: <DashboardIcon size={17} strokeWidth={2} /> },
  { label: 'Productos', to: '/dashboard/productos', icon: <ProductsIcon size={17} strokeWidth={2} /> },
  { label: 'Categorías', to: '/dashboard/categories', icon: <CategoryIcon size={17} strokeWidth={2} />, adminOnly: true },
  { label: 'Marcas', to: '/dashboard/brands', icon: <AwardIcon size={17} strokeWidth={2} />, adminOnly: true },
  { label: 'Stock', to: '/dashboard/stock', icon: <StockIcon size={17} strokeWidth={2} /> },
  { label: 'Órdenes', to: '/dashboard/orders', icon: <OrdersIcon size={17} strokeWidth={2} /> },
  { label: 'Usuarios', to: '/dashboard/users', icon: <UsersIcon size={17} strokeWidth={2} />, adminOnly: true },
]

export default function Sidebar() {
  const [open, setOpen] = useState(false)
  const [isCollapsed, setIsCollapsed] = useState(() => {
    return typeof window !== 'undefined' ? localStorage.getItem('sidebar_collapsed') === 'true' : false
  })

  const { user, logout, isAdmin } = useAuth()
  const routerState = useRouterState()
  const currentPath = routerState.location.pathname
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('md'))

  const isHeaderActive = currentPath === '/dashboard/appearance'
  const isContentActive = currentPath.startsWith('/dashboard/content')
  const isAnnouncementActive = currentPath === '/dashboard/announcement'
  const isConfigParentActive = isHeaderActive || isContentActive || isAnnouncementActive

  const [isConfigOpen, setIsConfigOpen] = useState(() => isConfigParentActive)

  const toggleCollapse = useCallback(() => {
    setIsCollapsed((prev) => {
      const next = !prev
      if (typeof window !== 'undefined') {
        localStorage.setItem('sidebar_collapsed', String(next))
      }
      return next
    })
  }, [])

  const visibleTopItems = useMemo(
    () => NAV_ITEMS.filter((item) => !item.adminOnly || isAdmin),
    [isAdmin]
  )

  const isActive = useCallback(
    (to: string) => (to === '/dashboard' ? currentPath === '/dashboard' : currentPath.startsWith(to)),
    [currentPath]
  )

  const currentDrawerWidth = isMobile ? DRAWER_WIDTH : isCollapsed ? DRAWER_WIDTH_COLLAPSED : DRAWER_WIDTH

  const drawerContent = (
    <Box
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        bgcolor: '#000000',
        color: '#ffffff',
        overflowX: 'hidden',
      }}
    >
      {/* Header — BackOffice Text & Toggle */}
      <Box
        sx={{
          px: isCollapsed && !isMobile ? 1 : 2,
          pt: 2,
          pb: 1.5,
          display: 'flex',
          alignItems: 'center',
          justifyContent: isCollapsed && !isMobile ? 'center' : 'space-between',
          minHeight: 52,
        }}
      >
        {(!isCollapsed || isMobile) && (
          <Link to="/dashboard" style={{ textDecoration: 'none' }}>
            <Typography
              variant="subtitle1"
              fontWeight={800}
              sx={{
                color: '#ffffff',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                fontSize: '0.875rem',
                fontFamily: 'var(--font-sans)',
              }}
            >
              BackOffice
            </Typography>
          </Link>
        )}

        {isMobile ? (
          <IconButton size="small" onClick={() => setOpen(false)} sx={{ color: 'rgba(255,255,255,0.7)' }}>
            <CloseIcon size={18} />
          </IconButton>
        ) : (
          <IconButton
            size="small"
            onClick={toggleCollapse}
            sx={{
              color: 'rgba(255,255,255,0.7)',
              '&:hover': { color: '#ffffff', bgcolor: 'rgba(255,255,255,0.1)' },
            }}
            aria-label={isCollapsed ? 'Expandir menú' : 'Contraer menú'}
          >
            {isCollapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
          </IconButton>
        )}
      </Box>

      <Divider sx={{ borderColor: 'rgba(255, 255, 255, 0.1)' }} />

      {/* Main nav */}
      <List sx={{ px: 1, py: 1.5, flexGrow: 1 }}>
        {visibleTopItems.map((item) => {
          const active = isActive(item.to)
          return (
            <ListItem key={item.to} disablePadding sx={{ mb: 0.5 }}>
              <Tooltip title={isCollapsed && !isMobile ? item.label : ''} placement="right" disableHoverListener={!isCollapsed || isMobile}>
                <ListItemButton
                  component={Link}
                  to={item.to}
                  onClick={() => (isMobile ? setOpen(false) : undefined)}
                  sx={{
                    borderRadius: 0,
                    color: active ? '#ffffff' : 'rgba(255, 255, 255, 0.6)',
                    bgcolor: active ? '#18181b' : 'transparent',
                    borderLeft: active ? '2px solid #ffffff' : '2px solid transparent',
                    '&:hover': {
                      bgcolor: 'rgba(255, 255, 255, 0.08)',
                      color: '#ffffff',
                    },
                    py: 0.75,
                    px: isCollapsed && !isMobile ? 1 : 1.25,
                    justifyContent: isCollapsed && !isMobile ? 'center' : 'flex-start',
                  }}
                >
                  <ListItemIcon
                    sx={{
                      minWidth: isCollapsed && !isMobile ? 0 : 28,
                      justifyContent: 'center',
                      color: active ? '#ffffff' : 'rgba(255, 255, 255, 0.5)',
                    }}
                  >
                    {item.icon}
                  </ListItemIcon>
                  {(!isCollapsed || isMobile) && (
                    <ListItemText
                      primary={item.label}
                      slotProps={{
                        primary: { fontSize: '0.8125rem', fontWeight: active ? 700 : 500 },
                      }}
                    />
                  )}
                  {item.badge && (!isCollapsed || isMobile) && (
                    <Chip
                      label={item.badge}
                      size="small"
                      sx={{
                        height: 16,
                        fontSize: '8px',
                        fontWeight: 800,
                        bgcolor: '#ffffff',
                        color: '#000000',
                        borderRadius: 0,
                        ml: 0.5,
                      }}
                    />
                  )}
                </ListItemButton>
              </Tooltip>
            </ListItem>
          )
        })}
      </List>

      <Divider sx={{ borderColor: 'rgba(255, 255, 255, 0.1)', mx: 1 }} />

      {/* Bottom nav — Store Configuration Dropdown */}
      <List sx={{ px: 1, py: 1 }}>
        {isAdmin && (
          <>
            {/* Configuración de Tienda Parent */}
            <ListItem disablePadding sx={{ mb: 0.25 }}>
              <Tooltip title={isCollapsed && !isMobile ? 'Configuración de tienda' : ''} placement="right" disableHoverListener={!isCollapsed || isMobile}>
                <ListItemButton
                  onClick={() => {
                    if (isCollapsed && !isMobile) {
                      setIsCollapsed(false)
                      setIsConfigOpen(true)
                    } else {
                      setIsConfigOpen((prev) => !prev)
                    }
                  }}
                  sx={{
                    borderRadius: 0,
                    color: isConfigParentActive ? '#ffffff' : 'rgba(255, 255, 255, 0.65)',
                    bgcolor: isConfigParentActive ? 'rgba(255, 255, 255, 0.08)' : 'transparent',
                    '&:hover': { bgcolor: 'rgba(255, 255, 255, 0.08)', color: '#ffffff' },
                    py: 0.75,
                    px: isCollapsed && !isMobile ? 1 : 1.25,
                    justifyContent: isCollapsed && !isMobile ? 'center' : 'space-between',
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <ListItemIcon
                      sx={{
                        minWidth: isCollapsed && !isMobile ? 0 : 28,
                        justifyContent: 'center',
                        color: isConfigParentActive ? '#ffffff' : 'rgba(255, 255, 255, 0.5)',
                      }}
                    >
                      <ConfigIcon size={17} strokeWidth={2} />
                    </ListItemIcon>
                    {(!isCollapsed || isMobile) && (
                      <ListItemText
                        primary="Configuración de tienda"
                        slotProps={{ primary: { fontSize: '0.8125rem', fontWeight: isConfigParentActive ? 700 : 500 } }}
                      />
                    )}
                  </Box>
                  {(!isCollapsed || isMobile) && (
                    <Box
                      sx={{
                        color: 'rgba(255, 255, 255, 0.5)',
                        display: 'flex',
                        alignItems: 'center',
                        transition: 'transform 0.2s ease',
                        transform: isConfigOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                      }}
                    >
                      <ChevronDown size={15} />
                    </Box>
                  )}
                </ListItemButton>
              </Tooltip>
            </ListItem>

            {/* Nested Subitems inside Smooth Collapse */}
            <Collapse in={isConfigOpen && (!isCollapsed || isMobile)} timeout={200} unmountOnExit>
              <List component="div" disablePadding sx={{ borderLeft: '1px solid rgba(255, 255, 255, 0.15)', ml: 2.5, pl: 0.5, my: 0.5 }}>
                {/* Subitem 1: Menú */}
                <ListItem disablePadding sx={{ mb: 0.25 }}>
                  <ListItemButton
                    component={Link}
                    to="/dashboard/appearance"
                    onClick={() => (isMobile ? setOpen(false) : undefined)}
                    sx={{
                      borderRadius: 0,
                      color: isHeaderActive ? '#ffffff' : 'rgba(255, 255, 255, 0.65)',
                      bgcolor: isHeaderActive ? '#18181b' : 'transparent',
                      borderLeft: isHeaderActive ? '2px solid #ffffff' : '2px solid transparent',
                      '&:hover': { bgcolor: 'rgba(255, 255, 255, 0.08)', color: '#ffffff' },
                      py: 0.6,
                      px: 1.25,
                    }}
                  >
                    <ListItemIcon sx={{ minWidth: 24, color: isHeaderActive ? '#ffffff' : 'rgba(255, 255, 255, 0.5)' }}>
                      <HeaderIcon size={14} strokeWidth={2} />
                    </ListItemIcon>
                    <ListItemText
                      primary="Menú"
                      slotProps={{ primary: { fontSize: '0.78125rem', fontWeight: isHeaderActive ? 700 : 500 } }}
                    />
                  </ListItemButton>
                </ListItem>

                {/* Subitem 2: Banners */}
                <ListItem disablePadding sx={{ mb: 0.25 }}>
                  <ListItemButton
                    component={Link}
                    to="/dashboard/content"
                    onClick={() => (isMobile ? setOpen(false) : undefined)}
                    sx={{
                      borderRadius: 0,
                      color: isContentActive ? '#ffffff' : 'rgba(255, 255, 255, 0.65)',
                      bgcolor: isContentActive ? '#18181b' : 'transparent',
                      borderLeft: isContentActive ? '2px solid #ffffff' : '2px solid transparent',
                      '&:hover': { bgcolor: 'rgba(255, 255, 255, 0.08)', color: '#ffffff' },
                      py: 0.6,
                      px: 1.25,
                    }}
                  >
                    <ListItemIcon sx={{ minWidth: 24, color: isContentActive ? '#ffffff' : 'rgba(255, 255, 255, 0.5)' }}>
                      <ImageIcon size={14} strokeWidth={2} />
                    </ListItemIcon>
                    <ListItemText
                      primary="Banners"
                      slotProps={{ primary: { fontSize: '0.78125rem', fontWeight: isContentActive ? 700 : 500 } }}
                    />
                  </ListItemButton>
                </ListItem>

                {/* Subitem 3: Anuncios */}
                <ListItem disablePadding sx={{ mb: 0.25 }}>
                  <ListItemButton
                    component={Link}
                    to="/dashboard/announcement"
                    onClick={() => (isMobile ? setOpen(false) : undefined)}
                    sx={{
                      borderRadius: 0,
                      color: isAnnouncementActive ? '#ffffff' : 'rgba(255, 255, 255, 0.65)',
                      bgcolor: isAnnouncementActive ? '#18181b' : 'transparent',
                      borderLeft: isAnnouncementActive ? '2px solid #ffffff' : '2px solid transparent',
                      '&:hover': { bgcolor: 'rgba(255, 255, 255, 0.08)', color: '#ffffff' },
                      py: 0.6,
                      px: 1.25,
                    }}
                  >
                    <ListItemIcon sx={{ minWidth: 24, color: isAnnouncementActive ? '#ffffff' : 'rgba(255, 255, 255, 0.5)' }}>
                      <AnnouncementIcon size={14} strokeWidth={2} />
                    </ListItemIcon>
                    <ListItemText
                      primary="Anuncios"
                      slotProps={{ primary: { fontSize: '0.78125rem', fontWeight: isAnnouncementActive ? 700 : 500 } }}
                    />
                  </ListItemButton>
                </ListItem>

                {/* Subitem 4: Filtros */}
                <ListItem disablePadding sx={{ mb: 0.25 }}>
                  <ListItemButton
                    component={Link}
                    to="/dashboard/filters"
                    onClick={() => (isMobile ? setOpen(false) : undefined)}
                    sx={{
                      borderRadius: 0,
                      color: currentPath === '/dashboard/filters' ? '#ffffff' : 'rgba(255, 255, 255, 0.65)',
                      bgcolor: currentPath === '/dashboard/filters' ? '#18181b' : 'transparent',
                      borderLeft: currentPath === '/dashboard/filters' ? '2px solid #ffffff' : '2px solid transparent',
                      '&:hover': { bgcolor: 'rgba(255, 255, 255, 0.08)', color: '#ffffff' },
                      py: 0.6,
                      px: 1.25,
                    }}
                  >
                    <ListItemIcon sx={{ minWidth: 24, color: currentPath === '/dashboard/filters' ? '#ffffff' : 'rgba(255, 255, 255, 0.5)' }}>
                      <SlidersHorizontal size={14} strokeWidth={2} />
                    </ListItemIcon>
                    <ListItemText
                      primary="Filtros"
                      slotProps={{ primary: { fontSize: '0.78125rem', fontWeight: currentPath === '/dashboard/filters' ? 700 : 500 } }}
                    />
                  </ListItemButton>
                </ListItem>
              </List>
            </Collapse>
          </>
        )}

        {/* Mi perfil */}
        <ListItem disablePadding>
          <Tooltip title={isCollapsed && !isMobile ? 'Mi perfil' : ''} placement="right" disableHoverListener={!isCollapsed || isMobile}>
            <ListItemButton
              component={Link}
              to="/dashboard/perfil"
              onClick={() => (isMobile ? setOpen(false) : undefined)}
              sx={{
                borderRadius: 0,
                color: isActive('/dashboard/perfil') ? '#ffffff' : 'rgba(255, 255, 255, 0.6)',
                bgcolor: isActive('/dashboard/perfil') ? '#18181b' : 'transparent',
                '&:hover': { bgcolor: 'rgba(255, 255, 255, 0.05)', color: '#ffffff' },
                py: 0.75,
                px: isCollapsed && !isMobile ? 1 : 1.25,
                justifyContent: isCollapsed && !isMobile ? 'center' : 'flex-start',
              }}
            >
              <ListItemIcon
                sx={{
                  minWidth: isCollapsed && !isMobile ? 0 : 28,
                  justifyContent: 'center',
                  color: isActive('/dashboard/perfil') ? '#ffffff' : 'rgba(255, 255, 255, 0.5)',
                }}
              >
                <ProfileIcon size={17} strokeWidth={2} />
              </ListItemIcon>
              {(!isCollapsed || isMobile) && (
                <ListItemText
                  primary="Mi perfil"
                  slotProps={{ primary: { fontSize: '0.8125rem', fontWeight: isActive('/dashboard/perfil') ? 700 : 500 } }}
                />
              )}
            </ListItemButton>
          </Tooltip>
        </ListItem>

        {/* Cerrar sesión */}
        <ListItem disablePadding>
          <Tooltip title={isCollapsed && !isMobile ? 'Cerrar sesión' : ''} placement="right" disableHoverListener={!isCollapsed || isMobile}>
            <ListItemButton
              onClick={logout}
              sx={{
                borderRadius: 0,
                color: '#ef4444',
                '&:hover': { bgcolor: 'rgba(239, 68, 68, 0.1)', color: '#f87171' },
                py: 0.75,
                px: isCollapsed && !isMobile ? 1 : 1.25,
                justifyContent: isCollapsed && !isMobile ? 'center' : 'flex-start',
              }}
            >
              <ListItemIcon
                sx={{
                  minWidth: isCollapsed && !isMobile ? 0 : 28,
                  justifyContent: 'center',
                  color: '#ef4444',
                }}
              >
                <LogoutIcon size={17} strokeWidth={2} />
              </ListItemIcon>
              {(!isCollapsed || isMobile) && (
                <ListItemText
                  primary="Cerrar sesión"
                  slotProps={{ primary: { fontSize: '0.8125rem', fontWeight: 500 } }}
                />
              )}
            </ListItemButton>
          </Tooltip>
        </ListItem>
      </List>

      <Divider sx={{ borderColor: 'rgba(255, 255, 255, 0.1)' }} />

      {/* User footer */}
      <Tooltip title={isCollapsed && !isMobile ? `${user?.name} (${user?.email})` : ''} placement="right" disableHoverListener={!isCollapsed || isMobile}>
        <Box
          sx={{
            px: isCollapsed && !isMobile ? 1 : 1.5,
            py: 1.5,
            display: 'flex',
            alignItems: 'center',
            justifyContent: isCollapsed && !isMobile ? 'center' : 'flex-start',
            gap: 1.25,
            bgcolor: 'rgba(255, 255, 255, 0.03)',
          }}
        >
          <Avatar
            sx={{
              width: 30,
              height: 30,
              fontSize: 12,
              fontWeight: 700,
              bgcolor: '#ffffff',
              color: '#000000',
              borderRadius: 0,
            }}
          >
            {user?.name?.[0]?.toUpperCase() ?? '?'}
          </Avatar>
          {(!isCollapsed || isMobile) && (
            <Box sx={{ minWidth: 0, flexGrow: 1 }}>
              <Typography variant="body2" fontWeight={700} noWrap sx={{ color: '#ffffff', fontSize: '0.8125rem' }}>
                {user?.name}
              </Typography>
              <Typography variant="caption" noWrap sx={{ color: 'rgba(255, 255, 255, 0.5)', fontSize: '10px', display: 'block' }}>
                {user?.email}
              </Typography>
            </Box>
          )}
        </Box>
      </Tooltip>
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
            bgcolor: '#000000',
            color: '#ffffff',
            width: 38,
            height: 38,
            borderRadius: 0,
            border: '1px solid rgba(255, 255, 255, 0.2)',
            boxShadow: '0 4px 16px rgba(0,0,0,0.3)',
            '&:hover': { bgcolor: '#18181b' },
          }}
        >
          <MenuIcon size={18} />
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
            width: currentDrawerWidth,
            flexShrink: 0,
            transition: 'width 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
            '& .MuiDrawer-paper': {
              width: currentDrawerWidth,
              boxSizing: 'border-box',
              borderRight: '1px solid rgba(255, 255, 255, 0.1)',
              bgcolor: '#000000',
              transition: 'width 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
              overflowX: 'hidden',
              willChange: 'width',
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
