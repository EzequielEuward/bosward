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
    imageUrl: ''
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
        <Box sx={{ bgcolor: '#fafafa', border: '1px solid #e5e7eb', borderRadius: 3, p: 2.5, transition: 'all 0.2s', '&:hover': { borderColor: '#d1d5db', bgcolor: '#ffffff' } }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                <Box sx={{ p: 1, bgcolor: '#f3f4f6', borderRadius: 1.5, display: 'flex' }}><Icon size={18} color="#4b5563" /></Box>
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
                    sx={{ '& .MuiOutlinedInput-root': { bgcolor: '#ffffff' } }}
                />
                <Button variant="contained" onClick={handleAdd} disableElevation sx={{ minWidth: 'auto', px: 2.5, borderRadius: 1.5 }}>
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
                            sx={{ bgcolor: '#ffffff', border: '1px solid #e5e7eb', color: '#374151', fontWeight: 600, py: 0.5, '& .MuiChip-deleteIcon': { color: '#9ca3af', '&:hover': { color: '#ef4444' } } }}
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
    const [uploading, setUploading] = useState(false)

    const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (!file) return
        setUploading(true)
        try {
            const url = await uploadImage(file)
            setForm((f) => ({ ...f, imageUrl: url }))
        } catch {
            alert('No se pudo subir la imagen. Revisá la configuración de Firebase Storage.')
        } finally {
            setUploading(false)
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
                imageUrl: product.imageUrl || ''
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
        if (!form.name || !form.brand) return

        const payload = { ...form }
        // Evitar mandar un string vacío que rompe la validación @IsUrl del backend
        if (!payload.imageUrl || payload.imageUrl.trim() === '') {
            delete payload.imageUrl
        }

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
                            <TextField label="Nombre del perfume" value={form.name} onChange={set('name')} fullWidth size="small" required />
                        </Grid>
                        <Grid size={{ xs: 12, sm: 6 }}>
                            <TextField label="Marca" value={form.brand} onChange={set('brand')} fullWidth size="small" required />
                        </Grid>
                        <Grid size={{ xs: 12, sm: 6 }}>
                            <TextField select label="Género" value={form.gender} onChange={set('gender')} fullWidth size="small">
                                <MenuItem value="hombre">Hombre</MenuItem>
                                <MenuItem value="mujer">Mujer</MenuItem>
                                <MenuItem value="unisex">Unisex</MenuItem>
                            </TextField>
                        </Grid>
                        <Grid size={{ xs: 12, sm: 6 }}>
                            <TextField select label="Tipo" value={form.type} onChange={set('type')} fullWidth size="small">
                                <MenuItem value="original">Original</MenuItem>
                                <MenuItem value="replica">Réplica</MenuItem>
                            </TextField>
                        </Grid>
                        <Grid size={12}>
                            <TextField label="Descripción del producto" value={form.description} onChange={set('description')} fullWidth size="small" multiline rows={4} placeholder="Describe el aroma, la sensación o la historia detrás del perfume..." />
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
                            <TextField label="Precio de Venta ($) *" type="number" value={form.price || ''} onChange={setNum('price')} fullWidth InputProps={{ inputProps: { min: 0 } }} />
                        </Grid>
                        <Grid size={{ xs: 12, sm: 6 }}>
                            <TextField label="Stock disponible (Unidades)" type="number" value={form.stock || ''} onChange={setNum('stock')} fullWidth InputProps={{ inputProps: { min: 0 } }} />
                        </Grid>
                        <Grid size={{ xs: 12, sm: 6 }}>
                            <TextField select label="Material del envase" value={form.containerMaterial} onChange={set('containerMaterial')} fullWidth>
                                <MenuItem value="vidrio">Vidrio</MenuItem>
                                <MenuItem value="plastico">Plástico</MenuItem>
                            </TextField>
                        </Grid>
                        <Grid size={{ xs: 12, sm: 6 }}>
                            <TextField label="Tamaño (Ej: 50ml, 100ml)" value={form.size || ''} onChange={set('size')} fullWidth />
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
                    <SectionTitle title="Imágenes" subtitle="Asociá fotografías o renders del producto." />
                    <Box sx={{ bgcolor: '#fafafa', border: '1px dashed #d1d5db', borderRadius: 3, p: 4, textAlign: 'center' }}>
                        <TextField
                            label="URL de la imagen principal"
                            value={form.imageUrl || ''}
                            onChange={set('imageUrl')}
                            fullWidth
                            placeholder="https://ejemplo.com/imagen.jpg"
                            sx={{ bgcolor: '#ffffff' }}
                        />
                        {form.imageUrl && (
                            <Box sx={{ mt: 3, display: 'flex', justifyContent: 'center' }}>
                                <Box component="img" src={form.imageUrl} sx={{ width: 140, height: 140, objectFit: 'cover', borderRadius: 2, border: '1px solid #e5e7eb' }} />
                            </Box>
                        )}
                        <Button
                            component="label"
                            variant="outlined"
                            startIcon={<UploadIcon size={18} />}
                            disabled={uploading}
                            sx={{ mt: 3, textTransform: 'none', fontWeight: 600, borderRadius: 2 }}
                        >
                            {uploading ? 'Subiendo...' : 'Cargar imagen desde el equipo'}
                            <input type="file" accept="image/*" hidden onChange={handleFile} />
                        </Button>
                    </Box>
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
                        {product ? `Código: ${product.id.substring(0, 8)}...` : 'Completá los detalles y características.'}
                    </Typography>
                </Box>
                <IconButton onClick={onClose} size="small" sx={{ color: '#6b7280', bgcolor: '#f3f4f6', '&:hover': { color: '#111827', bgcolor: '#e5e7eb' }, transition: 'all 0.2s', borderRadius: 2 }}>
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
                                borderRadius: 4,
                                left: { md: 0 },
                                right: { md: 'auto' }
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
                    <Button onClick={onClose} disableElevation variant="outlined" sx={{ textTransform: 'none', fontWeight: 600, px: 3, flex: { xs: 1, sm: 'auto' }, borderRadius: 2, borderColor: '#e5e7eb', color: '#374151', '&:hover': { bgcolor: '#f9fafb', borderColor: '#d1d5db' } }}>
                        Cancelar
                    </Button>
                    <Button onClick={handleSubmit} disableElevation variant="contained" sx={{ textTransform: 'none', fontWeight: 600, px: 4, flex: { xs: 1, sm: 'auto' }, borderRadius: 2 }}>
                        {product ? 'Guardar Cambios' : 'Crear Permufe'}
                    </Button>
                </Stack>
            </Box>
        </Box>
    )

    if (isMobile) {
        return (
            <Drawer anchor="bottom" open={open} onClose={onClose} PaperProps={{ sx: { borderTopLeftRadius: 16, borderTopRightRadius: 16, maxHeight: '92dvh', bgcolor: '#ffffff' } }}>
                {content}
            </Drawer>
        )
    }

    return (
        <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth PaperProps={{ sx: { borderRadius: 3, overflow: 'hidden', bgcolor: '#ffffff', m: 2 } }}>
            {content}
        </Dialog>
    )
}
