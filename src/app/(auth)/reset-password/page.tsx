"use client";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState, type FormEvent } from "react";
import { AuthButton } from "@/components/auth/AuthButton";
import { AuthLayout } from "@/components/auth/AuthLayout";
import { FormError } from "@/components/auth/FormError";
import { FormSuccessMessage } from "@/components/auth/FormSuccessMessage";
import { PasswordInput } from "@/components/auth/PasswordInput";
import { useAuth } from "@/context/AuthContext";
import { resetPasswordSchema } from "@/lib/schemas";
import { changePassword } from "@/services/auth";
function ResetPasswordContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const { isAuthenticated, loading: authLoading } = useAuth();
    const token = searchParams?.get("token") || "";
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [submitting, setSubmitting] = useState(false);
    useEffect(() => {
        if (!authLoading && isAuthenticated) {
            router.replace("/account");
        }
    }, [authLoading, isAuthenticated, router]);
    if (authLoading || isAuthenticated)
        return null;
    async function handleSubmit(e: FormEvent) {
        e.preventDefault();
        if (submitting)
            return;
        setError("");
        setSuccess("");
        setFieldErrors({});
        if (!token) {
            setError("Missing or invalid reset token. Please request a new verification code.");
            return;
        }
        const parsed = resetPasswordSchema.safeParse({ password, confirmPassword });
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
            await changePassword({ token, password: parsed.data.password });
            setSuccess("Password updated successfully. Redirecting to sign in...");
            setTimeout(() => {
                router.replace("/login?reset=1");
            }, 900);
        }
        catch (err) {
            setError(err instanceof Error ? err.message : "Reset token is invalid or expired.");
        }
        finally {
            setSubmitting(false);
        }
    }
    return (<AuthLayout title="Reset Password" subtitle="Choose a strong new password for your KTG Veda account." footer={<>
          Need a new code?{" "}
          <Link href="/forgot-password" className="font-semibold text-[#174D32] hover:underline">
            Request password reset
          </Link>
        </>}>
      <div className="space-y-4">
        {!token && (<FormError message="Missing reset token. Please start from Forgot Password."/>)}
        <FormError message={error}/>
        <FormSuccessMessage message={success}/>

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <PasswordInput name="password" label="New Password" autoComplete="new-password" showStrength value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Min 8 chars, upper, lower & number" error={fieldErrors.password}/>

          <PasswordInput name="confirmPassword" label="Confirm New Password" autoComplete="new-password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder="Re-enter your new password" error={fieldErrors.confirmPassword}/>

          <AuthButton loading={submitting} loadingText="Updating password..." disabled={!token}>
            Update Password
          </AuthButton>
        </form>
      </div>
    </AuthLayout>);
}
export default function ResetPasswordPage() {
    return (<Suspense fallback={null}>
      <ResetPasswordContent />
    </Suspense>);
}
