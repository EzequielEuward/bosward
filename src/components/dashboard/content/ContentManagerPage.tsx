import React, { useEffect, useState } from 'react';
import { Link } from '@tanstack/react-router';
import {
  Box,
  Container,
  Typography,
  Paper,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Tabs,
  Tab,
  Stack,
  Alert,
  CircularProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
  InputAdornment,
  TextField,
  Grid,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
} from '@mui/material';
import {
  Image as ImageIcon,
  UploadCloud,
  CheckCircle2,
  RefreshCw,
  Search,
  Megaphone,
  Link as LinkIcon,
  Maximize2,
  AlertTriangle,
  Save,
  Edit2,
  MoreVertical,
  Code,
} from 'lucide-react';
import {
  getAllSiteAssetsApi,
  updateSiteAssetApi,
  uploadMediaApi,
  type SiteAsset,
} from '@/api/site-assets.api';
import { useSiteAssets } from '@/contexts/SiteAssetsContext';

export function ContentManagerPage() {
  const [assets, setAssets] = useState<SiteAsset[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [uploadingKey, setUploadingKey] = useState<string | null>(null);
  const [feedbackMsg, setFeedbackMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [previewModalUrl, setPreviewModalUrl] = useState<string | null>(null);

  // Large Edit Section & Confirmation states
  const [editAsset, setEditAsset] = useState<SiteAsset | null>(null);
  const [confirmPublishOpen, setConfirmPublishOpen] = useState<boolean>(false);
  const [savingAsset, setSavingAsset] = useState<boolean>(false);

  // Minimalist 3-dots Menu State
  const [menuAnchorEl, setMenuAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedMenuAsset, setSelectedMenuAsset] = useState<SiteAsset | null>(null);

  const { refreshAssets } = useSiteAssets();

  const fetchAssets = async () => {
    setLoading(true);
    try {
      const data = await getAllSiteAssetsApi();
      setAssets(data);
    } catch (err: any) {
      setFeedbackMsg({
        type: 'error',
        text: 'Error al cargar el catálogo de contenidos.',
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAssets();
  }, []);

  const handleOpenMenu = (event: React.MouseEvent<HTMLElement>, asset: SiteAsset) => {
    setMenuAnchorEl(event.currentTarget);
    setSelectedMenuAsset(asset);
  };

  const handleCloseMenu = () => {
    setMenuAnchorEl(null);
  };

  const handleFileUpload = async (assetKey: string, file: File) => {
    const asset = assets.find((a) => a.key === assetKey);
    if (!asset) return;

    // 1. Size validation (max 8MB)
    const fileMb = file.size / (1024 * 1024);
    if (fileMb > 8) {
      setFeedbackMsg({
        type: 'error',
        text: `El archivo supera el tamaño máximo permitido (${fileMb.toFixed(1)} MB > 8 MB).`,
      });
      return;
    }

    setUploadingKey(assetKey);
    setFeedbackMsg(null);

    try {
      const uploaded = await uploadMediaApi(file);
      if (!uploaded.url) throw new Error('No se obtuvo la URL de la imagen');

      const updated = await updateSiteAssetApi(assetKey, {
        url: uploaded.url,
        publicId: uploaded.public_id || undefined,
      });

      setAssets((prev) => prev.map((a) => (a.key === assetKey ? updated : a)));
      if (editAsset && editAsset.key === assetKey) {
        setEditAsset(updated);
      }

      await refreshAssets();

      setFeedbackMsg({
        type: 'success',
        text: `¡Imagen de "${asset.label}" (Hook: ${asset.key}) actualizada correctamente!`,
      });
    } catch (err: any) {
      setFeedbackMsg({
        type: 'error',
        text: err?.response?.data?.message || 'Error al subir la imagen.',
      });
    } finally {
      setUploadingKey(null);
    }
  };

  const handleExecutePublish = async () => {
    if (!editAsset) return;
    setSavingAsset(true);
    try {
      const updated = await updateSiteAssetApi(editAsset.key, {
        url: editAsset.url,
        titleText: editAsset.titleText,
        subtitleText: editAsset.subtitleText,
      });

      setAssets((prev) => prev.map((a) => (a.key === editAsset.key ? updated : a)));
      await refreshAssets();

      setFeedbackMsg({
        type: 'success',
        text: `¡Contenido de "${editAsset.label}" (Hook: ${editAsset.key}) guardado y publicado en vivo!`,
      });
      setConfirmPublishOpen(false);
      setEditAsset(null);
    } catch (err: any) {
      setFeedbackMsg({
        type: 'error',
        text: 'Error al publicar los cambios.',
      });
    } finally {
      setSavingAsset(false);
    }
  };

  const filteredAssets = assets.filter((asset) => {
    const matchesCategory =
      selectedCategory === 'all' || asset.category === selectedCategory;
    const matchesQuery =
      asset.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
      asset.key.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (asset.location && asset.location.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (asset.titleText && asset.titleText.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesQuery;
  });

  return (
    <Box sx={{ p: { xs: 2, md: 4 }, bgcolor: '#f4f4f5', minHeight: '100vh' }}>
      <Container maxWidth="xl" disableGutters>
        {/* Header */}
        <Box sx={{ mb: 3.5, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
          <Box>
            <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 0.5 }}>
              <Chip
                icon={<Code size={13} style={{ color: '#ffffff' }} />}
                label="CMS POSITIONS & HOOKS"
                sx={{ bgcolor: '#000000', color: '#ffffff', fontWeight: 800, fontSize: '10px', borderRadius: 0 }}
              />
            </Stack>
            <Typography variant="h5" fontWeight={800} sx={{ letterSpacing: '-0.02em', color: '#09090b', fontFamily: 'var(--font-sans)' }}>
              Banners (Posiciones & Multimedia)
            </Typography>
            <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.8125rem' }}>
              Control total de posiciones, imágenes y banners vinculados a Hooks dinámicos de la base de datos.
            </Typography>
          </Box>

        </Box>

        {/* Quick Access Card for Announcement Bar Ticker */}
        <Paper
          elevation={0}
          sx={{
            p: 2.5,
            mb: 3.5,
            bgcolor: '#000000',
            color: '#ffffff',
            borderRadius: 0,
            border: '2px solid #d4af37',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 2,
          }}
        >
          <Box>
            <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 0.5 }}>
              <Megaphone size={18} style={{ color: '#d4af37' }} />
              <Typography variant="subtitle1" fontWeight={800} sx={{ color: '#d4af37', letterSpacing: '0.05em' }}>
                ANUNCIOS DE ENCABEZADO (BANNER SUPERIOR ANIMADO)
              </Typography>
            </Stack>
            <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.85rem' }}>
              Configura los anuncios animados (Marquesina, Fade, Slide Up, Pulse), textos, enlaces y colores de la cinta superior.
            </Typography>
          </Box>

          <Button
            component={Link}
            to="/dashboard/announcement"
            variant="contained"
            sx={{
              bgcolor: '#d4af37',
              color: '#000000',
              fontWeight: 800,
              fontSize: '0.8rem',
              borderRadius: 0,
              px: 3,
              py: 1,
              '&:hover': { bgcolor: '#f59e0b' },
            }}
          >
            Configurar Cinta de Anuncios ➔
          </Button>
        </Paper>

        {/* Feedback Alert */}
        {feedbackMsg && (
          <Alert
            severity={feedbackMsg.type}
            onClose={() => setFeedbackMsg(null)}
            sx={{ mb: 3, borderRadius: 0 }}
          >
            {feedbackMsg.text}
          </Alert>
        )}

        {/* Minimalist Filter Toolbar */}
        <Paper elevation={0} sx={{ p: 1.5, mb: 3, borderRadius: 0, border: '1px solid #e4e4e7', bgcolor: '#ffffff' }}>
          <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} justifyContent="space-between" alignItems="center">
            <Tabs
              value={selectedCategory}
              onChange={(_, val) => setSelectedCategory(val)}
              variant="scrollable"
              scrollButtons="auto"
              sx={{
                minHeight: 36,
                '& .MuiTab-root': {
                  textTransform: 'none',
                  fontWeight: 600,
                  fontSize: '0.8125rem',
                  borderRadius: 0,
                  minHeight: 36,
                  px: 1.75,
                  py: 0.5,
                  mr: 0.5,
                  color: '#52525b',
                  transition: 'all 0.15s ease',
                  '&:hover': { bgcolor: '#f4f4f5', color: '#09090b' },
                  '&.Mui-selected': {
                    color: '#ffffff !important',
                    bgcolor: '#18181b !important',
                    fontWeight: 700,
                  },
                },
                '& .MuiTabs-indicator': { display: 'none' },
              }}
            >
              <Tab label="Todos los Hooks" value="all" />
              <Tab label="Identidad de Marca" value="identity" />
              <Tab label="Home: Hero" value="hero" />
              <Tab label="Home: Banners" value="banners" />
              <Tab label="Home: Categorías" value="categories" />
              <Tab label="Autenticación" value="auth" />
              <Tab label="Layout & Footer" value="ui" />
            </Tabs>

            <TextField
              size="small"
              placeholder="Buscar por Hook ID o título..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              sx={{ width: { xs: '100%', md: 260 } }}
              InputProps={{
                sx: { borderRadius: 0, height: 36, fontSize: '0.8125rem' },
                startAdornment: (
                  <InputAdornment position="start">
                    <Search size={15} style={{ color: '#71717a' }} />
                  </InputAdornment>
                ),
              }}
            />
          </Stack>
        </Paper>

        {/* Content Table List */}
        {loading ? (
          <Box sx={{ py: 8, textAlign: 'center' }}>
            <CircularProgress size={32} sx={{ color: '#000000', mb: 1.5 }} />
            <Typography variant="caption" color="text.secondary" display="block">
              Cargando catálogo de Hooks dinámicos...
            </Typography>
          </Box>
        ) : filteredAssets.length === 0 ? (
          <Box sx={{ py: 6, textAlign: 'center', bgcolor: 'white', borderRadius: 0, border: '1px solid #e4e4e7' }}>
            <Typography variant="body2" color="text.secondary">
              No se encontraron Hooks para el filtro seleccionado.
            </Typography>
          </Box>
        ) : (
          <TableContainer component={Paper} elevation={0} sx={{ borderRadius: 0, border: '1px solid #e4e4e7', bgcolor: '#ffffff' }}>
            <Table size="small">
              <TableHead>
                <TableRow sx={{ bgcolor: '#18181b' }}>
                  <TableCell width={90} align="center" sx={{ color: '#ffffff', fontWeight: 700, fontSize: '0.75rem', textTransform: 'uppercase', py: 1.25 }}>
                    Vista Previa
                  </TableCell>
                  <TableCell sx={{ color: '#ffffff', fontWeight: 700, fontSize: '0.75rem', textTransform: 'uppercase', py: 1.25 }}>
                    Hook ID / Ubicación
                  </TableCell>
                  <TableCell sx={{ color: '#ffffff', fontWeight: 700, fontSize: '0.75rem', textTransform: 'uppercase', py: 1.25 }}>
                    Módulo
                  </TableCell>
                  <TableCell sx={{ color: '#ffffff', fontWeight: 700, fontSize: '0.75rem', textTransform: 'uppercase', py: 1.25 }}>
                    Título Principal
                  </TableCell>
                  <TableCell width={90} align="center" sx={{ color: '#ffffff', fontWeight: 700, fontSize: '0.75rem', textTransform: 'uppercase', py: 1.25 }}>
                    Estado
                  </TableCell>
                  <TableCell width={60} align="right" sx={{ color: '#ffffff', fontWeight: 700, fontSize: '0.75rem', textTransform: 'uppercase', py: 1.25 }}>
                    Acción
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredAssets.map((asset) => (
                  <TableRow key={asset.key} hover sx={{ '&:hover': { bgcolor: '#f4f4f5' } }}>
                    {/* Centered Thumbnail */}
                    <TableCell align="center" sx={{ py: 1 }}>
                      <Box
                        sx={{
                          width: 60,
                          height: 42,
                          bgcolor: '#f4f4f5',
                          border: '1px solid #e4e4e7',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          overflow: 'hidden',
                          mx: 'auto',
                        }}
                      >
                        <Box
                          component="img"
                          src={asset.url}
                          alt={asset.label}
                          sx={{
                            maxWidth: '100%',
                            maxHeight: '100%',
                            objectFit: 'contain',
                            p: 0.25,
                          }}
                        />
                      </Box>
                    </TableCell>

                    {/* Hook ID & Label */}
                    <TableCell sx={{ py: 1 }}>
                      <Typography variant="subtitle2" fontWeight={700} sx={{ color: '#09090b', lineHeight: 1.2, fontSize: '0.8125rem' }}>
                        {asset.label}
                      </Typography>
                      <Typography variant="caption" sx={{ color: '#3f3f46', fontFamily: 'monospace', fontWeight: 700, fontSize: '10px', bgcolor: '#f4f4f5', px: 0.75, py: 0.2, border: '1px solid #e4e4e7', display: 'inline-block', mt: 0.4 }}>
                        Hook: {asset.key}
                      </Typography>
                    </TableCell>

                    {/* Module Category Chip */}
                    <TableCell sx={{ py: 1 }}>
                      <Chip
                        label={asset.category.toUpperCase()}
                        size="small"
                        sx={{ fontSize: '8px', fontWeight: 800, bgcolor: '#f4f4f5', color: '#3f3f46', borderRadius: 0, height: 18 }}
                      />
                    </TableCell>

                    {/* Title */}
                    <TableCell sx={{ py: 1 }}>
                      <Typography variant="body2" fontWeight={600} sx={{ color: asset.titleText ? '#09090b' : '#a1a1aa', fontSize: '0.8125rem', fontStyle: asset.titleText ? 'normal' : 'italic' }}>
                        {asset.titleText ? `"${asset.titleText}"` : 'Sin título asignado'}
                      </Typography>
                    </TableCell>

                    {/* Status: Activo */}
                    <TableCell align="center" sx={{ py: 1 }}>
                      <Chip
                        label="Activo"
                        size="small"
                        sx={{
                          fontSize: '10px',
                          fontWeight: 700,
                          height: 20,
                          bgcolor: '#000000',
                          color: '#ffffff',
                          borderRadius: 0,
                        }}
                      />
                    </TableCell>

                    {/* Minimalist 3-Dots Menu */}
                    <TableCell align="right" sx={{ py: 1 }}>
                      <IconButton
                        size="small"
                        onClick={(e) => handleOpenMenu(e, asset)}
                        sx={{ color: '#3f3f46', '&:hover': { bgcolor: '#e4e4e7', color: '#000000' } }}
                      >
                        <MoreVertical size={16} />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}

        {/* Minimalist 3-Dots Dropdown Menu */}
        <Menu
          anchorEl={menuAnchorEl}
          open={Boolean(menuAnchorEl)}
          onClose={handleCloseMenu}
          PaperProps={{
            elevation: 0,
            sx: {
              borderRadius: 0,
              mt: 0.5,
              minWidth: 160,
              border: '1px solid #e4e4e7',
              boxShadow: '0 4px 16px rgba(0,0,0,0.08)',
            },
          }}
          transformOrigin={{ horizontal: 'right', vertical: 'top' }}
          anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
        >
          <MenuItem
            onClick={() => {
              if (selectedMenuAsset) setEditAsset({ ...selectedMenuAsset });
              handleCloseMenu();
            }}
            sx={{ py: 1, fontSize: '0.8125rem', fontWeight: 600 }}
          >
            <ListItemIcon><Edit2 size={15} style={{ color: '#000000' }} /></ListItemIcon>
            <ListItemText primary="Editar Contenido" />
          </MenuItem>

          <MenuItem
            onClick={() => {
              if (selectedMenuAsset) setPreviewModalUrl(selectedMenuAsset.url);
              handleCloseMenu();
            }}
            sx={{ py: 1, fontSize: '0.8125rem' }}
          >
            <ListItemIcon><Maximize2 size={15} style={{ color: '#52525b' }} /></ListItemIcon>
            <ListItemText primary="Ver Imagen" />
          </MenuItem>
        </Menu>

        {/* Full Image Preview Modal */}
        <Dialog open={Boolean(previewModalUrl)} onClose={() => setPreviewModalUrl(null)} maxWidth="md" fullWidth PaperProps={{ sx: { borderRadius: 0 } }}>
          <DialogTitle sx={{ fontWeight: 700 }}>Vista Previa de Imagen</DialogTitle>
          <DialogContent dividers sx={{ textAlign: 'center', bgcolor: '#000000' }}>
            {previewModalUrl && (
              <Box
                component="img"
                src={previewModalUrl}
                alt="Preview Full"
                sx={{ maxWidth: '100%', maxHeight: '70vh', objectFit: 'contain' }}
              />
            )}
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setPreviewModalUrl(null)} sx={{ borderRadius: 0, color: '#000' }}>Cerrar</Button>
          </DialogActions>
        </Dialog>

        {/* DEDICATED LARGE EDITING PANEL WITH HOOK PREVIEW */}
        <Dialog
          open={Boolean(editAsset) && !confirmPublishOpen}
          onClose={() => setEditAsset(null)}
          maxWidth="lg"
          fullWidth
          PaperProps={{ sx: { borderRadius: 0, minHeight: 520 } }}
        >
          <DialogTitle sx={{ fontWeight: 800, fontFamily: 'var(--font-sans)', borderBottom: '1px solid #e4e4e7', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Box>
              <Typography variant="h6" fontWeight={800} sx={{ color: '#09090b', lineHeight: 1.2 }}>
                Edición de Hook: {editAsset?.label}
              </Typography>
              <Typography variant="caption" sx={{ color: '#3f3f46', fontFamily: 'monospace', fontWeight: 700 }}>
                Hook ID: {editAsset?.key}
              </Typography>
            </Box>
            <Chip
              label={editAsset?.category?.toUpperCase()}
              size="small"
              sx={{ bgcolor: '#000000', color: '#ffffff', fontWeight: 800, borderRadius: 0 }}
            />
          </DialogTitle>

          <DialogContent dividers sx={{ p: 4 }}>
            {editAsset && (
              <Grid container spacing={4}>
                {/* Left Side: Large Centered Image Frame */}
                <Grid size={{ xs: 12, md: 5 }}>
                  <Typography variant="subtitle2" fontWeight={700} sx={{ mb: 1.5, color: '#09090b' }}>
                    Vista Previa del Hook Visual
                  </Typography>

                  <Box
                    sx={{
                      width: '100%',
                      height: 260,
                      bgcolor: '#18181b',
                      border: '1px solid #e4e4e7',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      position: 'relative',
                      overflow: 'hidden',
                      mb: 2,
                    }}
                  >
                    <Box
                      component="img"
                      src={editAsset.url}
                      alt={editAsset.label}
                      sx={{
                        maxWidth: '100%',
                        maxHeight: '100%',
                        objectFit: 'contain',
                        p: 1.5,
                      }}
                    />
                  </Box>

                  <Button
                    component="label"
                    variant="outlined"
                    fullWidth
                    startIcon={
                      uploadingKey === editAsset.key ? (
                        <CircularProgress size={16} color="inherit" />
                      ) : (
                        <UploadCloud size={16} />
                      )
                    }
                    disabled={uploadingKey === editAsset.key}
                    sx={{
                      borderRadius: 0,
                      fontWeight: 700,
                      py: 1,
                      borderColor: '#000000',
                      color: '#000000',
                      mb: 2,
                      '&:hover': { bgcolor: '#f4f4f5' },
                    }}
                  >
                    {uploadingKey === editAsset.key ? 'Subiendo...' : 'Subir Nueva Imagen'}
                    <input
                      type="file"
                      hidden
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) handleFileUpload(editAsset.key, file);
                      }}
                    />
                  </Button>

                  <Paper elevation={0} sx={{ p: 2, bgcolor: '#fafafa', border: '1px solid #e4e4e7', borderRadius: 0 }}>
                    <Typography variant="caption" fontWeight={700} sx={{ color: '#09090b', display: 'block', mb: 0.5 }}>
                      📐 REQUISITOS DEL HOOK
                    </Typography>
                    <Typography variant="caption" color="text.secondary" display="block">
                      • Medida: <strong>{editAsset.recommendedWidth}x{editAsset.recommendedHeight}px</strong>
                    </Typography>
                    <Typography variant="caption" color="text.secondary" display="block">
                      • Formatos: <strong>{editAsset.allowedFormats}</strong> (Máx {editAsset.maxWeightKb} KB)
                    </Typography>
                  </Paper>
                </Grid>

                {/* Right Side: Full Text Controls */}
                <Grid size={{ xs: 12, md: 7 }}>
                  <Typography variant="subtitle2" fontWeight={700} sx={{ mb: 1.5, color: '#09090b' }}>
                    Contenido Vinculado al Hook
                  </Typography>

                  <Stack spacing={2.5}>
                    <TextField
                      label="Título Principal"
                      fullWidth
                      size="small"
                      value={editAsset.titleText || ''}
                      onChange={(e) => setEditAsset({ ...editAsset, titleText: e.target.value })}
                      placeholder="Ej: Descubre Tu Esencia Única"
                      InputProps={{ sx: { borderRadius: 0 } }}
                    />

                    <TextField
                      label="Subtítulo / Descripción Corta"
                      fullWidth
                      size="small"
                      multiline
                      rows={4}
                      value={editAsset.subtitleText || ''}
                      onChange={(e) => setEditAsset({ ...editAsset, subtitleText: e.target.value })}
                      placeholder="Ej: Fragancias originales y réplicas premium..."
                      InputProps={{ sx: { borderRadius: 0 } }}
                    />

                    <TextField
                      label="URL Directa de Imagen"
                      fullWidth
                      size="small"
                      value={editAsset.url}
                      onChange={(e) => setEditAsset({ ...editAsset, url: e.target.value })}
                      InputProps={{
                        sx: { borderRadius: 0 },
                        startAdornment: (
                          <InputAdornment position="start">
                            <LinkIcon size={16} />
                          </InputAdornment>
                        ),
                      }}
                    />
                  </Stack>
                </Grid>
              </Grid>
            )}
          </DialogContent>

          <DialogActions sx={{ p: 2, px: 3, bgcolor: '#fafafa', borderTop: '1px solid #e4e4e7', display: 'flex', justifyContent: 'space-between' }}>
            <Button onClick={() => setEditAsset(null)} sx={{ color: 'text.secondary', borderRadius: 0 }}>
              Cancelar
            </Button>
            <Button
              onClick={() => setConfirmPublishOpen(true)}
              variant="contained"
              startIcon={<Save size={16} />}
              sx={{ bgcolor: '#000000', color: '#ffffff', fontWeight: 700, borderRadius: 0, px: 3, py: 0.9, '&:hover': { bgcolor: '#27272a' } }}
            >
              Guardar y Publicar
            </Button>
          </DialogActions>
        </Dialog>

        {/* DOUBLE CONFIRMATION DIALOG */}
        <Dialog open={confirmPublishOpen} onClose={() => setConfirmPublishOpen(false)} maxWidth="xs" fullWidth PaperProps={{ sx: { borderRadius: 0, p: 1 } }}>
          <DialogTitle sx={{ fontWeight: 800, display: 'flex', alignItems: 'center', gap: 1, color: '#000000' }}>
            <AlertTriangle size={20} style={{ color: '#ef4444' }} />
            Confirmar Publicación
          </DialogTitle>
          <DialogContent>
            <Typography variant="body2" sx={{ color: '#09090b', fontWeight: 600, mb: 1 }}>
              ¿Publicar cambios para el Hook "{editAsset?.key}"?
            </Typography>
            <Typography variant="caption" sx={{ color: '#71717a', display: 'block', lineHeight: 1.5, bgcolor: '#f4f4f5', p: 1.5, borderLeft: '3px solid #000000' }}>
              Los datos se guardarán en la base de datos y se mostrarán inmediatamente en la tienda pública.
            </Typography>
          </DialogContent>
          <DialogActions sx={{ p: 2, flexDirection: 'column', gap: 1 }}>
            <Button
              variant="contained"
              fullWidth
              onClick={handleExecutePublish}
              disabled={savingAsset}
              sx={{ bgcolor: '#000000', color: '#ffffff', fontWeight: 700, py: 1, borderRadius: 0, '&:hover': { bgcolor: '#27272a' } }}
            >
              {savingAsset ? 'Guardando...' : 'Sí, Publicar Cambios'}
            </Button>
            <Button
              variant="outlined"
              fullWidth
              onClick={() => setConfirmPublishOpen(false)}
              sx={{ borderRadius: 0, borderColor: '#e4e4e7', color: '#71717a' }}
            >
              Cancelar
            </Button>
          </DialogActions>
        </Dialog>
      </Container>
    </Box>
  );
}

export default ContentManagerPage;
