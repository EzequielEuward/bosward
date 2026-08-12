import { Box, Button, Container, Grid, Typography, useTheme, useMediaQuery } from "@mui/material";
import { motion, AnimatePresence } from "framer-motion";
import { usePerfumes } from "@/hooks/usePerfumes";
import { toProductList } from "@/lib/perfumeToProduct";
import { ProductCard } from "./ProductCard";
import { Link } from "@tanstack/react-router";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.08,
      duration: 0.4,
      ease: "easeOut",
    },
  }),
};

export const BestSellingSection = () => {
  const { data: perfumes } = usePerfumes();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  
  // Show 4 products on mobile, 6 on desktop for cleaner UI
  const limit = isMobile ? 4 : 6;
  const bestsellers = toProductList(perfumes, { limit });

  return (
    <Box sx={{ py: { xs: 6, md: 10 }, bgcolor: 'background.paper' }}>
      <Container maxWidth="lg">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <Box textAlign="center" mb={{ xs: 4, md: 7 }}>
            <motion.div variants={fadeUp} custom={0}>
              <Typography variant="h3" component="h2" sx={{ fontFamily: 'var(--font-serif)', fontWeight: 600, fontSize: { xs: '1.75rem', md: '2.5rem' }, mb: 1 }}>
                Los Más <Box component="span" sx={{ color: "var(--color-gold)" }}>Vendidos</Box>
              </Typography>
            </motion.div>
            <motion.div variants={fadeUp} custom={1}>
              <Typography variant="body1" color="text.secondary" sx={{ maxWidth: "32rem", mx: "auto", fontSize: { xs: '0.875rem', md: '1rem' } }}>
                Descubre las fragancias favoritas de nuestros clientes
              </Typography>
            </motion.div>
          </Box>
        </motion.div>

        <Grid container spacing={{ xs: 1.5, sm: 2, md: 3 }}>
          <AnimatePresence mode="popLayout">
            {bestsellers.map((product, i) => (
              <Grid size={{ xs: 6, sm: 6, md: 4 }} key={product.id}>
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUp}
                  custom={i}
                  whileTap={{ scale: 0.98 }}
                >
                  <ProductCard product={product} variant="light" />
                </motion.div>
              </Grid>
            ))}
          </AnimatePresence>
        </Grid>

        <Box textAlign="center" mt={{ xs: 3.5, md: 5 }}>
          <Link to="/catalogo" style={{ textDecoration: 'none' }}>
            <Button
              endIcon={<ArrowForwardIcon sx={{ fontSize: 16 }} />}
              sx={{
                color: 'var(--color-gold)',
                fontFamily: 'var(--font-sans)',
                fontWeight: 700,
                fontSize: { xs: '0.8125rem', md: '0.875rem' },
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