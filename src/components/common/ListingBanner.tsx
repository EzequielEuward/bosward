import { Box, Container, Typography, Chip, Stack } from '@mui/material';
import { Sparkles } from 'lucide-react';

interface ListingBannerProps {
  title: string;
  description?: string;
  bannerUrl?: string;
  bgColor?: string;
  logoUrl?: string;
  badgeLabel?: string;
  isBrandCover?: boolean;
}

export function ListingBanner({
  title,
  description,
  bannerUrl,
  bgColor,
  logoUrl,
  badgeLabel,
  isBrandCover = false,
}: ListingBannerProps) {
  const hasBannerImage = Boolean(bannerUrl && bannerUrl.trim());
  const effectiveBgColor = bgColor && bgColor.trim() ? bgColor : '#09090b';

  // Si es Carátula de Marca, mostramos un Hero Imponente y Premium
  if (isBrandCover) {
    return (
      <Box
        sx={{
          position: 'relative',
          width: '100%',
          minHeight: { xs: 340, sm: 460, md: 540 },
          display: 'flex',
          alignItems: 'center',
          bgcolor: effectiveBgColor,
          color: '#ffffff',
          overflow: 'hidden',
          mb: 4,
          borderBottom: '1px solid rgba(212, 175, 55, 0.2)',
          ...(hasBannerImage
            ? {
                backgroundImage: `linear-gradient(180deg, rgba(9,9,11,0.85) 0%, rgba(9,9,11,0.65) 50%, rgba(9,9,11,0.95) 100%), url(${bannerUrl})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }
            : {
                background:
                  'radial-gradient(ellipse at top, rgba(212,175,55,0.15) 0%, rgba(9,9,11,0.98) 70%), #09090b',
              }),
        }}
      >
        {/* Ambient Glow & Decorative Grid Overlay */}
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            backgroundImage:
              'radial-gradient(circle at 50% 30%, rgba(212,175,55,0.08) 0%, transparent 60%)',
            pointerEvents: 'none',
          }}
        />

        <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 2, py: { xs: 6, md: 8 } }}>
          <Stack
            direction={{ xs: 'column', md: 'row' }}
            alignItems={{ xs: 'flex-start', md: 'center' }}
            spacing={{ xs: 3, md: 5 }}
          >
            {logoUrl && (
              <Box
                sx={{
                  position: 'relative',
                  width: { xs: 90, sm: 120, md: 140 },
                  height: { xs: 90, sm: 120, md: 140 },
                  bgcolor: '#ffffff',
                  p: 2,
                  borderRadius: 2,
                  boxShadow: '0 20px 40px rgba(0,0,0,0.6), 0 0 0 1px rgba(212,175,55,0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <Box
                  component="img"
                  src={logoUrl}
                  alt={title}
                  sx={{
                    maxWidth: '100%',
                    maxHeight: '100%',
                    objectFit: 'contain',
                  }}
                />
              </Box>
            )}

            <Box sx={{ maxWidth: 850 }}>
              <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 2 }}>
                <Sparkles size={16} style={{ color: '#D4AF37' }} />
                <Chip
                  label={badgeLabel?.toUpperCase() || 'FIRMA EXCLUSIVA DE ALTA PERFUMERÍA'}
                  size="small"
                  sx={{
                    bgcolor: 'rgba(212, 175, 55, 0.15)',
                    color: '#D4AF37',
                    border: '1px solid rgba(212, 175, 55, 0.4)',
                    fontWeight: 800,
                    fontSize: 11,
                    letterSpacing: '0.12em',
                    borderRadius: 0,
                    px: 1,
                  }}
                />
              </Stack>

              <Typography
                variant="h1"
                fontWeight={900}
                sx={{
                  fontFamily: 'var(--font-serif)',
                  letterSpacing: '-0.03em',
                  fontSize: { xs: '2.8rem', sm: '4rem', md: '5.2rem' },
                  lineHeight: 1.05,
                  mb: 2,
                  color: '#ffffff',
                  textShadow: '0 4px 20px rgba(0,0,0,0.7)',
                }}
              >
                {title}
              </Typography>

              {/* Decorative Gold Line */}
              <Box
                sx={{
                  width: 80,
                  height: 3,
                  bgcolor: '#D4AF37',
                  mb: 2.5,
                  borderRadius: 1,
                }}
              />

              {description && (
                <Typography
                  variant="h6"
                  sx={{
                    color: 'rgba(255, 255, 255, 0.88)',
                    fontSize: { xs: '1rem', md: '1.2rem' },
                    lineHeight: 1.6,
                    fontWeight: 400,
                    maxWidth: 750,
                  }}
                >
                  {description}
                </Typography>
              )}
            </Box>
          </Stack>
        </Container>
      </Box>
    );
  }

  // Banner Estándar (utilizado cuando corresponda)
  return (
    <Box
      sx={{
        position: 'relative',
        width: '100%',
        bgcolor: effectiveBgColor,
        color: '#ffffff',
        overflow: 'hidden',
        mb: 4,
        border: '1px solid #27272a',
        borderTop: 'none',
        ...(hasBannerImage
          ? {
              backgroundImage: `linear-gradient(to right, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.4) 60%, rgba(0,0,0,0.2) 100%), url(${bannerUrl})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }
          : {}),
      }}
    >
      <Container maxWidth="xl" sx={{ py: { xs: 4, md: 6 } }}>
        <Stack direction={{ xs: 'column', sm: 'row' }} alignItems="flex-start" spacing={3}>
          {logoUrl && (
            <Box
              component="img"
              src={logoUrl}
              alt={title}
              sx={{
                width: { xs: 64, md: 80 },
                height: { xs: 64, md: 80 },
                objectFit: 'contain',
                bgcolor: '#ffffff',
                p: 1,
                border: '1px solid #3f3f46',
                flexShrink: 0,
              }}
            />
          )}

          <Box sx={{ maxWidth: 800 }}>
            {badgeLabel && (
              <Chip
                label={badgeLabel.toUpperCase()}
                size="small"
                sx={{
                  bgcolor: '#d4af37',
                  color: '#000000',
                  fontWeight: 800,
                  fontSize: 10,
                  letterSpacing: '0.08em',
                  mb: 1.5,
                  borderRadius: 0,
                }}
              />
            )}
            <Typography
              variant="h3"
              fontWeight={800}
              sx={{
                fontFamily: 'var(--font-serif)',
                letterSpacing: '-0.02em',
                fontSize: { xs: '1.8rem', sm: '2.5rem', md: '3rem' },
                lineHeight: 1.1,
                mb: 1.5,
                color: '#ffffff',
              }}
            >
              {title}
            </Typography>

            {description && (
              <Typography
                variant="body1"
                sx={{
                  color: 'rgba(255, 255, 255, 0.85)',
                  fontSize: { xs: '0.9rem', md: '1rem' },
                  lineHeight: 1.6,
                }}
              >
                {description}
              </Typography>
            )}
          </Box>
        </Stack>
      </Container>
    </Box>
  );
}
