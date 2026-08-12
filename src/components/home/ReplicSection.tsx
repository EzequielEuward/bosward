import { Link } from '@tanstack/react-router';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Button,
  Stack,
  alpha,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import { usePerfumes } from '@/hooks/usePerfumes';
import { toProductList } from '@/lib/perfumeToProduct';
import { ProductCard } from '@/components/home/ProductCard';
import { useSiteAssets } from '@/contexts/SiteAssetsContext';

const MotionBox = motion(Box);

export const ReplicSection = () => {
  const { data: perfumes } = usePerfumes();
  const { getAssetUrl, getAssetTitle, getAssetSubtitle } = useSiteAssets();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  // 2 replicas on mobile, 3 on desktop
  const limit = isMobile ? 2 : 3;
  const replicas = toProductList(perfumes, { type: 'replica', limit });

  const goldColor = '#D4AF37';
  const promoBannerBg = getAssetUrl(
    'banner_promo',
    'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&q=80&w=1200'
  );
  const bannerTitle = getAssetTitle('banner_promo', 'Colección Exclusiva de Réplicas VIP');
  const bannerSubtitle = getAssetSubtitle(
    'banner_promo',
    'La misma fijación y elegancia a un precio accesible.'
  );

  return (
    <Box
      component="section"
      sx={{
        py: { xs: 8, md: 12 },
        px: { xs: 2, lg: 4 },
        bgcolor: '#09090b',
        color: '#FFFFFF',
      }}
    >
      <Container maxWidth="lg">
        {/* Featured Banner Card driven by Site Assets */}
        <MotionBox
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          sx={{
            position: 'relative',
            borderRadius: 0,
            overflow: 'hidden',
            mb: { xs: 5, md: 8 },
            minHeight: { xs: 220, md: 320 },
            display: 'flex',
            alignItems: 'center',
            border: '1px solid rgba(212, 175, 55, 0.25)',
            boxShadow: '0 16px 40px rgba(0,0,0,0.5)',
          }}
        >
          <Box
            component="img"
            src={promoBannerBg}
            alt={bannerTitle}
            sx={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              filter: 'brightness(0.65) contrast(1.1)',
            }}
          />
          <Box
            sx={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(to right, rgba(9,9,11,0.95) 0%, rgba(9,9,11,0.6) 60%, transparent 100%)',
            }}
          />
          <Box sx={{ position: 'relative', zIndex: 2, p: { xs: 3, md: 6 }, maxWidth: 650 }}>
            <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 1.5 }}>
              <Sparkles size={16} style={{ color: goldColor }} />
              <Typography
                sx={{
                  color: goldColor,
                  fontSize: { xs: '0.6875rem', md: '0.75rem' },
                  letterSpacing: '0.25em',
                  textTransform: 'uppercase',
                  fontWeight: 700,
                }}
              >
                PROMO DESTACADA
              </Typography>
            </Stack>
            <Typography
              variant="h3"
              sx={{
                fontFamily: 'var(--font-serif)',
                fontWeight: 700,
                fontSize: { xs: '1.4rem', md: '2.5rem' },
                color: 'white',
                mb: 1,
                lineHeight: 1.2,
              }}
            >
              {bannerTitle}
            </Typography>
            <Typography
              sx={{
                color: 'rgba(255,255,255,0.85)',
                fontSize: { xs: '0.875rem', md: '1.1rem' },
                mb: 2.5,
                lineHeight: 1.4,
              }}
            >
              {bannerSubtitle}
            </Typography>
            <Link to="/catalogo" search={{ type: 'replica' }} style={{ textDecoration: 'none' }}>
              <Button
                variant="contained"
                endIcon={<ArrowRight size={16} />}
                sx={{
                  bgcolor: goldColor,
                  color: 'black',
                  fontWeight: 700,
                  px: { xs: 2.5, md: 3.5 },
                  py: { xs: 1, md: 1.25 },
                  fontSize: { xs: '0.8125rem', md: '0.875rem' },
                  borderRadius: 0,
                  '&:hover': { bgcolor: '#F3E5AB' },
                }}
              >
                Ver Colección
              </Button>
            </Link>
          </Box>
        </MotionBox>

        <MotionBox
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          sx={{ textAlign: 'center', mb: { xs: 4, md: 6 } }}
        >
          <Typography
            component="span"
            sx={{
              color: goldColor,
              fontSize: '0.75rem',
              letterSpacing: '0.3em',
              textTransform: 'uppercase',
              fontWeight: 600,
            }}
          >
            SELECCIÓN PREMIUM
          </Typography>
          <Typography
            variant="h2"
            sx={{
              fontFamily: 'var(--font-serif)',
              fontSize: { xs: '1.6rem', md: '2.5rem' },
              fontWeight: 'bold',
              mt: 1,
              color: '#FFFFFF',
            }}
          >
            Réplicas de Alta Gama
          </Typography>
          <Typography
            sx={{
              mt: 1.5,
              color: alpha('#FFFFFF', 0.65),
              maxWidth: '38rem',
              mx: 'auto',
              lineHeight: 1.6,
              fontSize: { xs: '0.875rem', md: '0.9375rem' },
            }}
          >
            Mismas pirámides olfativas, misma fijación. Accede a las fragancias más
            exclusivas del mundo a un precio accesible.
          </Typography>
        </MotionBox>

        {replicas.length > 0 && (
          <Grid container spacing={{ xs: 1.5, sm: 2, md: 4 }}>
            {replicas.map((product, i) => (
              <Grid key={product.id} size={{ xs: 6, sm: 6, md: 4 }}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.12 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <ProductCard product={product} variant="dark" />
                </motion.div>
              </Grid>
            ))}
          </Grid>
        )}

        <MotionBox
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          sx={{ textAlign: 'center', mt: 7 }}
        >
          <Link to="/catalogo" search={{ type: 'replica' }} style={{ textDecoration: 'none' }}>
            <Button
              variant="outlined"
              endIcon={<ArrowRight size={16} />}
              sx={{
                height: 48,
                px: 4,
                color: '#FFFFFF',
                borderColor: alpha('#FFFFFF', 0.3),
                borderRadius: 3,
                fontSize: '0.8125rem',
                fontFamily: 'var(--font-sans)',
                fontWeight: 600,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                '&:hover': {
                  borderColor: '#FFFFFF',
                  bgcolor: alpha('#FFFFFF', 0.1),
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
