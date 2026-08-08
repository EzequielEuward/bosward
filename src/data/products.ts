export interface Product {
    id: string;
    slug?: string;
    name: string;
    brand: string;
    type: "original" | "replica";
    inspiredBy?: string;
    inspiredByBrand?: string;
    category: "hombre" | "mujer" | "unisex";
    family: string;
    concentration: string;
    description: string;
    price: number;
    sizes: { ml: number; price: number }[];
    notes: {
        top: string[];
        heart: string[];
        base: string[];
    };
    olfactoryProfile?: { note: string; intensity: number }[];
    rating: number;
    reviewCount: number;
    image: string;
    secondaryImage?: string;
    images: string[];
    bestseller: boolean;
    new: boolean;
    aromas?: string[];
}

export const families = ["Cítrico", "Floral", "Amaderado", "Oriental", "Fresco", "Especiado"] as const;
export const categories = ["hombre", "mujer", "unisex"] as const;
export type Family = typeof families[number];
export type Category = typeof categories[number];
