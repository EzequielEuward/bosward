import { Box, Container, Typography, Chip, Stack } from '@mui/material';

interface ListingBannerProps {
  title: string;
  description?: string;
  bannerUrl?: string;
  bgColor?: string;
  logoUrl?: string;
  badgeLabel?: string;
}

export function ListingBanner({
  title,
  description,
  bannerUrl,
  bgColor,
  logoUrl,
  badgeLabel,
}: ListingBannerProps) {
  const hasBannerImage = Boolean(bannerUrl && bannerUrl.trim());
  const effectiveBgColor = bgColor && bgColor.trim() ? bgColor : '#18181b';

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
