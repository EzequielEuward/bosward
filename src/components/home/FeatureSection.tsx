
import { motion } from "framer-motion";
import {
    Box,
    Container,
    Typography,
    Grid,
} from "@mui/material";
import { usePerfumes } from "@/hooks/usePerfumes";
import { toProductList } from "@/lib/perfumeToProduct";
import { ProductCard } from "@/components/home";

const MotionBox = motion(Box);

export const FeaturedSection = () => {
    const { data: perfumes } = usePerfumes();
    const featured = toProductList(perfumes, { type: "original", limit: 4 });

    if (featured.length === 0) return null;

    return (
        <Box
            component="section"
            sx={{ py: 12, px: { xs: 3, lg: 4 } }}
        >
            <Container maxWidth="lg">
                <MotionBox
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    sx={{
                        textAlign: 'center',
                        mb: 8,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center'
                    }}
                >
                    <Typography
                        component="span"
                        sx={{
                            color: '#D4AF37',
                            fontSize: '0.75rem',
                            letterSpacing: '0.3em',
                            textTransform: 'uppercase',
                            fontWeight: 500
                        }}
                    >
                        Colección
                    </Typography>

                    <Typography
                        variant="h2"
                        sx={{
                            fontFamily: 'var(--font-serif)',
                            fontSize: { xs: '1.875rem', md: '2.25rem' },
                            fontWeight: 'bold',
                            mt: 1.5,
                            lineHeight: 1.2
                        }}
                    >
                        Fragancias Originales
                    </Typography>

                    <Typography
                        variant="body1"
                        color="text.secondary"
                        sx={{
                            mt: 2,
                            maxWidth: 'sm',
                            lineHeight: 1.6
                        }}
                    >
                        Composiciones únicas creadas por nuestros maestros perfumistas con
                        los ingredientes más exclusivos del mundo.
                    </Typography>
                </MotionBox>

                <Grid container spacing={3}>
                    {featured.map((product, i) => (
                        <Grid
                            key={product.id}
                            size={{ xs: 12, sm: 6, lg: 3 }}
                        >
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: i * 0.1 }}
                            >
                                <ProductCard product={product} />
                            </motion.div>
                        </Grid>
                    ))}
                </Grid>
            </Container>
        </Box>
    );
}