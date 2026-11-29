"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState, type FormEvent } from "react";
import { AuthButton } from "@/components/auth/AuthButton";
import { AuthInput } from "@/components/auth/AuthInput";
import { AuthLayout } from "@/components/auth/AuthLayout";
import { FormError } from "@/components/auth/FormError";
import { FormSuccessMessage } from "@/components/auth/FormSuccessMessage";
import { PasswordInput } from "@/components/auth/PasswordInput";
import { useAuth } from "@/context/AuthContext";
import { loginSchema, otpSchema } from "@/lib/schemas";
import { login, resendLoginOtp, verifyLoginOtp } from "@/services/auth";

function LoginFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { isAuthenticated, loading: authLoading, setSession } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [otpToken, setOtpToken] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const registered = searchParams?.get("registered") === "1";
  const resetSuccess = searchParams?.get("reset") === "1";
  const nextPath = searchParams?.get("next");
  const safeNext = nextPath && nextPath.startsWith("/") && !nextPath.startsWith("//") ? nextPath : "/account";

  useEffect(() => {
    if (!authLoading && isAuthenticated) {
      router.replace(safeNext);
    }
  }, [authLoading, isAuthenticated, router, safeNext]);

  async function handleLogin(e: FormEvent) {
    e.preventDefault();
    if (submitting) return;
    setError("");
    setFieldErrors({});

    const parsed = loginSchema.safeParse({ email, password });
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      parsed.error.issues.forEach((issue) => {
        const key = String(issue.path[0] ?? "");
        if (key && !errs[key]) errs[key] = issue.message;
      });
      setFieldErrors(errs);
      return;
    }

    setSubmitting(true);
    try {
      const result = await login({
        email: parsed.data.email.toLowerCase(),
        password: parsed.data.password,
      });
      if (result.requiresOtp) {
        setOtpToken(result.otpToken);
      } else {
        await setSession(result.token, result.user);
        router.replace(safeNext);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to sign in.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleVerifyOtp(e: FormEvent) {
    e.preventDefault();
    if (!otpToken || submitting) return;
    setError("");
    setFieldErrors({});

    const parsed = otpSchema.safeParse({ otp });
    if (!parsed.success) {
      setFieldErrors({ otp: parsed.error.issues[0]?.message || "Enter the verification code" });
      return;
    }

    setSubmitting(true);
    try {
      const result = await verifyLoginOtp({ otp: parsed.data.otp, token: otpToken });
      await setSession(result.token, result.user);
      router.replace(safeNext);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Invalid verification code.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleResend() {
    if (!otpToken || submitting) return;
    setError("");
    try {
      const next = await resendLoginOtp(otpToken);
      setOtpToken(next);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not resend verification code.");
    }
  }

  return (
    <AuthLayout
      title={otpToken ? "Verify Sign In" : "Welcome Back"}
      subtitle={
        otpToken
          ? "Enter the verification code sent to your email."
          : "Enter your email and password to access your account."
      }
      footer={
        <>
          Don&apos;t have an account?{" "}
          <Link href="/signup" className="font-semibold text-[#174D32] hover:underline">
            Sign up
          </Link>
        </>
      }
    >
      <div className="space-y-4">
        {registered && (
          <FormSuccessMessage message="Account created successfully. Please sign in to continue." />
        )}
        {resetSuccess && (
          <FormSuccessMessage message="Your password has been updated. Please sign in with your new password." />
        )}
        <FormError message={error} />

        {!otpToken ? (
          <form onSubmit={handleLogin} noValidate className="space-y-4">
            <AuthInput
              name="email"
              label="Email Address"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              error={fieldErrors.email}
            />

            <PasswordInput
              name="password"
              label="Password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              error={fieldErrors.password}
              rightSlot={
                <Link
                  href="/forgot-password"
                  className="text-xs font-medium text-[#397A50] hover:text-[#174D32] hover:underline"
                >
                  Forgot Password?
                </Link>
              }
            />

            <div className="pt-1">
              <AuthButton loading={submitting} loadingText="Signing in...">
                Sign In
              </AuthButton>
            </div>
          </form>
        ) : (
          <form onSubmit={handleVerifyOtp} noValidate className="space-y-4">
            <AuthInput
              name="otp"
              label="Verification Code"
              type="text"
              inputMode="numeric"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              placeholder="Enter 4-digit code"
              error={fieldErrors.otp}
            />

            <AuthButton loading={submitting} loadingText="Verifying...">
              Verify &amp; Sign In
            </AuthButton>

            <button
              type="button"
              onClick={handleResend}
              className="w-full text-center text-sm font-medium text-[#397A50] hover:text-[#174D32] hover:underline cursor-pointer"
            >
              Resend verification code
            </button>
          </form>
        )}
      </div>
    </AuthLayout>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={null}>
      <LoginFormContent />
    </Suspense>
  );
}
