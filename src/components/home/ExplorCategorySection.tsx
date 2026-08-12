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
import { useSiteAssets } from '@/contexts/SiteAssetsContext';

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

export const ExplorCategorySection = () => {
  const { getAssetUrl } = useSiteAssets();
  const goldColor = "#D4AF37";
  const secondaryBg = "#09090b";

  const categories = [
    {
      label: "Originales",
      image: getAssetUrl('category_originales', 'https://images.unsplash.com/photo-1547887537-6158d64c35b3?auto=format&fit=crop&q=80&w=800'),
      val: "hombre",
      search: { type: 'original' as const },
    },
    {
      label: "Réplicas Premium",
      image: getAssetUrl('category_replicas', 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&q=80&w=800'),
      val: "mujer",
      search: { type: 'replica' as const },
    },
    {
      label: "Colección Unisex",
      image: getAssetUrl('category_unisex', 'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&q=80&w=800'),
      val: "unisex",
      search: { category: 'unisex' as const },
    },
  ];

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

        <Grid container spacing={{ xs: 2, md: 3 }}>
          {categories.map((cat, i) => (
            <Grid key={cat.label} size={{ xs: 12, sm: 6, md: 4 }}>
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                custom={i + 1}
                whileTap={{ scale: 0.97 }}
              >
                <Link
                  to="/catalogo"
                  search={cat.search as any}
                  style={{ textDecoration: 'none' }}
                >
                  <Box
                    sx={{
                      position: 'relative',
                      aspectRatio: { xs: '16/9', sm: '3/4' },
                      overflow: 'hidden',
                      borderRadius: 0,
                      cursor: 'pointer',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      '&:hover .cat-image': { transform: 'scale(1.08)' },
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
                        background: 'linear-gradient(to top, rgba(9,9,11,0.92) 0%, rgba(9,9,11,0.3) 60%, transparent 100%)'
                      }}
                    />

                    <Box
                      sx={{
                        position: 'absolute',
                        bottom: 0,
                        left: 0,
                        right: 0,
                        p: { xs: 2.5, md: 4 }
                      }}
                    >
                      <Typography
                        variant="h4"
                        component="h3"
                        sx={{
                          fontFamily: "var(--font-serif)",
                          color: "white",
                          mb: 0.5,
                          fontSize: { xs: '1.25rem', md: '1.75rem' },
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
                          color: 'rgba(255,255,255,0.75)',
                          textTransform: 'uppercase',
                          fontSize: { xs: '0.6875rem', md: '0.75rem' },
                          letterSpacing: '0.15em',
                          fontWeight: 700,
                          transition: 'color 0.3s ease'
                        }}
                      >
                        <span>Explorar Colección</span>
                        <ArrowForwardIcon sx={{ fontSize: 14 }} />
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