// interfaces.ts
import type { JSONContent } from "@tiptap/react";

export type ProductCategory = "montaña" | "ruta" | "gravel" | "urbana";

export interface Color {
    name: string;
    color: string;
    price: number;
}

export interface VariantProduct {
    id: string;
    stock: number;
    price: number;
    wheelSize: string;   // Ej: "29", "700c", "28"
    frameSize: string;   // Ej: "M", "L", "S/M", "M/L"
    color: string;
    color_name: string;
}

export interface Product {
    id: string;
    name: string;
    brand: string;
    slug: string;
    features: string[];
    description: JSONContent;
    images: string[];
    created_at: string;
    variants: VariantProduct[];
    category: ProductCategory;
    colors?: { color: string; color_name: string }[]; // <- opcional
    price: number;
}

export interface PreparedProducts {
    id: string;
    name: string;
    brand: string;
    slug: string;
    features: string[];
    description: JSONContent;
    images: string[];
    created_at: string;
    price: number;
    colors: {
        name: string;
        color: string;
    }[];
    variants: VariantProduct[];
    category: ProductCategory;
}
