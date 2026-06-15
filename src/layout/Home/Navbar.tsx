import { Link, useRouterState, useNavigate } from '@tanstack/react-router'
import { useState } from 'react'
import { Menu, X, ShoppingBag, LayoutDashboard, LogIn, LogOut, Search } from 'lucide-react'
import { useCart } from '@/contexts/CartContext'
import { useAuth } from '@/contexts/AuthContext'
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
  Tooltip,
  IconButton,
  Typography,
  Divider,
  InputBase,
} from '@mui/material'
import logo from '@/assets/ward-logo.png'

const MOBILE_NAV_LINKS = [
  { label: 'Todos los productos', to: '/catalogo' as const, search: undefined },
  { label: 'Originales', to: '/catalogo' as const, search: { type: 'original' as const } },
  { label: 'Réplicas', to: '/catalogo' as const, search: { type: 'replica' as const } },
  { label: 'Hombre', to: '/catalogo' as const, search: { category: 'hombre' as const } },
  { label: 'Mujer', to: '/catalogo' as const, search: { category: 'mujer' as const } },
  { label: 'Unisex', to: '/catalogo' as const, search: { category: 'unisex' as const } },
] as const

const DESKTOP_NAV_LINKS = [
  { label: 'Originales', to: '/catalogo' as const, search: { type: 'original' as const } },
  { label: 'Réplicas', to: '/catalogo' as const, search: { type: 'replica' as const } },
  { label: 'Hombre', to: '/catalogo' as const, search: { categoryy: 'hombre' as const } },
  { label: 'Mujer', to: '/catalogo' as const, search: { category: 'mujer' as const } },
  { label: 'Unisex', to: '/catalogo' as const, search: { category: 'unisex' as const } },
  {
    label: 'Todos los productos',
    to: '/catalogo' as const,
    search: undefined,
    dropdownGroups: [
      {
        title: 'Tipo',
        links: [
          { label: 'Originales', to: '/catalogo' as const, search: { type: 'original' as const } },
          { label: 'Réplicas', to: '/catalogo' as const, search: { type: 'replica' as const } },
        ]
      },
      {
        title: 'Género',
        links: [
          { label: 'Hombre', to: '/catalogo' as const, search: { category: 'hombre' as const } },
          { label: 'Mujer', to: '/catalogo' as const, search: { category: 'mujer' as const } },
          { label: 'Unisex', to: '/catalogo' as const, search: { category: 'unisex' as const } },
        ]
      },
      {
        title: 'Familias Olfativas',
        links: [
          { label: 'Cítricos', to: '/catalogo' as const, search: { family: 'Cítrico' } },
          { label: 'Florales', to: '/catalogo' as const, search: { family: 'Floral' } },
          { label: 'Amaderados', to: '/catalogo' as const, search: { family: 'Amaderado' } },
          { label: 'Orientales', to: '/catalogo' as const, search: { family: 'Oriental' } },
          { label: 'Frescos', to: '/catalogo' as const, search: { family: 'Fresco' } },
          { label: 'Especiados', to: '/catalogo' as const, search: { family: 'Especiado' } },
        ]
      }
    ]
  },
] as const

export default function Navbar() {
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false)
  const { setIsOpen: setIsCartOpen, itemCount } = useCart()
  const { user, isAuthenticated, isAdmin, logout } = useAuth()
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('md'))
  const navigate = useNavigate()

  const routerState = useRouterState()
  const pathname = routerState.location.pathname

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    const q = searchQuery.trim()
    if (!q) return
    navigate({ to: '/catalogo', search: { q } })
    setSearchQuery('')
    setIsMobileSearchOpen(false)
  }

  return (
    <>
      <Box
        sx={{
          bgcolor: '#0a0a0a',
          py: 0.875,
          textAlign: 'center',
          px: 2,
        }}
      >
        <Typography
          sx={{
            color: 'white',
            fontSize: '0.6875rem',
            fontFamily: 'var(--font-sans)',
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
          }}
        >
          <Box component="span" sx={{ fontWeight: 700 }}>
            Envío gratis
          </Box>{' '}
          en compras superiores a $100 &nbsp;·&nbsp;{' '}
          <Box component="span" sx={{ color: 'var(--color-gold)', fontWeight: 600 }}>
            Réplicas premium
          </Box>{' '}
          con los mismos perfiles olfativos
        </Typography>
      </Box>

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
                src={logo}
                alt="WARD Perfumes"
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
                    <Stack direction="row" alignItems="center" spacing={0.75}>
                      {isAdmin && (
                        <Link to="/dashboard" style={{ textDecoration: 'none' }}>
                          <Button
                            size="small"
                            startIcon={<LayoutDashboard size={14} />}
                            sx={{
                              textTransform: 'none',
                              fontFamily: 'var(--font-sans)',
                              fontSize: '0.8125rem',
                              fontWeight: 500,
                              color: 'text.primary',
                              borderRadius: 0,
                              px: 1.5,
                              '&:hover': { color: 'var(--color-gold)', bgcolor: 'transparent' },
                            }}
                          >
                            Backoffice
                          </Button>
                        </Link>
                      )}
                      <Tooltip title={`${user?.name} · Cerrar sesión`}>
                        <Avatar
                          onClick={logout}
                          sx={{
                            width: 32,
                            height: 32,
                            fontSize: 12,
                            fontWeight: 700,
                            bgcolor: 'primary.main',
                            cursor: 'pointer',
                          }}
                        >
                          {user?.name?.[0]?.toUpperCase()}
                        </Avatar>
                      </Tooltip>
                    </Stack>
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
                          fontWeight: 500,
                          borderRadius: 0,
                          borderColor: 'divider',
                          color: 'text.primary',
                          '&:hover': {
                            borderColor: 'text.primary',
                            bgcolor: 'transparent',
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
                    <Menu size={22} />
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
                {DESKTOP_NAV_LINKS.map((link, index) => {
                  const isActive = link.search
                    ? false
                    : pathname === link.to

                  return (
                    <Stack key={link.label} direction="row" alignItems="center">
                      <Box sx={{ position: 'relative', '&:hover .mega-menu': { opacity: 1, visibility: 'visible', transform: 'translateX(-50%) translateY(0)' } }}>
                        <Link
                          to={link.to}
                          search={link.search as any}
                          style={{
                            textDecoration: 'none',
                            display: 'block',
                            padding: '0 14px',
                            fontSize: '0.75rem',
                            fontFamily: 'var(--font-sans)',
                            fontWeight: isActive ? 600 : 400,
                            letterSpacing: '0.07em',
                            textTransform: 'uppercase',
                            color: isActive ? 'var(--color-gold)' : 'var(--foreground)',
                            transition: 'color 0.15s',
                          }}
                          onMouseEnter={(e) => {
                            if (!isActive) {
                              ; (e.currentTarget as HTMLElement).style.color = 'var(--color-gold)'
                            }
                          }}
                          onMouseLeave={(e) => {
                            if (!isActive) {
                              ; (e.currentTarget as HTMLElement).style.color = 'var(--foreground)'
                            }
                          }}
                        >
                          {link.label}
                        </Link>

                        {'dropdownGroups' in link && (
                          <Box
                            className="mega-menu"
                            sx={{
                              position: 'absolute',
                              top: '100%',
                              left: '50%',
                              transform: 'translateX(-50%) translateY(10px)',
                              opacity: 0,
                              visibility: 'hidden',
                              transition: 'all 0.2s ease',
                              bgcolor: 'background.paper',
                              boxShadow: 4,
                              border: '1px solid',
                              borderColor: 'divider',
                              p: 3,
                              pt: 2.5,
                              zIndex: 1200,
                              display: 'flex',
                              gap: 5,
                              mt: 0.5,
                            }}
                          >
                            {link.dropdownGroups.map((group) => (
                              <Box key={group.title} sx={{ minWidth: 120 }}>
                                <Typography
                                  variant="overline"
                                  sx={{
                                    display: 'block',
                                    fontWeight: 700,
                                    color: 'var(--color-gold)',
                                    mb: 1.5,
                                    letterSpacing: '0.08em',
                                  }}
                                >
                                  {group.title}
                                </Typography>
                                <Stack spacing={1}>
                                  {group.links.map((l) => (
                                    <Link
                                      key={l.label}
                                      to={l.to}
                                      search={l.search as any}
                                      style={{
                                        textDecoration: 'none',
                                        color: 'var(--foreground)',
                                        fontSize: '0.8125rem',
                                        fontFamily: 'var(--font-sans)',
                                        transition: 'color 0.15s',
                                        display: 'block',
                                        whiteSpace: 'nowrap'
                                      }}
                                      onMouseEnter={(e) => {
                                        ; (e.currentTarget as HTMLElement).style.color = 'var(--color-gold)'
                                      }}
                                      onMouseLeave={(e) => {
                                        ; (e.currentTarget as HTMLElement).style.color = 'var(--foreground)'
                                      }}
                                    >
                                      {l.label}
                                    </Link>
                                  ))}
                                </Stack>
                              </Box>
                            ))}
                          </Box>
                        )}
                      </Box>
                      {index < DESKTOP_NAV_LINKS.length - 1 && (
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
            <Box component="img" src={logo} alt="WARD" sx={{ height: 32, objectFit: 'contain' }} />
            <IconButton size="small" onClick={() => setIsMobileOpen(false)}>
              <X size={20} />
            </IconButton>
          </Box>

          <Stack sx={{ px: 1, py: 2 }}>
            {MOBILE_NAV_LINKS.map((link) => (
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
                    borderRadius: 0.5,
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
                  <Avatar sx={{ width: 32, height: 32, fontSize: 12, fontWeight: 700, bgcolor: 'primary.main' }}>
                    {user?.name?.[0]?.toUpperCase()}
                  </Avatar>
                  <Typography variant="body2" sx={{ fontFamily: 'var(--font-sans)', fontWeight: 500 }}>
                    {user?.name}
                  </Typography>
                </Box>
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
                        fontWeight: 600,
                        py: 1.25,
                        px: 2,
                        borderRadius: 0.5,
                      }}
                    >
                      Backoffice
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
                    borderRadius: 0.5,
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
                    fontWeight: 600,
                    fontFamily: 'var(--font-sans)',
                    borderRadius: 0,
                    bgcolor: 'primary.main',
                    py: 1.25,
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
