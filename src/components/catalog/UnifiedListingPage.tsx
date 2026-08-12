import { useMemo, useState } from 'react';
import {
  Container,
  Grid,
  Box,
  Typography,
  TextField,
  InputAdornment,
  MenuItem,
  Stack,
  CircularProgress,
  Button,
  Drawer,
  IconButton,
  Chip,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, X, Tag, Sparkles, ChevronDown } from 'lucide-react';
import { usePerfumes } from '@/hooks/usePerfumes';
import { useCategories } from '@/hooks/useCategories';
import { useBrands } from '@/hooks/useBrands';
import { useAvailableFilters } from '@/hooks/useStoreFilters';
import { perfumeToProduct, DEFAULT_FALLBACK_PRODUCTS } from '@/lib/perfumeToProduct';
import ProductCard from '@/components/products/Products';
import { ListingBanner } from '@/components/common/ListingBanner';
import { ListingBreadcrumbs } from '@/components/common/ListingBreadcrumbs';
import { DynamicFilterSidebar, type ActiveFiltersState } from '@/components/catalog/DynamicFilterSidebar';

interface UnifiedListingPageProps {
  mode: 'category' | 'brand' | 'catalog';
  slug?: string;
}

export function UnifiedListingPage({ mode, slug }: UnifiedListingPageProps) {
  const { data: perfumes, isLoading: loadingPerfumes } = usePerfumes();
  const { data: categories } = useCategories();
  const { data: brands } = useBrands();
  const { data: availableFiltersData } = useAvailableFilters();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const [search, setSearch] = useState('');
  const [sort, setSort] = useState<'featured' | 'price-asc' | 'price-desc' | 'name'>('featured');
  const [selectedFilters, setSelectedFilters] = useState<ActiveFiltersState>({});
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [activeCategoryTab, setActiveCategoryTab] = useState<string>('all');
  
  // Fewer items initially on mobile for a cleaner, faster look
  const INITIAL_MOBILE_LIMIT = 6;
  const INITIAL_DESKTOP_LIMIT = 12;
  const [visibleCount, setVisibleCount] = useState<number>(isMobile ? INITIAL_MOBILE_LIMIT : INITIAL_DESKTOP_LIMIT);

  // 1. Resolve Target Metadata (Category, Brand, or Catalog)
  const meta = useMemo(() => {
    if (mode === 'category' && slug) {
      const cat = categories?.find(
        (c) => c.slug.toLowerCase() === slug.toLowerCase() || c.name.toLowerCase() === slug.toLowerCase(),
      );
      if (cat) {
        return {
          title: cat.name,
          description: cat.description || `Fragancias y productos seleccionados en la categoría ${cat.name}.`,
          bannerUrl: undefined,
          bgColor: cat.bgColor,
          badgeLabel: 'CATEGORÍA',
          breadcrumbLabel: cat.name,
        };
      }
      const label = slug.charAt(0).toUpperCase() + slug.slice(1);
      return {
        title: label,
        description: `Explora nuestra cuidada selección de fragancias para ${label}.`,
        bannerUrl: undefined,
        bgColor: undefined,
        badgeLabel: 'CATEGORÍA',
        breadcrumbLabel: label,
      };
    }

    if (mode === 'brand' && slug) {
      const b = brands?.find(
        (item) => item.slug.toLowerCase() === slug.toLowerCase() || item.name.toLowerCase() === slug.toLowerCase(),
      );
      if (b) {
        return {
          title: b.name,
          description: b.description || `Colección completa y lanzamientos exclusivos de la firma ${b.name}.`,
          bannerUrl: b.bannerUrl,
          bgColor: b.bgColor,
          logoUrl: b.logo,
          badgeLabel: 'MARCA EXCLUSIVA',
          breadcrumbLabel: b.name,
        };
      }
      const label = slug.charAt(0).toUpperCase() + slug.slice(1);
      return {
        title: label,
        description: `Colección completa y creaciones originales de la marca ${label}.`,
        bannerUrl: undefined,
        bgColor: undefined,
        logoUrl: undefined,
        badgeLabel: 'MARCA EXCLUSIVA',
        breadcrumbLabel: label,
      };
    }

    return {
      title: 'Catálogo de Fragancias',
      description: 'Descubre nuestra selección exclusiva de perfumes originales y réplicas de autor.',
      bannerUrl: undefined,
      bgColor: '#18181b',
      badgeLabel: 'CATÁLOGO GENERAL',
      breadcrumbLabel: 'Todos los productos',
    };
  }, [mode, slug, categories, brands]);

  // 2. Convert perfumes into storefront Product array
  const allProducts = useMemo(() => {
    if (perfumes && perfumes.length > 0) {
      return perfumes.map(perfumeToProduct);
    }
    return DEFAULT_FALLBACK_PRODUCTS;
  }, [perfumes]);

  // 3. Filter products by mode (Category / Brand), search string, active category tab, and dynamic sidebar filters
  const filteredProducts = useMemo(() => {
    return allProducts.filter((p) => {
      // Primary mode scope
      if (mode === 'category' && slug) {
        const targetSlug = slug.toLowerCase();
        const matchesCat =
          p.category.toLowerCase() === targetSlug ||
          p.family.toLowerCase().includes(targetSlug) ||
          p.name.toLowerCase().includes(targetSlug);
        if (!matchesCat) return false;
      }

      if (mode === 'brand' && slug) {
        const targetSlug = slug.toLowerCase();
        const matchesBrand =
          p.brand.toLowerCase() === targetSlug ||
          targetSlug.includes(p.brand.toLowerCase()) ||
          p.brand.toLowerCase().includes(targetSlug);
        if (!matchesBrand) return false;
      }

      // Quick Category Tab filter
      if (activeCategoryTab !== 'all') {
        if (activeCategoryTab === 'original') {
          if (p.type !== 'original') return false;
        } else if (activeCategoryTab === 'replica') {
          if (p.type !== 'replica') return false;
        } else if (['hombre', 'mujer', 'unisex'].includes(activeCategoryTab)) {
          if (p.category.toLowerCase() !== activeCategoryTab) return false;
        }
      }

      // Search bar filter
      if (search.trim()) {
        const q = search.toLowerCase();
        const matchQ =
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q);
        if (!matchQ) return false;
      }

      // Dynamic Sidebar Filters
      for (const filterKey of Object.keys(selectedFilters)) {
        const filterVal = selectedFilters[filterKey];

        if (filterKey === 'minPrice' && typeof filterVal === 'number') {
          if (p.price < filterVal) return false;
        } else if (filterKey === 'maxPrice' && typeof filterVal === 'number') {
          if (p.price > filterVal) return false;
        } else if (Array.isArray(filterVal) && filterVal.length > 0) {
          if (filterKey === 'brand') {
            const match = filterVal.some(
              (v) => p.brand.toLowerCase() === v.toLowerCase() || v.toLowerCase().includes(p.brand.toLowerCase()),
            );
            if (!match) return false;
          } else if (filterKey === 'category') {
            const match = filterVal.some((v) => p.category.toLowerCase() === v.toLowerCase());
            if (!match) return false;
          } else if (filterKey === 'gender') {
            const match = filterVal.some((v) => p.category.toLowerCase() === v.toLowerCase());
            if (!match) return false;
          } else if (filterKey === 'type') {
            const match = filterVal.some((v) => p.type.toLowerCase() === v.toLowerCase());
            if (!match) return false;
          } else if (filterKey === 'aromas') {
            const match = filterVal.some(
              (v) => p.aromas && p.aromas.some((a) => a.toLowerCase().includes(v.toLowerCase())),
            );
            if (!match) return false;
          }
        }
      }

      return true;
    });
  }, [allProducts, mode, slug, search, selectedFilters, activeCategoryTab]);

  // 4. Sorting logic
  const sortedProducts = useMemo(() => {
    const list = [...filteredProducts];
    if (sort === 'price-asc') {
      list.sort((a, b) => a.price - b.price);
    } else if (sort === 'price-desc') {
      list.sort((a, b) => b.price - a.price);
    } else if (sort === 'name') {
      list.sort((a, b) => a.name.localeCompare(b.name));
    }
    return list;
  }, [filteredProducts, sort]);

  // Slice products according to visibleCount for clean mobile display
  const displayedProducts = useMemo(() => {
    return sortedProducts.slice(0, visibleCount);
  }, [sortedProducts, visibleCount]);

  const handleFilterChange = (key: string, value: any) => {
    setSelectedFilters((prev) => ({
      ...prev,
      [key]: value,
    }));
    setVisibleCount(isMobile ? INITIAL_MOBILE_LIMIT : INITIAL_DESKTOP_LIMIT);
  };

  const handleClearFilters = () => {
    setSelectedFilters({});
    setSearch('');
    setActiveCategoryTab('all');
    setVisibleCount(isMobile ? INITIAL_MOBILE_LIMIT : INITIAL_DESKTOP_LIMIT);
  };

  const handleCategoryTabChange = (tabKey: string) => {
    setActiveCategoryTab(tabKey);
    setVisibleCount(isMobile ? INITIAL_MOBILE_LIMIT : INITIAL_DESKTOP_LIMIT);
  };

  if (loadingPerfumes) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
        <CircularProgress />
      </Box>
    );
  }

  const categoryTabs = [
    { key: 'all', label: 'Todos' },
    { key: 'original', label: 'Originales' },
    { key: 'replica', label: 'Réplicas VIP' },
    { key: 'hombre', label: 'Hombre' },
    { key: 'mujer', label: 'Mujer' },
    { key: 'unisex', label: 'Unisex' },
  ];

  return (
    <Box component="main" sx={{ bgcolor: 'background.default', minHeight: '100vh', pt: 0, pb: 10 }}>
      {/* 1. BANNER solo para Marca o Catálogo General */}
      {mode === 'brand' && (
        <ListingBanner
          title={meta.title}
          description={meta.description}
          bannerUrl={meta.bannerUrl}
          bgColor={meta.bgColor}
          logoUrl={meta.logoUrl}
          badgeLabel={meta.badgeLabel}
          isBrandCover={true}
        />
      )}

      {mode === 'catalog' && (
        <ListingBanner
          title={meta.title}
          description={meta.description}
          bannerUrl={meta.bannerUrl}
          bgColor={meta.bgColor}
          logoUrl={meta.logoUrl}
          badgeLabel={meta.badgeLabel}
          isBrandCover={false}
        />
      )}

      <Container maxWidth="xl" sx={{ pt: mode === 'category' ? 3 : 0 }}>
        {/* 2. BREADCRUMB */}
        <ListingBreadcrumbs items={[{ label: meta.breadcrumbLabel }]} />

        {/* 3. TITLE & DESCRIPTION FOR CATEGORIES */}
        {mode === 'category' && (
          <Box sx={{ mb: 3, pt: 1, pb: 2, borderBottom: '1px solid #e4e4e7' }}>
            <Stack direction="row" alignItems="center" spacing={1.5} mb={1}>
              <Tag size={20} style={{ color: '#D4AF37' }} />
              <Chip
                label="CATEGORÍA"
                size="small"
                sx={{
                  bgcolor: '#f4f4f5',
                  color: '#18181b',
                  fontWeight: 700,
                  fontSize: 10,
                  borderRadius: 0,
                }}
              />
            </Stack>
            <Typography
              variant="h3"
              fontWeight={800}
              sx={{ fontFamily: 'var(--font-serif)', letterSpacing: '-0.02em', mb: 1, color: '#09090b', fontSize: { xs: '1.75rem', md: '2.5rem' } }}
            >
              {meta.title}
            </Typography>
            {meta.description && (
              <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 700, mb: 1, fontSize: { xs: '0.875rem', md: '1rem' } }}>
                {meta.description}
              </Typography>
            )}
            <Typography variant="caption" color="text.secondary" fontWeight={600}>
              Mostrando {sortedProducts.length} producto{sortedProducts.length === 1 ? '' : 's'} disponible{sortedProducts.length === 1 ? '' : 's'}
            </Typography>
          </Box>
        )}

        {/* ELEGANT ANIMATED CATEGORY SELECTOR TABS */}
        <Box
          sx={{
            mb: 3,
            overflowX: 'auto',
            py: 1,
            display: 'flex',
            gap: 1,
            scrollbarWidth: 'none',
            '&::-webkit-scrollbar': { display: 'none' },
          }}
        >
          {categoryTabs.map((tab) => {
            const isActive = activeCategoryTab === tab.key;
            return (
              <Box
                key={tab.key}
                onClick={() => handleCategoryTabChange(tab.key)}
                sx={{
                  position: 'relative',
                  px: 2.25,
                  py: 0.85,
                  borderRadius: 2,
                  cursor: 'pointer',
                  fontSize: '0.8125rem',
                  fontWeight: isActive ? 700 : 500,
                  color: isActive ? '#000000' : '#71717a',
                  whiteSpace: 'nowrap',
                  transition: 'color 0.2s ease',
                  userSelect: 'none',
                  bgcolor: isActive ? '#ffffff' : 'transparent',
                  border: isActive ? '1px solid #D4AF37' : '1px solid #e4e4e7',
                  boxShadow: isActive ? '0 2px 10px rgba(212,175,55,0.15)' : 'none',
                }}
              >
                {tab.label}
                {isActive && (
                  <motion.div
                    layoutId="activeCategoryPill"
                    style={{
                      position: 'absolute',
                      bottom: -1,
                      left: 10,
                      right: 10,
                      height: 2,
                      backgroundColor: '#D4AF37',
                      borderRadius: 1,
                    }}
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </Box>
            );
          })}
        </Box>

        {/* MOBILE FILTER TOGGLE */}
        <Box sx={{ display: { xs: 'block', md: 'none' }, mb: 3 }}>
          <Button
            variant="outlined"
            fullWidth
            onClick={() => setMobileFilterOpen(true)}
            startIcon={<Filter size={16} />}
            sx={{ borderRadius: 0, borderColor: '#e4e4e7', color: '#000000', py: 1, fontWeight: 700 }}
          >
            Filtrar productos ({sortedProducts.length})
          </Button>
        </Box>

        {/* 4. CONTENT (TWO COLUMNS: FILTER SIDEBAR & PRODUCT LIST) */}
        <Grid container spacing={{ xs: 2, md: 4 }}>
          {/* LEFT COLUMN: DYNAMIC FILTERS (DESKTOP) */}
          <Grid size={{ xs: 12, md: 3 }} sx={{ display: { xs: 'none', md: 'block' } }}>
            <DynamicFilterSidebar
              availableFilters={availableFiltersData || []}
              selectedFilters={selectedFilters}
              onFilterChange={handleFilterChange}
              onClearFilters={handleClearFilters}
            />
          </Grid>

          {/* RIGHT COLUMN: PRODUCTS LIST & TOOLBAR */}
          <Grid size={{ xs: 12, md: 9 }}>
            {/* TOOLBAR */}
            <Stack
              direction={{ xs: 'column', sm: 'row' }}
              spacing={2}
              justifyContent="space-between"
              alignItems="center"
              sx={{ mb: 3, bgcolor: '#ffffff', p: 2, border: '1px solid #e4e4e7' }}
            >
              <TextField
                placeholder={`Buscar en ${meta.title}...`}
                size="small"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                sx={{ width: { xs: '100%', sm: 300 } }}
                InputProps={{
                  sx: { borderRadius: 0, fontSize: '0.85rem' },
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search size={16} />
                    </InputAdornment>
                  ),
                }}
              />

              <Stack direction="row" spacing={2} alignItems="center" sx={{ width: { xs: '100%', sm: 'auto' } }}>
                <Typography variant="caption" color="text.secondary">
                  Ordenar por:
                </Typography>
                <TextField
                  select
                  size="small"
                  value={sort}
                  onChange={(e) => setSort(e.target.value as any)}
                  sx={{ minWidth: 160, flexGrow: { xs: 1, sm: 0 } }}
                  InputProps={{ sx: { borderRadius: 0, fontSize: '0.85rem' } }}
                >
                  <MenuItem value="featured">Destacados</MenuItem>
                  <MenuItem value="price-asc">Menor precio</MenuItem>
                  <MenuItem value="price-desc">Mayor precio</MenuItem>
                  <MenuItem value="name">Nombre (A-Z)</MenuItem>
                </TextField>
              </Stack>
            </Stack>

            {/* PRODUCT GRID WITH SMOOTH TRANSITION */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeCategoryTab}-${search}-${sort}-${JSON.stringify(selectedFilters)}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3 }}
              >
                {sortedProducts.length === 0 ? (
                  <Box
                    sx={{
                      py: 10,
                      px: 3,
                      textAlign: 'center',
                      bgcolor: '#ffffff',
                      border: '1px solid #e4e4e7',
                    }}
                  >
                    <Typography variant="h6" fontWeight={700} sx={{ mb: 1 }}>
                      No se encontraron productos
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                      Intenta modificar tu búsqueda o limpiar los filtros activos.
                    </Typography>
                    <Button
                      variant="contained"
                      onClick={handleClearFilters}
                      sx={{ bgcolor: '#000000', color: '#ffffff', borderRadius: 0, fontWeight: 700 }}
                    >
                      Limpiar filtros
                    </Button>
                  </Box>
                ) : (
                  <>
                    <Grid container spacing={{ xs: 1.5, sm: 2, md: 3 }}>
                      {displayedProducts.map((product) => (
                        <Grid key={product.id} size={{ xs: 6, sm: 6, lg: 4 }}>
                          <motion.div
                            whileTap={{ scale: 0.98 }}
                            transition={{ duration: 0.15 }}
                          >
                            <ProductCard product={product} />
                          </motion.div>
                        </Grid>
                      ))}
                    </Grid>

                    {/* LOAD MORE BUTTON FOR MOBILE / PAGINATION */}
                    {sortedProducts.length > visibleCount && (
                      <Box sx={{ textAlign: 'center', mt: 4 }}>
                        <Button
                          variant="outlined"
                          onClick={() => setVisibleCount((prev) => prev + (isMobile ? 6 : 12))}
                          endIcon={<ChevronDown size={16} />}
                          sx={{
                            borderColor: '#e4e4e7',
                            color: '#000000',
                            px: 4,
                            py: 1.25,
                            borderRadius: 0,
                            fontWeight: 700,
                            fontSize: '0.8125rem',
                            letterSpacing: '0.05em',
                            '&:hover': {
                              borderColor: '#000000',
                              bgcolor: '#fafafa',
                            },
                          }}
                        >
                          Cargar más productos ({sortedProducts.length - visibleCount} restantes)
                        </Button>
                      </Box>
                    )}
                  </>
                )}
              </motion.div>
            </AnimatePresence>
          </Grid>
        </Grid>
      </Container>

      {/* MOBILE DRAWER FILTER */}
      <Drawer
        anchor="left"
        open={mobileFilterOpen}
        onClose={() => setMobileFilterOpen(false)}
        PaperProps={{ sx: { width: 320, p: 2, borderRadius: 0 } }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="h6" fontWeight={800}>
            Filtros
          </Typography>
          <IconButton onClick={() => setMobileFilterOpen(false)}>
            <X size={18} />
          </IconButton>
        </Box>
        <DynamicFilterSidebar
          availableFilters={availableFiltersData || []}
          selectedFilters={selectedFilters}
          onFilterChange={handleFilterChange}
          onClearFilters={handleClearFilters}
        />
      </Drawer>
    </Box>
  );
}
