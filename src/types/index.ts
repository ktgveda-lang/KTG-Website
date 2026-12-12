export interface User {
    _id: string;
    fullName: string;
    email: string;
    phone: string;
    role: string;
    image?: string;
    address?: string;
    createdAt?: string;
}
export interface ApiEnvelope<T = unknown> {
    status?: boolean;
    message?: string;
    data?: T;
    extra?: Record<string, unknown>;
}
