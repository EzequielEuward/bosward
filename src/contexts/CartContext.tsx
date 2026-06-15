import React, { createContext, useContext, useState, useEffect } from 'react';
import type { Product } from '@/data/products';

export interface CartItem extends Product {
    quantity: number;
    selectedSize: { ml: number; price: number };
}

interface CartContextType {
    items: CartItem[];
    isOpen: boolean;
    setIsOpen: (isOpen: boolean) => void;
    addItem: (product: Product, size: { ml: number; price: number }) => void;
    removeItem: (id: string, sizeMl: number) => void;
    updateQuantity: (id: string, sizeMl: number, quantity: number) => void;
    clearCart: () => void;
    total: number;
    itemCount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [items, setItems] = useState<CartItem[]>([]);
    const [isOpen, setIsOpen] = useState(false);

    // Load cart from localStorage on mount
    useEffect(() => {
        const savedCart = localStorage.getItem('ward-cart');
        if (savedCart) {
            try {
                setItems(JSON.parse(savedCart));
            } catch (e) {
                console.error('Failed to parse cart', e);
            }
        }
    }, []);

    // Save cart to localStorage on change
    useEffect(() => {
        localStorage.setItem('ward-cart', JSON.stringify(items));
    }, [items]);

    const addItem = (product: Product, size: { ml: number; price: number }) => {
        setItems((prev) => {
            const existingItem = prev.find(
                (item) => item.id === product.id && item.selectedSize.ml === size.ml
            );

            if (existingItem) {
                return prev.map((item) =>
                    item.id === product.id && item.selectedSize.ml === size.ml
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }

            return [...prev, { ...product, quantity: 1, selectedSize: size }];
        });
        setIsOpen(true);
    };

    const removeItem = (id: string, sizeMl: number) => {
        setItems((prev) => prev.filter((item) => !(item.id === id && item.selectedSize.ml === sizeMl)));
    };

    const updateQuantity = (id: string, sizeMl: number, quantity: number) => {
        if (quantity < 1) return;
        setItems((prev) =>
            prev.map((item) =>
                item.id === id && item.selectedSize.ml === sizeMl ? { ...item, quantity } : item
            )
        );
    };

    const clearCart = () => setItems([]);

    const total = items.reduce((sum, item) => sum + item.selectedSize.price * item.quantity, 0);
    const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

    return (
        <CartContext.Provider
            value={{
                items,
                isOpen,
                setIsOpen,
                addItem,
                removeItem,
                updateQuantity,
                clearCart,
                total,
                itemCount,
            }}
        >
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => {
    const context = useContext(CartContext);
    if (context === undefined) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
};
