import { useState, useEffect } from 'react'
import {
  Box, Button, Dialog, Drawer, Grid, IconButton, MenuItem, TextField, Typography, useMediaQuery, useTheme, Chip, Tabs, Tab, Stack
} from '@mui/material'
import { X as CloseIcon, Info as InfoIcon, Sparkles as SparklesIcon, CircleDollarSign as DollarIcon, Image as ImageIcon, Wind as TopNoteIcon, Plus as PlusIcon, Upload as UploadIcon } from 'lucide-react'
import type { Perfume, CreatePerfumeRequest } from '@/types/perfume'
import { uploadImage } from '@/lib/storage'

interface ProductFormProps {
  open: boolean
  product: Perfume | null
  onClose: () => void
  onSave: (data: CreatePerfumeRequest & { id?: string }) => void
}

const EMPTY: CreatePerfumeRequest = {
  name: '',
  brand: 'WARD',
  description: '',
  price: 0,
  type: 'original',
  gender: 'unisex',
  aromas: [],
  containerMaterial: 'vidrio',
  size: '100ml',
  stock: 0,
  imageUrl: '',
  secondaryImageUrl: ''
}

interface NoteInputProps {
  label: string
  icon: React.ElementType
  notes: string[]
  placeholder?: string
  onChange: (notes: string[]) => void
}

const NoteInput = ({ label, icon: Icon, notes, onChange, placeholder }: NoteInputProps) => {
  const [val, setVal] = useState('')

  const handleAdd = () => {
    if (val.trim() && !notes.includes(val.trim())) {
      onChange([...notes, val.trim()])
    }
    setVal('')
  }

  const handleRemove = (note: string) => onChange(notes.filter(n => n !== note))

  return (
    <Box sx={{ bgcolor: '#fafafa', border: '1px solid #e5e7eb', borderRadius: 0, p: 2.5, transition: 'all 0.2s', '&:hover': { borderColor: '#d1d5db', bgcolor: '#ffffff' } }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
        <Box sx={{ p: 1, bgcolor: '#f3f4f6', borderRadius: 0, display: 'flex' }}><Icon size={18} color="#4b5563" /></Box>
        <Typography variant="subtitle2" fontWeight={700} color="#111827">{label}</Typography>
      </Box>

      <Box sx={{ display: 'flex', gap: 1, mb: notes.length > 0 ? 2.5 : 0 }}>
        <TextField
          size="small"
          fullWidth
          placeholder={placeholder || "Ej: Bergamota"}
          value={val}
          onChange={e => setVal(e.target.value)}
          onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); handleAdd(); } }}
          sx={{ '& .MuiOutlinedInput-root': { bgcolor: '#ffffff', borderRadius: 0 } }}
        />
        <Button variant="contained" onClick={handleAdd} disableElevation sx={{ minWidth: 'auto', px: 2.5, borderRadius: 0, bgcolor: '#D4AF37', color: '#000', '&:hover': { bgcolor: '#F3E5AB' } }}>
          <PlusIcon size={20} />
        </Button>
      </Box>

      {notes.length > 0 && (
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
          {notes.map(n => (
            <Chip
              key={n}
              label={n}
              onDelete={() => handleRemove(n)}
              size="small"
              sx={{ bgcolor: '#ffffff', border: '1px solid #e5e7eb', color: '#374151', fontWeight: 600, py: 0.5, borderRadius: 0, '& .MuiChip-deleteIcon': { color: '#9ca3af', '&:hover': { color: '#ef4444' } } }}
            />
          ))}
        </Box>
      )}
    </Box>
  )
}

export default function ProductForm({ open, product, onClose, onSave }: ProductFormProps) {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'))

  const [form, setForm] = useState<typeof EMPTY & { id?: string }>({ ...EMPTY })
  const [tab, setTab] = useState(0)
  const [uploadingPrimary, setUploadingPrimary] = useState(false)
  const [uploadingSecondary, setUploadingSecondary] = useState(false)

  const handleFile = (field: 'imageUrl' | 'secondaryImageUrl') => async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    if (field === 'imageUrl') setUploadingPrimary(true)
    else setUploadingSecondary(true)
    try {
      const url = await uploadImage(file)
      setForm((f) => ({ ...f, [field]: url }))
    } catch (err: unknown) {
      console.error('Error subiendo imagen:', err)
      const errorObj = err as { response?: { data?: { message?: string } }; message?: string }
      const msg = errorObj.response?.data?.message || errorObj.message || 'Error al conectar con el servidor'
      alert(`No se pudo subir la imagen: ${msg}`)
    } finally {
      if (field === 'imageUrl') setUploadingPrimary(false)
      else setUploadingSecondary(false)
    }
  }

  useEffect(() => {
    if (product && open) {
      setForm({
        id: product.id,
        name: product.name,
        brand: product.brand,
        description: product.description,
        price: product.price,
        type: product.type || 'original',
        gender: product.gender || 'unisex',
        aromas: product.aromas || [],
        containerMaterial: product.containerMaterial || 'vidrio',
        size: product.size || '100ml',
        stock: product.stock !== undefined ? product.stock : 0,
        imageUrl: product.imageUrl || '',
        secondaryImageUrl: product.secondaryImageUrl || ''
      })
      setTab(0)
    } else if (open) {
      setForm({ ...EMPTY })
      setTab(0)
    }
  }, [product, open])

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }))

  const setNum = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [key]: Number(e.target.value) }))

  const handleSubmit = () => {
    if (!form.name || !form.brand) {
      alert('El nombre y la marca del perfume son obligatorios')
      return
    }

    if (!form.price || Number(form.price) <= 0) {
      alert('El precio debe ser un número positivo (mayor a 0)')
      return
    }

    const payload = { ...form }
    if (!payload.id) {
      delete payload.id
    }

    if (!payload.imageUrl || payload.imageUrl.trim() === '') {
      delete payload.imageUrl
    }

    if (!payload.secondaryImageUrl || payload.secondaryImageUrl.trim() === '') {
      delete payload.secondaryImageUrl
    }

    payload.price = Number(payload.price)
    payload.stock = Number(payload.stock || 0)

    onSave(payload)
  }

  const handleTabChange = (_: React.SyntheticEvent, newValue: number) => {
    setTab(newValue)
  }

  const SectionTitle = ({ title, subtitle }: { title: string, subtitle?: string }) => (
    <Box sx={{ mb: 3 }}>
      <Typography variant="subtitle1" sx={{ fontWeight: 700, color: '#111827', letterSpacing: '-0.3px' }}>
        {title}
      </Typography>
      {subtitle && (
        <Typography variant="body2" sx={{ color: '#6b7280', mt: 0.5 }}>
          {subtitle}
        </Typography>
      )}
    </Box>
  )

  const tabsContent = [
    {
      label: "Información Básica",
      icon: <InfoIcon size={16} />,
      content: (
        <Box>
          <SectionTitle title="Detalles Principales" subtitle="Información general del producto que verán los clientes." />
          <Grid container spacing={2.5}>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField label="Nombre del perfume" value={form.name} onChange={set('name')} fullWidth size="small" required InputProps={{ sx: { borderRadius: 0 } }} />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField label="Marca" value={form.brand} onChange={set('brand')} fullWidth size="small" required InputProps={{ sx: { borderRadius: 0 } }} />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField select label="Género" value={form.gender} onChange={set('gender')} fullWidth size="small" SelectProps={{ sx: { borderRadius: 0 } }}>
                <MenuItem value="hombre">Hombre</MenuItem>
                <MenuItem value="mujer">Mujer</MenuItem>
                <MenuItem value="unisex">Unisex</MenuItem>
              </TextField>
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField select label="Tipo" value={form.type} onChange={set('type')} fullWidth size="small" SelectProps={{ sx: { borderRadius: 0 } }}>
                <MenuItem value="original">Original</MenuItem>
                <MenuItem value="replica">Réplica</MenuItem>
              </TextField>
            </Grid>
            <Grid size={12}>
              <TextField label="Descripción del producto" value={form.description} onChange={set('description')} fullWidth size="small" multiline rows={4} placeholder="Describe el aroma..." InputProps={{ sx: { borderRadius: 0 } }} />
            </Grid>
          </Grid>
        </Box>
      )
    },
    {
      label: "Aromas (Notas)",
      icon: <SparklesIcon size={16} />,
      content: (
        <Box>
          <SectionTitle title="Aromas Olfativos" subtitle="Cargá las notas que componen el aroma del perfume." />
          <Stack spacing={3}>
            <NoteInput
              label="Notas Olfativas / Aromas"
              icon={TopNoteIcon}
              notes={form.aromas || []}
              onChange={(n) => setForm(f => ({ ...f, aromas: n }))}
              placeholder="Ej: Limón, Jazmín, Vainilla..."
            />
          </Stack>
        </Box>
      )
    },
    {
      label: "Precio, Stock y Envase",
      icon: <DollarIcon size={16} />,
      content: (
        <Box>
          <SectionTitle title="Inventario y Presentación" subtitle="Configurá el precio, tipo de envase y cantidad disponible." />
          <Grid container spacing={3}>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField label="Precio de Venta ($) *" type="number" value={form.price || ''} onChange={setNum('price')} fullWidth InputProps={{ inputProps: { min: 0 }, sx: { borderRadius: 0 } }} />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                label="Stock Disponible (Unidades) *"
                type="number"
                value={form.stock ?? ''}
                onChange={setNum('stock')}
                fullWidth
                helperText={
                  Number(form.stock) === 0
                    ? '⚠️ El producto figurará como SIN STOCK en catálogo'
                    : Number(form.stock) < 15
                    ? '⚠️ Stock bajo (alerta de reposición)'
                    : '✅ Stock suficiente para venta'
                }
                InputProps={{ inputProps: { min: 0 }, sx: { borderRadius: 0 } }}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField select label="Material del envase" value={form.containerMaterial} onChange={set('containerMaterial')} fullWidth SelectProps={{ sx: { borderRadius: 0 } }}>
                <MenuItem value="vidrio">Vidrio</MenuItem>
                <MenuItem value="plastico">Plástico</MenuItem>
              </TextField>
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField label="Tamaño (Ej: 50ml, 100ml)" value={form.size || ''} onChange={set('size')} fullWidth InputProps={{ sx: { borderRadius: 0 } }} />
            </Grid>
          </Grid>
        </Box>
      )
    },
    {
      label: "Multimedia",
      icon: <ImageIcon size={16} />,
      content: (
        <Box>
          <SectionTitle title="Imágenes del Producto" subtitle="Podés asociar 2 fotografías (principal y secundaria para vista hover o galería)." />
          <Stack spacing={3}>
            {/* Primary image */}
            <Box sx={{ bgcolor: '#fafafa', border: '1px dashed #d1d5db', borderRadius: 0, p: 3, textAlign: 'center' }}>
              <Typography variant="subtitle2" fontWeight={700} sx={{ mb: 1.5, textAlign: 'left', color: '#111827' }}>
                Imagen Principal
              </Typography>
              <TextField
                label="URL de la imagen principal"
                value={form.imageUrl || ''}
                onChange={set('imageUrl')}
                fullWidth
                size="small"
                placeholder="https://ejemplo.com/imagen1.jpg"
                sx={{ bgcolor: '#ffffff' }}
                InputProps={{ sx: { borderRadius: 0 } }}
              />
              {form.imageUrl && (
                <Box sx={{ mt: 2, display: 'flex', justifyContent: 'center' }}>
                  <Box component="img" src={form.imageUrl} sx={{ width: 110, height: 110, objectFit: 'cover', borderRadius: 0, border: '1px solid #e5e7eb' }} />
                </Box>
              )}
              <Button
                component="label"
                variant="outlined"
                size="small"
                startIcon={<UploadIcon size={16} />}
                disabled={uploadingPrimary}
                sx={{ mt: 2, textTransform: 'none', fontWeight: 600, borderRadius: 0 }}
              >
                {uploadingPrimary ? 'Subiendo...' : 'Cargar imagen principal'}
                <input type="file" accept="image/*" hidden onChange={handleFile('imageUrl')} />
              </Button>
            </Box>

            {/* Secondary image */}
            <Box sx={{ bgcolor: '#fafafa', border: '1px dashed #d1d5db', borderRadius: 0, p: 3, textAlign: 'center' }}>
              <Typography variant="subtitle2" fontWeight={700} sx={{ mb: 1.5, textAlign: 'left', color: '#111827' }}>
                Segunda Imagen (Hover / Galería)
              </Typography>
              <TextField
                label="URL de la segunda imagen"
                value={form.secondaryImageUrl || ''}
                onChange={set('secondaryImageUrl')}
                fullWidth
                size="small"
                placeholder="https://ejemplo.com/imagen2.jpg"
                sx={{ bgcolor: '#ffffff' }}
                InputProps={{ sx: { borderRadius: 0 } }}
              />
              {form.secondaryImageUrl && (
                <Box sx={{ mt: 2, display: 'flex', justifyContent: 'center' }}>
                  <Box component="img" src={form.secondaryImageUrl} sx={{ width: 110, height: 110, objectFit: 'cover', borderRadius: 0, border: '1px solid #e5e7eb' }} />
                </Box>
              )}
              <Button
                component="label"
                variant="outlined"
                size="small"
                startIcon={<UploadIcon size={16} />}
                disabled={uploadingSecondary}
                sx={{ mt: 2, textTransform: 'none', fontWeight: 600, borderRadius: 0 }}
              >
                {uploadingSecondary ? 'Subiendo...' : 'Cargar segunda imagen'}
                <input type="file" accept="image/*" hidden onChange={handleFile('secondaryImageUrl')} />
              </Button>
            </Box>
          </Stack>
        </Box>
      )
    }
  ]

  const content = (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: { xs: '85vh', sm: '90vh', md: '700px' } }}>
      {/* Header */}
      <Box sx={{ px: 3, py: 2.5, borderBottom: '1px solid #e5e7eb', display: 'flex', justifyContent: 'space-between', alignItems: 'center', bgcolor: '#ffffff' }}>
        <Box>
          <Typography variant="h6" fontWeight={800} sx={{ color: '#111827', letterSpacing: '-0.5px', lineHeight: 1.2 }}>
            {product ? 'Editar Perfume' : 'Crear Nuevo Perfume'}
          </Typography>
          <Typography variant="caption" sx={{ color: '#6b7280', fontWeight: 500 }}>
            {product ? `Código: ${(product.id || '').substring(0, 8)}...` : 'Completá los detalles y características.'}
          </Typography>
        </Box>
        <IconButton onClick={onClose} size="small" sx={{ color: '#6b7280', bgcolor: '#f3f4f6', '&:hover': { color: '#111827', bgcolor: '#e5e7eb' }, transition: 'all 0.2s', borderRadius: 0 }}>
          <CloseIcon size={20} />
        </IconButton>
      </Box>

      <Box sx={{ display: 'flex', flexGrow: 1, flexDirection: { xs: 'column', md: 'row' }, overflow: 'hidden' }}>
        {/* Sidemenu / Tabs */}
        <Box sx={{
          borderRight: { xs: 'none', md: '1px solid #e5e7eb' },
          borderBottom: { xs: '1px solid #e5e7eb', md: 'none' },
          bgcolor: '#fafafa',
          minWidth: { md: 240 }
        }}>
          <Tabs
            orientation={isMobile ? "horizontal" : "vertical"}
            variant="scrollable"
            scrollButtons="auto"
            value={tab}
            onChange={handleTabChange}
            sx={{
              '& .MuiTabs-indicator': {
                width: { md: 3 },
                height: { xs: 3, md: 'auto' },
                borderRadius: 0,
                left: { md: 0 },
                right: { md: 'auto' },
                bgcolor: '#000000'
              },
              '& .MuiTab-root': {
                textTransform: 'none',
                fontWeight: 600,
                fontSize: 14,
                justifyContent: 'flex-start',
                px: 3,
                py: { xs: 2.5, md: 2 },
                minHeight: 'auto',
                color: '#6b7280',
                '&.Mui-selected': {
                  color: '#111827',
                  bgcolor: { md: '#f3f4f6' }
                }
              }
            }}
          >
            {tabsContent.map((t, i) => (
              <Tab key={i} label={
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                  {t.icon}
                  <span style={{ whiteSpace: 'nowrap' }}>{t.label}</span>
                </Box>
              } />
            ))}
          </Tabs>
        </Box>

        {/* Tab Content */}
        <Box sx={{ p: { xs: 3, md: 4 }, flexGrow: 1, overflowY: 'auto', bgcolor: '#ffffff' }}>
          <Box sx={{ maxWidth: 600, mx: { md: 'auto' }, height: '100%' }}>
            {tabsContent[tab].content}
          </Box>
        </Box>
      </Box>

      {/* Actions */}
      <Box sx={{ px: 3, py: 2.5, borderTop: '1px solid #e5e7eb', bgcolor: '#ffffff', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="body2" color="#9ca3af" sx={{ display: { xs: 'none', sm: 'block' } }}>
          Los campos con * son obligatorios
        </Typography>
        <Stack direction="row" spacing={1.5} sx={{ width: { xs: '100%', sm: 'auto' } }}>
          <Button onClick={onClose} disableElevation variant="outlined" sx={{ textTransform: 'none', fontWeight: 600, px: 3, flex: { xs: 1, sm: 'auto' }, borderRadius: 0, borderColor: '#e5e7eb', color: '#374151', '&:hover': { bgcolor: '#f9fafb', borderColor: '#d1d5db' } }}>
            Cancelar
          </Button>
          <Button onClick={handleSubmit} disableElevation variant="contained" sx={{ textTransform: 'none', fontWeight: 600, px: 4, flex: { xs: 1, sm: 'auto' }, borderRadius: 0, bgcolor: '#D4AF37', color: '#000', '&:hover': { bgcolor: '#F3E5AB' } }}>
            {product ? 'Guardar Cambios' : 'Crear Perfume'}
          </Button>
        </Stack>
      </Box>
    </Box>
  )

  if (isMobile) {
    return (
      <Drawer anchor="bottom" open={open} onClose={onClose} PaperProps={{ sx: { borderRadius: 0, maxHeight: '92dvh', bgcolor: '#ffffff' } }}>
        {content}
      </Drawer>
    )
  }

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth PaperProps={{ sx: { borderRadius: 0, overflow: 'hidden', bgcolor: '#ffffff', m: 2 } }}>
      {content}
    </Dialog>
  )
}
