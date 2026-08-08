import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Paper,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Stack,
  Chip,
  Alert,
  Snackbar,
} from '@mui/material';
import { Type, Sparkles, Check, RefreshCw } from 'lucide-react';
import { useSiteAssets } from '@/contexts/SiteAssetsContext';
import { updateSiteAssetApi } from '@/api/site-assets.api';

const AVAILABLE_TITLE_FONTS = [
  'Playfair Display',
  'Inter',
  'Geist',
  'Poppins',
  'Manrope',
  'Plus Jakarta Sans',
  'IBM Plex Sans',
  'Montserrat',
  'Cinzel',
  'Roboto',
];

const AVAILABLE_BODY_FONTS = [
  'Inter',
  'Geist',
  'Poppins',
  'Manrope',
  'Plus Jakarta Sans',
  'IBM Plex Sans',
  'Montserrat',
  'Roboto',
];

export function TypographyManagerPage() {
  const { assets, refreshAssets } = useSiteAssets();

  const [primaryFont, setPrimaryFont] = useState<string>('Playfair Display');
  const [secondaryFont, setSecondaryFont] = useState<string>('Inter');
  const [baseSize, setBaseSize] = useState<string>('16');
  const [titleWeight, setTitleWeight] = useState<string>('700');
  const [bodyWeight, setBodyWeight] = useState<string>('400');
  const [letterSpacing, setLetterSpacing] = useState<string>('0.02');

  const [saving, setSaving] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    if (assets['typography_primary_font']?.url) {
      setPrimaryFont(assets['typography_primary_font'].url);
    }
    if (assets['typography_secondary_font']?.url) {
      setSecondaryFont(assets['typography_secondary_font'].url);
    }
    if (assets['typography_base_size']?.url) {
      setBaseSize(assets['typography_base_size'].url);
    }
    if (assets['typography_title_weight']?.url) {
      setTitleWeight(assets['typography_title_weight'].url);
    }
    if (assets['typography_body_weight']?.url) {
      setBodyWeight(assets['typography_body_weight'].url);
    }
    if (assets['typography_letter_spacing']?.url) {
      setLetterSpacing(assets['typography_letter_spacing'].url);
    }
  }, [assets]);

  const handleSave = async () => {
    setSaving(true);
    try {
      await updateSiteAssetApi('typography_primary_font', { url: primaryFont, titleText: primaryFont });
      await updateSiteAssetApi('typography_secondary_font', { url: secondaryFont, titleText: secondaryFont });
      await updateSiteAssetApi('typography_base_size', { url: baseSize, titleText: baseSize });
      await updateSiteAssetApi('typography_title_weight', { url: titleWeight, titleText: titleWeight });
      await updateSiteAssetApi('typography_body_weight', { url: bodyWeight, titleText: bodyWeight });
      await updateSiteAssetApi('typography_letter_spacing', { url: letterSpacing, titleText: letterSpacing });

      await refreshAssets();
      setToastMessage('¡Configuración tipográfica guardada con éxito!');
    } catch (error) {
      console.error('Error al guardar tipografía:', error);
      setToastMessage('Ocurrió un error al guardar la configuración tipográfica.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <Box sx={{ py: 4, px: { xs: 2, md: 4 } }}>
      <Container maxWidth="xl">
        {/* Header */}
        <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
          <Box>
            <Stack direction="row" alignItems="center" spacing={1.5} sx={{ mb: 0.5 }}>
              <Type size={24} style={{ color: '#000000' }} />
              <Typography variant="h4" fontWeight={800} sx={{ color: '#09090b', letterSpacing: '-0.02em', fontFamily: 'var(--font-sans)' }}>
                Apariencia · Tipografía Global
              </Typography>
            </Stack>
            <Typography variant="body2" color="text.secondary">
              Personaliza el sistema tipográfico de la plataforma. Los cambios se aplican automáticamente en la tienda pública y el BackOffice.
            </Typography>
          </Box>

          <Button
            variant="contained"
            size="small"
            onClick={handleSave}
            disabled={saving}
            startIcon={saving ? <RefreshCw size={14} className="animate-spin" /> : <Check size={14} />}
            sx={{
              bgcolor: '#000000',
              color: '#ffffff',
              fontWeight: 700,
              fontSize: '0.75rem',
              px: 2,
              py: 0.6,
              borderRadius: 0,
              boxShadow: 'none',
              '&:hover': { bgcolor: '#27272a' },
            }}
          >
            {saving ? 'Guardando...' : 'Guardar Cambios'}
          </Button>
        </Box>

        <Grid container spacing={4}>
          {/* Controls */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Paper
              elevation={0}
              sx={{
                p: 3.5,
                borderRadius: 0,
                border: '1px solid #e4e4e7',
                bgcolor: '#ffffff',
              }}
            >
              <Typography variant="h6" fontWeight={700} sx={{ mb: 3, display: 'flex', alignItems: 'center', gap: 1 }}>
                <Sparkles size={18} style={{ color: '#000000' }} /> Parámetros Tipográficos
              </Typography>

              <Stack spacing={3}>
                {/* Primary Font */}
                <FormControl fullWidth size="small">
                  <InputLabel>Fuente Principal (Títulos / Encabezados)</InputLabel>
                  <Select
                    value={primaryFont}
                    label="Fuente Principal (Títulos / Encabezados)"
                    onChange={(e) => setPrimaryFont(e.target.value)}
                    sx={{ borderRadius: 0 }}
                  >
                    {AVAILABLE_TITLE_FONTS.map((font) => (
                      <MenuItem key={font} value={font} style={{ fontFamily: `"${font}", serif` }}>
                        {font}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>

                {/* Secondary Font */}
                <FormControl fullWidth size="small">
                  <InputLabel>Fuente Secundaria (Cuerpo de Texto & Botones)</InputLabel>
                  <Select
                    value={secondaryFont}
                    label="Fuente Secundaria (Cuerpo de Texto & Botones)"
                    onChange={(e) => setSecondaryFont(e.target.value)}
                    sx={{ borderRadius: 0 }}
                  >
                    {AVAILABLE_BODY_FONTS.map((font) => (
                      <MenuItem key={font} value={font} style={{ fontFamily: `"${font}", sans-serif` }}>
                        {font}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>

                <Grid container spacing={2}>
                  {/* Base size */}
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <FormControl fullWidth size="small">
                      <InputLabel>Tamaño Base (px)</InputLabel>
                      <Select
                        value={baseSize}
                        label="Tamaño Base (px)"
                        onChange={(e) => setBaseSize(e.target.value)}
                        sx={{ borderRadius: 0 }}
                      >
                        <MenuItem value="14">14px - Compacto</MenuItem>
                        <MenuItem value="15">15px - Estándar</MenuItem>
                        <MenuItem value="16">16px - Recomendado</MenuItem>
                        <MenuItem value="17">17px - Cómodo</MenuItem>
                        <MenuItem value="18">18px - Amplio</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>

                  {/* Title Weight */}
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <FormControl fullWidth size="small">
                      <InputLabel>Peso de Títulos</InputLabel>
                      <Select
                        value={titleWeight}
                        label="Peso de Títulos"
                        onChange={(e) => setTitleWeight(e.target.value)}
                        sx={{ borderRadius: 0 }}
                      >
                        <MenuItem value="500">Medium (500)</MenuItem>
                        <MenuItem value="600">SemiBold (600)</MenuItem>
                        <MenuItem value="700">Bold (700)</MenuItem>
                        <MenuItem value="800">ExtraBold (800)</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>

                  {/* Body Weight */}
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <FormControl fullWidth size="small">
                      <InputLabel>Peso de Cuerpo</InputLabel>
                      <Select
                        value={bodyWeight}
                        label="Peso de Cuerpo"
                        onChange={(e) => setBodyWeight(e.target.value)}
                        sx={{ borderRadius: 0 }}
                      >
                        <MenuItem value="300">Light (300)</MenuItem>
                        <MenuItem value="400">Regular (400)</MenuItem>
                        <MenuItem value="500">Medium (500)</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>

                  {/* Letter Spacing */}
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <FormControl fullWidth size="small">
                      <InputLabel>Espaciado entre Letras</InputLabel>
                      <Select
                        value={letterSpacing}
                        label="Espaciado entre Letras"
                        onChange={(e) => setLetterSpacing(e.target.value)}
                        sx={{ borderRadius: 0 }}
                      >
                        <MenuItem value="0.00">Normal (0em)</MenuItem>
                        <MenuItem value="0.02">Sutil (0.02em)</MenuItem>
                        <MenuItem value="0.05">Elegante (0.05em)</MenuItem>
                        <MenuItem value="0.10">Amplio (0.10em)</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>
                </Grid>
              </Stack>
            </Paper>
          </Grid>

          {/* Live Preview */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Paper
              elevation={0}
              sx={{
                p: 4,
                borderRadius: 0,
                bgcolor: '#000000',
                color: '#ffffff',
                border: '1px solid #18181b',
              }}
            >
              <Typography variant="overline" sx={{ color: '#ffffff', letterSpacing: '0.2em', fontWeight: 700, display: 'block', mb: 2 }}>
                VISTA PREVIA EN TIEMPO REAL
              </Typography>

              <Box sx={{ borderBottom: '1px solid rgba(255,255,255,0.15)', pb: 3, mb: 3 }}>
                <Typography
                  sx={{
                    fontFamily: `"${primaryFont}", serif`,
                    fontSize: `${Number(baseSize) * 2.2}px`,
                    fontWeight: titleWeight,
                    letterSpacing: `${letterSpacing}em`,
                    lineHeight: 1.15,
                    color: '#ffffff',
                    mb: 1,
                  }}
                >
                  WARD Alta Perfumería
                </Typography>

                <Typography
                  sx={{
                    fontFamily: `"${secondaryFont}", sans-serif`,
                    fontSize: `${baseSize}px`,
                    fontWeight: bodyWeight,
                    color: 'rgba(255, 255, 255, 0.8)',
                    lineHeight: 1.6,
                  }}
                >
                  Descubre las notas olfativas más exclusivas del mundo. Fragancias diseñadas para expresar elegancia y presencia única.
                </Typography>
              </Box>

              <Stack spacing={2}>
                <Box>
                  <Typography
                    sx={{
                      fontFamily: `"${primaryFont}", serif`,
                      fontSize: `${Number(baseSize) * 1.3}px`,
                      fontWeight: titleWeight,
                      color: '#ffffff',
                      mb: 0.5,
                    }}
                  >
                    Baccarat Rouge 540 Alternative
                  </Typography>
                  <Typography
                    sx={{
                      fontFamily: `"${secondaryFont}", sans-serif`,
                      fontSize: `${Number(baseSize) * 0.875}px`,
                      fontWeight: bodyWeight,
                      color: 'rgba(255, 255, 255, 0.65)',
                    }}
                  >
                    Salida: Jazmín & Azafrán · Corazón: Amberwood · Base: Resina de Abeto
                  </Typography>
                </Box>

                <Stack direction="row" spacing={2} alignItems="center" sx={{ pt: 2 }}>
                  <Button
                    variant="contained"
                    sx={{
                      bgcolor: '#ffffff',
                      color: '#000000',
                      fontFamily: `"${secondaryFont}", sans-serif`,
                      fontSize: `${Number(baseSize) * 0.875}px`,
                      fontWeight: 700,
                      borderRadius: 0,
                      px: 3,
                      py: 1,
                      '&:hover': { bgcolor: '#e4e4e7' },
                    }}
                  >
                    Comprar Ahora
                  </Button>

                  <Chip
                    label="RÉPLICA VIP"
                    sx={{
                      bgcolor: 'rgba(255, 255, 255, 0.1)',
                      color: '#ffffff',
                      fontFamily: `"${secondaryFont}", sans-serif`,
                      fontSize: '11px',
                      fontWeight: 700,
                      letterSpacing: '0.1em',
                      borderRadius: 0,
                      border: '1px solid rgba(255, 255, 255, 0.3)',
                    }}
                  />
                </Stack>
              </Stack>
            </Paper>
          </Grid>
        </Grid>

        {/* Toast */}
        <Snackbar
          open={Boolean(toastMessage)}
          autoHideDuration={4000}
          onClose={() => setToastMessage(null)}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        >
          <Alert onClose={() => setToastMessage(null)} severity="info" sx={{ width: '100%', borderRadius: 0 }}>
            {toastMessage}
          </Alert>
        </Snackbar>
      </Container>
    </Box>
  );
}
