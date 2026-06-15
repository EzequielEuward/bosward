import { Box, Button, Container, Grid, Typography } from "@mui/material";
import { motion } from "framer-motion";
import { usePerfumes } from "@/hooks/usePerfumes";
import { toProductList } from "@/lib/perfumeToProduct";
import ProductCard from "../products/Products";
import { Link } from "@tanstack/react-router";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
        opacity: 1,
        y: 0,
        transition: {
            delay: i * 0.1,
            duration: 0.5,
        },
    }),
};

export const BestSellingSection = () => {
    const { data: perfumes } = usePerfumes();
    const bestsellers = toProductList(perfumes, { limit: 6 });

    if (bestsellers.length === 0) return null;

    return (
        <Box sx={{ py: 10, bgcolor: 'background.paper' }}>
            <Container maxWidth="lg">
                <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }}>
                    <Box textAlign="center" mb={7}>
                        <motion.div variants={fadeUp} custom={0}>
                            <Typography variant="h3" component="h2" sx={{ fontFamily: 'var(--font-serif)', fontWeight: 600, mb: 1 }}>
                                Los Más <Box component="span" sx={{ color: "var(--color-gold)" }}>Vendidos</Box>
                            </Typography>
                        </motion.div>
                        <motion.div variants={fadeUp} custom={1}>
                            <Typography variant="body1" color="text.secondary" sx={{ maxWidth: "32rem", mx: "auto" }}>
                                Descubre las fragancias favoritas de nuestros clientes
                            </Typography>
                        </motion.div>
                    </Box>
                </motion.div>

                <Grid container spacing={3}>
                    {bestsellers.map((product, i) => (
                        <Grid size={{ xs: 12, sm: 6, lg: 4 }} key={product.id}>
                            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={i}>
                                <ProductCard product={product} />
                            </motion.div>
                        </Grid>
                    ))}
                </Grid>

                <Box textAlign="center" mt={5}>
                    <Link to="/catalogo">
                        <Button
                            endIcon={<ArrowForwardIcon sx={{ fontSize: 16 }} />}
                            sx={{
                                color: 'var(--color-gold)',
                                fontFamily: 'var(--font-sans)',
                                letterSpacing: '0.05em',
                                textTransform: 'uppercase',
                                '&:hover': { color: 'var(--color-gold-dark)' }
                            }}
                        >
                            Ver todo el catálogo
                        </Button>
                    </Link>
                </Box>
            </Container>
        </Box>
    );
};