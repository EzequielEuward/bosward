import { Link, useRouterState, useNavigate } from '@tanstack/react-router'
import { useState, useMemo } from 'react'
import { Menu as MenuIcon, X, ShoppingBag, LayoutDashboard, LogIn, LogOut, Search, User as UserIcon, Package, Heart, ChevronDown } from 'lucide-react'
import { useCart } from '@/contexts/CartContext'
import { useAuth } from '@/contexts/AuthContext'
import { useWishlist } from '@/contexts/WishlistContext'
import { useSiteAssets } from '@/contexts/SiteAssetsContext'
import { useCategories } from '@/hooks/useCategories'
import { TopAnnouncementBar } from '@/components/common/TopAnnouncementBar'
import {
  AppBar,
  Box,
  Drawer,
  Badge,
  useTheme,
  useMediaQuery,
  Container,
  Stack,
  Button,
  Avatar,
  IconButton,
  Typography,
  Divider,
  InputBase,
  Menu,
  MenuItem,
  Paper,
  ListItemIcon,
  ListItemText,
} from '@mui/material'
import defaultLogo from '@/assets/ward-logo.png'

export default function Navbar() {
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false)
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null)
  const [hoveredMenuLabel, setHoveredMenuLabel] = useState<string | null>(null)
  const isMenuOpen = Boolean(anchorEl)

  const { setIsOpen: setIsCartOpen, itemCount } = useCart()
  const { wishlist } = useWishlist()
  const { user, isAuthenticated, isAdmin, logout } = useAuth()
  const { assets, getAssetUrl } = useSiteAssets()
  const { data: dbCategories } = useCategories()
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('md'))
  const navigate = useNavigate()

  const navLogo = getAssetUrl('logo_main', defaultLogo)

  const routerState = useRouterState()
  const pathname = routerState.location.pathname

  const navLinks = useMemo(() => {
    interface NavItem {
      label: string
      to: string
      search?: Record<string, string>
    }

    const rawSavedMenu = assets['header_menu_json']?.titleText || (typeof window !== 'undefined' ? localStorage.getItem('header_menu_json_local') : null)
    if (rawSavedMenu) {
      try {
        const customItems = JSON.parse(rawSavedMenu) as any[]
        if (Array.isArray(customItems) && customItems.length > 0) {
          return customItems.map((item) => {
            let toUrl = item.to
            if (item.search?.brand) {
              toUrl = `/${item.search.brand.toLowerCase()}`
            } else if (item.search?.category) {
              toUrl = `/catalogo/${item.search.category.toLowerCase()}`
            }
            return {
              ...item,
              to: toUrl,
            }
          })
        }
      } catch (err) {
        console.warn('Invalid header_menu_json asset, falling back to dynamic categories:', err)
      }
    }

    const activeCats = (dbCategories || []).filter((c) => c.isActive)
    if (activeCats.length === 0) {
      return [
        { label: 'Bosward', to: '/bosward' },
        { label: 'Masculinos', to: '/catalogo/hombre' },
        { label: 'Femeninos', to: '/catalogo/mujer' },
        { label: 'Unisex', to: '/catalogo/unisex' },
        { label: 'Todos los productos', to: '/catalogo' },
      ]
    }

    const items: (NavItem & { subItems?: any[] })[] = activeCats.map((cat) => {
      const slug = cat.slug?.toLowerCase() || ''
      if (slug === 'bosward') {
        return { label: cat.name, to: '/bosward' }
      }
      return { label: cat.name, to: `/catalogo/${slug}` }
    })

    items.push({ label: 'Todos los productos', to: '/catalogo' })
    return items
  }, [assets, dbCategories])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    const q = searchQuery.trim()
    if (!q) return
    navigate({ to: '/catalogo', search: { q } })
    setSearchQuery('')
    setIsMobileSearchOpen(false)
  }

  const handleOpenUserMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget)
  }

  const handleCloseUserMenu = () => {
    setAnchorEl(null)
  }

  return (
    <>
      <TopAnnouncementBar />

      <AppBar
        position="sticky"
        color="inherit"
        elevation={0}
        sx={{
          bgcolor: 'background.paper',
          borderBottom: 1,
          borderColor: 'divider',
        }}
      >
        <Container maxWidth="xl">
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              height: { xs: 60, md: 68 },
            }}
          >
            <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', flexShrink: 0 }}>
              <Box
                component="img"
                src={navLogo}
                alt="Bosward"
                sx={{
                  height: { xs: 34, md: 42 },
                  width: 'auto',
                  objectFit: 'contain',
                }}
              />
            </Link>

            {!isMobile && (
              <Box
                component="form"
                onSubmit={handleSearch}
                sx={{
                  flex: 1,
                  maxWidth: 440,
                  mx: 4,
                  display: 'flex',
                  alignItems: 'center',
                  border: 1,
                  borderColor: 'divider',
                  borderRadius: 0,
                  height: 38,
                  px: 1.5,
                  transition: 'border-color 0.15s',
                  '&:focus-within': { borderColor: 'text.secondary' },
                }}
              >
                <InputBase
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Buscar fragancia, marca..."
                  inputProps={{ 'aria-label': 'Buscar productos' }}
                  sx={{
                    flex: 1,
                    fontSize: '0.8125rem',
                    fontFamily: 'var(--font-sans)',
                    color: 'text.primary',
                    '& input::placeholder': { color: 'text.disabled', opacity: 1 },
                  }}
                />
                <IconButton
                  type="submit"
                  size="small"
                  sx={{ color: 'text.secondary', p: 0.5, '&:hover': { color: 'var(--color-gold)' } }}
                  aria-label="Buscar"
                >
                  <Search size={16} />
                </IconButton>
              </Box>
            )}

            <Stack direction="row" alignItems="center" spacing={{ xs: 0.5, md: 1 }}>
              <IconButton
                component={Link}
                to="/wishlist"
                sx={{ color: 'text.primary' }}
                aria-label="Ver lista de deseos"
              >
                <Badge
                  badgeContent={wishlist.length}
                  sx={{
                    '& .MuiBadge-badge': {
                      bgcolor: '#ef4444',
                      color: 'white',
                      fontSize: '10px',
                      fontWeight: 700,
                      minWidth: 17,
                      height: 17,
                    },
                  }}
                >
                  <Heart size={20} />
                </Badge>
              </IconButton>

              <IconButton
                onClick={() => setIsCartOpen(true)}
                sx={{ color: 'text.primary' }}
                aria-label="Abrir carrito"
              >
                <Badge
                  badgeContent={itemCount}
                  sx={{
                    '& .MuiBadge-badge': {
                      bgcolor: 'var(--color-gold)',
                      color: 'black',
                      fontSize: '10px',
                      fontWeight: 700,
                      minWidth: 17,
                      height: 17,
                    },
                  }}
                >
                  <ShoppingBag size={20} />
                </Badge>
              </IconButton>

              {!isMobile && (
                <>
                  {isAuthenticated ? (
                    <>
                      <Button
                        onClick={handleOpenUserMenu}
                        startIcon={
                          <Avatar
                            sx={{
                              width: 28,
                              height: 28,
                              fontSize: 11,
                              fontWeight: 700,
                              bgcolor: '#000000',
                              color: '#ffffff',
                              borderRadius: 0,
                            }}
                          >
                            {user?.name?.[0]?.toUpperCase()}
                          </Avatar>
                        }
                        sx={{
                          textTransform: 'none',
                          fontFamily: 'var(--font-sans)',
                          fontSize: '0.875rem',
                          fontWeight: 600,
                          color: 'text.primary',
                          borderRadius: 0,
                          px: 1.5,
                          py: 0.75,
                          '&:hover': { bgcolor: 'action.hover' },
                        }}
                      >
                        {user?.name}
                      </Button>

                      <Menu
                        anchorEl={anchorEl}
                        open={isMenuOpen}
                        onClose={handleCloseUserMenu}
                        PaperProps={{
                          elevation: 0,
                          sx: {
                            borderRadius: 0,
                            mt: 1.5,
                            minWidth: 200,
                            border: '1px solid #e4e4e7',
                            boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                          },
                        }}
                        transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
                      >
                        <Box sx={{ px: 2, py: 1.5, borderBottom: '1px solid #e4e4e7' }}>
                          <Typography variant="subtitle2" fontWeight={700} sx={{ color: '#09090b' }}>
                            {user?.name}
                          </Typography>
                          <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
                            {user?.email}
                          </Typography>
                        </Box>

                        <MenuItem
                          component={Link}
                          to="/dashboard/perfil"
                          onClick={handleCloseUserMenu}
                          sx={{ py: 1, fontSize: '0.875rem' }}
                        >
                          <ListItemIcon><UserIcon size={16} /></ListItemIcon>
                          <ListItemText primary="Mi Perfil" />
                        </MenuItem>

                        <MenuItem
                          component={Link}
                          to="/dashboard/orders"
                          onClick={handleCloseUserMenu}
                          sx={{ py: 1, fontSize: '0.875rem' }}
                        >
                          <ListItemIcon><Package size={16} /></ListItemIcon>
                          <ListItemText primary="Mis Órdenes" />
                        </MenuItem>

                        <MenuItem
                          component={Link}
                          to="/wishlist"
                          onClick={handleCloseUserMenu}
                          sx={{ py: 1, fontSize: '0.875rem' }}
                        >
                          <ListItemIcon><Heart size={16} style={{ color: '#ef4444' }} /></ListItemIcon>
                          <ListItemText primary="Mi Lista de Deseos" />
                        </MenuItem>

                        {isAdmin && (
                          <MenuItem
                            component={Link}
                            to="/dashboard"
                            onClick={handleCloseUserMenu}
                            sx={{ py: 1, fontSize: '0.875rem', fontWeight: 700 }}
                          >
                            <ListItemIcon><LayoutDashboard size={16} style={{ color: '#000000' }} /></ListItemIcon>
                            <ListItemText primary="Panel BackOffice" primaryTypographyProps={{ fontWeight: 700 }} />
                          </MenuItem>
                        )}

                        <Divider sx={{ my: 0.5 }} />

                        <MenuItem
                          onClick={() => {
                            handleCloseUserMenu();
                            logout();
                          }}
                          sx={{ py: 1, fontSize: '0.875rem', color: 'error.main' }}
                        >
                          <ListItemIcon><LogOut size={16} style={{ color: '#ef4444' }} /></ListItemIcon>
                          <ListItemText primary="Cerrar Sesión" />
                        </MenuItem>
                      </Menu>
                    </>
                  ) : (
                    <Link to="/login" style={{ textDecoration: 'none' }}>
                      <Button
                        size="small"
                        startIcon={<LogIn size={14} />}
                        variant="outlined"
                        sx={{
                          textTransform: 'none',
                          fontFamily: 'var(--font-sans)',
                          fontSize: '0.8125rem',
                          fontWeight: 600,
                          borderRadius: 0,
                          borderColor: '#000000',
                          color: '#000000',
                          '&:hover': {
                            bgcolor: '#000000',
                            color: '#ffffff',
                          },
                        }}
                      >
                        Iniciar Sesión
                      </Button>
                    </Link>
                  )}
                </>
              )}

              {isMobile && (
                <>
                  <IconButton
                    onClick={() => setIsMobileSearchOpen((v) => !v)}
                    sx={{ color: 'text.primary' }}
                    aria-label="Buscar"
                  >
                    <Search size={20} />
                  </IconButton>
                  <IconButton
                    onClick={() => setIsMobileOpen(true)}
                    sx={{ color: 'text.primary' }}
                    aria-label="Abrir menú"
                  >
                    <MenuIcon size={22} />
                  </IconButton>
                </>
              )}
            </Stack>
          </Box>
        </Container>

        {isMobile && isMobileSearchOpen && (
          <Box sx={{ borderTop: 1, borderColor: 'divider', px: 2, py: 1 }}>
            <Box
              component="form"
              onSubmit={handleSearch}
              sx={{
                display: 'flex',
                alignItems: 'center',
                border: 1,
                borderColor: 'divider',
                height: 40,
                px: 1.5,
                '&:focus-within': { borderColor: 'text.secondary' },
              }}
            >
              <InputBase
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar fragancia, marca..."
                inputProps={{ 'aria-label': 'Buscar productos' }}
                sx={{
                  flex: 1,
                  fontSize: '0.875rem',
                  fontFamily: 'var(--font-sans)',
                  color: 'text.primary',
                  '& input::placeholder': { color: 'text.disabled', opacity: 1 },
                }}
              />
              <IconButton
                type="submit"
                size="small"
                sx={{ color: 'text.secondary', p: 0.5, '&:hover': { color: 'var(--color-gold)' } }}
                aria-label="Buscar"
              >
                <Search size={16} />
              </IconButton>
            </Box>
          </Box>
        )}

        {!isMobile && (
          <Box sx={{ borderTop: 1, borderColor: 'divider' }}>
            <Container maxWidth="xl">
              <Stack
                direction="row"
                justifyContent="center"
                alignItems="center"
                sx={{ height: 42 }}
              >
                {navLinks.map((link: any, index: number) => {
                  const isActive = link.search
                    ? false
                    : pathname === link.to

                  const hasSubItems = link.subItems && link.subItems.length > 0

                  return (
                    <Stack key={link.label} direction="row" alignItems="center">
                      <Box
                        sx={{ position: 'relative' }}
                        onMouseEnter={() => setHoveredMenuLabel(link.label)}
                        onMouseLeave={() => setHoveredMenuLabel(null)}
                      >
                        <Link
                          to={link.to}
                          search={link.search as any}
                          style={{
                            textDecoration: 'none',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '4px',
                            padding: '0 14px',
                            fontSize: '0.75rem',
                            fontFamily: 'var(--font-sans)',
                            fontWeight: isActive ? 600 : 400,
                            letterSpacing: '0.07em',
                            textTransform: 'uppercase',
                            color: isActive ? 'var(--color-gold)' : 'var(--foreground)',
                            transition: 'color 0.15s',
                          }}
                        >
                          {link.label}
                          {hasSubItems && <ChevronDown size={11} />}
                        </Link>

                        {/* Submenu Dropdown Popover */}
                        {hasSubItems && hoveredMenuLabel === link.label && (
                          <Paper
                            elevation={8}
                            sx={{
                              position: 'absolute',
                              top: '100%',
                              left: 0,
                              minWidth: 180,
                              bgcolor: '#000000',
                              color: '#ffffff',
                              border: '1px solid #27272a',
                              borderRadius: 0,
                              py: 1,
                              zIndex: 1400,
                              boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
                            }}
                          >
                            {link.subItems.map((sub: any) => (
                              <Box
                                key={sub.id || sub.label}
                                component={Link}
                                to={sub.to || '/catalogo'}
                                search={sub.search as any}
                                sx={{
                                  display: 'block',
                                  px: 2,
                                  py: 1,
                                  color: 'rgba(255, 255, 255, 0.85)',
                                  textDecoration: 'none',
                                  fontSize: '0.75rem',
                                  fontFamily: 'var(--font-sans)',
                                  fontWeight: 500,
                                  letterSpacing: '0.05em',
                                  textTransform: 'capitalize',
                                  transition: 'all 0.15s ease',
                                  '&:hover': {
                                    bgcolor: 'rgba(212, 175, 55, 0.15)',
                                    color: '#d4af37',
                                    pl: 2.5,
                                  },
                                }}
                              >
                                {sub.label}
                              </Box>
                            ))}
                          </Paper>
                        )}
                      </Box>
                      {index < navLinks.length - 1 && (
                        <Box
                          sx={{
                            width: '1px',
                            height: 12,
                            bgcolor: 'divider',
                          }}
                        />
                      )}
                    </Stack>
                  )
                })}
              </Stack>
            </Container>
          </Box>
        )}
      </AppBar>

      <Drawer anchor="right" open={isMobileOpen} onClose={() => setIsMobileOpen(false)}>
        <Box sx={{ width: 280 }}>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              px: 3,
              py: 2,
              borderBottom: 1,
              borderColor: 'divider',
            }}
          >
            <Box component="img" src={navLogo} alt="BOSWARD" sx={{ height: 32, objectFit: 'contain' }} />
            <IconButton size="small" onClick={() => setIsMobileOpen(false)}>
              <X size={20} />
            </IconButton>
          </Box>

          <Stack sx={{ px: 1, py: 2 }}>
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.to}
                search={link.search as any}
                onClick={() => setIsMobileOpen(false)}
                style={{ textDecoration: 'none', color: 'inherit' }}
              >
                <Button
                  fullWidth
                  sx={{
                    justifyContent: 'flex-start',
                    color: 'text.primary',
                    textTransform: 'none',
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.9375rem',
                    py: 1.25,
                    px: 2,
                    borderRadius: 0,
                    '&:hover': { bgcolor: 'action.hover' },
                  }}
                >
                  {link.label}
                </Button>
              </Link>
            ))}
          </Stack>

          <Divider />

          <Stack sx={{ px: 2, py: 2, gap: 1 }}>
            {isAuthenticated ? (
              <>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, px: 1, py: 1 }}>
                  <Avatar sx={{ width: 32, height: 32, fontSize: 12, fontWeight: 700, bgcolor: '#000000', color: '#ffffff', borderRadius: 0 }}>
                    {user?.name?.[0]?.toUpperCase()}
                  </Avatar>
                  <Box>
                    <Typography variant="body2" sx={{ fontFamily: 'var(--font-sans)', fontWeight: 700 }}>
                      {user?.name}
                    </Typography>
                    <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
                      {user?.email}
                    </Typography>
                  </Box>
                </Box>

                <Link to="/dashboard/perfil" onClick={() => setIsMobileOpen(false)} style={{ textDecoration: 'none' }}>
                  <Button
                    fullWidth
                    startIcon={<UserIcon size={16} />}
                    sx={{
                      justifyContent: 'flex-start',
                      textTransform: 'none',
                      fontFamily: 'var(--font-sans)',
                      color: 'text.primary',
                      fontWeight: 600,
                      py: 1,
                      px: 2,
                      borderRadius: 0,
                    }}
                  >
                    Mi Perfil
                  </Button>
                </Link>

                <Link to="/dashboard/orders" onClick={() => setIsMobileOpen(false)} style={{ textDecoration: 'none' }}>
                  <Button
                    fullWidth
                    startIcon={<Package size={16} />}
                    sx={{
                      justifyContent: 'flex-start',
                      textTransform: 'none',
                      fontFamily: 'var(--font-sans)',
                      color: 'text.primary',
                      fontWeight: 600,
                      py: 1,
                      px: 2,
                      borderRadius: 0,
                    }}
                  >
                    Mis Órdenes
                  </Button>
                </Link>

                {isAdmin && (
                  <Link to="/dashboard" onClick={() => setIsMobileOpen(false)} style={{ textDecoration: 'none' }}>
                    <Button
                      fullWidth
                      startIcon={<LayoutDashboard size={16} />}
                      sx={{
                        justifyContent: 'flex-start',
                        textTransform: 'none',
                        fontFamily: 'var(--font-sans)',
                        color: 'text.primary',
                        fontWeight: 700,
                        py: 1.25,
                        px: 2,
                        borderRadius: 0,
                      }}
                    >
                      Panel BackOffice
                    </Button>
                  </Link>
                )}

                <Button
                  fullWidth
                  startIcon={<LogOut size={16} />}
                  onClick={() => { logout(); setIsMobileOpen(false) }}
                  sx={{
                    justifyContent: 'flex-start',
                    textTransform: 'none',
                    fontFamily: 'var(--font-sans)',
                    color: 'error.main',
                    py: 1.25,
                    px: 2,
                    borderRadius: 0,
                  }}
                >
                  Cerrar sesión
                </Button>
              </>
            ) : (
              <Link to="/login" onClick={() => setIsMobileOpen(false)} style={{ textDecoration: 'none' }}>
                <Button
                  fullWidth
                  variant="contained"
                  startIcon={<LogIn size={16} />}
                  sx={{
                    textTransform: 'none',
                    fontWeight: 700,
                    fontFamily: 'var(--font-sans)',
                    borderRadius: 0,
                    bgcolor: '#000000',
                    color: '#ffffff',
                    py: 1.25,
                    '&:hover': { bgcolor: '#27272a' },
                  }}
                >
                  Iniciar Sesión
                </Button>
              </Link>
            )}
          </Stack>
        </Box>
      </Drawer>
    </>
  )
}
