import { useState, useEffect } from 'react'
import {
  Box,
  Paper,
  Typography,
  Switch,
  FormControlLabel,
  Stack,
  TextField,
  Button,
  Grid,
  MenuItem,
  IconButton,
  Divider,
  Alert,
  Snackbar,
  Chip,
  Card,
  CardContent,
} from '@mui/material'
import {
  Plus,
  Trash2,
  Save,
} from 'lucide-react'
import { useSiteAssets } from '@/contexts/SiteAssetsContext'
import { updateSiteAssetApi } from '@/api/site-assets.api'
import {
  TopAnnouncementBar,
  DEFAULT_ANNOUNCEMENT_CONFIG,
  type AnnouncementBarConfig,
  type AnnouncementEffect,
  type AnnouncementMessage,
} from '@/components/common/TopAnnouncementBar'

export function AnnouncementManagerComponent() {
  const { assets, refreshAssets } = useSiteAssets()

  const [config, setConfig] = useState<AnnouncementBarConfig>(DEFAULT_ANNOUNCEMENT_CONFIG)
  const [saving, setSaving] = useState(false)
  const [toastMessage, setToastMessage] = useState<string | null>(null)

  useEffect(() => {
    const raw = assets['announcement_bar_config']?.titleText || (typeof window !== 'undefined' ? localStorage.getItem('announcement_bar_config_local') : null)
    if (raw) {
      try {
        const parsed = JSON.parse(raw)
        setConfig({ ...DEFAULT_ANNOUNCEMENT_CONFIG, ...parsed })
      } catch (err) {
        console.warn('Could not parse stored announcement configuration:', err)
      }
    }
  }, [assets])

  const handleSave = async () => {
    setSaving(true)
    try {
      const jsonString = JSON.stringify(config)
      if (typeof window !== 'undefined') {
        localStorage.setItem('announcement_bar_config_local', jsonString)
      }
      await updateSiteAssetApi('announcement_bar_config', {
        titleText: jsonString,
        category: 'ui',
      })
      await refreshAssets()
      setToastMessage('¡Anuncios actualizados y aplicados exitosamente a la tienda!')
    } catch (err) {
      console.error('Error saving announcement config:', err)
      setToastMessage('Se guardó la configuración en local (servidor no disponible).')
    } finally {
      setSaving(false)
    }
  }

  const handleAddMessage = () => {
    const newMsg: AnnouncementMessage = {
      id: `msg-${Date.now()}`,
      text: 'NUEVA PROMOCIÓN O COMUNICADO ESPECIAL',
      highlight: 'NUEVA PROMOCIÓN',
      link: '/catalogo',
    }
    setConfig((prev) => ({
      ...prev,
      messages: [...prev.messages, newMsg],
    }))
  }

  const handleRemoveMessage = (id: string) => {
    setConfig((prev) => ({
      ...prev,
      messages: prev.messages.filter((m) => m.id !== id),
    }))
  }

  const handleUpdateMessage = (id: string, field: keyof AnnouncementMessage, val: string) => {
    setConfig((prev) => ({
      ...prev,
      messages: prev.messages.map((m) => (m.id === id ? { ...m, [field]: val } : m)),
    }))
  }

  return (
    <Box sx={{ maxWidth: 1200, mx: 'auto', p: { xs: 2, md: 4 } }}>
      {/* Header Title & CTA */}
      <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" alignItems={{ sm: 'center' }} spacing={2} sx={{ mb: 4 }}>
        <Box>
          <Typography variant="h4" fontWeight={800} sx={{ fontFamily: 'var(--font-sans)', letterSpacing: '-0.02em', color: '#09090b' }}>
            Anuncios
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
            Personaliza la cinta de anuncios animada de la parte superior de la tienda.
          </Typography>
        </Box>

        <Button
          variant="contained"
          onClick={handleSave}
          disabled={saving}
          startIcon={saving ? undefined : <Save size={18} />}
          sx={{
            bgcolor: '#000000',
            color: '#ffffff',
            borderRadius: 0,
            px: 4,
            py: 1.2,
            fontWeight: 800,
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            '&:hover': { bgcolor: '#27272a' },
          }}
        >
          {saving ? 'Guardando...' : 'Guardar y Aplicar'}
        </Button>
      </Stack>

      {/* LIVE INTERACTIVE PREVIEW - MINIMAL MONOCHROME */}
      <Paper
        elevation={0}
        sx={{
          mb: 5,
          p: 0,
          overflow: 'hidden',
          borderRadius: 0,
          border: '1px solid #27272a',
          bgcolor: '#000000',
          color: '#ffffff',
        }}
      >
        <Box sx={{ bgcolor: '#18181b', px: 3, py: 1.5, borderBottom: '1px solid #27272a', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Typography variant="subtitle2" fontWeight={800} sx={{ color: '#ffffff', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            Vista previa en vivo
          </Typography>

          <Chip
            label={config.enabled ? 'Anuncios Activados' : 'Anuncios Desactivados'}
            size="small"
            sx={{
              bgcolor: config.enabled ? '#22c55e' : '#ef4444',
              color: '#ffffff',
              fontWeight: 800,
              fontSize: 10,
              borderRadius: 0,
            }}
          />
        </Box>

        <Box sx={{ minHeight: 44, bgcolor: '#000000' }}>
          <TopAnnouncementBar overrideConfig={config} />
        </Box>
      </Paper>

      <Grid container spacing={4}>
        {/* Left Column: Animation & Colors Settings */}
        <Grid size={{ xs: 12, md: 5 }}>
          <Paper elevation={0} sx={{ p: 3, border: '1px solid #e4e4e7', borderRadius: 0, mb: 3 }}>
            <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
              Efectos y Animaciones
            </Typography>

            <Stack spacing={3}>
              <FormControlLabel
                control={
                  <Switch
                    checked={config.enabled}
                    onChange={(e) => setConfig({ ...config, enabled: e.target.checked })}
                    color="primary"
                  />
                }
                label={<Typography fontWeight={700}>Activar Banner de Anuncios</Typography>}
              />

              <Divider />

              <TextField
                select
                fullWidth
                label="Efecto de Transición"
                size="small"
                value={config.effect}
                onChange={(e) => setConfig({ ...config, effect: e.target.value as AnnouncementEffect })}
                InputProps={{ sx: { borderRadius: 0 } }}
              >
                <MenuItem value="marquee">Loop Infinito en Marquesina (Un Solo Anuncio)</MenuItem>
                <MenuItem value="fade">Transición Fade (Desvanecimiento Suave)</MenuItem>
                <MenuItem value="slide-up">Desplazamiento Vertical (Slide Up)</MenuItem>
                <MenuItem value="pulse">Destello Sutil (Pulso)</MenuItem>
                <MenuItem value="static">Estático Fijo</MenuItem>
              </TextField>

              <TextField
                select
                fullWidth
                label="Velocidad / Duración de Transición"
                size="small"
                value={config.speed}
                onChange={(e) => setConfig({ ...config, speed: Number(e.target.value) })}
                InputProps={{ sx: { borderRadius: 0 } }}
              >
                <MenuItem value={2}>Rápido (2 segundos)</MenuItem>
                <MenuItem value={4}>Estándar Recomendado (4 segundos)</MenuItem>
                <MenuItem value={6}>Pausado (6 segundos)</MenuItem>
                <MenuItem value={8}>Lento (8 segundos)</MenuItem>
              </TextField>
            </Stack>
          </Paper>

          {/* Color Palettes Card */}
          <Paper elevation={0} sx={{ p: 3, border: '1px solid #e4e4e7', borderRadius: 0 }}>
            <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
              Colores del Banner
            </Typography>

            <Grid container spacing={2}>
              <Grid size={{ xs: 12 }}>
                <TextField
                  select
                  fullWidth
                  label="Color de Fondo"
                  size="small"
                  value={config.bgColor}
                  onChange={(e) => setConfig({ ...config, bgColor: e.target.value })}
                  InputProps={{ sx: { borderRadius: 0 } }}
                >
                  <MenuItem value="#000000">Negro Puro (#000000)</MenuItem>
                  <MenuItem value="#0a0a0a">Negro Mate (#0a0a0a)</MenuItem>
                  <MenuItem value="#18181b">Gris Oscuro (#18181b)</MenuItem>
                  <MenuItem value="#d4af37">Dorado Luxury (#d4af37)</MenuItem>
                  <MenuItem value="#ffffff">Blanco (#ffffff)</MenuItem>
                </TextField>
              </Grid>

              <Grid size={{ xs: 6 }}>
                <TextField
                  fullWidth
                  label="Color del Texto"
                  size="small"
                  type="color"
                  value={config.textColor}
                  onChange={(e) => setConfig({ ...config, textColor: e.target.value })}
                  InputProps={{ sx: { borderRadius: 0, height: 40 } }}
                />
              </Grid>

              <Grid size={{ xs: 6 }}>
                <TextField
                  fullWidth
                  label="Color Texto Destacado"
                  size="small"
                  type="color"
                  value={config.highlightColor}
                  onChange={(e) => setConfig({ ...config, highlightColor: e.target.value })}
                  InputProps={{ sx: { borderRadius: 0, height: 40 } }}
                />
              </Grid>
            </Grid>
          </Paper>
        </Grid>

        {/* Right Column: Announcement Messages List */}
        <Grid size={{ xs: 12, md: 7 }}>
          <Paper elevation={0} sx={{ p: 3, border: '1px solid #e4e4e7', borderRadius: 0 }}>
            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
              <Typography variant="h6" fontWeight={700}>
                Mensajes Configurados ({config.messages.length})
              </Typography>
              <Button
                variant="outlined"
                size="small"
                onClick={handleAddMessage}
                startIcon={<Plus size={16} />}
                sx={{ color: '#000', borderColor: '#000', borderRadius: 0, fontWeight: 700 }}
              >
                Añadir Anuncio
              </Button>
            </Stack>

            <Stack spacing={2.5}>
              {config.messages.map((msg, index) => (
                <Card key={msg.id} elevation={0} sx={{ border: '1px solid #e4e4e7', borderRadius: 0, bgcolor: '#fafafa' }}>
                  <CardContent sx={{ p: 2.5 }}>
                    <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1.5 }}>
                      <Chip label={`Anuncio #${index + 1}`} size="small" sx={{ fontWeight: 800, borderRadius: 0, bgcolor: '#000000', color: '#ffffff' }} />
                      <IconButton size="small" onClick={() => handleRemoveMessage(msg.id)} sx={{ color: '#ef4444' }}>
                        <Trash2 size={16} />
                      </IconButton>
                    </Stack>

                    <Stack spacing={2}>
                      <TextField
                        fullWidth
                        label="Texto del Anuncio"
                        size="small"
                        value={msg.text}
                        onChange={(e) => handleUpdateMessage(msg.id, 'text', e.target.value)}
                        placeholder="ej: ENVÍO GRATIS EN COMPRAS SUPERIORES A $100"
                        InputProps={{ sx: { borderRadius: 0 } }}
                      />

                      <Grid container spacing={2}>
                        <Grid size={{ xs: 12, sm: 6 }}>
                          <TextField
                            fullWidth
                            label="Texto Destacado"
                            size="small"
                            value={msg.highlight || ''}
                            onChange={(e) => handleUpdateMessage(msg.id, 'highlight', e.target.value)}
                            placeholder="ej: ENVÍO GRATIS"
                            InputProps={{ sx: { borderRadius: 0 } }}
                          />
                        </Grid>
                        <Grid size={{ xs: 12, sm: 6 }}>
                          <TextField
                            fullWidth
                            label="Enlace Opcional"
                            size="small"
                            value={msg.link || ''}
                            onChange={(e) => handleUpdateMessage(msg.id, 'link', e.target.value)}
                            placeholder="ej: /catalogo o /quiz"
                            InputProps={{ sx: { borderRadius: 0 } }}
                          />
                        </Grid>
                      </Grid>
                    </Stack>
                  </CardContent>
                </Card>
              ))}
            </Stack>
          </Paper>
        </Grid>
      </Grid>

      {/* Toast Notification */}
      <Snackbar open={Boolean(toastMessage)} autoHideDuration={4000} onClose={() => setToastMessage(null)}>
        <Alert severity="success" sx={{ borderRadius: 0, fontWeight: 700 }}>
          {toastMessage}
        </Alert>
      </Snackbar>
    </Box>
  )
}
