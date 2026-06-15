import { Link } from '@tanstack/react-router';
import { motion, type Variants } from 'framer-motion';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import {
    Box,
    Container,
    Typography,
    Grid,
    Stack
} from '@mui/material';

const fadeUp: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i: number) => ({
        opacity: 1,
        y: 0,
        transition: {
            delay: i * 0.1,
            duration: 0.6,
            ease: "easeOut"
        }
    })
};

interface Category {
    label: string;
    image: string;
    val: "hombre" | "mujer" | "unisex";
}

const categories: Category[] = [
    {
        label: "Hombre",
        image: "https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=600&h=800&fit=crop",
        val: "hombre"
    },
    {
        label: "Mujer",
        image: "https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?w=600&h=800&fit=crop",
        val: "mujer"
    },
    {
        label: "Unisex",
        image: "https://images.unsplash.com/photo-1590736969955-71cc94901144?w=600&h=800&fit=crop",
        val: "unisex"
    },
];

export const ExplorCategorySection = () => {
    const goldColor = "#D4AF37";
    const secondaryBg = "#0a0a0a";

    return (
        <Box
            component="section"
            sx={{ py: 10, bgcolor: secondaryBg }}
        >
            <Container maxWidth="lg">
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeUp}
                    custom={0}
                >
                    <Typography
                        variant="h3"
                        component="h2"
                        textAlign="center"
                        sx={{
                            fontFamily: "var(--font-serif)",
                            mb: 7,
                            color: 'white',
                            fontWeight: 'bold'
                        }}
                    >
                        Explora por <Box component="span" sx={{ color: goldColor }}>Categoría</Box>
                    </Typography>
                </motion.div>

                <Grid container spacing={3}>
                    {categories.map((cat, i) => (
                        <Grid key={cat.label} size={{ xs: 12, md: 4 }}>
                            <motion.div
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                                variants={fadeUp}
                                custom={i + 1}
                            >
                                <Link
                                    to="/catalogo"
                                    search={{ category: cat.val }}
                                    style={{ textDecoration: 'none' }}
                                >
                                    <Box
                                        sx={{
                                            position: 'relative',
                                            aspectRatio: '3/4',
                                            overflow: 'hidden',
                                            borderRadius: 1,
                                            cursor: 'pointer',
                                            '&:hover .cat-image': { transform: 'scale(1.1)' },
                                            '&:hover .cat-text': { color: goldColor }
                                        }}
                                    >
                                        <Box
                                            component="img"
                                            className="cat-image"
                                            src={cat.image}
                                            alt={cat.label}
                                            sx={{
                                                width: '100%',
                                                height: '100%',
                                                objectFit: 'cover',
                                                transition: 'transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)',
                                            }}
                                        />

                                        <Box
                                            sx={{
                                                position: 'absolute',
                                                inset: 0,
                                                background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.3) 50%, transparent 100%)'
                                            }}
                                        />

                                        <Box
                                            sx={{
                                                position: 'absolute',
                                                bottom: 0,
                                                left: 0,
                                                right: 0,
                                                p: 4
                                            }}
                                        >
                                            <Typography
                                                variant="h4"
                                                component="h3"
                                                sx={{
                                                    fontFamily: "var(--font-serif)",
                                                    color: "white",
                                                    mb: 1,
                                                    fontSize: '1.75rem',
                                                    fontWeight: 600
                                                }}
                                            >
                                                {cat.label}
                                            </Typography>

                                            <Stack
                                                direction="row"
                                                alignItems="center"
                                                spacing={1}
                                                className="cat-text"
                                                sx={{
                                                    color: 'rgba(255,255,255,0.7)',
                                                    textTransform: 'uppercase',
                                                    fontSize: '0.75rem',
                                                    letterSpacing: '0.15em',
                                                    fontWeight: 700,
                                                    transition: 'color 0.3s ease'
                                                }}
                                            >
                                                <span>Explorar</span>
                                                <ArrowForwardIcon sx={{ fontSize: 16 }} />
                                            </Stack>
                                        </Box>
                                    </Box>
                                </Link>
                            </motion.div>
                        </Grid>
                    ))}
                </Grid>
            </Container>
        </Box>
    );
};