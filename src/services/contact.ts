import { Api, unwrap } from "@/lib/api";
export interface PublicContactSettings {
    storeName?: string;
    contactEmail?: string;
    contactPhone?: string;
    whatsappNumber?: string;
    businessHours?: string;
    address?: string;
    socialLinks?: {
        facebook?: string;
        instagram?: string;
        youtube?: string;
    };
}
export const ENQUIRY_TYPES = [
    "General Enquiry",
    "Product Enquiry",
    "Order Related",
    "Partnership",
    "Other",
] as const;
export type EnquiryType = (typeof ENQUIRY_TYPES)[number];
export interface ContactEnquiryPayload {
    name: string;
    email: string;
    phone: string;
    subject: string;
    enquiryType: EnquiryType;
    message: string;
}
export async function getPublicContactSettings(): Promise<PublicContactSettings> {
    const res = await Api("get", "/settings/public", undefined, { token: null });
    return unwrap<PublicContactSettings>(res).data || {};
}
export async function submitContactEnquiry(payload: ContactEnquiryPayload) {
    return Api<{
        status: boolean;
        message: string;
    }>("post", "/contact-enquiries", payload, {
        token: null,
    });
}
