import axios, { isAxiosError, type AxiosRequestConfig } from "axios";
export const API_URL = (process.env.NEXT_PUBLIC_API_URL || "https://ktg-backend.onrender.com").replace(/\/$/, "");
export const TOKEN_KEY = "ktg_veda_token";
export const AUTH_EVENT = "ktg_veda_auth_changed";
export class ApiError extends Error {
    status: number;
    fields?: Record<string, string>;
    data?: unknown;
    constructor(message: string, status = 0, fields?: Record<string, string>, data?: unknown) {
        super(message);
        this.name = "ApiError";
        this.status = status;
        this.fields = fields;
        this.data = data;
    }
}
const hasWindow = () => typeof window !== "undefined";
export function isValidJwt(token: string): boolean {
    if (!token || typeof token !== "string")
        return false;
    const parts = token.trim().split(".");
    return parts.length === 3 && parts.every((p) => p.length > 0);
}
export const tokenStore = {
    get(): string {
        if (!hasWindow())
            return "";
        try {
            const token = window.localStorage.getItem(TOKEN_KEY) || "";
            if (token && !isValidJwt(token)) {
                window.localStorage.removeItem(TOKEN_KEY);
                return "";
            }
            return token;
        }
        catch {
            return "";
        }
    },
    set(token: string) {
        if (!hasWindow())
            return;
        try {
            if (!isValidJwt(token)) {
                window.localStorage.removeItem(TOKEN_KEY);
            }
            else {
                window.localStorage.setItem(TOKEN_KEY, token);
            }
        }
        catch { }
        window.dispatchEvent(new Event(AUTH_EVENT));
    },
    clear() {
        if (!hasWindow())
            return;
        try {
            window.localStorage.removeItem(TOKEN_KEY);
        }
        catch { }
        window.dispatchEvent(new Event(AUTH_EVENT));
    },
};
function toApiError(error: unknown): ApiError {
    if (!isAxiosError(error)) {
        return new ApiError(error instanceof Error ? error.message : "Something went wrong");
    }
    if (!error.response) {
        return new ApiError("Cannot reach the server. Check your connection and try again.");
    }
    const { status, data } = error.response;
    const body = (data ?? {}) as Record<string, unknown>;
    const nested = body.data && typeof body.data === "object"
        ? (body.data as Record<string, unknown>)
        : {};
    const message = (typeof body.message === "string" && body.message) ||
        (typeof nested.message === "string" && nested.message) ||
        (typeof body.error === "string" && body.error) ||
        (typeof nested.error === "string" && nested.error) ||
        "Something went wrong. Please try again.";
    return new ApiError(message, status, undefined, data);
}
type Method = "get" | "post" | "put" | "patch" | "delete";
interface ApiOptions {
    token?: string | null;
    headers?: Record<string, string>;
    signal?: AbortSignal;
}
export async function Api<T = unknown>(method: Method, url: string, data?: unknown, options: ApiOptions = {}): Promise<T> {
    const token = options.token === undefined ? tokenStore.get() : options.token;
    const config: AxiosRequestConfig = {
        method,
        url: `${API_URL}${url.startsWith("/") ? url : `/${url}`}`,
        headers: {
            "Content-Type": "application/json",
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
            ...options.headers,
        },
        signal: options.signal,
        ...(method === "get" ? { params: data } : { data }),
    };
    try {
        const response = await axios.request<T>(config);
        return response.data;
    }
    catch (error) {
        const apiError = toApiError(error);
        if (apiError.status === 401 && token) {
            tokenStore.clear();
        }
        throw apiError;
    }
}
export function unwrap<T = unknown>(res: unknown): {
    data: T;
    extra: Record<string, unknown>;
} {
    const r = (res ?? {}) as Record<string, unknown>;
    const payload = r.data && typeof r.data === "object" && !Array.isArray(r.data)
        ? (r.data as Record<string, unknown>)
        : r;
    return {
        data: ((r.data as T) ?? (r as T)),
        extra: { ...r, ...payload },
    };
}
