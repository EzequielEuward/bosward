import { Box } from '@mui/material'
import { Outlet } from '@tanstack/react-router'
import Sidebar from './Sidebar'

export default function DashboardLayout() {
    return (
        <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: '#f9fafb' }}>
            <Sidebar />
            <Box
                component="main"
                sx={{
                    flexGrow: 1,
                    minWidth: 0,
                    p: { xs: 2, md: 4 },
                }}
            >
                <Outlet />
            </Box>
        </Box>
    )
}
