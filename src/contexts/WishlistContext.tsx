import React, { createContext, useContext, useEffect, useState } from 'react';
import { getWishlistApi, addToWishlistApi, removeFromWishlistApi, type WishlistItemResponse } from '@/api/wishlist.api';
import { useAuth } from './AuthContext';

interface WishlistContextType {
  wishlist: WishlistItemResponse[];
  loading: boolean;
  isInWishlist: (perfumeId: string) => boolean;
  toggleWishlist: (perfumeId: string) => Promise<boolean>;
  refreshWishlist: () => Promise<void>;
}

const WishlistContext = createContext<WishlistContextType>({
  wishlist: [],
  loading: false,
  isInWishlist: () => false,
  toggleWishlist: async () => false,
  refreshWishlist: async () => {},
});

export const WishlistProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [wishlist, setWishlist] = useState<WishlistItemResponse[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const { isAuthenticated } = useAuth();

  const fetchWishlist = async () => {
    if (!isAuthenticated) {
      setWishlist([]);
      return;
    }
    setLoading(true);
    try {
      const data = await getWishlistApi();
      setWishlist(data);
    } catch (error) {
      console.warn('Could not fetch user wishlist:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWishlist();
  }, [isAuthenticated]);

  const isInWishlist = (perfumeId: string): boolean => {
    return wishlist.some((item) => item.perfume?.id === perfumeId);
  };

  const toggleWishlist = async (perfumeId: string): Promise<boolean> => {
    if (!isAuthenticated) {
      window.location.href = '/login';
      return false;
    }

    const exists = isInWishlist(perfumeId);
    try {
      if (exists) {
        setWishlist((prev) => prev.filter((item) => item.perfume?.id !== perfumeId));
        await removeFromWishlistApi(perfumeId);
        return false;
      } else {
        const added = await addToWishlistApi(perfumeId);
        setWishlist((prev) => [added, ...prev]);
        return true;
      }
    } catch (error) {
      console.error('Wishlist toggle error:', error);
      await fetchWishlist();
      return false;
    }
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        loading,
        isInWishlist,
        toggleWishlist,
        refreshWishlist: fetchWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => useContext(WishlistContext);
