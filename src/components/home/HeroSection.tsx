import { Link } from '@tanstack/react-router';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Box, Typography, Button, Container, Stack, Chip } from '@mui/material';
import { useSiteAssets } from '@/contexts/SiteAssetsContext';

export function HeroSection() {
  const { getAssetUrl, getAssetTitle, getAssetSubtitle } = useSiteAssets();

  const heroBg = getAssetUrl('hero_main', '/hero-perfume.jpg');
  const heroTitle = getAssetTitle('hero_main', 'Descubre Tu Esencia Única');
  const heroSubtitle = getAssetSubtitle(
    'hero_main',
    'Fragancias originales y réplicas premium seleccionadas con la más alta exigencia. Cada perfume cuenta una historia.'
  );

  return (
    <Box
      component="section"
      sx={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
        bgcolor: '#09090b',
        pt: { xs: 8, md: 0 },
      }}
    >
      {/* Background Image Layer with Gradient */}
      <Box sx={{ position: 'absolute', inset: 0, zIndex: 1 }}>
        <Box
          component="img"
          src={heroBg}
          alt="Alta Perfumería BOSWARD"
          sx={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center',
            filter: 'brightness(0.7) contrast(1.1)',
            transition: 'opacity 0.6s ease-in-out',
          }}
        />
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(circle at 30% 30%, rgba(9, 9, 11, 0.4) 0%, rgba(9, 9, 11, 0.85) 100%)',
          }}
        />
      </Box>

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 10 }}>
        <Box sx={{ maxWidth: '720px' }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            <Chip
              icon={<Sparkles size={14} style={{ color: '#D4AF37' }} />}
              label="ALTA PERFUMERÍA & RÉPLICAS PREMIUM"
              sx={{
                bgcolor: 'rgba(212, 175, 55, 0.15)',
                color: '#F3E5AB',
                border: '1px solid rgba(212, 175, 55, 0.3)',
                backdropFilter: 'blur(8px)',
                fontWeight: 600,
                letterSpacing: '0.15em',
                fontSize: '0.75rem',
                mb: 3,
                px: 1,
                borderRadius: 0,
              }}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          >
            <Typography
              variant="h1"
              sx={{
                fontFamily: '"Playfair Display", Georgia, serif',
                fontSize: { xs: '2.75rem', sm: '4rem', md: '5.25rem' },
                fontWeight: 700,
                color: 'white',
                lineHeight: 1.1,
                mb: 3,
                letterSpacing: '-0.02em',
                textShadow: '0 4px 24px rgba(0, 0, 0, 0.5)',
              }}
            >
              {heroTitle.includes('Esencia') ? (
                <>
                  {heroTitle.split('Esencia')[0]}
                  <Box
                    component="span"
                    className="gold-gradient-text"
                    sx={{ fontStyle: 'italic', pr: 1 }}
                  >
                    Esencia
                  </Box>
                  {heroTitle.split('Esencia')[1]}
                </>
              ) : (
                heroTitle
              )}
            </Typography>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
          >
            <Typography
              variant="body1"
              sx={{
                color: 'rgba(255, 255, 255, 0.85)',
                fontSize: { xs: '1.05rem', md: '1.25rem' },
                maxWidth: '560px',
                mb: 5,
                lineHeight: 1.6,
                fontWeight: 400,
              }}
            >
              {heroSubtitle}
            </Typography>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: 'easeOut' }}
          >
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2.5}>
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
                    bgcolor: '#D4AF37',
                    color: '#000000',
                    px: 4,
                    py: 1.75,
                    fontSize: '1rem',
                    fontWeight: 700,
                    borderRadius: 0,
                    boxShadow: '0 0 24px rgba(212, 175, 55, 0.4)',
                    '&:hover': {
                      bgcolor: '#F3E5AB',
                      boxShadow: '0 0 32px rgba(212, 175, 55, 0.6)',
                    },
                  }}
                >
                  Explorar Originales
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
                    py: 1.75,
                    fontSize: '1rem',
                    fontWeight: 600,
                    borderRadius: 0,
                    backdropFilter: 'blur(8px)',
                    bgcolor: 'rgba(255, 255, 255, 0.05)',
                    '&:hover': {
                      borderColor: '#ffffff',
                      bgcolor: 'rgba(255, 255, 255, 0.15)',
                    },
                  }}
                >
                  Réplicas Premium
                </Button>
              </Link>
            </Stack>
          </motion.div>
        </Box>
      </Container>

      {/* Scroll indicator */}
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
          gap: 1.5,
          zIndex: 10,
        }}
      >
        <Typography
          sx={{
            color: 'rgba(255,255,255,0.5)',
            fontSize: '11px',
            letterSpacing: '0.25em',
            textTransform: 'uppercase',
            fontWeight: 600,
          }}
        >
          Desplazar
        </Typography>
        <Box
          component={motion.div}
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          sx={{
            width: '2px',
            height: '28px',
            borderRadius: 0,
            background: 'linear-gradient(to bottom, #D4AF37, transparent)',
          }}
        />
      </Box>
    </Box>
  );
}