"use client";
import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { AUTH_EVENT, tokenStore } from "@/lib/api";
import * as authService from "@/services/auth";
import type { User } from "@/types";
interface AuthContextValue {
    user: User | null;
    loading: boolean;
    isAuthenticated: boolean;
    setSession: (token: string, user?: User | null) => Promise<void>;
    logout: () => void;
    refreshProfile: () => Promise<void>;
}
const AuthContext = createContext<AuthContextValue | null>(null);
export function AuthProvider({ children }: {
    children: ReactNode;
}) {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const refreshProfile = useCallback(async () => {
        const token = tokenStore.get();
        if (!token) {
            setUser(null);
            setLoading(false);
            return;
        }
        try {
            const profile = await authService.getProfile();
            setUser(profile);
        }
        catch {
            tokenStore.clear();
            setUser(null);
        }
        finally {
            setLoading(false);
        }
    }, []);
    useEffect(() => {
        let active = true;
        const token = tokenStore.get();
        if (!token) {
            Promise.resolve().then(() => {
                if (active)
                    setLoading(false);
            });
        }
        else {
            authService
                .getProfile()
                .then((profile) => {
                if (active)
                    setUser(profile);
            })
                .catch(() => {
                tokenStore.clear();
                if (active)
                    setUser(null);
            })
                .finally(() => {
                if (active)
                    setLoading(false);
            });
        }
        const onAuthChange = () => {
            if (!tokenStore.get())
                setUser(null);
        };
        window.addEventListener(AUTH_EVENT, onAuthChange);
        return () => {
            active = false;
            window.removeEventListener(AUTH_EVENT, onAuthChange);
        };
    }, []);
    const setSession = useCallback(async (token: string, initialUser?: User | null) => {
        tokenStore.set(token);
        if (initialUser) {
            setUser(initialUser);
            setLoading(false);
            return;
        }
        await refreshProfile();
    }, [refreshProfile]);
    const logout = useCallback(() => {
        tokenStore.clear();
        setUser(null);
    }, []);
    return (<AuthContext.Provider value={{
            user,
            loading,
            isAuthenticated: Boolean(user),
            setSession,
            logout,
            refreshProfile,
        }}>
      {children}
    </AuthContext.Provider>);
}
export function useAuth() {
    const ctx = useContext(AuthContext);
    if (!ctx)
        throw new Error("useAuth must be used within AuthProvider");
    return ctx;
}
