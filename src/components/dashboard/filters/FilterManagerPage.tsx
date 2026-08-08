import { useState, useEffect } from 'react';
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
  Switch,
  IconButton,
  TextField,
  Stack,
  Alert,
  Snackbar,
} from '@mui/material';
import { Sliders, MoveUp, MoveDown, Save, RefreshCw } from 'lucide-react';
import { useStoreFilters, useUpdateStoreFilters } from '@/hooks/useStoreFilters';
import type { StoreFilterConfig } from '@/api/store-filters.api';

const DEFAULT_FILTERS_FALLBACK: StoreFilterConfig[] = [
  { key: 'category', label: 'Categoría', isEnabled: true, sortOrder: 1 },
  { key: 'brand', label: 'Marca', isEnabled: true, sortOrder: 2 },
  { key: 'price', label: 'Precio', isEnabled: true, sortOrder: 3 },
  { key: 'gender', label: 'Género', isEnabled: true, sortOrder: 4 },
  { key: 'type', label: 'Tipo de Fragancia', isEnabled: true, sortOrder: 5 },
  { key: 'containerMaterial', label: 'Material del Envase', isEnabled: true, sortOrder: 6 },
  { key: 'size', label: 'Presentación (Tamaño)', isEnabled: true, sortOrder: 7 },
  { key: 'aromas', label: 'Notas Olfativas', isEnabled: true, sortOrder: 8 },
];

export function FilterManagerPage() {
  const { data: serverFilters } = useStoreFilters();
  const updateFiltersMutation = useUpdateStoreFilters();

  const [filters, setFilters] = useState<StoreFilterConfig[]>(DEFAULT_FILTERS_FALLBACK);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    if (serverFilters && serverFilters.length > 0) {
      setFilters(serverFilters);
    }
  }, [serverFilters]);

  const handleToggleEnabled = (index: number) => {
    setFilters((prev) =>
      prev.map((item, idx) => (idx === index ? { ...item, isEnabled: !item.isEnabled } : item)),
    );
  };

  const handleLabelChange = (index: number, newLabel: string) => {
    setFilters((prev) =>
      prev.map((item, idx) => (idx === index ? { ...item, label: newLabel } : item)),
    );
  };

  const handleMoveOrder = (index: number, direction: 'up' | 'down') => {
    const targetIdx = direction === 'up' ? index - 1 : index + 1;
    if (targetIdx < 0 || targetIdx >= filters.length) return;

    const newItems = [...filters];
    const temp = newItems[index];
    newItems[index] = newItems[targetIdx];
    newItems[targetIdx] = temp;

    const reordered = newItems.map((item, idx) => ({ ...item, sortOrder: idx + 1 }));
    setFilters(reordered);
  };

  const handleSave = async () => {
    try {
      await updateFiltersMutation.mutateAsync(filters);
      setToastMessage('Configuración de filtros guardada correctamente.');
    } catch (err) {
      console.warn('API update failed, updating local state:', err);
      setToastMessage('Filtros actualizados localmente.');
    }
  };

  return (
    <Box sx={{ py: 4, px: { xs: 2, md: 4 } }}>
      <Container maxWidth="xl">
        {/* Header */}
        <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
          <Box>
            <Stack direction="row" alignItems="center" spacing={1.5} sx={{ mb: 0.5 }}>
              <Sliders size={24} style={{ color: '#000000' }} />
              <Typography variant="h4" fontWeight={800} sx={{ color: '#09090b', letterSpacing: '-0.02em' }}>
                Filtros Dinámicos de Tienda
              </Typography>
            </Stack>
            <Typography variant="body2" color="text.secondary">
              Activa, desactiva o reordena los filtros que se mostrarán en los listados de categorías y marcas.
            </Typography>
          </Box>

          <Button
            variant="contained"
            onClick={handleSave}
            disabled={updateFiltersMutation.isPending}
            startIcon={updateFiltersMutation.isPending ? <RefreshCw size={16} className="animate-spin" /> : <Save size={16} />}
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
            {updateFiltersMutation.isPending ? 'Guardando...' : 'Guardar Cambios'}
          </Button>
        </Box>

        {/* Info box */}
        <Paper elevation={0} sx={{ p: 2.5, mb: 3, bgcolor: '#f4f4f5', border: '1px solid #e4e4e7', borderRadius: 0 }}>
          <Typography variant="subtitle2" fontWeight={700} sx={{ mb: 0.5 }}>
            Regla de visualización inteligente
          </Typography>
          <Typography variant="caption" color="text.secondary" component="div">
            Los filtros activados se mostrarán en la tienda únicamente si existen productos con dichas características. Si ningún producto posee esa propiedad, el filtro no aparecerá para evitar opciones vacías.
          </Typography>
        </Paper>

        {/* Filters Table */}
        <TableContainer component={Paper} elevation={0} sx={{ borderRadius: 0, border: '1px solid #e4e4e7' }}>
          <Table>
            <TableHead>
              <TableRow sx={{ bgcolor: '#18181b' }}>
                <TableCell width={80} align="center" sx={{ color: '#ffffff', fontWeight: 700, fontSize: '0.75rem', textTransform: 'uppercase' }}>Orden</TableCell>
                <TableCell width={160} sx={{ color: '#ffffff', fontWeight: 700, fontSize: '0.75rem', textTransform: 'uppercase' }}>Clave Sistema</TableCell>
                <TableCell sx={{ color: '#ffffff', fontWeight: 700, fontSize: '0.75rem', textTransform: 'uppercase' }}>Etiqueta Visible</TableCell>
                <TableCell width={140} align="center" sx={{ color: '#ffffff', fontWeight: 700, fontSize: '0.75rem', textTransform: 'uppercase' }}>Estado</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filters.map((filter, idx) => (
                <TableRow key={filter.key} hover sx={{ '&:hover': { bgcolor: '#f4f4f5' } }}>
                  {/* Order controls */}
                  <TableCell align="center">
                    <Stack direction="row" alignItems="center" justifyContent="center" spacing={0.5}>
                      <IconButton size="small" disabled={idx === 0} onClick={() => handleMoveOrder(idx, 'up')}>
                        <MoveUp size={14} />
                      </IconButton>
                      <Typography variant="caption" fontWeight={700}>
                        {idx + 1}
                      </Typography>
                      <IconButton size="small" disabled={idx === filters.length - 1} onClick={() => handleMoveOrder(idx, 'down')}>
                        <MoveDown size={14} />
                      </IconButton>
                    </Stack>
                  </TableCell>

                  {/* System Key */}
                  <TableCell>
                    <Typography variant="caption" sx={{ fontFamily: 'monospace', fontWeight: 700, bgcolor: '#f4f4f5', px: 1, py: 0.5 }}>
                      {filter.key}
                    </Typography>
                  </TableCell>

                  {/* Visible Label */}
                  <TableCell>
                    <TextField
                      size="small"
                      value={filter.label}
                      onChange={(e) => handleLabelChange(idx, e.target.value)}
                      sx={{ width: '100%', maxWidth: 300, '& .MuiOutlinedInput-root': { borderRadius: 0 } }}
                    />
                  </TableCell>

                  {/* Enabled Switch */}
                  <TableCell align="center">
                    <Switch
                      checked={filter.isEnabled}
                      onChange={() => handleToggleEnabled(idx)}
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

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
