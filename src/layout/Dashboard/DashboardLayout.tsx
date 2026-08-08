import { Box, Button, Typography, Paper } from '@mui/material'
import { Outlet } from '@tanstack/react-router'
import { ExternalLink, Store } from 'lucide-react'
import Sidebar from './Sidebar'

export default function DashboardLayout() {
  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: '#f4f4f5' }}>
      <Sidebar />

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          minWidth: 0,
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Top bar header */}
        <Paper
          elevation={0}
          sx={{
            px: { xs: 2, md: 4 },
            py: 1.5,
            bgcolor: '#ffffff',
            borderBottom: '1px solid #e4e4e7',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderRadius: 0,
          }}
        >
          <Typography
            variant="caption"
            sx={{
              fontFamily: 'var(--font-sans)',
              fontWeight: 700,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: '#71717a',
            }}
          >
            PANEL DE ADMINISTRACIÓN DE TIENDA
          </Typography>

          <Box
            component="a"
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            style={{ textDecoration: 'none' }}
          >
            <Button
              variant="contained"
              size="small"
              startIcon={<Store size={15} />}
              endIcon={<ExternalLink size={14} />}
              sx={{
                bgcolor: '#000000',
                color: '#ffffff',
                fontWeight: 700,
                fontSize: '0.75rem',
                textTransform: 'none',
                borderRadius: 0,
                px: 1.75,
                py: 0.5,
                boxShadow: 'none',
                '&:hover': { bgcolor: '#27272a' },
              }}
            >
              Ir a la Tienda (Front Office)
            </Button>
          </Box>
        </Paper>

        {/* Content Outlet */}
        <Box sx={{ flexGrow: 1, p: { xs: 2, md: 4 } }}>
          <Outlet />
        </Box>
      </Box>
    </Box>
  )
}
