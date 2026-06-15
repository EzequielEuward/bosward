import { Link } from '@tanstack/react-router';
import {
    Box,
    Container,
    Typography,
    Grid,
    Stack,
    alpha,
} from '@mui/material';

const goldColor = '#D4AF37';
const whiteText = '#FFFFFF';

const footerLinkStyle: React.CSSProperties = {
    fontSize: '0.875rem',
    color: alpha(whiteText, 0.5),
    textDecoration: 'none',
    display: 'block',
    transition: 'color 0.25s ease',
    fontFamily: 'var(--font-sans)',
};

export const FooterSection = () => {
    return (
        <Box
            component="footer"
            sx={{
                bgcolor: '#000000',
                color: whiteText,
                borderTop: 1,
                borderColor: alpha(whiteText, 0.1),
            }}
        >
            <Container maxWidth="lg" sx={{ py: 8 }}>
                <Grid container spacing={6}>
                    {/* Brand */}
                    <Grid size={{ xs: 12, md: 3 }}>
                        <Stack direction="row" alignItems="center" spacing={1.5} sx={{ mb: 2 }}>
                            <Box
                                component="img"
                                src="/ward-logo.png"
                                alt="WARD Logo"
                                sx={{
                                    width: 34,
                                    height: 34,
                                    objectFit: 'contain',
                                    filter: 'brightness(0) invert(1)',
                                }}
                            />
                            <Typography
                                sx={{
                                    fontFamily: 'var(--font-serif)',
                                    fontSize: '1.125rem',
                                    fontWeight: 700,
                                    letterSpacing: '0.2em',
                                }}
                            >
                                WARD
                            </Typography>
                        </Stack>
                        <Typography
                            variant="body2"
                            sx={{ color: alpha(whiteText, 0.45), lineHeight: 1.75, fontSize: '0.875rem' }}
                        >
                            Perfumería de lujo. Fragancias originales y réplicas premium para quienes buscan lo mejor.
                        </Typography>
                    </Grid>

                    {/* Store */}
                    <Grid size={{ xs: 6, md: 3 }}>
                        <Typography
                            sx={{
                                fontSize: '0.6875rem',
                                letterSpacing: '0.18em',
                                textTransform: 'uppercase',
                                color: goldColor,
                                mb: 2.5,
                                fontWeight: 700,
                                fontFamily: 'var(--font-sans)',
                            }}
                        >
                            Tienda
                        </Typography>
                        <Stack spacing={1.5}>
                            <Link to="/catalogo" style={footerLinkStyle}>
                                Catálogo completo
                            </Link>
                            <Link to="/catalogo" search={{ type: 'original' }} style={footerLinkStyle}>
                                Originales
                            </Link>
                            <Link to="/catalogo" search={{ type: 'replica' }} style={footerLinkStyle}>
                                Réplicas Premium
                            </Link>
                        </Stack>
                    </Grid>

                    {/* Categories */}
                    <Grid size={{ xs: 6, md: 3 }}>
                        <Typography
                            sx={{
                                fontSize: '0.6875rem',
                                letterSpacing: '0.18em',
                                textTransform: 'uppercase',
                                color: goldColor,
                                mb: 2.5,
                                fontWeight: 700,
                                fontFamily: 'var(--font-sans)',
                            }}
                        >
                            Categorías
                        </Typography>
                        <Stack spacing={1.5}>
                            <Link to="/catalogo" search={{ category: 'hombre' }} style={footerLinkStyle}>
                                Hombre
                            </Link>
                            <Link to="/catalogo" search={{ category: 'mujer' }} style={footerLinkStyle}>
                                Mujer
                            </Link>
                            <Link to="/catalogo" search={{ category: 'unisex' }} style={footerLinkStyle}>
                                Unisex
                            </Link>
                        </Stack>
                    </Grid>

                    {/* Help & Legal */}
                    <Grid size={{ xs: 12, md: 3 }}>
                        <Typography
                            sx={{
                                fontSize: '0.6875rem',
                                letterSpacing: '0.18em',
                                textTransform: 'uppercase',
                                color: goldColor,
                                mb: 2.5,
                                fontWeight: 700,
                                fontFamily: 'var(--font-sans)',
                            }}
                        >
                            Ayuda
                        </Typography>
                        <Stack spacing={1.5}>
                            <Link to="/faq" style={footerLinkStyle}>
                                Preguntas frecuentes
                            </Link>
                            <Link to="/privacidad" style={footerLinkStyle}>
                                Política de privacidad
                            </Link>
                            <Link to="/terminos" style={footerLinkStyle}>
                                Términos y condiciones
                            </Link>
                            <Box
                                component="a"
                                href="mailto:boswardoficial@gmail.com"
                                sx={{
                                    fontSize: '0.875rem',
                                    color: alpha(whiteText, 0.5),
                                    textDecoration: 'none',
                                    fontFamily: 'var(--font-sans)',
                                    transition: 'color 0.25s ease',
                                    '&:hover': { color: goldColor },
                                }}
                            >
                                boswardoficial@gmail.com
                            </Box>
                        </Stack>
                    </Grid>
                </Grid>

                <Box
                    sx={{
                        mt: 8,
                        pt: 4,
                        borderTop: 1,
                        borderColor: alpha(whiteText, 0.1),
                        display: 'flex',
                        flexDirection: { xs: 'column', md: 'row' },
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 2,
                    }}
                >
                    <Typography sx={{ fontSize: '0.75rem', color: alpha(whiteText, 0.28), fontFamily: 'var(--font-sans)' }}>
                        © 2026 WARD Perfumería. Todos los derechos reservados.
                    </Typography>
                    <Typography
                        sx={{
                            fontSize: '10px',
                            color: alpha(whiteText, 0.18),
                            textTransform: 'uppercase',
                            letterSpacing: '0.2em',
                            fontFamily: 'var(--font-sans)',
                        }}
                    >
                        Crafted with passion
                    </Typography>
                </Box>
            </Container>
        </Box>
    );
};
