import React from 'react'
import { HeadContent, Scripts, createRootRoute, useRouterState } from '@tanstack/react-router'
import { QueryClientProvider } from '@tanstack/react-query'

import Navbar from '@/layout/Home/Navbar'
import { AuthProvider } from '@/contexts/AuthContext'
import { CartProvider } from '@/contexts/CartContext'
import { WishlistProvider } from '@/contexts/WishlistContext'
import { SiteAssetsProvider } from '@/contexts/SiteAssetsContext'
import CartDrawer from '@/components/cart/CartDrawer'
import { ThemeProvider } from '@mui/material/styles'
import CssBaseline from '@mui/material/CssBaseline'
import { Box, Tooltip } from '@mui/material'
import theme from '@/theme'
import { queryClient } from '@/lib/queryClient'

import appCss from '../styles.css?url'

const WA_NUMBER = '5493543563758'
const WA_MESSAGE = encodeURIComponent('Hola! Me comunico desde la tienda BOSWARD Perfumes.')

function WhatsAppFAB() {
  return (
    <Tooltip title="Contactar por WhatsApp" placement="left">
      <Box
        component="a"
        href={`https://wa.me/${WA_NUMBER}?text=${WA_MESSAGE}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contactar por WhatsApp"
        sx={{
          position: 'fixed',
          bottom: 28,
          right: 28,
          zIndex: 1300,
          width: 56,
          height: 56,
          borderRadius: '50%',
          bgcolor: '#25D366',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 4px 16px rgba(37,211,102,0.45)',
          transition: 'transform 0.2s, box-shadow 0.2s',
          '&:hover': {
            transform: 'scale(1.08)',
            boxShadow: '0 6px 22px rgba(37,211,102,0.6)',
          },
        }}
      >
        {/* WhatsApp SVG icon */}
        <Box
          component="svg"
          viewBox="0 0 24 24"
          sx={{ width: 28, height: 28, fill: '#fff' }}
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
          <path d="M12 0C5.373 0 0 5.373 0 12c0 2.124.554 4.118 1.528 5.849L.057 23.617a.75.75 0 0 0 .92.92l5.808-1.461A11.945 11.945 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.75a9.715 9.715 0 0 1-4.96-1.355l-.356-.212-3.445.867.883-3.39-.231-.369A9.712 9.712 0 0 1 2.25 12C2.25 6.615 6.615 2.25 12 2.25S21.75 6.615 21.75 12 17.385 21.75 12 21.75z" />
        </Box>
      </Box>
    </Tooltip>
  )
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'BOSWARD Perfumes' },
    ],
    links: [
      { rel: 'icon', href: '/ward-logo.png', type: 'image/png' },
      { rel: 'stylesheet', href: appCss },
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  const routerState = useRouterState()
  const pathname = routerState.location.pathname
  const hideHeaderAndCart = pathname.startsWith('/dashboard') || pathname === '/login' || pathname === '/register'

  return (
    <html lang="es">
      <head>
        <HeadContent />
      </head>
      <body>
        <QueryClientProvider client={queryClient}>
          <ThemeProvider theme={theme}>
            <CssBaseline />
            <SiteAssetsProvider>
              <AuthProvider>
                <CartProvider>
                  <WishlistProvider>
                    {!hideHeaderAndCart ? <Navbar /> : null}
                    {!hideHeaderAndCart ? <CartDrawer /> : null}
                    {children}
                    {!hideHeaderAndCart ? <WhatsAppFAB /> : null}
                    <Scripts />
                  </WishlistProvider>
                </CartProvider>
              </AuthProvider>
            </SiteAssetsProvider>
          </ThemeProvider>
        </QueryClientProvider>
      </body>
    </html>
  )
}
