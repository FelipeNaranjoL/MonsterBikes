// helpers.ts
import type { Color, Product, VariantProduct } from "../interfaces";

// función para preparar las bicicletas a partir de sus variantes
export const prepareProducts = (products: Product[]) => {
    return products.map(product => {
        const colors = product.variants.reduce((acc: Color[], variant: VariantProduct) => {
            const existingColor = acc.find(item => item.color === variant.color);
            if (existingColor) {
                existingColor.price = Math.min(existingColor.price, variant.price);
            } else {
                acc.push({
                    color: variant.color,
                    price: variant.price,
                    name: variant.color_name,
                });
            }
            return acc;
        }, []);

        const price = Math.min(...colors.map(item => item.price));

        return {
            ...product,
            price,
            colors: colors.map(({ color, name }) => ({ color, name })),
            variants: product.variants,
        };
    });
};

export const formatPriceToCLP = (price: number) => {
    return new Intl.NumberFormat("es-CL", {
        style: "currency",
        currency: "CLP",
    }).format(price);
};
