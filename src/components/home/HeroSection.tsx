import { Link } from '@tanstack/react-router'
import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import {
    Box,
    Typography,
    Button,
    Container,
    Stack,
} from '@mui/material'

export function HeroSection() {

    return (
        <Box
            component="section"
            sx={{
                position: 'relative',
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                overflow: 'hidden',
                bgcolor: 'black'
            }}
        >
            <Box sx={{ position: 'absolute', inset: 0 }}>
                <Box
                    component="img"
                    src="/hero-perfume.jpg"
                    alt="Perfume de lujo WARD"
                    sx={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                    }}
                />
                <Box
                    sx={{
                        position: 'absolute',
                        inset: 0,
                        bg: 'rgba(0, 0, 0, 0.6)',
                        background: 'linear-gradient(to bottom, rgba(0,0,0,0.4), rgba(0,0,0,0.7))'
                    }}
                />
            </Box>

            <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 10 }}>
                <Box sx={{ maxWidth: '700px' }}>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                        <Typography
                            variant="overline"
                            sx={{
                                color: 'var(--color-gold)',
                                letterSpacing: '0.3em',
                                display: 'block',
                                mb: 2
                            }}
                        >
                            Perfumeria de Lujo
                        </Typography>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                    >
                        <Typography
                            variant="h1"
                            sx={{
                                fontFamily: 'var(--font-serif)',
                                fontSize: { xs: '3rem', md: '5rem', lg: '6rem' },
                                fontWeight: 'bold',
                                color: 'white',
                                lineHeight: 1.1,
                                mb: 3
                            }}
                        >
                            Descubre Tu<br />
                            <Box component="span" sx={{ color: 'var(--color-gold)' }}>Esencia</Box> Unica
                        </Typography>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
                    >
                        <Typography
                            variant="body1"
                            sx={{
                                color: 'rgba(255,255,255,0.7)',
                                fontSize: '1.2rem',
                                maxWidth: '500px',
                                mb: 5,
                                lineHeight: 1.6
                            }}
                        >
                            Fragancias originales y replicas premium seleccionadas con la mas alta exigencia.
                            Cada perfume cuenta una historia.
                        </Typography>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
                    >
                        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                            <Link
                                to="/catalogo"
                                search={{ type: 'original' }}
                                style={{ textDecoration: 'none' }}
                            >
                                <Button
                                    component="div"
                                    variant="contained"
                                    endIcon={<ArrowRight size={18} />}
                                    sx={{
                                        bgcolor: 'var(--color-gold)',
                                        color: 'black',
                                        px: 4,
                                        py: 1.5,
                                        borderRadius: 0,
                                        '&:hover': { bgcolor: 'var(--color-gold-dark)' }
                                    }}
                                >
                                    Originales
                                </Button>
                            </Link>
                            <Link
                                to="/catalogo"
                                search={{ type: 'replica' }}
                                style={{ textDecoration: 'none' }}
                            >
                                <Button
                                    component="div"
                                    variant="outlined"
                                    sx={{
                                        borderColor: 'rgba(255,255,255,0.3)',
                                        color: 'white',
                                        px: 4,
                                        py: 1.5,
                                        borderRadius: 0,
                                        '&:hover': {
                                            borderColor: 'white',
                                            bgcolor: 'rgba(255,255,255,0.1)'
                                        }
                                    }}
                                >
                                    Replicas Premium
                                </Button>
                            </Link>
                        </Stack>
                    </motion.div>
                </Box>
            </Container>

            <Box
                component={motion.div}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2 }}
                sx={{
                    position: 'absolute',
                    bottom: 32,
                    left: '50%',
                    transform: 'translateX(-50%)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 2
                }}
            >
                <Typography sx={{ color: 'rgba(255,255,255,0.4)', fontSize: '10px', letterSpacing: '0.3em', textTransform: 'uppercase' }}>
                    Explorar
                </Typography>
                <Box
                    component={motion.div}
                    animate={{ y: [0, 8, 0] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    sx={{ width: '1px', height: '32px', bgcolor: 'rgba(255,255,255,0.3)' }}
                />
            </Box>
        </Box>
    )
}