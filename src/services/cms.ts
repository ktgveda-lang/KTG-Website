import { Api, unwrap } from "@/lib/api";
export interface CmsPageData {
    _id?: string;
    title: string;
    slug: string;
    content: string;
    updatedAt?: string;
    createdAt?: string;
    seo?: {
        metaTitle?: string;
        metaDescription?: string;
    };
}
export async function getCmsPageBySlug(slug: string): Promise<CmsPageData | null> {
    const res = await Api<{
        data?: {
            data?: CmsPageData;
        };
    }>("get", `/cms/public/${encodeURIComponent(slug)}`, undefined, { token: null });
    return unwrap<{
        data?: CmsPageData;
    }>(res).data?.data || res?.data?.data || null;
}
