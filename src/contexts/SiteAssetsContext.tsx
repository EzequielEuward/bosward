import React, { createContext, useContext, useEffect, useState } from 'react';
import { getSiteAssetsMapApi, type SiteAssetMap } from '@/api/site-assets.api';

const DEFAULT_ASSETS: SiteAssetMap = {
  displayHeaderLogo: { url: '/ward-logo.png', titleText: 'WARD Perfumes' },
  logo_main: { url: '/ward-logo.png', titleText: 'WARD Perfumes' },
  displayDarkLogo: { url: '/ward-logo.png' },
  logo_dark: { url: '/ward-logo.png' },
  displayLightLogo: { url: '/ward-logo.png' },
  logo_light: { url: '/ward-logo.png' },
  displayFavicon: { url: '/ward-logo.png' },
  favicon: { url: '/ward-logo.png' },
  home_hero_main: {
    url: '/hero-perfume.jpg',
    titleText: 'Descubre Tu Esencia Única',
    subtitleText: 'Fragancias originales y réplicas premium seleccionadas con la más alta exigencia.',
  },
  hero_main: {
    url: '/hero-perfume.jpg',
    titleText: 'Descubre Tu Esencia Única',
    subtitleText: 'Fragancias originales y réplicas premium seleccionadas con la más alta exigencia.',
  },
  home_banner_promo: {
    url: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&q=80&w=1200',
    titleText: 'Colección Exclusiva de Réplicas VIP',
    subtitleText: 'La misma fijación y elegancia a un precio accesible.',
  },
  banner_promo: {
    url: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&q=80&w=1200',
    titleText: 'Colección Exclusiva de Réplicas VIP',
    subtitleText: 'La misma fijación y elegancia a un precio accesible.',
  },
  home_category_originales: {
    url: 'https://images.unsplash.com/photo-1547887537-6158d64c35b3?auto=format&fit=crop&q=80&w=800',
    titleText: 'Perfumes Originales',
  },
  category_originales: {
    url: 'https://images.unsplash.com/photo-1547887537-6158d64c35b3?auto=format&fit=crop&q=80&w=800',
    titleText: 'Perfumes Originales',
  },
  home_category_replicas: {
    url: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&q=80&w=800',
    titleText: 'Réplicas Premium VIP',
  },
  category_replicas: {
    url: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&q=80&w=800',
    titleText: 'Réplicas Premium VIP',
  },
  home_category_unisex: {
    url: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&q=80&w=800',
    titleText: 'Fragancias Unisex',
  },
  category_unisex: {
    url: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&q=80&w=800',
    titleText: 'Fragancias Unisex',
  },
  auth_bg: {
    url: 'https://images.unsplash.com/photo-1616949755610-8c9bbc08f138?auto=format&fit=crop&q=80&w=1200',
  },
  default_avatar: {
    url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400',
  },
  footer_banner: {
    url: 'https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?auto=format&fit=crop&q=80&w=1600',
  },
  typography_primary_font: { url: 'Playfair Display', titleText: 'Playfair Display' },
  typography_secondary_font: { url: 'Inter', titleText: 'Inter' },
  typography_base_size: { url: '16', titleText: '16' },
  typography_title_weight: { url: '700', titleText: '700' },
  typography_body_weight: { url: '400', titleText: '400' },
  typography_letter_spacing: { url: '0.02', titleText: '0.02' },
};

const HOOK_ALIASES: Record<string, string> = {
  logo_main: 'displayHeaderLogo',
  logo_dark: 'displayDarkLogo',
  logo_light: 'displayLightLogo',
  favicon: 'displayFavicon',
  hero_main: 'home_hero_main',
  banner_promo: 'home_banner_promo',
  category_originales: 'home_category_originales',
  category_replicas: 'home_category_replicas',
  category_unisex: 'home_category_unisex',
};

interface SiteAssetsContextType {
  assets: SiteAssetMap;
  loading: boolean;
  getAssetUrl: (key: string, fallback?: string) => string;
  getAssetTitle: (key: string, fallback?: string) => string;
  getAssetSubtitle: (key: string, fallback?: string) => string;
  refreshAssets: () => Promise<void>;
}

const loadDynamicFont = (fontName: string) => {
  if (!fontName) return;
  const linkId = `google-font-${fontName.replace(/\s+/g, '-').toLowerCase()}`;
  if (!document.getElementById(linkId)) {
    const link = document.createElement('link');
    link.id = linkId;
    link.rel = 'stylesheet';
    link.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(fontName)}:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400;1,600&display=swap`;
    document.head.appendChild(link);
  }
};

const SiteAssetsContext = createContext<SiteAssetsContextType>({
  assets: DEFAULT_ASSETS,
  loading: false,
  getAssetUrl: (key, fallback) => DEFAULT_ASSETS[key]?.url || fallback || '/ward-logo.png',
  getAssetTitle: (key, fallback) => DEFAULT_ASSETS[key]?.titleText || fallback || '',
  getAssetSubtitle: (key, fallback) => DEFAULT_ASSETS[key]?.subtitleText || fallback || '',
  refreshAssets: async () => {},
});

export const SiteAssetsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [assets, setAssets] = useState<SiteAssetMap>(DEFAULT_ASSETS);
  const [loading, setLoading] = useState<boolean>(true);

  const fetchAssets = async () => {
    try {
      const data = await getSiteAssetsMapApi();
      if (data && Object.keys(data).length > 0) {
        setAssets((prev) => ({ ...prev, ...data }));
      }
    } catch (error) {
      console.warn('Could not load dynamic site assets from API, using fallback defaults.', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAssets();
  }, []);

  useEffect(() => {
    const primaryFont = assets['typography_primary_font']?.url || 'Playfair Display';
    const secondaryFont = assets['typography_secondary_font']?.url || 'Inter';
    loadDynamicFont(primaryFont);
    loadDynamicFont(secondaryFont);

    document.documentElement.style.setProperty('--font-serif', `"${primaryFont}", Georgia, serif`);
    document.documentElement.style.setProperty('--font-sans', `"${secondaryFont}", -apple-system, sans-serif`);
  }, [assets]);

  const getAssetUrl = (key: string, fallback?: string): string => {
    const aliasKey = HOOK_ALIASES[key] || key;
    return assets[aliasKey]?.url || assets[key]?.url || DEFAULT_ASSETS[aliasKey]?.url || DEFAULT_ASSETS[key]?.url || fallback || '/ward-logo.png';
  };

  const getAssetTitle = (key: string, fallback?: string): string => {
    const aliasKey = HOOK_ALIASES[key] || key;
    return assets[aliasKey]?.titleText || assets[key]?.titleText || DEFAULT_ASSETS[aliasKey]?.titleText || DEFAULT_ASSETS[key]?.titleText || fallback || '';
  };

  const getAssetSubtitle = (key: string, fallback?: string): string => {
    const aliasKey = HOOK_ALIASES[key] || key;
    return assets[aliasKey]?.subtitleText || assets[key]?.subtitleText || DEFAULT_ASSETS[aliasKey]?.subtitleText || DEFAULT_ASSETS[key]?.subtitleText || fallback || '';
  };

  return (
    <SiteAssetsContext.Provider
      value={{
        assets,
        loading,
        getAssetUrl,
        getAssetTitle,
        getAssetSubtitle,
        refreshAssets: fetchAssets,
      }}
    >
      {children}
    </SiteAssetsContext.Provider>
  );
};

export const useSiteAssets = () => useContext(SiteAssetsContext);
