import React, { useState, useEffect } from 'react';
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
  Tooltip,
} from '@mui/material';
import {
  Layers,
  Plus,
  Search,
  Trash2,
  CheckCircle2,
  XCircle,
  RefreshCw,
  Image as ImageIcon,
  MoveUp,
  MoveDown,
} from 'lucide-react';
import {
  getCategoriesApi,
  createCategoryApi,
  updateCategoryApi,
  deleteCategoryApi,
  reorderCategoriesApi,
  type CategoryItem,
} from '@/api/categories.api';
import { uploadMediaApi } from '@/api/site-assets.api';

const DEFAULT_CATEGORIES_MOCK: CategoryItem[] = [
  {
    id: '1',
    name: 'Bosward',
    slug: 'bosward',
    description: 'Creaciones exclusivas de la marca Bosward.',
    imageUrl: 'https://images.unsplash.com/photo-1547887537-6158d64c35b3?auto=format&fit=crop&q=80&w=800',
    isActive: true,
    sortOrder: 1,
  },
  {
    id: '2',
    name: 'Masculinos',
    slug: 'hombre',
    description: 'Perfumes masculinos intensos y elegantes.',
    imageUrl: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&q=80&w=800',
    isActive: true,
    sortOrder: 2,
  },
  {
    id: '3',
    name: 'Femeninos',
    slug: 'mujer',
    description: 'Fragancias femeninas envolventes y sofisticadas.',
    imageUrl: 'https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?auto=format&fit=crop&q=80&w=800',
    isActive: true,
    sortOrder: 3,
  },
  {
    id: '4',
    name: 'Unisex',
    slug: 'unisex',
    description: 'Aromas neutros de autor para cualquier ocasión.',
    imageUrl: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&q=80&w=800',
    isActive: true,
    sortOrder: 4,
  },
];

export function CategoryManagerPage() {
  const queryClient = useQueryClient();
  const [categories, setCategories] = useState<CategoryItem[]>(DEFAULT_CATEGORIES_MOCK);
  const [search, setSearch] = useState('');

  // Dialog state
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<CategoryItem | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    slug: '',
    description: '',
    imageUrl: '',
    bannerUrl: '',
    bgColor: '#18181b',
    isActive: true,
    seoTitle: '',
    seoDescription: '',
  });
  const [uploadingImage, setUploadingImage] = useState(false);
  const [saving, setSaving] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const fetchCategories = async () => {
    try {
      const data = await getCategoriesApi();
      if (data && data.length > 0) {
        setCategories(data);
      }
    } catch (error) {
      console.warn('Could not load categories from backend, using default fallback categories.', error);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleOpenCreate = () => {
    setEditingCategory(null);
    setFormData({
      name: '',
      slug: '',
      description: '',
      imageUrl: '',
      bannerUrl: '',
      bgColor: '#18181b',
      isActive: true,
      seoTitle: '',
      seoDescription: '',
    });
    setDialogOpen(true);
  };

  const handleOpenEdit = (category: CategoryItem) => {
    setEditingCategory(category);
    setFormData({
      name: category.name,
      slug: category.slug,
      description: category.description || '',
      imageUrl: category.imageUrl || '',
      bannerUrl: category.bannerUrl || category.imageUrl || '',
      bgColor: category.bgColor || '#18181b',
      isActive: category.isActive,
      seoTitle: category.seoTitle || '',
      seoDescription: category.seoDescription || '',
    });
    setDialogOpen(true);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>, field: 'bannerUrl' | 'imageUrl') => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingImage(true);
    try {
      const res = await uploadMediaApi(file);
      setFormData((prev) => ({ ...prev, [field]: res.url, imageUrl: prev.imageUrl || res.url }));
      setToastMessage('Imagen subida correctamente.');
    } catch (err) {
      console.error('Upload error:', err);
      setToastMessage('Error al subir la imagen.');
    } finally {
      setUploadingImage(false);
    }
  };

  const handleSave = async () => {
    if (!formData.name.trim()) {
      setToastMessage('El nombre de la categoría es obligatorio.');
      return;
    }
    setSaving(true);
    try {
      if (editingCategory) {
        await updateCategoryApi(editingCategory.id, formData);
        setToastMessage('Categoría actualizada con éxito.');
      } else {
        await createCategoryApi(formData);
        setToastMessage('Categoría creada con éxito.');
      }
      queryClient.invalidateQueries({ queryKey: ['categories'] });
      setDialogOpen(false);
      fetchCategories();
    } catch (err) {
      console.error('Error al guardar categoría:', err);
      if (editingCategory) {
        setCategories((prev) =>
          prev.map((c) => (c.id === editingCategory.id ? { ...c, ...formData } : c))
        );
      } else {
        setCategories((prev) => [
          ...prev,
          {
            id: Date.now().toString(),
            ...formData,
            sortOrder: prev.length + 1,
          },
        ]);
      }
      setDialogOpen(false);
      setToastMessage('Categoría guardada localmente.');
    } finally {
      setSaving(false);
    }
  };

  const handleToggleActive = async (category: CategoryItem) => {
    const nextState = !category.isActive;
    try {
      await updateCategoryApi(category.id, { isActive: nextState });
      queryClient.invalidateQueries({ queryKey: ['categories'] });
    } catch (err) {
      console.warn('API update failed, updating local state:', err);
    }
    setCategories((prev) =>
      prev.map((c) => (c.id === category.id ? { ...c, isActive: nextState } : c))
    );
    setToastMessage(`Categoría ${nextState ? 'activada' : 'desactivada'}.`);
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('¿Estás seguro de eliminar esta categoría?')) return;
    try {
      await deleteCategoryApi(id);
      queryClient.invalidateQueries({ queryKey: ['categories'] });
    } catch (err) {
      console.warn('API delete failed, removing locally:', err);
    }
    setCategories((prev) => prev.filter((c) => c.id !== id));
    setToastMessage('Categoría eliminada.');
  };

  const handleMoveOrder = async (index: number, direction: 'up' | 'down') => {
    const newItems = [...categories];
    const targetIdx = direction === 'up' ? index - 1 : index + 1;
    if (targetIdx < 0 || targetIdx >= newItems.length) return;

    const temp = newItems[index];
    newItems[index] = newItems[targetIdx];
    newItems[targetIdx] = temp;

    const reordered = newItems.map((item, idx) => ({ ...item, sortOrder: idx + 1 }));
    setCategories(reordered);

    try {
      await reorderCategoriesApi(reordered.map((r) => ({ id: r.id, sortOrder: r.sortOrder })));
      queryClient.invalidateQueries({ queryKey: ['categories'] });
    } catch (err) {
      console.warn('Reorder API failed:', err);
    }
  };

  const filteredCategories = categories.filter((c) => {
    const q = search.toLowerCase();
    return (
      c.name.toLowerCase().includes(q) ||
      c.slug.toLowerCase().includes(q) ||
      (c.description && c.description.toLowerCase().includes(q))
    );
  });

  return (
    <Box sx={{ py: 4, px: { xs: 2, md: 4 } }}>
      <Container maxWidth="xl">
        {/* Header */}
        <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
          <Box>
            <Stack direction="row" alignItems="center" spacing={1.5} sx={{ mb: 0.5 }}>
              <Layers size={24} style={{ color: '#000000' }} />
              <Typography variant="h4" fontWeight={800} sx={{ color: '#09090b', letterSpacing: '-0.02em', fontFamily: 'var(--font-sans)' }}>
                Catálogo · Gestión de Categorías
              </Typography>
            </Stack>
            <Typography variant="body2" color="text.secondary">
              Estructura formal de categorías. Reordena, activa/desactiva o edita los elementos en tiempo real.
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
              boxShadow: 'none',
              '&:hover': { bgcolor: '#27272a' },
            }}
          >
            Nueva Categoría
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
              label={`${categories.length} Categorías`}
              sx={{ bgcolor: '#000000', color: '#ffffff', fontWeight: 700, borderRadius: 0 }}
            />
            <IconButton onClick={fetchCategories} size="small" title="Recargar">
              <RefreshCw size={16} />
            </IconButton>
          </Stack>
        </Paper>

        {/* Categories Table */}
        <TableContainer
          component={Paper}
          elevation={0}
          sx={{
            borderRadius: 0,
            border: '1px solid #e4e4e7',
            bgcolor: '#ffffff',
          }}
        >
          <Table>
            <TableHead>
              <TableRow sx={{ bgcolor: '#18181b' }}>
                <TableCell width={60} align="center" sx={{ color: '#ffffff', fontWeight: 700, fontSize: '0.75rem', textTransform: 'uppercase' }}>Orden</TableCell>
                <TableCell width={80} sx={{ color: '#ffffff', fontWeight: 700, fontSize: '0.75rem', textTransform: 'uppercase' }}>Imagen</TableCell>
                <TableCell sx={{ color: '#ffffff', fontWeight: 700, fontSize: '0.75rem', textTransform: 'uppercase' }}>Nombre / Slug</TableCell>
                <TableCell sx={{ color: '#ffffff', fontWeight: 700, fontSize: '0.75rem', textTransform: 'uppercase' }}>Descripción</TableCell>
                <TableCell width={120} align="center" sx={{ color: '#ffffff', fontWeight: 700, fontSize: '0.75rem', textTransform: 'uppercase' }}>Estado</TableCell>
                <TableCell width={160} align="right" sx={{ color: '#ffffff', fontWeight: 700, fontSize: '0.75rem', textTransform: 'uppercase' }}>Acciones</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredCategories.map((category, idx) => (
                <TableRow key={category.id} hover sx={{ '&:hover': { bgcolor: '#f4f4f5' } }}>
                  {/* Order controls */}
                  <TableCell align="center">
                    <Stack direction="column" alignItems="center" spacing={0.25}>
                      <IconButton
                        size="small"
                        disabled={idx === 0}
                        onClick={() => handleMoveOrder(idx, 'up')}
                        sx={{ p: 0.25 }}
                      >
                        <MoveUp size={12} />
                      </IconButton>
                      <Typography variant="caption" fontWeight={700}>
                        {category.sortOrder}
                      </Typography>
                      <IconButton
                        size="small"
                        disabled={idx === filteredCategories.length - 1}
                        onClick={() => handleMoveOrder(idx, 'down')}
                        sx={{ p: 0.25 }}
                      >
                        <MoveDown size={12} />
                      </IconButton>
                    </Stack>
                  </TableCell>

                  {/* Thumbnail */}
                  <TableCell>
                    <Box
                      component="img"
                      src={category.imageUrl || 'https://images.unsplash.com/photo-1547887537-6158d64c35b3?auto=format&fit=crop&q=80&w=200'}
                      alt={category.name}
                      sx={{
                        width: 44,
                        height: 44,
                        objectFit: 'cover',
                        borderRadius: 0,
                        border: '1px solid #e4e4e7',
                      }}
                    />
                  </TableCell>

                  {/* Name & Slug */}
                  <TableCell>
                    <Typography variant="subtitle2" fontWeight={700} sx={{ color: '#09090b' }}>
                      {category.name}
                    </Typography>
                    <Typography variant="caption" color="text.secondary" sx={{ fontFamily: 'monospace' }}>
                      /{category.slug}
                    </Typography>
                  </TableCell>

                  {/* Description */}
                  <TableCell>
                    <Typography variant="body2" color="text.secondary" noWrap sx={{ maxWidth: 350 }}>
                      {category.description || 'Sin descripción'}
                    </Typography>
                  </TableCell>

                  {/* Status Toggle */}
                  <TableCell align="center">
                    <Chip
                      icon={category.isActive ? <CheckCircle2 size={12} /> : <XCircle size={12} />}
                      label={category.isActive ? 'Activa' : 'Inactiva'}
                      size="small"
                      onClick={() => handleToggleActive(category)}
                      sx={{
                        cursor: 'pointer',
                        borderRadius: 0,
                        fontWeight: 700,
                        fontSize: '11px',
                        bgcolor: category.isActive ? '#000000' : '#ef4444',
                        color: '#ffffff',
                      }}
                    />
                  </TableCell>

                  {/* Actions */}
                  <TableCell align="right">
                    <Stack direction="row" spacing={0.5} justifyContent="flex-end">
                      <Tooltip title="Editar Categoría">
                        <Button
                          size="small"
                          variant="outlined"
                          onClick={() => handleOpenEdit(category)}
                          sx={{ borderRadius: 0, borderColor: '#000000', color: '#000000', px: 1.5, py: 0.4 }}
                        >
                          Editar
                        </Button>
                      </Tooltip>
                      <Tooltip title="Eliminar Categoría">
                        <IconButton size="small" color="error" onClick={() => handleDelete(category.id)} sx={{ border: '1px solid #fecaca', borderRadius: 0 }}>
                          <Trash2 size={15} />
                        </IconButton>
                      </Tooltip>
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
            {editingCategory ? 'Editar Categoría' : 'Nueva Categoría'}
          </DialogTitle>
          <DialogContent dividers>
            <Stack spacing={2.5} sx={{ mt: 1 }}>
              <TextField
                label="Nombre de Categoría"
                fullWidth
                size="small"
                required
                value={formData.name}
                onChange={(e) => {
                  const name = e.target.value;
                  const autoSlug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
                  setFormData((prev) => ({ ...prev, name, slug: editingCategory ? prev.slug : autoSlug }));
                }}
                InputProps={{ sx: { borderRadius: 0 } }}
              />

              <TextField
                label="Slug URL"
                fullWidth
                size="small"
                value={formData.slug}
                onChange={(e) => setFormData((prev) => ({ ...prev, slug: e.target.value }))}
                InputProps={{ sx: { borderRadius: 0 } }}
              />

              <TextField
                label="Descripción Corta"
                fullWidth
                size="small"
                multiline
                rows={2}
                value={formData.description}
                onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
                InputProps={{ sx: { borderRadius: 0 } }}
              />

              <Box sx={{ p: 2, bgcolor: '#f4f4f5', border: '1px solid #e4e4e7' }}>
                <Typography variant="subtitle2" fontWeight={700} sx={{ mb: 0.5 }}>
                  Especificaciones del Banner
                </Typography>
                <Typography variant="caption" color="text.secondary" component="div" sx={{ lineHeight: 1.5 }}>
                  • <strong>Tamaño recomendado:</strong> 1920 x 500 px<br />
                  • <strong>Relación de aspecto:</strong> 3.8:1<br />
                  • <strong>Formato y peso:</strong> WebP o JPG (máx. 2 MB sugerido)<br />
                  • <em>Nota: Si la categoría no posee banner, se utilizará automáticamente el color de fondo configurado.</em>
                </Typography>
              </Box>

              <Box>
                <Typography variant="caption" fontWeight={600} sx={{ mb: 1, display: 'block' }}>
                  Banner de Categoría
                </Typography>
                <Stack direction="row" spacing={2} alignItems="center">
                  <Box
                    component="img"
                    src={formData.bannerUrl || formData.imageUrl || 'https://images.unsplash.com/photo-1547887537-6158d64c35b3?auto=format&fit=crop&q=80&w=400'}
                    alt="Banner Preview"
                    sx={{ width: 120, height: 40, objectFit: 'cover', border: '1px solid #e4e4e7' }}
                  />
                  <Button
                    variant="outlined"
                    component="label"
                    size="small"
                    startIcon={uploadingImage ? <RefreshCw size={14} className="animate-spin" /> : <ImageIcon size={14} />}
                    sx={{ borderRadius: 0, borderColor: '#000000', color: '#000000' }}
                  >
                    {uploadingImage ? 'Subiendo...' : 'Subir Banner'}
                    <input type="file" hidden accept="image/*" onChange={(e) => handleImageUpload(e, 'bannerUrl')} />
                  </Button>
                </Stack>
              </Box>

              <Stack direction="row" spacing={2} alignItems="center">
                <TextField
                  label="Color de fondo (en caso de no existir banner)"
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
                  title="Vista previa del color"
                />
              </Stack>

              <FormControlLabel
                control={
                  <Switch
                    checked={formData.isActive}
                    onChange={(e) => setFormData((prev) => ({ ...prev, isActive: e.target.checked }))}
                  />
                }
                label="Categoría Activa"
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
              {saving ? 'Guardando...' : 'Guardar Categoría'}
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
