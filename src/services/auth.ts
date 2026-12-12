import { Api, ApiError, unwrap } from "@/lib/api";
import type { User } from "@/types";
type Raw = Record<string, unknown>;
const pickToken = (res: unknown): string => String(unwrap(res).extra.token ?? "");
export function normalizeUser(raw: Raw): User {
    const first = String(raw.firstName ?? "");
    const last = String(raw.lastName ?? "");
    return {
        _id: String(raw._id ?? raw.id ?? ""),
        fullName: String(raw.fullname ?? raw.name ?? raw.fullName ?? `${first} ${last}`.trim()),
        email: String(raw.email ?? ""),
        phone: String(raw.phone ?? ""),
        role: String(raw.role ?? "user"),
        image: raw.image ? String(raw.image) : undefined,
        address: raw.address ? String(raw.address) : undefined,
        createdAt: raw.createdAt ? String(raw.createdAt) : undefined,
    };
}
export const register = (body: {
    fullname: string;
    email: string;
    password: string;
    phone?: string;
}) => Api<Raw>("post", "/auth/register", body, { token: null });
export type LoginResult = {
    requiresOtp: false;
    token: string;
    user: User | null;
} | {
    requiresOtp: true;
    otpToken: string;
    email: string;
};
export async function login(body: {
    email: string;
    password: string;
}): Promise<LoginResult> {
    const res = await Api<Raw>("post", "/auth/login", body, { token: null });
    const unwrapped = unwrap(res);
    const extra = unwrapped.extra || {};
    if (extra.requiresOtp) {
        const otpToken = pickToken(res);
        return {
            requiresOtp: true,
            otpToken,
            email: String(extra.email ?? body.email),
        };
    }
    const token = pickToken(res);
    if (!token)
        throw new Error("Sign-in succeeded but no session token was returned.");
    const raw = extra.user as Raw | undefined;
    return { requiresOtp: false, token, user: raw && typeof raw === "object" ? normalizeUser(raw) : null };
}
export async function verifyLoginOtp(body: {
    otp: string;
    token: string;
}): Promise<{
    token: string;
    user: User | null;
}> {
    const res = await Api<Raw>("post", "/auth/login/verify", body, { token: null });
    const token = pickToken(res);
    if (!token)
        throw new Error("Verification succeeded but no session token was returned.");
    const raw = unwrap(res).extra.user as Raw | undefined;
    return { token, user: raw && typeof raw === "object" ? normalizeUser(raw) : null };
}
export async function resendLoginOtp(token: string): Promise<string> {
    const res = await Api<Raw>("post", "/auth/login/resend", { token }, { token: null });
    const nextToken = pickToken(res);
    if (!nextToken)
        throw new Error("We couldn't send a new code. Please try again.");
    return nextToken;
}
const normalizeEmail = (email: string) => email.trim().toLowerCase();
export async function resendOtp(email: string): Promise<string> {
    const res = await Api<Raw>("post", "/auth/resend-otp", { email: normalizeEmail(email) }, { token: null });
    const token = pickToken(res);
    if (!token)
        throw new Error("We couldn't send a new code. Please try again.");
    return token;
}
export async function sendOtp(email: string): Promise<string> {
    try {
        const res = await Api<Raw>("post", "/auth/send-otp", { email: normalizeEmail(email) }, { token: null });
        const token = pickToken(res);
        if (!token)
            throw new Error("We couldn't start the reset. Please try again.");
        return token;
    }
    catch (error) {
        if (error instanceof ApiError && /already sent/i.test(error.message))
            return resendOtp(email);
        throw error;
    }
}
export async function verifyOtp(body: {
    otp: string;
    token: string;
}): Promise<string> {
    const res = await Api<Raw>("post", "/auth/verify-otp", body, { token: null });
    const token = pickToken(res);
    if (!token)
        throw new Error("That code couldn't be verified. Please try again.");
    return token;
}
export const changePassword = (body: {
    token: string;
    password: string;
}) => Api<Raw>("post", "/auth/change-password", body, { token: null });
export async function getProfile(): Promise<User> {
    const res = await Api<Raw>("get", "/auth/profile");
    const raw = unwrap<Raw>(res).data;
    const userObj = (raw?.data && typeof raw.data === "object" ? raw.data : raw) as Raw;
    return normalizeUser(userObj);
}
