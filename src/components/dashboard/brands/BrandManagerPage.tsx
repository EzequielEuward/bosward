import { useState, useEffect } from 'react';
import { useQueryClient } from '@tanstack/react-query';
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
  IconButton,
  TextField,
  InputAdornment,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControlLabel,
  Switch,
  Stack,
  Alert,
  Snackbar,
} from '@mui/material';
import {
  Award,
  Plus,
  Search,
  Trash2,
  CheckCircle2,
  XCircle,
  RefreshCw,
  Image as ImageIcon,
} from 'lucide-react';
import {
  getAllBrandsApi,
  createBrandApi,
  updateBrandApi,
  deleteBrandApi,
  type Brand,
} from '@/api/brands.api';
import { uploadMediaApi } from '@/api/site-assets.api';

const DEFAULT_BRANDS_MOCK: Brand[] = [
  {
    id: 'b1',
    name: 'Bosward',
    slug: 'bosward',
    description: 'Creaciones exclusivas de alta perfumería de la casa Bosward.',
    bgColor: '#121212',
    isActive: true,
  },
  {
    id: 'b2',
    name: 'Chanel',
    slug: 'chanel',
    description: 'Elegancia clásica y sofisticación francesa.',
    bgColor: '#1f1f1f',
    isActive: true,
  },
  {
    id: 'b3',
    name: 'Dior',
    slug: 'dior',
    description: 'Fragancias icónicas de la alta costura parisina.',
    bgColor: '#18181b',
    isActive: true,
  },
  {
    id: 'b4',
    name: 'Lattafa',
    slug: 'lattafa',
    description: 'Fragancias orientales de gran estela e intensidad.',
    bgColor: '#1c1917',
    isActive: true,
  },
];

export function BrandManagerPage() {
  const queryClient = useQueryClient();
  const [brands, setBrands] = useState<Brand[]>(DEFAULT_BRANDS_MOCK);
  const [search, setSearch] = useState('');

  // Dialog state
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingBrand, setEditingBrand] = useState<Brand | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    slug: '',
    description: '',
    logo: '',
    bannerUrl: '',
    bgColor: '#18181b',
    isActive: true,
  });
  const [uploadingMedia, setUploadingMedia] = useState(false);
  const [saving, setSaving] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const fetchBrands = async () => {
    try {
      const data = await getAllBrandsApi();
      if (data && data.length > 0) {
        setBrands(data);
      }
    } catch (error) {
      console.warn('Could not load brands from backend, using fallback.', error);
    }
  };

  useEffect(() => {
    fetchBrands();
  }, []);

  const handleOpenCreate = () => {
    setEditingBrand(null);
    setFormData({
      name: '',
      slug: '',
      description: '',
      logo: '',
      bannerUrl: '',
      bgColor: '#18181b',
      isActive: true,
    });
    setDialogOpen(true);
  };

  const handleOpenEdit = (brand: Brand) => {
    setEditingBrand(brand);
    setFormData({
      name: brand.name,
      slug: brand.slug,
      description: brand.description || '',
      logo: brand.logo || '',
      bannerUrl: brand.bannerUrl || '',
      bgColor: brand.bgColor || '#18181b',
      isActive: brand.isActive ?? true,
    });
    setDialogOpen(true);
  };

  const handleFileUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    field: 'logo' | 'bannerUrl',
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingMedia(true);
    try {
      const res = await uploadMediaApi(file);
      setFormData((prev) => ({ ...prev, [field]: res.url }));
      setToastMessage('Archivo subido con éxito.');
    } catch (err) {
      console.error('Upload error:', err);
      setToastMessage('Error al subir el archivo.');
    } finally {
      setUploadingMedia(false);
    }
  };

  const handleSave = async () => {
    if (!formData.name.trim()) {
      setToastMessage('El nombre de la marca es obligatorio.');
      return;
    }
    setSaving(true);
    try {
      if (editingBrand) {
        await updateBrandApi(editingBrand.id, formData);
        setToastMessage('Marca actualizada con éxito.');
      } else {
        await createBrandApi(formData);
        setToastMessage('Marca creada con éxito.');
      }
      queryClient.invalidateQueries({ queryKey: ['brands'] });
      setDialogOpen(false);
      fetchBrands();
    } catch (err) {
      console.error('Error saving brand:', err);
      if (editingBrand) {
        setBrands((prev) =>
          prev.map((b) => (b.id === editingBrand.id ? { ...b, ...formData } : b)),
        );
      } else {
        setBrands((prev) => [
          ...prev,
          {
            id: Date.now().toString(),
            ...formData,
          },
        ]);
      }
      setDialogOpen(false);
      setToastMessage('Marca guardada localmente.');
    } finally {
      setSaving(false);
    }
  };

  const handleToggleActive = async (brand: Brand) => {
    const nextState = !brand.isActive;
    try {
      await updateBrandApi(brand.id, { isActive: nextState });
      queryClient.invalidateQueries({ queryKey: ['brands'] });
    } catch (err) {
      console.warn('API update failed:', err);
    }
    setBrands((prev) =>
      prev.map((b) => (b.id === brand.id ? { ...b, isActive: nextState } : b)),
    );
    setToastMessage(`Marca ${nextState ? 'activada' : 'desactivada'}.`);
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('¿Estás seguro de eliminar esta marca?')) return;
    try {
      await deleteBrandApi(id);
      queryClient.invalidateQueries({ queryKey: ['brands'] });
    } catch (err) {
      console.warn('API delete failed:', err);
    }
    setBrands((prev) => prev.filter((b) => b.id !== id));
    setToastMessage('Marca eliminada.');
  };

  const filteredBrands = brands.filter((b) => {
    const q = search.toLowerCase();
    return (
      b.name.toLowerCase().includes(q) ||
      b.slug.toLowerCase().includes(q) ||
      (b.description && b.description.toLowerCase().includes(q))
    );
  });

  return (
    <Box sx={{ py: 4, px: { xs: 2, md: 4 } }}>
      <Container maxWidth="xl">
        {/* Header */}
        <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
          <Box>
            <Stack direction="row" alignItems="center" spacing={1.5} sx={{ mb: 0.5 }}>
              <Award size={24} style={{ color: '#000000' }} />
              <Typography variant="h4" fontWeight={800} sx={{ color: '#09090b', letterSpacing: '-0.02em' }}>
                Gestión de Marcas
              </Typography>
            </Stack>
            <Typography variant="body2" color="text.secondary">
              Configura banners, colores por defecto y slugs amigables para cada marca del catálogo.
            </Typography>
          </Box>

          <Button
            variant="contained"
            onClick={handleOpenCreate}
            startIcon={<Plus size={16} />}
            sx={{
              bgcolor: '#000000',
              color: '#ffffff',
              fontWeight: 700,
              px: 3,
              py: 1.2,
              borderRadius: 0,
              '&:hover': { bgcolor: '#27272a' },
            }}
          >
            Nueva Marca
          </Button>
        </Box>

        {/* Toolbar & Search */}
        <Paper
          elevation={0}
          sx={{
            p: 2,
            mb: 3,
            borderRadius: 0,
            border: '1px solid #e4e4e7',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 2,
            flexWrap: 'wrap',
          }}
        >
          <TextField
            size="small"
            placeholder="Buscar por nombre, slug o descripción..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Search size={16} />
                </InputAdornment>
              ),
            }}
            sx={{ minWidth: 300, '& .MuiOutlinedInput-root': { borderRadius: 0 } }}
          />

          <Stack direction="row" spacing={1} alignItems="center">
            <Chip
              label={`${brands.length} Marcas`}
              sx={{ bgcolor: '#000000', color: '#ffffff', fontWeight: 700, borderRadius: 0 }}
            />
            <IconButton onClick={fetchBrands} size="small" title="Recargar">
              <RefreshCw size={16} />
            </IconButton>
          </Stack>
        </Paper>

        {/* Brands Table */}
        <TableContainer component={Paper} elevation={0} sx={{ borderRadius: 0, border: '1px solid #e4e4e7' }}>
          <Table>
            <TableHead>
              <TableRow sx={{ bgcolor: '#18181b' }}>
                <TableCell width={80} sx={{ color: '#ffffff', fontWeight: 700, fontSize: '0.75rem', textTransform: 'uppercase' }}>Logo</TableCell>
                <TableCell sx={{ color: '#ffffff', fontWeight: 700, fontSize: '0.75rem', textTransform: 'uppercase' }}>Nombre / Slug</TableCell>
                <TableCell sx={{ color: '#ffffff', fontWeight: 700, fontSize: '0.75rem', textTransform: 'uppercase' }}>Banner / Color</TableCell>
                <TableCell sx={{ color: '#ffffff', fontWeight: 700, fontSize: '0.75rem', textTransform: 'uppercase' }}>Descripción</TableCell>
                <TableCell width={120} align="center" sx={{ color: '#ffffff', fontWeight: 700, fontSize: '0.75rem', textTransform: 'uppercase' }}>Estado</TableCell>
                <TableCell width={160} align="right" sx={{ color: '#ffffff', fontWeight: 700, fontSize: '0.75rem', textTransform: 'uppercase' }}>Acciones</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredBrands.map((brand) => (
                <TableRow key={brand.id} hover sx={{ '&:hover': { bgcolor: '#f4f4f5' } }}>
                  {/* Logo */}
                  <TableCell>
                    {brand.logo ? (
                      <Box component="img" src={brand.logo} alt={brand.name} sx={{ width: 40, height: 40, objectFit: 'contain', border: '1px solid #e4e4e7', p: 0.5 }} />
                    ) : (
                      <Box sx={{ width: 40, height: 40, bgcolor: '#f4f4f5', border: '1px solid #e4e4e7', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Award size={18} style={{ color: '#a1a1aa' }} />
                      </Box>
                    )}
                  </TableCell>

                  {/* Name & Slug */}
                  <TableCell>
                    <Typography variant="subtitle2" fontWeight={700} sx={{ color: '#09090b' }}>
                      {brand.name}
                    </Typography>
                    <Typography variant="caption" color="text.secondary" sx={{ fontFamily: 'monospace' }}>
                      /marca/{brand.slug}
                    </Typography>
                  </TableCell>

                  {/* Banner & Color preview */}
                  <TableCell>
                    <Stack direction="row" spacing={1} alignItems="center">
                      {brand.bannerUrl ? (
                        <Box component="img" src={brand.bannerUrl} alt="Banner" sx={{ width: 80, height: 28, objectFit: 'cover', border: '1px solid #e4e4e7' }} />
                      ) : (
                        <Box sx={{ width: 28, height: 28, bgcolor: brand.bgColor || '#18181b', border: '1px solid #000000' }} title="Color por defecto" />
                      )}
                      <Typography variant="caption" color="text.secondary" sx={{ fontFamily: 'monospace' }}>
                        {brand.bgColor || '#18181b'}
                      </Typography>
                    </Stack>
                  </TableCell>

                  {/* Description */}
                  <TableCell>
                    <Typography variant="body2" color="text.secondary" noWrap sx={{ maxWidth: 300 }}>
                      {brand.description || 'Sin descripción'}
                    </Typography>
                  </TableCell>

                  {/* Status */}
                  <TableCell align="center">
                    <Chip
                      icon={brand.isActive ?? true ? <CheckCircle2 size={12} /> : <XCircle size={12} />}
                      label={brand.isActive ?? true ? 'Activa' : 'Inactiva'}
                      size="small"
                      onClick={() => handleToggleActive(brand)}
                      sx={{
                        cursor: 'pointer',
                        borderRadius: 0,
                        fontWeight: 700,
                        fontSize: '11px',
                        bgcolor: (brand.isActive ?? true) ? '#000000' : '#ef4444',
                        color: '#ffffff',
                      }}
                    />
                  </TableCell>

                  {/* Actions */}
                  <TableCell align="right">
                    <Stack direction="row" spacing={0.5} justifyContent="flex-end">
                      <Button
                        size="small"
                        variant="outlined"
                        onClick={() => handleOpenEdit(brand)}
                        sx={{ borderRadius: 0, borderColor: '#000000', color: '#000000', px: 1.5, py: 0.4 }}
                      >
                        Editar
                      </Button>
                      <IconButton size="small" color="error" onClick={() => handleDelete(brand.id)} sx={{ border: '1px solid #fecaca', borderRadius: 0 }}>
                        <Trash2 size={15} />
                      </IconButton>
                    </Stack>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        {/* Dialog Create / Edit */}
        <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth="sm" fullWidth PaperProps={{ sx: { borderRadius: 0 } }}>
          <DialogTitle sx={{ fontFamily: 'var(--font-sans)', fontWeight: 700 }}>
            {editingBrand ? 'Editar Marca' : 'Nueva Marca'}
          </DialogTitle>
          <DialogContent dividers>
            <Stack spacing={2.5} sx={{ mt: 1 }}>
              <TextField
                label="Nombre de Marca"
                fullWidth
                size="small"
                required
                value={formData.name}
                onChange={(e) => {
                  const name = e.target.value;
                  const autoSlug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
                  setFormData((prev) => ({ ...prev, name, slug: editingBrand ? prev.slug : autoSlug }));
                }}
                InputProps={{ sx: { borderRadius: 0 } }}
              />

              <TextField
                label="Slug URL (único)"
                fullWidth
                size="small"
                value={formData.slug}
                onChange={(e) => setFormData((prev) => ({ ...prev, slug: e.target.value }))}
                helperText={`URL amigable: /marca/${formData.slug || 'slug'}`}
                InputProps={{ sx: { borderRadius: 0 } }}
              />

              <TextField
                label="Descripción de Marca"
                fullWidth
                size="small"
                multiline
                rows={2}
                value={formData.description}
                onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
                InputProps={{ sx: { borderRadius: 0 } }}
              />

              {/* Banner Specs Info Callout */}
              <Box sx={{ p: 2, bgcolor: '#f4f4f5', border: '1px solid #e4e4e7' }}>
                <Typography variant="subtitle2" fontWeight={700} sx={{ mb: 0.5 }}>
                  Especificaciones del Banner
                </Typography>
                <Typography variant="caption" color="text.secondary" component="div" sx={{ lineHeight: 1.5 }}>
                  • <strong>Tamaño recomendado:</strong> 1920 x 500 px<br />
                  • <strong>Relación de aspecto:</strong> 3.8:1<br />
                  • <strong>Formato y peso:</strong> WebP o JPG (máx. 2 MB sugerido)<br />
                  • <em>Nota: Si la marca no posee banner, se utilizará automáticamente el color de fondo configurado.</em>
                </Typography>
              </Box>

              <Box>
                <Typography variant="caption" fontWeight={600} sx={{ mb: 1, display: 'block' }}>
                  Banner de Marca (opcional)
                </Typography>
                <Stack direction="row" spacing={2} alignItems="center">
                  <Box
                    component="img"
                    src={formData.bannerUrl || 'https://images.unsplash.com/photo-1547887537-6158d64c35b3?auto=format&fit=crop&q=80&w=400'}
                    alt="Banner Preview"
                    sx={{ width: 120, height: 40, objectFit: 'cover', border: '1px solid #e4e4e7' }}
                  />
                  <Button
                    variant="outlined"
                    component="label"
                    size="small"
                    startIcon={uploadingMedia ? <RefreshCw size={14} className="animate-spin" /> : <ImageIcon size={14} />}
                    sx={{ borderRadius: 0, borderColor: '#000000', color: '#000000' }}
                  >
                    {uploadingMedia ? 'Subiendo...' : 'Subir Banner'}
                    <input type="file" hidden accept="image/*" onChange={(e) => handleFileUpload(e, 'bannerUrl')} />
                  </Button>
                </Stack>
              </Box>

              <Stack direction="row" spacing={2} alignItems="center">
                <TextField
                  label="Color de fondo por defecto"
                  fullWidth
                  size="small"
                  value={formData.bgColor}
                  onChange={(e) => setFormData((prev) => ({ ...prev, bgColor: e.target.value }))}
                  placeholder="#18181b"
                  InputProps={{ sx: { borderRadius: 0 } }}
                />
                <Box
                  sx={{
                    width: 36,
                    height: 36,
                    bgcolor: formData.bgColor || '#18181b',
                    border: '1px solid #000000',
                    flexShrink: 0,
                  }}
                  title="Color swatch preview"
                />
              </Stack>

              <Box>
                <Typography variant="caption" fontWeight={600} sx={{ mb: 1, display: 'block' }}>
                  Logo de Marca (opcional)
                </Typography>
                <Stack direction="row" spacing={2} alignItems="center">
                  <Box
                    component="img"
                    src={formData.logo || 'https://images.unsplash.com/photo-1547887537-6158d64c35b3?auto=format&fit=crop&q=80&w=100'}
                    alt="Logo Preview"
                    sx={{ width: 44, height: 44, objectFit: 'contain', border: '1px solid #e4e4e7', p: 0.5 }}
                  />
                  <Button
                    variant="outlined"
                    component="label"
                    size="small"
                    startIcon={uploadingMedia ? <RefreshCw size={14} className="animate-spin" /> : <ImageIcon size={14} />}
                    sx={{ borderRadius: 0, borderColor: '#000000', color: '#000000' }}
                  >
                    {uploadingMedia ? 'Subiendo...' : 'Subir Logo'}
                    <input type="file" hidden accept="image/*" onChange={(e) => handleFileUpload(e, 'logo')} />
                  </Button>
                </Stack>
              </Box>

              <FormControlLabel
                control={
                  <Switch
                    checked={formData.isActive}
                    onChange={(e) => setFormData((prev) => ({ ...prev, isActive: e.target.checked }))}
                  />
                }
                label="Marca Activa"
              />
            </Stack>
          </DialogContent>
          <DialogActions sx={{ p: 2 }}>
            <Button onClick={() => setDialogOpen(false)} sx={{ color: 'text.secondary', borderRadius: 0 }}>
              Cancelar
            </Button>
            <Button
              variant="contained"
              onClick={handleSave}
              disabled={saving}
              sx={{ bgcolor: '#000000', color: '#ffffff', fontWeight: 700, borderRadius: 0, '&:hover': { bgcolor: '#27272a' } }}
            >
              {saving ? 'Guardando...' : 'Guardar Marca'}
            </Button>
          </DialogActions>
        </Dialog>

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
