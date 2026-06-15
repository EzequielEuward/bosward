import { Link } from '@tanstack/react-router';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import {
    Box,
    Container,
    Typography,
    Grid,
    Button,
    alpha
} from '@mui/material';
import { usePerfumes } from '@/hooks/usePerfumes';
import { toProductList } from '@/lib/perfumeToProduct';
import { ProductCard } from '@/components/home/ProductCard';

const MotionBox = motion(Box);

export const ReplicSection = () => {
    const { data: perfumes } = usePerfumes();
    const replicas = toProductList(perfumes, { type: 'replica', limit: 3 });

    const goldColor = '#D4AF37';

    if (replicas.length === 0) return null;

    return (
        <Box
            component="section"
            sx={{
                py: 12,
                px: { xs: 3, lg: 4 },
                bgcolor: '#000000',
                color: '#FFFFFF',
            }}
        >
            <Container maxWidth="lg">
                <MotionBox
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    sx={{ textAlign: 'center', mb: 8 }}
                >
                    <Typography
                        component="span"
                        sx={{
                            color: goldColor,
                            fontSize: '0.75rem',
                            letterSpacing: '0.3em',
                            textTransform: 'uppercase',
                            fontWeight: 500,
                        }}
                    >
                        Premium
                    </Typography>
                    <Typography
                        variant="h2"
                        sx={{
                            fontFamily: 'var(--font-serif)',
                            fontSize: { xs: '1.875rem', md: '2.5rem' },
                            fontWeight: 'bold',
                            mt: 1.5,
                            color: '#FFFFFF',
                        }}
                    >
                        Réplicas de Alta Gama
                    </Typography>
                    <Typography
                        sx={{
                            mt: 2,
                            color: alpha('#FFFFFF', 0.6),
                            maxWidth: '38rem',
                            mx: 'auto',
                            lineHeight: 1.7,
                            fontSize: '0.9375rem',
                        }}
                    >
                        Mismas pirámides olfativas, misma calidad. Accede a las fragancias más
                        exclusivas del mundo a un precio justo.
                    </Typography>
                </MotionBox>

                <Grid container spacing={4}>
                    {replicas.map((product, i) => (
                        <Grid key={product.id} size={{ xs: 12, sm: 6, lg: 4 }}>
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: i * 0.12 }}
                            >
                                <ProductCard product={product} variant="dark" />
                            </motion.div>
                        </Grid>
                    ))}
                </Grid>

                <MotionBox
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 }}
                    sx={{ textAlign: 'center', mt: 8 }}
                >
                    <Link to="/catalogo" search={{ type: 'replica' }} style={{ textDecoration: 'none' }}>
                        <Button
                            variant="outlined"
                            endIcon={<ArrowRight size={16} />}
                            sx={{
                                height: 50,
                                px: 5,
                                color: '#FFFFFF',
                                borderColor: alpha('#FFFFFF', 0.25),
                                borderRadius: 0,
                                fontSize: '0.75rem',
                                fontFamily: 'var(--font-sans)',
                                letterSpacing: '0.15em',
                                textTransform: 'uppercase',
                                '&:hover': {
                                    borderColor: '#FFFFFF',
                                    bgcolor: alpha('#FFFFFF', 0.07),
                                },
                            }}
                        >
                            Ver todas las réplicas
                        </Button>
                    </Link>
                </MotionBox>
            </Container>
        </Box>
    );
};
