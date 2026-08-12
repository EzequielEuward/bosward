import React, { useState } from 'react'
import {
    Alert,
    Box,
    Button,
    Card,
    CardContent,
    Chip,
    CircularProgress,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    FormControl,
    FormControlLabel,
    Grid,
    IconButton,
    InputLabel,
    MenuItem,
    Paper,
    Select,
    Stack,
    Switch,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    TextField,
    Typography,
} from '@mui/material'
import { Edit2, Plus, Trash2, Truck } from 'lucide-react'
import {
    useCreateShippingCompany,
    useCreateShippingMethod,
    useDeleteShippingCompany,
    useDeleteShippingMethod,
    useShippingCompanies,
    useShippingMethods,
    useUpdateShippingCompany,
    useUpdateShippingMethod,
} from '@/hooks/useShipping'
import type { ShippingCompany, ShippingMethod, ShippingType } from '@/types/shipping'

export default function ShippingManagement() {
    const { data: companies, isLoading: isCompaniesLoading } = useShippingCompanies()
    const { data: methods, isLoading: isMethodsLoading } = useShippingMethods()

    const createCompanyMutation = useCreateShippingCompany()
    const updateCompanyMutation = useUpdateShippingCompany()
    const deleteCompanyMutation = useDeleteShippingCompany()

    const createMethodMutation = useCreateShippingMethod()
    const updateMethodMutation = useUpdateShippingMethod()
    const deleteMethodMutation = useDeleteShippingMethod()

    // Dialog state for Company
    const [companyDialogOpen, setCompanyDialogOpen] = useState(false)
    const [editingCompany, setEditingCompany] = useState<ShippingCompany | null>(null)
    const [companyName, setCompanyName] = useState('')
    const [companyCode, setCompanyCode] = useState('')
    const [companyDescription, setCompanyDescription] = useState('')
    const [companyWebsiteUrl, setCompanyWebsiteUrl] = useState('')
    const [companyTrackingTemplate, setCompanyTrackingTemplate] = useState('')
    const [companyIsActive, setCompanyIsActive] = useState(true)

    // Dialog state for Method
    const [methodDialogOpen, setMethodDialogOpen] = useState(false)
    const [editingMethod, setEditingMethod] = useState<ShippingMethod | null>(null)
    const [methodCompanyId, setMethodCompanyId] = useState('')
    const [methodName, setMethodName] = useState('')
    const [methodDescription, setMethodDescription] = useState('')
    const [methodType, setMethodType] = useState<ShippingType>('FIXED')
    const [methodBasePrice, setMethodBasePrice] = useState<number>(0)
    const [methodMinFree, setMethodMinFree] = useState<number | ''>('')
    const [methodEstDays, setMethodEstDays] = useState('')
    const [methodNotes, setMethodNotes] = useState('')
    const [methodIsActive, setMethodIsActive] = useState(true)

    // Company Handlers
    const handleOpenCompanyDialog = (company?: ShippingCompany) => {
        if (company) {
            setEditingCompany(company)
            setCompanyName(company.name)
            setCompanyCode(company.code)
            setCompanyDescription(company.description || '')
            setCompanyWebsiteUrl(company.websiteUrl || '')
            setCompanyTrackingTemplate(company.trackingUrlTemplate || '')
            setCompanyIsActive(company.isActive)
        } else {
            setEditingCompany(null)
            setCompanyName('')
            setCompanyCode('')
            setCompanyDescription('')
            setCompanyWebsiteUrl('')
            setCompanyTrackingTemplate('')
            setCompanyIsActive(true)
        }
        setCompanyDialogOpen(true)
    }

    const handleSaveCompany = () => {
        if (!companyName || !companyCode) return

        if (editingCompany) {
            updateCompanyMutation.mutate(
                {
                    id: editingCompany.id,
                    data: {
                        name: companyName,
                        code: companyCode,
                        description: companyDescription,
                        websiteUrl: companyWebsiteUrl,
                        trackingUrlTemplate: companyTrackingTemplate,
                        isActive: companyIsActive,
                    },
                },
                { onSuccess: () => setCompanyDialogOpen(false) }
            )
        } else {
            createCompanyMutation.mutate(
                {
                    name: companyName,
                    code: companyCode,
                    description: companyDescription,
                    websiteUrl: companyWebsiteUrl,
                    trackingUrlTemplate: companyTrackingTemplate,
                    isActive: companyIsActive,
                },
                { onSuccess: () => setCompanyDialogOpen(false) }
            )
        }
    }

    // Method Handlers
    const handleOpenMethodDialog = (method?: ShippingMethod) => {
        if (method) {
            setEditingMethod(method)
            setMethodCompanyId(method.company?.id || '')
            setMethodName(method.name)
            setMethodDescription(method.description || '')
            setMethodType(method.shippingType)
            setMethodBasePrice(Number(method.basePrice))
            setMethodMinFree(method.minOrderForFreeShipping ? Number(method.minOrderForFreeShipping) : '')
            setMethodEstDays(method.estimatedDeliveryDays || '')
            setMethodNotes(method.notes || '')
            setMethodIsActive(method.isActive)
        } else {
            setEditingMethod(null)
            setMethodCompanyId(companies?.[0]?.id || '')
            setMethodName('')
            setMethodDescription('')
            setMethodType('FIXED')
            setMethodBasePrice(0)
            setMethodMinFree('')
            setMethodEstDays('')
            setMethodNotes('')
            setMethodIsActive(true)
        }
        setMethodDialogOpen(true)
    }

    const handleSaveMethod = () => {
        if (!methodCompanyId || !methodName) return

        if (editingMethod) {
            updateMethodMutation.mutate(
                {
                    id: editingMethod.id,
                    data: {
                        companyId: methodCompanyId,
                        name: methodName,
                        description: methodDescription,
                        shippingType: methodType,
                        basePrice: methodBasePrice,
                        minOrderForFreeShipping: methodMinFree !== '' ? Number(methodMinFree) : undefined,
                        estimatedDeliveryDays: methodEstDays,
                        notes: methodNotes,
                        isActive: methodIsActive,
                    },
                },
                { onSuccess: () => setMethodDialogOpen(false) }
            )
        } else {
            createMethodMutation.mutate(
                {
                    companyId: methodCompanyId,
                    name: methodName,
                    description: methodDescription,
                    shippingType: methodType,
                    basePrice: methodBasePrice,
                    minOrderForFreeShipping: methodMinFree !== '' ? Number(methodMinFree) : undefined,
                    estimatedDeliveryDays: methodEstDays,
                    notes: methodNotes,
                    isActive: methodIsActive,
                },
                { onSuccess: () => setMethodDialogOpen(false) }
            )
        }
    }

    if (isCompaniesLoading || isMethodsLoading) {
        return (
            <Box display="flex" justifyContent="center" p={5}>
                <CircularProgress />
            </Box>
        )
    }

    return (
        <Box>
            <Stack direction="row" justifyContent="space-between" alignItems="center" mb={3}>
                <Box>
                    <Typography variant="h5" fontWeight={800} sx={{ color: '#111827', letterSpacing: '-0.5px' }}>
                        Configuración de Transporte
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        Gestioná empresas de logística y métodos de envío para el checkout
                    </Typography>
                </Box>
                <Stack direction="row" spacing={1.5}>
                    <Button
                        variant="outlined"
                        startIcon={<Plus size={16} />}
                        onClick={() => handleOpenCompanyDialog()}
                        sx={{ borderColor: '#ccc', color: '#111827' }}
                    >
                        Nueva Empresa
                    </Button>
                    <Button
                        variant="contained"
                        startIcon={<Plus size={16} />}
                        onClick={() => handleOpenMethodDialog()}
                        sx={{ bgcolor: '#111827', color: '#fff' }}
                    >
                        Nuevo Método
                    </Button>
                </Stack>
            </Stack>

            <Grid container spacing={4}>
                {/* Tabla de Empresas */}
                <Grid item xs={12} lg={5}>
                    <Card elevation={0} sx={{ borderRadius: 2, border: '1px solid #e5e7eb' }}>
                        <CardContent sx={{ p: 2.5 }}>
                            <Typography variant="h6" fontWeight={700} mb={2}>
                                Empresas de Transporte
                            </Typography>

                            <TableContainer>
                                <Table size="small">
                                    <TableHead>
                                        <TableRow>
                                            <TableCell sx={{ fontWeight: 700 }}>Empresa</TableCell>
                                            <TableCell sx={{ fontWeight: 700 }}>Código</TableCell>
                                            <TableCell sx={{ fontWeight: 700 }}>Estado</TableCell>
                                            <TableCell align="right" sx={{ fontWeight: 700 }}>Acciones</TableCell>
                                        </TableRow>
                                    </TableHead>
                                    <TableBody>
                                        {companies?.map((comp) => (
                                            <TableRow key={comp.id} hover>
                                                <TableCell>
                                                    <Typography variant="body2" fontWeight={600}>{comp.name}</Typography>
                                                </TableCell>
                                                <TableCell>
                                                    <Typography variant="caption" fontFamily="monospace">{comp.code}</Typography>
                                                </TableCell>
                                                <TableCell>
                                                    <Chip
                                                        label={comp.isActive ? 'Activo' : 'Inactivo'}
                                                        size="small"
                                                        color={comp.isActive ? 'success' : 'default'}
                                                        variant="outlined"
                                                    />
                                                </TableCell>
                                                <TableCell align="right">
                                                    <IconButton size="small" onClick={() => handleOpenCompanyDialog(comp)}>
                                                        <Edit2 size={16} />
                                                    </IconButton>
                                                    <IconButton size="small" color="error" onClick={() => deleteCompanyMutation.mutate(comp.id)}>
                                                        <Trash2 size={16} />
                                                    </IconButton>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </TableContainer>
                        </CardContent>
                    </Card>
                </Grid>

                {/* Tabla de Métodos de Envío */}
                <Grid item xs={12} lg={7}>
                    <Card elevation={0} sx={{ borderRadius: 2, border: '1px solid #e5e7eb' }}>
                        <CardContent sx={{ p: 2.5 }}>
                            <Typography variant="h6" fontWeight={700} mb={2}>
                                Métodos de Envío Disponibles
                            </Typography>

                            <TableContainer>
                                <Table size="small">
                                    <TableHead>
                                        <TableRow>
                                            <TableCell sx={{ fontWeight: 700 }}>Método</TableCell>
                                            <TableCell sx={{ fontWeight: 700 }}>Empresa</TableCell>
                                            <TableCell sx={{ fontWeight: 700 }}>Precio Base</TableCell>
                                            <TableCell sx={{ fontWeight: 700 }}>Estimado</TableCell>
                                            <TableCell align="right" sx={{ fontWeight: 700 }}>Acciones</TableCell>
                                        </TableRow>
                                    </TableHead>
                                    <TableBody>
                                        {methods?.map((m) => (
                                            <TableRow key={m.id} hover>
                                                <TableCell>
                                                    <Typography variant="body2" fontWeight={600}>{m.name}</Typography>
                                                    <Typography variant="caption" color="text.secondary">{m.shippingType}</Typography>
                                                </TableCell>
                                                <TableCell>
                                                    <Typography variant="body2">{m.company?.name || 'Local'}</Typography>
                                                </TableCell>
                                                <TableCell>
                                                    <Typography variant="body2" fontWeight={700}>
                                                        {m.shippingType === 'PICKUP' || m.shippingType === 'FREE'
                                                            ? 'GRATIS'
                                                            : `$${Number(m.basePrice).toLocaleString('es-AR')}`}
                                                    </Typography>
                                                    {m.minOrderForFreeShipping && (
                                                        <Typography variant="caption" color="success.main" display="block">
                                                            Gratis +${Number(m.minOrderForFreeShipping).toLocaleString('es-AR')}
                                                        </Typography>
                                                    )}
                                                </TableCell>
                                                <TableCell>
                                                    <Typography variant="caption" color="text.secondary">
                                                        {m.estimatedDeliveryDays || '-'}
                                                    </Typography>
                                                </TableCell>
                                                <TableCell align="right">
                                                    <IconButton size="small" onClick={() => handleOpenMethodDialog(m)}>
                                                        <Edit2 size={16} />
                                                    </IconButton>
                                                    <IconButton size="small" color="error" onClick={() => deleteMethodMutation.mutate(m.id)}>
                                                        <Trash2 size={16} />
                                                    </IconButton>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </TableContainer>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>

            {/* Dialog Empresa */}
            <Dialog open={companyDialogOpen} onClose={() => setCompanyDialogOpen(false)} maxWidth="xs" fullWidth>
                <DialogTitle fontWeight={700}>
                    {editingCompany ? 'Editar Empresa' : 'Nueva Empresa de Transporte'}
                </DialogTitle>
                <DialogContent>
                    <Stack spacing={2} pt={1}>
                        <TextField
                            label="Nombre de Empresa *"
                            fullWidth
                            size="small"
                            value={companyName}
                            onChange={(e) => setCompanyName(e.target.value)}
                        />
                        <TextField
                            label="Código Interno *"
                            fullWidth
                            size="small"
                            placeholder="Ej. ANDREANI, CORREO_ARG"
                            value={companyCode}
                            onChange={(e) => setCompanyCode(e.target.value)}
                        />
                        <TextField
                            label="Descripción"
                            fullWidth
                            size="small"
                            value={companyDescription}
                            onChange={(e) => setCompanyDescription(e.target.value)}
                        />
                        <TextField
                            label="Sitio Web"
                            fullWidth
                            size="small"
                            placeholder="https://empresa.com"
                            value={companyWebsiteUrl}
                            onChange={(e) => setCompanyWebsiteUrl(e.target.value)}
                        />
                        <TextField
                            label="Plantilla URL de Seguimiento"
                            fullWidth
                            size="small"
                            placeholder="https://empresa.com/track/{trackingCode}"
                            helperText="Usá {trackingCode} como comodín"
                            value={companyTrackingTemplate}
                            onChange={(e) => setCompanyTrackingTemplate(e.target.value)}
                        />
                        <FormControlLabel
                            control={
                                <Switch
                                    checked={companyIsActive}
                                    onChange={(e) => setCompanyIsActive(e.target.checked)}
                                />
                            }
                            label="Empresa Activa"
                        />
                    </Stack>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setCompanyDialogOpen(false)}>Cancelar</Button>
                    <Button variant="contained" onClick={handleSaveCompany} sx={{ bgcolor: 'black' }}>
                        Guardar
                    </Button>
                </DialogActions>
            </Dialog>

            {/* Dialog Método */}
            <Dialog open={methodDialogOpen} onClose={() => setMethodDialogOpen(false)} maxWidth="sm" fullWidth>
                <DialogTitle fontWeight={700}>
                    {editingMethod ? 'Editar Método de Envío' : 'Nuevo Método de Envío'}
                </DialogTitle>
                <DialogContent>
                    <Grid container spacing={2} pt={1}>
                        <Grid item xs={12} sm={6}>
                            <FormControl fullWidth size="small">
                                <InputLabel>Empresa *</InputLabel>
                                <Select
                                    value={methodCompanyId}
                                    label="Empresa *"
                                    onChange={(e) => setMethodCompanyId(e.target.value)}
                                >
                                    {companies?.map((c) => (
                                        <MenuItem key={c.id} value={c.id}>{c.name}</MenuItem>
                                    ))}
                                </Select>
                            </FormControl>
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <FormControl fullWidth size="small">
                                <InputLabel>Tipo de Envío *</InputLabel>
                                <Select
                                    value={methodType}
                                    label="Tipo de Envío *"
                                    onChange={(e) => setMethodType(e.target.value as ShippingType)}
                                >
                                    <MenuItem value="FIXED">Precio Fijo</MenuItem>
                                    <MenuItem value="FREE">Gratuito</MenuItem>
                                    <MenuItem value="PICKUP">Retiro en Local</MenuItem>
                                    <MenuItem value="BY_ZONE">Por Zona</MenuItem>
                                </Select>
                            </FormControl>
                        </Grid>
                        <Grid item xs={12}>
                            <TextField
                                label="Nombre del Método *"
                                fullWidth
                                size="small"
                                placeholder="Ej. Envío Estándar a Domicilio"
                                value={methodName}
                                onChange={(e) => setMethodName(e.target.value)}
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                label="Precio Base ($) *"
                                type="number"
                                fullWidth
                                size="small"
                                value={methodBasePrice}
                                onChange={(e) => setMethodBasePrice(Number(e.target.value))}
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                label="Envío Gratis para compras superiores a ($)"
                                type="number"
                                fullWidth
                                size="small"
                                placeholder="Opcional"
                                value={methodMinFree}
                                onChange={(e) => setMethodMinFree(e.target.value ? Number(e.target.value) : '')}
                            />
                        </Grid>
                        <Grid item xs={12}>
                            <TextField
                                label="Tiempo Estimado de Entrega"
                                fullWidth
                                size="small"
                                placeholder="Ej. 3 a 5 días hábiles"
                                value={methodEstDays}
                                onChange={(e) => setMethodEstDays(e.target.value)}
                            />
                        </Grid>
                        <Grid item xs={12}>
                            <TextField
                                label="Notas / Instrucciones adicionales"
                                fullWidth
                                multiline
                                rows={2}
                                size="small"
                                value={methodNotes}
                                onChange={(e) => setMethodNotes(e.target.value)}
                            />
                        </Grid>
                        <Grid item xs={12}>
                            <FormControlLabel
                                control={
                                    <Switch
                                        checked={methodIsActive}
                                        onChange={(e) => setMethodIsActive(e.target.checked)}
                                    />
                                }
                                label="Método Activo"
                            />
                        </Grid>
                    </Grid>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setMethodDialogOpen(false)}>Cancelar</Button>
                    <Button variant="contained" onClick={handleSaveMethod} sx={{ bgcolor: 'black' }}>
                        Guardar
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    )
}
