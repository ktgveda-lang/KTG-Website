"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { AuthButton } from "@/components/auth/AuthButton";
import { AuthInput } from "@/components/auth/AuthInput";
import { AuthLayout } from "@/components/auth/AuthLayout";
import { FormError } from "@/components/auth/FormError";
import { FormSuccessMessage } from "@/components/auth/FormSuccessMessage";
import { PasswordInput } from "@/components/auth/PasswordInput";
import { useAuth } from "@/context/AuthContext";
import { unwrap } from "@/lib/api";
import { signupSchema } from "@/lib/schemas";
import { login, normalizeUser, register } from "@/services/auth";

function filterIndianMobile(raw: string): string {
    const trimmed = raw.replace(/[^\d+]/g, "");
    if (trimmed.startsWith("+91")) {
        const digits = trimmed.slice(3).replace(/\D/g, "").slice(0, 10);
        return `+91${digits}`;
    }
    if (trimmed.startsWith("+")) {
        const digits = trimmed.slice(1).replace(/\D/g, "").slice(0, 12);
        return `+${digits}`;
    }
    return trimmed.replace(/\D/g, "").slice(0, 10);
}
export default function SignupPage() {
    const router = useRouter();
    const { isAuthenticated, loading: authLoading, setSession } = useAuth();
    const [fullname, setFullname] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [acceptTerms, setAcceptTerms] = useState(false);
    const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [submitting, setSubmitting] = useState(false);
    useEffect(() => {
        if (!authLoading && isAuthenticated) {
            router.replace("/account");
        }
    }, [authLoading, isAuthenticated, router]);
    async function handleSubmit(e: FormEvent) {
        e.preventDefault();
        if (submitting)
            return;
        setError("");
        setSuccess("");
        setFieldErrors({});
        const parsed = signupSchema.safeParse({
            fullname,
            email,
            phone,
            password,
            confirmPassword,
            acceptTerms,
        });
        if (!parsed.success) {
            const errs: Record<string, string> = {};
            parsed.error.issues.forEach((issue) => {
                const key = String(issue.path[0] ?? "");
                if (key && !errs[key])
                    errs[key] = issue.message;
            });
            setFieldErrors(errs);
            return;
        }
        setSubmitting(true);
        try {
            const regRes = await register({
                fullname: parsed.data.fullname,
                email: parsed.data.email.toLowerCase(),
                password: parsed.data.password,
                ...(parsed.data.phone ? { phone: parsed.data.phone } : {}),
            });

            const regExtra = unwrap(regRes).extra || {};
            const regToken = regExtra.token ? String(regExtra.token) : "";
            if (regToken) {
                const rawUser = regExtra.user as Record<string, unknown> | undefined;
                await setSession(regToken, rawUser && typeof rawUser === "object" ? normalizeUser(rawUser) : null);
                setSuccess("Account created! Signing you in...");
                router.replace("/account");
                return;
            }

            const loginRes = await login({
                email: parsed.data.email.toLowerCase(),
                password: parsed.data.password,
            });
            if (!loginRes.requiresOtp) {
                await setSession(loginRes.token, loginRes.user);
                setSuccess("Account created! Signing you in...");
                router.replace("/account");
                return;
            }

            setSuccess("Account created successfully. Redirecting to sign in...");
            setTimeout(() => {
                router.push("/login?registered=1");
            }, 900);
        }
        catch (err) {
            setError(err instanceof Error ? err.message : "Could not create account.");
        }
        finally {
            setSubmitting(false);
        }
    }
    if (authLoading || isAuthenticated)
        return null;
    return (<AuthLayout title="Create Account" subtitle="Begin your natural wellness journey with KTG Veda." illustrationHeadline="Pure Herbs, Mindful Rituals." illustrationSubtext="Create an account to save your favorite Ayurvedic formulations and manage your orders." footer={<>
          Already have an account?{" "}
          <Link href="/login" className="font-semibold text-[#174D32] hover:underline">
            Sign in
          </Link>
        </>}>
      <div className="space-y-4">
        <FormError message={error}/>
        <FormSuccessMessage message={success}/>

        <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
          <AuthInput name="fullname" label="Full Name" type="text" autoComplete="name" value={fullname} onChange={(e) => setFullname(e.target.value)} placeholder="e.g. Priya Sharma" error={fieldErrors.fullname}/>

          <AuthInput name="email" label="Email Address" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="e.g. priya@example.in" error={fieldErrors.email}/>

          <AuthInput name="phone" label="Mobile Number" type="tel" inputMode="tel" autoComplete="tel" maxLength={13} value={phone} onChange={(e) => setPhone(filterIndianMobile(e.target.value))} placeholder="+91 98765 43210" error={fieldErrors.phone}/>

          <PasswordInput name="password" label="Password" autoComplete="new-password" showStrength value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Min 8 chars, upper, lower & number" error={fieldErrors.password}/>

          <PasswordInput name="confirmPassword" label="Confirm Password" autoComplete="new-password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder="Re-enter your password" error={fieldErrors.confirmPassword}/>

          <div>
            <label className="flex items-start gap-2.5 text-xs sm:text-sm text-[#4A5D52] cursor-pointer">
              <input type="checkbox" checked={acceptTerms} onChange={(e) => setAcceptTerms(e.target.checked)} className="mt-0.5 h-4 w-4 rounded border-[#DCE5D8] accent-[#174D32]"/>
              <span>
                I agree to the{" "}
                <Link href="/terms-of-service" className="font-medium text-[#174D32] hover:underline">
                  Terms &amp; Conditions
                </Link>{" "}
                and{" "}
                <Link href="/privacy-policy" className="font-medium text-[#174D32] hover:underline">
                  Privacy Policy
                </Link>
                .
              </span>
            </label>
            {fieldErrors.acceptTerms && (<p className="mt-1 text-xs text-red-600">{fieldErrors.acceptTerms}</p>)}
          </div>

          <div className="pt-1">
            <AuthButton loading={submitting} loadingText="Creating account...">
              Create Account
            </AuthButton>
          </div>
        </form>
      </div>
    </AuthLayout>);
}
