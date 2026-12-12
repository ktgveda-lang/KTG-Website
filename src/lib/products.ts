export interface IngredientCard {
    title: string;
    text: string;
    icon?: string;
}
export interface ProductSpec {
    label?: string;
    name?: string;
    value?: string | number | boolean;
}
export interface ProductDetail {
    _id: string;
    name: string;
    slug: string;
    description?: string;
    ingredientsTitle?: string;
    ingredientCards?: IngredientCard[];
    howToUse?: string[];
    whatsInBox?: string[];
    price: number;
    discountType?: "percentage" | "flat";
    discountValue?: number;
    finalPrice?: number;
    compareAtPrice?: number;
    sku?: string;
    stock?: number;
    continueSellingWhenOutOfStock?: boolean;
    images?: string[];
    video?: string;
    brand?: string;
    productType?: string;
    tags?: string[];
    countryOfOrigin?: string;
    weight?: number;
    weightUnit?: string;
    dimensions?: {
        length?: number;
        width?: number;
        height?: number;
    };
    metafields?: Array<{
        namespace?: string;
        key?: string;
        name?: string;
        value?: unknown;
    }>;
    opticalSpecs?: Array<{
        label?: string;
        value?: string;
    }>;
    powerAiSpecs?: Array<{
        label?: string;
        value?: string;
    }>;
    installationGuide?: Array<{
        title?: string;
        detail?: string;
    }>;
    seo?: {
        metaTitle?: string;
        metaDescription?: string;
        metaKeywords?: string[];
    };
    avgRating?: number;
    rating?: number;
    reviewCount?: number;
    status?: string;
}
export interface ProductReview {
    _id: string;
    rating: number;
    title?: string;
    comment?: string;
    createdAt?: string;
    user?: {
        fullname?: string;
    };
}
export function getProductPricing(product: ProductDetail): {
    sellingPrice: number;
    originalPrice?: number;
    discountPercent?: number;
} {
    const sellingPrice = typeof product.finalPrice === "number" && product.finalPrice > 0
        ? product.finalPrice
        : product.price;
    const originalPrice = typeof product.compareAtPrice === "number" && product.compareAtPrice > sellingPrice
        ? product.compareAtPrice
        : typeof product.finalPrice === "number" && product.finalPrice < product.price
            ? product.price
            : undefined;
    const discountPercent = originalPrice && originalPrice > sellingPrice
        ? Math.round(((originalPrice - sellingPrice) / originalPrice) * 100)
        : undefined;
    return { sellingPrice, originalPrice, discountPercent };
}
export function isProductAvailable(product: ProductDetail): boolean {
    if (product.status && product.status !== "active")
        return false;
    if (product.continueSellingWhenOutOfStock)
        return true;
    return typeof product.stock === "number" ? product.stock > 0 : true;
}
export function getProductSpecifications(product: ProductDetail): Array<{
    label: string;
    value: string;
}> {
    const specs: Array<{
        label: string;
        value: string;
    }> = [];
    if (product.weight) {
        specs.push({
            label: "Net Quantity / Weight",
            value: `${product.weight} ${product.weightUnit || "g"}`,
        });
    }
    if (product.productType) {
        specs.push({ label: "Formulation Type", value: product.productType });
    }
    if (product.brand) {
        specs.push({ label: "Brand", value: product.brand });
    }
    if (product.sku) {
        specs.push({ label: "SKU", value: product.sku });
    }
    if (product.countryOfOrigin) {
        specs.push({ label: "Country of Origin", value: product.countryOfOrigin });
    }
    if (product.dimensions &&
        (product.dimensions.length || product.dimensions.width || product.dimensions.height)) {
        const parts = [
            product.dimensions.length,
            product.dimensions.width,
            product.dimensions.height,
        ].filter(Boolean);
        if (parts.length) {
            specs.push({ label: "Dimensions", value: `${parts.join(" × ")} cm` });
        }
    }
    for (const spec of [...(product.opticalSpecs || []), ...(product.powerAiSpecs || [])]) {
        if (spec.label && spec.value) {
            specs.push({ label: spec.label, value: spec.value });
        }
    }
    for (const meta of product.metafields || []) {
        const label = meta.name || meta.key;
        if (label && meta.value !== undefined && meta.value !== null && String(meta.value).trim()) {
            specs.push({
                label: String(label).replace(/_/g, " "),
                value: Array.isArray(meta.value) ? meta.value.join(", ") : String(meta.value),
            });
        }
    }
    return specs;
}
