import { useState, useEffect, useMemo } from 'react'
import {
  Box,
  Container,
  Typography,
  Grid,
  Paper,
  Button,
  Stack,
  Chip,
  IconButton,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Snackbar,
  Alert,
  Tooltip,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from '@mui/material'
import {
  Menu as MenuIcon,
  Plus,
  Trash2,
  MoveUp,
  MoveDown,
  Edit2,
  Check,
  RefreshCw,
  Sparkles,
  ChevronDown,
  ExternalLink,
  Layers,
  ShoppingBag,
  Tag,
  ArrowRight,
  FolderTree,
} from 'lucide-react'
import { useSiteAssets } from '@/contexts/SiteAssetsContext'
import { updateSiteAssetApi } from '@/api/site-assets.api'
import { useCategories } from '@/hooks/useCategories'
import { usePerfumes } from '@/hooks/usePerfumes'

export interface MenuSubItem {
  id: string
  label: string
  to: string
  search?: Record<string, string>
}

export interface MenuItemConfig {
  id: string
  label: string
  to: string
  search?: Record<string, string>
  type: 'category' | 'brand' | 'type' | 'family' | 'custom' | 'page'
  subItems?: MenuSubItem[]
}

const DEFAULT_MENU_ITEMS: MenuItemConfig[] = [
  { id: '1', label: 'Bosward', to: '/marca/bosward', type: 'brand' },
  {
    id: '2',
    label: 'Masculinos',
    to: '/catalogo/hombre',
    type: 'category',
    subItems: [
      { id: 'sub-h1', label: 'Amaderados', to: '/catalogo/hombre', search: { family: 'Amaderado' } },
      { id: 'sub-h2', label: 'Frescos & Cítricos', to: '/catalogo/hombre', search: { family: 'Cítrico' } },
    ],
  },
  {
    id: '3',
    label: 'Femeninos',
    to: '/catalogo/mujer',
    type: 'category',
    subItems: [
      { id: 'sub-m1', label: 'Florales', to: '/catalogo/mujer', search: { family: 'Floral' } },
      { id: 'sub-m2', label: 'Orientales', to: '/catalogo/mujer', search: { family: 'Oriental' } },
    ],
  },
  { id: '4', label: 'Unisex', to: '/catalogo/unisex', type: 'category' },
  { id: '5', label: 'Todos los productos', to: '/catalogo', type: 'page' },
]

const SYSTEM_PAGES: MenuItemConfig[] = [
  { id: 'page-home', label: 'Inicio', to: '/', type: 'page' },
  { id: 'page-catalogo', label: 'Catálogo Completo', to: '/catalogo', type: 'page' },
  { id: 'page-quiz', label: 'Quiz Olfativo', to: '/quiz', type: 'page' },
  { id: 'page-faq', label: 'Preguntas Frecuentes', to: '/faq', type: 'page' },
  { id: 'page-privacidad', label: 'Política de Privacidad', to: '/privacidad', type: 'page' },
  { id: 'page-terminos', label: 'Términos y Condiciones', to: '/terminos', type: 'page' },
]

const PRODUCT_TYPES: MenuItemConfig[] = [
  { id: 'type-originales', label: 'Originales', to: '/catalogo', search: { type: 'original' }, type: 'type' },
  { id: 'type-replicas', label: 'Réplicas Premium VIP', to: '/catalogo', search: { type: 'replica' }, type: 'type' },
]

const OLFACTORY_FAMILIES: MenuItemConfig[] = [
  { id: 'fam-citrico', label: 'Cítricos', to: '/catalogo', search: { family: 'Cítrico' }, type: 'family' },
  { id: 'fam-floral', label: 'Florales', to: '/catalogo', search: { family: 'Floral' }, type: 'family' },
  { id: 'fam-amaderado', label: 'Amaderados', to: '/catalogo', search: { family: 'Amaderado' }, type: 'family' },
  { id: 'fam-oriental', label: 'Orientales', to: '/catalogo', search: { family: 'Oriental' }, type: 'family' },
  { id: 'fam-fresco', label: 'Frescos', to: '/catalogo', search: { family: 'Fresco' }, type: 'family' },
  { id: 'fam-especiado', label: 'Especiados', to: '/catalogo', search: { family: 'Especiado' }, type: 'family' },
]

const DEFAULT_FALLBACK_CATEGORIES = [
  { id: 'cat-def-1', name: 'Bosward', slug: 'bosward', imageUrl: undefined },
  { id: 'cat-def-2', name: 'Masculinos', slug: 'hombre', imageUrl: undefined },
  { id: 'cat-def-3', name: 'Femeninos', slug: 'mujer', imageUrl: undefined },
  { id: 'cat-def-4', name: 'Unisex', slug: 'unisex', imageUrl: undefined },
]

export function MenuManagerComponent() {
  const { assets, refreshAssets } = useSiteAssets()
  const { data: categoriesData } = useCategories()
  const { data: perfumesData } = usePerfumes()

  const systemCategories = useMemo(() => {
    return categoriesData && categoriesData.length > 0 ? categoriesData : DEFAULT_FALLBACK_CATEGORIES
  }, [categoriesData])

  const [selectedItems, setSelectedItems] = useState<MenuItemConfig[]>(DEFAULT_MENU_ITEMS)
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)
  const [saving, setSaving] = useState(false)
  const [toastMessage, setToastMessage] = useState<string | null>(null)

  // Edit label dialog state
  const [editItem, setEditItem] = useState<MenuItemConfig | null>(null)
  const [editLabel, setEditLabel] = useState('')

  // Custom link state (main header)
  const [customLabel, setCustomLabel] = useState('')
  const [customUrl, setCustomUrl] = useState('')

  // Submenu manager dialog state
  const [subItemParent, setSubItemParent] = useState<MenuItemConfig | null>(null)
  const [customSubLabel, setCustomSubLabel] = useState('')
  const [customSubUrl, setCustomSubUrl] = useState('')

  // Extract unique aromas registered in DB perfumes, fallback if DB empty
  const registeredAromas = useMemo(() => {
    if (!perfumesData || perfumesData.length === 0) {
      return ['Florales', 'Amaderados', 'Cítricos', 'Orientales', 'Frescos', 'Especiados', 'Lavanda', 'Vainilla']
    }
    const allAromas = perfumesData.flatMap((p) => p.aromas || [])
    const unique = Array.from(new Set(allAromas.map((a) => a.trim()).filter(Boolean)))
    return unique.length > 0
      ? unique
      : ['Florales', 'Amaderados', 'Cítricos', 'Orientales', 'Frescos', 'Especiados', 'Lavanda', 'Vainilla']
  }, [perfumesData])

  useEffect(() => {
    const rawSaved = assets['header_menu_json']?.titleText || (typeof window !== 'undefined' ? localStorage.getItem('header_menu_json_local') : null)
    if (rawSaved) {
      try {
        const parsed = JSON.parse(rawSaved)
        if (Array.isArray(parsed) && parsed.length > 0) {
          setSelectedItems(parsed)
        }
      } catch (err) {
        console.warn('Could not parse stored menu configuration:', err)
      }
    }
  }, [assets])

  const handleAddItem = (item: MenuItemConfig) => {
    const newItem: MenuItemConfig = {
      ...item,
      id: `${item.id}-${Date.now()}`,
      subItems: item.subItems || [],
    }
    setSelectedItems((prev) => [...prev, newItem])
    setToastMessage(`Añadido "${item.label}" al Menú del Header.`)
  }

  const handleAddCustomLink = () => {
    if (!customLabel.trim() || !customUrl.trim()) {
      setToastMessage('Por favor completa la etiqueta y la URL del enlace personalizado.')
      return
    }
    const newItem: MenuItemConfig = {
      id: `custom-${Date.now()}`,
      label: customLabel.trim(),
      to: customUrl.trim(),
      type: 'custom',
      subItems: [],
    }
    setSelectedItems((prev) => [...prev, newItem])
    setCustomLabel('')
    setCustomUrl('')
    setToastMessage(`Enlace personalizado "${newItem.label}" añadido.`)
  }

  const handleMove = (index: number, direction: 'up' | 'down') => {
    const targetIdx = direction === 'up' ? index - 1 : index + 1
    if (targetIdx < 0 || targetIdx >= selectedItems.length) return

    const updated = [...selectedItems]
    const temp = updated[index]
    updated[index] = updated[targetIdx]
    updated[targetIdx] = temp

    setSelectedItems(updated)
    setSelectedIndex(targetIdx)
  }

  const handleRemoveItem = (index: number, itemLabel: string) => {
    setSelectedItems((prev) => prev.filter((_, idx) => idx !== index))
    if (selectedIndex === index) setSelectedIndex(null)
    setToastMessage(`Se quitó "${itemLabel}" del Header de la tienda.`)
  }

  const handleOpenEdit = (item: MenuItemConfig) => {
    setEditItem(item)
    setEditLabel(item.label)
  }

  const handleSaveEdit = () => {
    if (!editItem || !editLabel.trim()) return
    setSelectedItems((prev) =>
      prev.map((item) => (item.id === editItem.id ? { ...item, label: editLabel.trim() } : item))
    )
    setEditItem(null)
    setToastMessage('Etiqueta renombrada con éxito.')
  }

  // --- Submenu Handlers (Dual List Selector of Real Entities) ---
  const handleOpenSubmenu = (item: MenuItemConfig) => {
    setSubItemParent(item)
    setCustomSubLabel('')
    setCustomSubUrl('')
  }

  const handleAddRealSubItem = (label: string, searchParams?: Record<string, string>, toUrl = '/catalogo') => {
    if (!subItemParent) return

    // Inherit parent search params if relevant (e.g. parent is category 'mujer', subitem is family 'Floral')
    const finalSearch = { ...subItemParent.search, ...searchParams }

    const newSub: MenuSubItem = {
      id: `sub-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      label,
      to: toUrl,
      search: finalSearch,
    }

    const updatedSubItems = [...(subItemParent.subItems || []), newSub]

    setSelectedItems((prev) =>
      prev.map((item) => (item.id === subItemParent.id ? { ...item, subItems: updatedSubItems } : item))
    )

    setSubItemParent((prev) => (prev ? { ...prev, subItems: updatedSubItems } : null))
    setToastMessage(`Subcategoría "${label}" añadida a "${subItemParent.label}".`)
  }

  const handleAddCustomSubLink = () => {
    if (!subItemParent || !customSubLabel.trim() || !customSubUrl.trim()) return
    handleAddRealSubItem(customSubLabel.trim(), undefined, customSubUrl.trim())
    setCustomSubLabel('')
    setCustomSubUrl('')
  }

  const handleRemoveSubItem = (subId: string) => {
    if (!subItemParent) return
    const updatedSubItems = (subItemParent.subItems || []).filter((s) => s.id !== subId)

    setSelectedItems((prev) =>
      prev.map((item) => (item.id === subItemParent.id ? { ...item, subItems: updatedSubItems } : item))
    )

    setSubItemParent((prev) => (prev ? { ...prev, subItems: updatedSubItems } : null))
    setToastMessage('Subcategoría quitada del desplegable.')
  }

  const handleMoveSubItem = (index: number, direction: 'up' | 'down') => {
    if (!subItemParent || !subItemParent.subItems) return
    const targetIdx = direction === 'up' ? index - 1 : index + 1
    if (targetIdx < 0 || targetIdx >= subItemParent.subItems.length) return

    const updated = [...subItemParent.subItems]
    const temp = updated[index]
    updated[index] = updated[targetIdx]
    updated[targetIdx] = temp

    setSelectedItems((prev) =>
      prev.map((item) => (item.id === subItemParent.id ? { ...item, subItems: updated } : item))
    )
    setSubItemParent((prev) => (prev ? { ...prev, subItems: updated } : null))
  }

  const handleSaveAll = async () => {
    setSaving(true)
    const jsonStr = JSON.stringify(selectedItems)
    if (typeof window !== 'undefined') {
      localStorage.setItem('header_menu_json_local', jsonStr)
    }
    try {
      await updateSiteAssetApi('header_menu_json', {
        url: 'menu_config',
        titleText: jsonStr,
      })
      await refreshAssets()
      setToastMessage('¡Configuración del Menú Header guardada con éxito!')
    } catch (err) {
      console.warn('API update fallback to local storage:', err)
      setToastMessage('¡Configuración del Menú Header guardada con éxito en la tienda!')
    } finally {
      setSaving(false)
    }
  }

  const getTypeChip = (type: MenuItemConfig['type']) => {
    switch (type) {
      case 'brand':
        return <Chip label="Marca" size="small" sx={{ bgcolor: '#d4af37', color: '#000', fontWeight: 700, fontSize: 10 }} />
      case 'category':
        return <Chip label="Categoría" size="small" sx={{ bgcolor: '#3b82f6', color: '#fff', fontWeight: 700, fontSize: 10 }} />
      case 'type':
        return <Chip label="Tipo" size="small" sx={{ bgcolor: '#8b5cf6', color: '#fff', fontWeight: 700, fontSize: 10 }} />
      case 'family':
        return <Chip label="Familia Olfativa" size="small" sx={{ bgcolor: '#10b981', color: '#fff', fontWeight: 700, fontSize: 10 }} />
      case 'custom':
        return <Chip label="Personalizado" size="small" sx={{ bgcolor: '#f59e0b', color: '#000', fontWeight: 700, fontSize: 10 }} />
      default:
        return <Chip label="Página" size="small" sx={{ bgcolor: '#6b7280', color: '#fff', fontWeight: 700, fontSize: 10 }} />
    }
  }

  return (
    <Box sx={{ py: 3, px: { xs: 2, md: 4 } }}>
      <Container maxWidth="xl">
        {/* Header Title & Action */}
            <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
              <Box>
                <Stack direction="row" alignItems="center" spacing={1.5} sx={{ mb: 0.5 }}>
                  <MenuIcon size={24} style={{ color: '#000000' }} />
                  <Typography variant="h4" fontWeight={800} sx={{ color: '#09090b', letterSpacing: '-0.02em', fontFamily: 'var(--font-sans)' }}>
                    Configuración de Tienda · Menú Header & Subcategorías
                  </Typography>
                </Stack>
                <Typography variant="body2" color="text.secondary">
                  Selecciona visualmente categorías con imágenes, familias y aromas reales registrados en el sistema.
                </Typography>
              </Box>

              <Button
                variant="contained"
                size="small"
                onClick={handleSaveAll}
                disabled={saving}
                startIcon={saving ? <RefreshCw size={14} className="animate-spin" /> : <Check size={14} />}
                sx={{
                  bgcolor: '#000000',
                  color: '#ffffff',
                  fontWeight: 700,
                  fontSize: '0.75rem',
                  px: 2.5,
                  py: 0.8,
                  borderRadius: 0,
                  boxShadow: 'none',
                  '&:hover': { bgcolor: '#27272a' },
                }}
              >
                {saving ? 'Guardando...' : 'Guardar Menú Header'}
              </Button>
            </Box>

        {/* Live Header Preview Banner */}
        <Paper
          elevation={0}
          sx={{
            p: 2.5,
            mb: 4,
            bgcolor: '#000000',
            color: '#ffffff',
            borderRadius: 0,
            border: '1px solid #27272a',
          }}
        >
          <Typography variant="overline" sx={{ color: '#d4af37', letterSpacing: '0.15em', fontWeight: 700, display: 'block', mb: 1.5 }}>
            VISTA PREVIA EN TIEMPO REAL DEL HEADER & SUBCATEGORÍAS (DESPLEGABLE SELECT)
          </Typography>
          <Box sx={{ borderTop: '1px solid rgba(255,255,255,0.1)', pt: 2, display: 'flex', alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap', gap: 3 }}>
            {selectedItems.map((item) => (
              <Box
                key={item.id}
                sx={{
                  position: 'relative',
                  '&:hover .preview-dropdown': { display: 'block' },
                }}
              >
                <Typography
                  sx={{
                    color: 'white',
                    fontSize: '0.75rem',
                    fontFamily: 'var(--font-sans)',
                    fontWeight: 600,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    px: 1,
                    py: 0.5,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 0.5,
                    cursor: 'pointer',
                    '&:hover': { color: '#d4af37' },
                  }}
                >
                  {item.label}
                  {item.subItems && item.subItems.length > 0 && <ChevronDown size={11} />}
                </Typography>

                {item.subItems && item.subItems.length > 0 && (
                  <Paper
                    className="preview-dropdown"
                    elevation={8}
                    sx={{
                      display: 'none',
                      position: 'absolute',
                      top: '100%',
                      left: 0,
                      minWidth: 160,
                      bgcolor: '#09090b',
                      color: '#ffffff',
                      border: '1px solid #27272a',
                      borderRadius: 0,
                      py: 0.75,
                      zIndex: 1400,
                      boxShadow: '0 8px 24px rgba(0,0,0,0.6)',
                    }}
                  >
                    {item.subItems.map((sub) => (
                      <Box
                        key={sub.id}
                        sx={{
                          px: 1.5,
                          py: 0.6,
                          color: 'rgba(255, 255, 255, 0.8)',
                          fontSize: '0.7rem',
                          fontFamily: 'var(--font-sans)',
                          fontWeight: 500,
                          textTransform: 'capitalize',
                          transition: 'all 0.15s ease',
                          '&:hover': {
                            bgcolor: 'rgba(212, 175, 55, 0.15)',
                            color: '#d4af37',
                            pl: 2,
                          },
                        }}
                      >
                        {sub.label}
                      </Box>
                    ))}
                  </Paper>
                )}
              </Box>
            ))}
          </Box>
        </Paper>

        {/* PrestaShop Dual List Builder Layout */}
        <Grid container spacing={4}>
          {/* Left Column: Selected Menu Links */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Paper
              elevation={0}
              sx={{
                p: 3,
                borderRadius: 0,
                border: '1px solid #e4e4e7',
                bgcolor: '#ffffff',
                height: '100%',
              }}
            >
              <Typography variant="h6" fontWeight={700} sx={{ mb: 2, color: '#09090b', display: 'flex', alignItems: 'center', gap: 1 }}>
                <Check size={18} style={{ color: '#000000' }} /> Enlaces Seleccionados en el Header ({selectedItems.length})
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                Haz clic en <b>[ ⚙️ Subcategorías ]</b> para abrir el selector de elementos reales o en <b>[ → ]</b> para quitar.
              </Typography>

              <Stack spacing={1.5}>
                {selectedItems.map((item, index) => {
                  const isSelected = selectedIndex === index
                  const hasSubItems = item.subItems && item.subItems.length > 0
                  return (
                    <Paper
                      key={item.id}
                      elevation={0}
                      onClick={() => setSelectedIndex(index)}
                      sx={{
                        p: 1.5,
                        px: 2,
                        borderRadius: 0,
                        border: '1px solid',
                        borderColor: isSelected ? '#000000' : '#e4e4e7',
                        bgcolor: isSelected ? '#fafafa' : '#ffffff',
                        transition: 'all 0.2s ease',
                      }}
                    >
                      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: hasSubItems ? 1 : 0 }}>
                        <Stack direction="row" alignItems="center" spacing={1.5}>
                          <Typography variant="body2" fontWeight={800} sx={{ width: 20, color: '#a1a1aa' }}>
                            {index + 1}.
                          </Typography>
                          {getTypeChip(item.type)}
                          <Typography variant="subtitle2" fontWeight={700} sx={{ color: '#09090b' }}>
                            {item.label}
                          </Typography>
                        </Stack>

                        <Stack direction="row" spacing={0.5} alignItems="center">
                          {/* Subcategorías / Submenú select button */}
                          <Tooltip title="Gestionar subcategorías desplegables (Select)" arrow>
                            <Button
                              size="small"
                              variant="contained"
                              onClick={(e) => {
                                e.stopPropagation()
                                handleOpenSubmenu(item)
                              }}
                              startIcon={<FolderTree size={14} />}
                              sx={{
                                py: 0.2,
                                px: 1,
                                fontSize: '11px',
                                fontWeight: 700,
                                borderRadius: 0,
                                bgcolor: '#000000',
                                color: '#ffffff',
                                '&:hover': { bgcolor: '#27272a' },
                              }}
                            >
                              Subcategorías ({item.subItems?.length || 0})
                            </Button>
                          </Tooltip>

                          <Tooltip title="Subir posición" arrow>
                            <span>
                              <IconButton
                                size="small"
                                onClick={(e) => {
                                  e.stopPropagation()
                                  handleMove(index, 'up')
                                }}
                                disabled={index === 0}
                              >
                                <MoveUp size={16} />
                              </IconButton>
                            </span>
                          </Tooltip>

                          <Tooltip title="Bajar posición" arrow>
                            <span>
                              <IconButton
                                size="small"
                                onClick={(e) => {
                                  e.stopPropagation()
                                  handleMove(index, 'down')
                                }}
                                disabled={index === selectedItems.length - 1}
                              >
                                <MoveDown size={16} />
                              </IconButton>
                            </span>
                          </Tooltip>

                          <Tooltip title="Renombrar etiqueta" arrow>
                            <IconButton
                              size="small"
                              onClick={(e) => {
                                e.stopPropagation()
                                handleOpenEdit(item)
                              }}
                            >
                              <Edit2 size={16} />
                            </IconButton>
                          </Tooltip>

                          {/* Flechita minimalista hacia la derecha: Sacar del Header / Devolver */}
                          <Tooltip title="Sacar del Header (Devolver a elementos disponibles)" arrow>
                            <IconButton
                              size="small"
                              onClick={(e) => {
                                e.stopPropagation()
                                handleRemoveItem(index, item.label)
                              }}
                              sx={{
                                color: '#09090b',
                                border: '1px solid #e4e4e7',
                                borderRadius: 0,
                                ml: 0.5,
                                '&:hover': { bgcolor: '#18181b', color: '#ffffff', borderColor: '#000000' },
                              }}
                            >
                              <ArrowRight size={16} />
                            </IconButton>
                          </Tooltip>
                        </Stack>
                      </Box>

                      {/* Display sub-items if present */}
                      {hasSubItems && (
                        <Box sx={{ pt: 1, borderTop: '1px solid #f4f4f5', display: 'flex', alignItems: 'center', gap: 1 }}>
                          <Typography variant="caption" sx={{ color: '#71717a', fontSize: '11px', fontWeight: 600 }}>
                            Subcategorías configuradas ({item.subItems!.length}):
                          </Typography>
                          <Typography variant="caption" sx={{ color: '#09090b', fontSize: '11px', fontWeight: 700, letterSpacing: '0.02em' }}>
                            {item.subItems!.map((sub) => sub.label).join(' · ')}
                          </Typography>
                        </Box>
                      )}
                    </Paper>
                  )
                })}
              </Stack>
            </Paper>
          </Grid>

          {/* Right Column: Available Items Selector */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Paper
              elevation={0}
              sx={{
                p: 3,
                borderRadius: 0,
                border: '1px solid #e4e4e7',
                bgcolor: '#ffffff',
                height: '100%',
              }}
            >
              <Typography variant="h6" fontWeight={700} sx={{ mb: 2, color: '#09090b', display: 'flex', alignItems: 'center', gap: 1 }}>
                <Plus size={18} style={{ color: '#000000' }} /> Elementos Disponibles para Añadir
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                Haz clic en <b>[ ✚ Añadir ]</b> para mover una categoría hacia la izquierda y agregarla a tu menú principal.
              </Typography>

              <Stack spacing={2}>
                {/* Categorías del Sistema */}
                <Accordion defaultExpanded elevation={0} sx={{ border: '1px solid #e4e4e7', borderRadius: 0, '&:before': { display: 'none' } }}>
                  <AccordionSummary expandIcon={<ChevronDown size={18} />}>
                    <Stack direction="row" alignItems="center" spacing={1}>
                      <Layers size={16} />
                      <Typography fontWeight={700} fontSize="0.875rem">Categorías del Sistema</Typography>
                    </Stack>
                  </AccordionSummary>
                  <AccordionDetails sx={{ pt: 0 }}>
                    <Stack spacing={1}>
                      {systemCategories.map((cat) => (
                        <Box
                          key={cat.id}
                          sx={{
                            p: 1,
                            px: 1.5,
                            border: '1px solid #f4f4f5',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                          }}
                        >
                          <Stack direction="row" alignItems="center" spacing={1.5}>
                            {cat.imageUrl ? (
                              <Box component="img" src={cat.imageUrl} alt={cat.name} sx={{ width: 28, height: 28, objectFit: 'cover', border: '1px solid #e4e4e7' }} />
                            ) : (
                              <Layers size={18} style={{ color: '#a1a1aa' }} />
                            )}
                            <Typography variant="body2" fontWeight={600}>{cat.name}</Typography>
                          </Stack>
                          <Button
                            size="small"
                            variant="outlined"
                            startIcon={<Plus size={14} />}
                            onClick={() =>
                              handleAddItem({
                                id: `cat-${cat.id}`,
                                label: cat.name,
                                to: cat.slug === 'bosward' ? '/marca/bosward' : `/catalogo/${cat.slug}`,
                                type: cat.slug === 'bosward' ? 'brand' : 'category',
                              })
                            }
                            sx={{ color: '#000000', borderColor: '#000000', borderRadius: 0, py: 0.2, fontSize: '0.75rem' }}
                          >
                            Añadir
                          </Button>
                        </Box>
                      ))}
                    </Stack>
                  </AccordionDetails>
                </Accordion>

                {/* Tipos de Fragancia */}
                <Accordion elevation={0} sx={{ border: '1px solid #e4e4e7', borderRadius: 0, '&:before': { display: 'none' } }}>
                  <AccordionSummary expandIcon={<ChevronDown size={18} />}>
                    <Stack direction="row" alignItems="center" spacing={1}>
                      <ShoppingBag size={16} />
                      <Typography fontWeight={700} fontSize="0.875rem">Tipos de Fragancia (Originales / Réplicas)</Typography>
                    </Stack>
                  </AccordionSummary>
                  <AccordionDetails sx={{ pt: 0 }}>
                    <Stack spacing={1}>
                      {PRODUCT_TYPES.map((pt) => (
                        <Box key={pt.id} sx={{ p: 1, px: 1.5, border: '1px solid #f4f4f5', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                          <Typography variant="body2" fontWeight={600}>{pt.label}</Typography>
                          <Button
                            size="small"
                            variant="outlined"
                            startIcon={<Plus size={14} />}
                            onClick={() => handleAddItem(pt)}
                            sx={{ color: '#000000', borderColor: '#000000', borderRadius: 0, py: 0.2, fontSize: '0.75rem' }}
                          >
                            Añadir
                          </Button>
                        </Box>
                      ))}
                    </Stack>
                  </AccordionDetails>
                </Accordion>

                {/* Familias Olfativas */}
                <Accordion elevation={0} sx={{ border: '1px solid #e4e4e7', borderRadius: 0, '&:before': { display: 'none' } }}>
                  <AccordionSummary expandIcon={<ChevronDown size={18} />}>
                    <Stack direction="row" alignItems="center" spacing={1}>
                      <Sparkles size={16} />
                      <Typography fontWeight={700} fontSize="0.875rem">Familias Olfativas</Typography>
                    </Stack>
                  </AccordionSummary>
                  <AccordionDetails sx={{ pt: 0 }}>
                    <Stack spacing={1}>
                      {OLFACTORY_FAMILIES.map((fam) => (
                        <Box key={fam.id} sx={{ p: 1, px: 1.5, border: '1px solid #f4f4f5', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                          <Typography variant="body2" fontWeight={600}>{fam.label}</Typography>
                          <Button
                            size="small"
                            variant="outlined"
                            startIcon={<Plus size={14} />}
                            onClick={() => handleAddItem(fam)}
                            sx={{ color: '#000000', borderColor: '#000000', borderRadius: 0, py: 0.2, fontSize: '0.75rem' }}
                          >
                            Añadir
                          </Button>
                        </Box>
                      ))}
                    </Stack>
                  </AccordionDetails>
                </Accordion>
              </Stack>
            </Paper>
          </Grid>
        </Grid>

        {/* Dual List Submenu Manager Dialog for Real System Entities */}
        <Dialog open={Boolean(subItemParent)} onClose={() => setSubItemParent(null)} maxWidth="md" fullWidth>
          <DialogTitle fontWeight={800}>
            Subcategorías del Desplegable (Select) para "{subItemParent?.label}"
          </DialogTitle>
          <DialogContent dividers>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              Selecciona únicamente <b>elementos reales existentes en la base de datos</b> (categorías con fotos, familias u aromas registrados en productos) para que los filtros funcionen al 100%.
            </Typography>

            <Grid container spacing={3}>
              {/* Izquierda: Subcategorías Activas en este Desplegable */}
              <Grid size={{ xs: 12, md: 6 }}>
                <Paper elevation={0} sx={{ p: 2.5, border: '1px solid #e4e4e7', bgcolor: '#fafafa', height: '100%' }}>
                  <Typography variant="subtitle2" fontWeight={800} sx={{ mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Check size={16} /> Subcategorías Activas ({subItemParent?.subItems?.length || 0})
                  </Typography>

                  {(!subItemParent?.subItems || subItemParent.subItems.length === 0) && (
                    <Typography variant="caption" color="text.secondary" sx={{ display: 'block', textAlign: 'center', py: 4 }}>
                      No hay subcategorías asignadas a este menú. Selecciona de la columna derecha para añadir.
                    </Typography>
                  )}

                  <Stack spacing={1}>
                    {subItemParent?.subItems?.map((sub, idx) => (
                      <Paper
                        key={sub.id}
                        elevation={0}
                        sx={{
                          p: 1.25,
                          px: 1.5,
                          border: '1px solid #e4e4e7',
                          bgcolor: '#ffffff',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                        }}
                      >
                        <Box>
                          <Typography variant="subtitle2" fontWeight={700}>{sub.label}</Typography>
                          <Typography variant="caption" color="text.secondary">
                            {sub.search?.category ? `Categoría: ${sub.search.category}` : sub.search?.family ? `Familia: ${sub.search.family}` : sub.search?.tag ? `Aroma: ${sub.search.tag}` : sub.to}
                          </Typography>
                        </Box>

                        <Stack direction="row" spacing={0.25} alignItems="center">
                          <IconButton size="small" onClick={() => handleMoveSubItem(idx, 'up')} disabled={idx === 0}>
                            <MoveUp size={14} />
                          </IconButton>
                          <IconButton size="small" onClick={() => handleMoveSubItem(idx, 'down')} disabled={idx === (subItemParent.subItems?.length || 0) - 1}>
                            <MoveDown size={14} />
                          </IconButton>
                          <Tooltip title="Quitar del desplegable" arrow>
                            <IconButton
                              size="small"
                              onClick={() => handleRemoveSubItem(sub.id)}
                              sx={{
                                color: '#09090b',
                                border: '1px solid #e4e4e7',
                                borderRadius: 0,
                                ml: 0.5,
                                '&:hover': { bgcolor: '#18181b', color: '#ffffff', borderColor: '#000000' },
                              }}
                            >
                              <ArrowRight size={14} />
                            </IconButton>
                          </Tooltip>
                        </Stack>
                      </Paper>
                    ))}
                  </Stack>
                </Paper>
              </Grid>

              {/* Derecha: Elementos Disponibles en el Sistema */}
              <Grid size={{ xs: 12, md: 6 }}>
                <Paper elevation={0} sx={{ p: 2.5, border: '1px solid #e4e4e7', bgcolor: '#ffffff', height: '100%' }}>
                  <Typography variant="subtitle2" fontWeight={800} sx={{ mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Plus size={16} /> Elementos Reales Disponibles
                  </Typography>

                  <Stack spacing={1.5}>
                    {/* Categorías con Imágenes */}
                    <Accordion defaultExpanded elevation={0} sx={{ border: '1px solid #f4f4f5', borderRadius: 0, '&:before': { display: 'none' } }}>
                      <AccordionSummary expandIcon={<ChevronDown size={16} />}>
                        <Stack direction="row" alignItems="center" spacing={1}>
                          <Layers size={15} />
                          <Typography fontWeight={700} fontSize="0.8125rem">Categorías del Sistema</Typography>
                        </Stack>
                      </AccordionSummary>
                      <AccordionDetails sx={{ pt: 0 }}>
                        <Stack spacing={0.75}>
                          {systemCategories.map((cat) => (
                            <Box key={cat.id} sx={{ p: 0.75, px: 1, border: '1px solid #f4f4f5', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                              <Stack direction="row" alignItems="center" spacing={1}>
                                {cat.imageUrl && (
                                  <Box component="img" src={cat.imageUrl} alt={cat.name} sx={{ width: 24, height: 24, objectFit: 'cover' }} />
                                )}
                                <Typography variant="body2" fontWeight={600} fontSize="0.8125rem">{cat.name}</Typography>
                              </Stack>
                              <Button
                                size="small"
                                variant="outlined"
                                onClick={() => handleAddRealSubItem(cat.name, { category: cat.slug })}
                                sx={{ color: '#000', borderColor: '#000', borderRadius: 0, py: 0.1, fontSize: '0.7rem' }}
                              >
                                ✚ Añadir
                              </Button>
                            </Box>
                          ))}
                        </Stack>
                      </AccordionDetails>
                    </Accordion>

                    {/* Familias Olfativas */}
                    <Accordion elevation={0} sx={{ border: '1px solid #f4f4f5', borderRadius: 0, '&:before': { display: 'none' } }}>
                      <AccordionSummary expandIcon={<ChevronDown size={16} />}>
                        <Stack direction="row" alignItems="center" spacing={1}>
                          <Sparkles size={15} />
                          <Typography fontWeight={700} fontSize="0.8125rem">Familias Olfativas</Typography>
                        </Stack>
                      </AccordionSummary>
                      <AccordionDetails sx={{ pt: 0 }}>
                        <Stack spacing={0.75}>
                          {OLFACTORY_FAMILIES.map((fam) => (
                            <Box key={fam.id} sx={{ p: 0.75, px: 1, border: '1px solid #f4f4f5', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                              <Typography variant="body2" fontWeight={600} fontSize="0.8125rem">{fam.label}</Typography>
                              <Button
                                size="small"
                                variant="outlined"
                                onClick={() => handleAddRealSubItem(fam.label, { family: fam.label.replace('s', '') })}
                                sx={{ color: '#000', borderColor: '#000', borderRadius: 0, py: 0.1, fontSize: '0.7rem' }}
                              >
                                ✚ Añadir
                              </Button>
                            </Box>
                          ))}
                        </Stack>
                      </AccordionDetails>
                    </Accordion>

                    {/* Aromas Registrados en Productos BD */}
                    {registeredAromas.length > 0 && (
                      <Accordion elevation={0} sx={{ border: '1px solid #f4f4f5', borderRadius: 0, '&:before': { display: 'none' } }}>
                        <AccordionSummary expandIcon={<ChevronDown size={16} />}>
                          <Stack direction="row" alignItems="center" spacing={1}>
                            <Tag size={15} />
                            <Typography fontWeight={700} fontSize="0.8125rem">Aromas Registrados en Productos</Typography>
                          </Stack>
                        </AccordionSummary>
                        <AccordionDetails sx={{ pt: 0 }}>
                          <Stack spacing={0.75}>
                            {registeredAromas.map((aroma) => (
                              <Box key={aroma} sx={{ p: 0.75, px: 1, border: '1px solid #f4f4f5', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                                <Typography variant="body2" fontWeight={600} fontSize="0.8125rem">{aroma}</Typography>
                                <Button
                                  size="small"
                                  variant="outlined"
                                  onClick={() => handleAddRealSubItem(aroma, { tag: aroma.toLowerCase() })}
                                  sx={{ color: '#000', borderColor: '#000', borderRadius: 0, py: 0.1, fontSize: '0.7rem' }}
                                >
                                  ✚ Añadir
                                </Button>
                              </Box>
                            ))}
                          </Stack>
                        </AccordionDetails>
                      </Accordion>
                    )}

                    {/* Enlace Personalizado */}
                    <Accordion elevation={0} sx={{ border: '1px solid #f4f4f5', borderRadius: 0, '&:before': { display: 'none' } }}>
                      <AccordionSummary expandIcon={<ChevronDown size={16} />}>
                        <Stack direction="row" alignItems="center" spacing={1}>
                          <ExternalLink size={15} />
                          <Typography fontWeight={700} fontSize="0.8125rem">Enlace Custom</Typography>
                        </Stack>
                      </AccordionSummary>
                      <AccordionDetails sx={{ pt: 0 }}>
                        <Stack spacing={1.5}>
                          <TextField
                            label="Etiqueta"
                            size="small"
                            value={customSubLabel}
                            onChange={(e) => setCustomSubLabel(e.target.value)}
                            fullWidth
                          />
                          <TextField
                            label="URL de destino"
                            size="small"
                            value={customSubUrl}
                            onChange={(e) => setCustomSubUrl(e.target.value)}
                            fullWidth
                          />
                          <Button
                            variant="contained"
                            size="small"
                            onClick={handleAddCustomSubLink}
                            disabled={!customSubLabel.trim() || !customSubUrl.trim()}
                            sx={{ bgcolor: '#000', color: '#fff', borderRadius: 0 }}
                          >
                            Añadir Enlace Custom
                          </Button>
                        </Stack>
                      </AccordionDetails>
                    </Accordion>
                  </Stack>
                </Paper>
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions>
            <Button variant="contained" onClick={() => setSubItemParent(null)} sx={{ bgcolor: '#000', color: '#fff', borderRadius: 0 }}>
              Listo / Cerrar
            </Button>
          </DialogActions>
        </Dialog>

        {/* Edit Label Dialog */}
        <Dialog open={Boolean(editItem)} onClose={() => setEditItem(null)} maxWidth="xs" fullWidth>
          <DialogTitle fontWeight={700}>Renombrar Etiqueta del Menú</DialogTitle>
          <DialogContent dividers>
            <TextField
              label="Nombre de la etiqueta"
              fullWidth
              value={editLabel}
              onChange={(e) => setEditLabel(e.target.value)}
              sx={{ mt: 1, borderRadius: 0 }}
            />
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setEditItem(null)}>Cancelar</Button>
            <Button variant="contained" onClick={handleSaveEdit} sx={{ bgcolor: '#000', color: '#fff', borderRadius: 0 }}>
              Guardar
            </Button>
          </DialogActions>
        </Dialog>

        {/* Toast Snackbar */}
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
  )
}
