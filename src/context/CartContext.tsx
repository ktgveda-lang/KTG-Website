"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode, } from "react";
import { Api, ApiError } from "@/lib/api";
import { useAuth } from "@/context/AuthContext";
import { getProductPricing, type ProductDetail } from "@/lib/products";
const CART_STORAGE_KEY = "ktg_veda_cart";
export interface CartItem {
    productId: string;
    name: string;
    slug: string;
    image: string;
    price: number;
    originalPrice?: number;
    stock?: number;
    continueSellingWhenOutOfStock?: boolean;
    quantity: number;
}
interface BackendCartItem {
    product: ProductDetail;
    quantity: number;
    price: number;
}
interface BackendCartResponse {
    data?: {
        data?: {
            items?: BackendCartItem[];
            subtotal?: number;
        };
    };
}
interface CartContextValue {
    items: CartItem[];
    itemCount: number;
    subtotal: number;
    loading: boolean;
    addToCart: (product: ProductDetail, quantity?: number) => Promise<{
        ok: boolean;
        message: string;
    }>;
    updateQuantity: (productId: string, quantity: number) => Promise<{
        ok: boolean;
        message?: string;
    }>;
    removeFromCart: (productId: string) => Promise<void>;
    clearCart: () => Promise<void>;
    refreshCart: () => Promise<void>;
}
const CartContext = createContext<CartContextValue | null>(null);
function readLocalCart(): CartItem[] {
    if (typeof window === "undefined")
        return [];
    try {
        const raw = window.localStorage.getItem(CART_STORAGE_KEY);
        if (!raw)
            return [];
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [];
    }
    catch {
        return [];
    }
}
function writeLocalCart(items: CartItem[]) {
    if (typeof window === "undefined")
        return;
    try {
        window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    }
    catch { }
}
function mapBackendItems(rawItems: BackendCartItem[] = []): CartItem[] {
    return rawItems
        .filter((entry) => entry?.product?._id)
        .map((entry) => {
        const p = entry.product;
        const { sellingPrice, originalPrice } = getProductPricing(p);
        return {
            productId: p._id,
            name: p.name,
            slug: p.slug,
            image: p.images?.[0] || "/images/hero-ayurveda.jpg",
            price: sellingPrice,
            originalPrice,
            stock: p.stock,
            continueSellingWhenOutOfStock: p.continueSellingWhenOutOfStock,
            quantity: entry.quantity,
        };
    });
}
export function CartProvider({ children }: {
    children: ReactNode;
}) {
    const { isAuthenticated } = useAuth();
    const [items, setItems] = useState<CartItem[]>([]);
    const [loading, setLoading] = useState(true);
    const refreshCart = useCallback(async () => {
        if (!isAuthenticated) {
            setItems(readLocalCart());
            setLoading(false);
            return;
        }
        try {
            setLoading(true);
            const localItems = readLocalCart();
            if (localItems.length > 0) {
                for (const item of localItems) {
                    await Api("post", "/cart/items", {
                        productId: item.productId,
                        quantity: item.quantity,
                    }).catch(() => null);
                }
                writeLocalCart([]);
            }
            const res = await Api<BackendCartResponse>("get", "/cart");
            setItems(mapBackendItems(res?.data?.data?.items || []));
        }
        catch {
            setItems(readLocalCart());
        }
        finally {
            setLoading(false);
        }
    }, [isAuthenticated]);
    useEffect(() => {
        let active = true;
        async function initCart() {
            if (!isAuthenticated) {
                const local = readLocalCart();
                if (active) {
                    setItems(local);
                    setLoading(false);
                }
                return;
            }
            try {
                const localItems = readLocalCart();
                if (localItems.length > 0) {
                    for (const item of localItems) {
                        await Api("post", "/cart/items", {
                            productId: item.productId,
                            quantity: item.quantity,
                        }).catch(() => null);
                    }
                    writeLocalCart([]);
                }
                const res = await Api<BackendCartResponse>("get", "/cart");
                if (active) {
                    setItems(mapBackendItems(res?.data?.data?.items || []));
                }
            }
            catch {
                if (active)
                    setItems(readLocalCart());
            }
            finally {
                if (active)
                    setLoading(false);
            }
        }
        initCart();
        return () => {
            active = false;
        };
    }, [isAuthenticated]);
    const addToCart = useCallback(async (product: ProductDetail, quantity = 1) => {
        const qty = Math.max(1, Math.floor(quantity));
        const maxStock = product.continueSellingWhenOutOfStock
            ? 99
            : Math.max(0, Number(product.stock) || 0);
        if (product.status && product.status !== "active") {
            return { ok: false, message: "This product is currently unavailable." };
        }
        if (maxStock <= 0) {
            return { ok: false, message: "This product is currently out of stock." };
        }
        if (isAuthenticated) {
            try {
                const res = await Api<BackendCartResponse>("post", "/cart/items", {
                    productId: product._id,
                    quantity: qty,
                });
                setItems(mapBackendItems(res?.data?.data?.items || []));
                return { ok: true, message: `${product.name} added to your cart.` };
            }
            catch (err) {
                const msg = err instanceof ApiError ? err.message : "Could not add item to cart.";
                return { ok: false, message: msg };
            }
        }
        const current = readLocalCart();
        const idx = current.findIndex((i) => i.productId === product._id);
        const { sellingPrice, originalPrice } = getProductPricing(product);
        if (idx >= 0) {
            const nextQty = current[idx].quantity + qty;
            if (nextQty > maxStock) {
                return { ok: false, message: `Only ${maxStock} unit(s) available in stock.` };
            }
            current[idx] = { ...current[idx], quantity: nextQty, price: sellingPrice, originalPrice };
        }
        else {
            if (qty > maxStock) {
                return { ok: false, message: `Only ${maxStock} unit(s) available in stock.` };
            }
            current.push({
                productId: product._id,
                name: product.name,
                slug: product.slug,
                image: product.images?.[0] || "/images/hero-ayurveda.jpg",
                price: sellingPrice,
                originalPrice,
                stock: product.stock,
                continueSellingWhenOutOfStock: product.continueSellingWhenOutOfStock,
                quantity: qty,
            });
        }
        writeLocalCart(current);
        setItems([...current]);
        return { ok: true, message: `${product.name} added to your cart.` };
    }, [isAuthenticated]);
    const updateQuantity = useCallback(async (productId: string, quantity: number) => {
        if (isAuthenticated) {
            try {
                const res = await Api<BackendCartResponse>("put", `/cart/items/${productId}`, {
                    quantity,
                });
                setItems(mapBackendItems(res?.data?.data?.items || []));
                return { ok: true };
            }
            catch (err) {
                const msg = err instanceof ApiError ? err.message : "Could not update quantity.";
                return { ok: false, message: msg };
            }
        }
        const current = readLocalCart();
        const idx = current.findIndex((i) => i.productId === productId);
        if (idx < 0)
            return { ok: false, message: "Item not found" };
        if (quantity <= 0) {
            current.splice(idx, 1);
        }
        else {
            const maxStock = current[idx].continueSellingWhenOutOfStock
                ? 99
                : Math.max(0, Number(current[idx].stock) || 99);
            if (quantity > maxStock) {
                return { ok: false, message: `Only ${maxStock} unit(s) available in stock.` };
            }
            current[idx] = { ...current[idx], quantity };
        }
        writeLocalCart(current);
        setItems([...current]);
        return { ok: true };
    }, [isAuthenticated]);
    const removeFromCart = useCallback(async (productId: string) => {
        if (isAuthenticated) {
            try {
                const res = await Api<BackendCartResponse>("delete", `/cart/items/${productId}`);
                setItems(mapBackendItems(res?.data?.data?.items || []));
                return;
            }
            catch {
                return;
            }
        }
        const next = readLocalCart().filter((i) => i.productId !== productId);
        writeLocalCart(next);
        setItems(next);
    }, [isAuthenticated]);
    const clearCart = useCallback(async () => {
        if (isAuthenticated) {
            await Api("delete", "/cart").catch(() => null);
        }
        writeLocalCart([]);
        setItems([]);
    }, [isAuthenticated]);
    const itemCount = useMemo(() => items.reduce((sum, item) => sum + item.quantity, 0), [items]);
    const subtotal = useMemo(() => Math.round(items.reduce((sum, item) => sum + item.price * item.quantity, 0) * 100) / 100, [items]);
    const value = useMemo(() => ({
        items,
        itemCount,
        subtotal,
        loading,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        refreshCart,
    }), [items, itemCount, subtotal, loading, addToCart, updateQuantity, removeFromCart, clearCart, refreshCart]);
    return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
export function useCart() {
    const ctx = useContext(CartContext);
    if (!ctx) {
        throw new Error("useCart must be used within CartProvider");
    }
    return ctx;
}
