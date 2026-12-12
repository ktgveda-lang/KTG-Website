"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { AuthButton } from "@/components/auth/AuthButton";
import { AuthInput } from "@/components/auth/AuthInput";
import { AuthLayout } from "@/components/auth/AuthLayout";
import { FormError } from "@/components/auth/FormError";
import { FormSuccessMessage } from "@/components/auth/FormSuccessMessage";
import { useAuth } from "@/context/AuthContext";
import { forgotPasswordSchema, otpSchema } from "@/lib/schemas";
import { resendOtp, sendOtp, verifyOtp } from "@/services/auth";
export default function ForgotPasswordPage() {
    const router = useRouter();
    const { isAuthenticated, loading: authLoading } = useAuth();
    useEffect(() => {
        if (!authLoading && isAuthenticated) {
            router.replace("/account");
        }
    }, [authLoading, isAuthenticated, router]);
    const [step, setStep] = useState<1 | 2>(1);
    const [email, setEmail] = useState("");
    const [otp, setOtp] = useState("");
    const [token, setToken] = useState("");
    const [cooldown, setCooldown] = useState(0);
    const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [submitting, setSubmitting] = useState(false);
    useEffect(() => {
        if (cooldown <= 0)
            return;
        const id = setTimeout(() => setCooldown((c) => c - 1), 1000);
        return () => clearTimeout(id);
    }, [cooldown]);
    async function handleSendOtp(e: FormEvent) {
        e.preventDefault();
        if (submitting)
            return;
        setError("");
        setSuccess("");
        setFieldErrors({});
        const parsed = forgotPasswordSchema.safeParse({ email });
        if (!parsed.success) {
            setFieldErrors({ email: parsed.error.issues[0]?.message || "Enter a valid email" });
            return;
        }
        setSubmitting(true);
        try {
            const otpToken = await sendOtp(parsed.data.email);
            setToken(otpToken);
            setStep(2);
            setCooldown(30);
            setSuccess("A 4-digit verification code has been sent to your email.");
        }
        catch (err) {
            setError(err instanceof Error ? err.message : "Could not send verification code.");
        }
        finally {
            setSubmitting(false);
        }
    }
    async function handleVerifyOtp(e: FormEvent) {
        e.preventDefault();
        if (submitting)
            return;
        setError("");
        setSuccess("");
        setFieldErrors({});
        const parsed = otpSchema.safeParse({ otp });
        if (!parsed.success) {
            setFieldErrors({ otp: parsed.error.issues[0]?.message || "Enter the verification code" });
            return;
        }
        setSubmitting(true);
        try {
            const resetToken = await verifyOtp({ otp: parsed.data.otp, token });
            router.push(`/reset-password?token=${encodeURIComponent(resetToken)}`);
        }
        catch (err) {
            setError(err instanceof Error ? err.message : "Invalid or expired verification code.");
        }
        finally {
            setSubmitting(false);
        }
    }
    async function handleResend() {
        if (cooldown > 0 || submitting)
            return;
        setError("");
        setSuccess("");
        setSubmitting(true);
        try {
            const nextToken = await resendOtp(email);
            setToken(nextToken);
            setCooldown(30);
            setSuccess("A fresh verification code has been sent.");
        }
        catch (err) {
            setError(err instanceof Error ? err.message : "Could not resend code.");
        }
        finally {
            setSubmitting(false);
        }
    }
    if (authLoading || isAuthenticated)
        return null;
    return (<AuthLayout title={step === 1 ? "Forgot Password" : "Verify Email Code"} subtitle={step === 1
            ? "Enter your registered email address to receive a verification code."
            : `Enter the 4-digit code sent to ${email}.`} footer={<>
          Remembered your password?{" "}
          <Link href="/login" className="font-semibold text-[#174D32] hover:underline">
            Back to sign in
          </Link>
        </>}>
      <div className="space-y-4">
        <FormError message={error}/>
        <FormSuccessMessage message={success}/>

        {step === 1 ? (<form onSubmit={handleSendOtp} noValidate className="space-y-4">
            <AuthInput name="email" label="Registered Email Address" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" error={fieldErrors.email}/>
            <AuthButton loading={submitting} loadingText="Sending code...">
              Send Verification Code
            </AuthButton>
          </form>) : (<form onSubmit={handleVerifyOtp} noValidate className="space-y-4">
            <AuthInput name="otp" label="Verification Code" type="text" inputMode="numeric" value={otp} onChange={(e) => setOtp(e.target.value)} placeholder="Enter 4-digit code" error={fieldErrors.otp}/>

            <AuthButton loading={submitting} loadingText="Verifying...">
              Verify Code
            </AuthButton>

            <div className="flex items-center justify-between text-xs text-[#4A5D52] pt-1">
              <button type="button" onClick={() => {
                setStep(1);
                setError("");
                setSuccess("");
            }} className="hover:text-[#174D32] hover:underline cursor-pointer">
                Change email
              </button>
              <button type="button" disabled={cooldown > 0 || submitting} onClick={handleResend} className="font-medium text-[#397A50] hover:text-[#174D32] disabled:opacity-50 cursor-pointer">
                {cooldown > 0 ? `Resend code in ${cooldown}s` : "Resend code"}
              </button>
            </div>
          </form>)}
      </div>
    </AuthLayout>);
}
