import { apiClient } from '@/lib/axios';

export interface SiteAsset {
  id: string;
  key: string;
  label: string;
  category: 'identity' | 'hero' | 'banners' | 'categories' | 'auth' | 'ui';
  location?: string;
  url: string;
  publicId?: string;
  recommendedWidth: number;
  recommendedHeight: number;
  aspectRatio: string;
  maxWeightKb: number;
  allowedFormats: string;
  description?: string;
  titleText?: string;
  subtitleText?: string;
  createdAt?: string;
  updatedAt?: string;
}

export type SiteAssetMap = Record<
  string,
  { url: string; titleText?: string; subtitleText?: string }
>;

export async function getSiteAssetsMapApi(): Promise<SiteAssetMap> {
  const response = await apiClient.get<SiteAssetMap>('/site-assets');
  return response.data;
}

export async function getAllSiteAssetsApi(): Promise<SiteAsset[]> {
  const response = await apiClient.get<SiteAsset[]>('/site-assets/all');
  return response.data;
}

export async function updateSiteAssetApi(
  key: string,
  data: Partial<SiteAsset>
): Promise<SiteAsset> {
  const response = await apiClient.put<SiteAsset>(`/site-assets/${key}`, data);
  return response.data;
}

export async function uploadMediaApi(file: File): Promise<{ url: string; public_id?: string }> {
  const formData = new FormData();
  formData.append('file', file);

  const response = await apiClient.post<{ url: string; public_id?: string }>(
    '/media/upload',
    formData,
    {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    }
  );
  return response.data;
}
