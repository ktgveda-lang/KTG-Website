import { z } from "zod";
const emailField = z
    .string()
    .trim()
    .min(1, "Email address is required")
    .email("Enter a valid email address");
const passwordField = z
    .string()
    .min(8, "Password must be at least 8 characters")
    .regex(/[a-z]/, "Password needs a lowercase letter")
    .regex(/[A-Z]/, "Password needs an uppercase letter")
    .regex(/[\d\W_]/, "Password needs a number or special symbol");
export const loginSchema = z.object({
    email: emailField,
    password: z.string().min(1, "Password is required"),
});
export const signupSchema = z
    .object({
    fullname: z.string().trim().min(2, "Full name must be at least 2 characters"),
    email: emailField,
    phone: z
        .string()
        .trim()
        .optional()
        .refine((v) => !v || /^(?:\+91[\s-]?|91[\s-]?|0)?[6-9]\d{9}$/.test(v), "Enter a valid 10-digit Indian mobile number (e.g. +91 9876543210)"),
    password: passwordField,
    confirmPassword: z.string().min(1, "Please confirm your password"),
    acceptTerms: z.boolean().refine((val) => val === true, {
        message: "Please accept the Terms and Conditions",
    }),
})
    .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
});
export const forgotPasswordSchema = z.object({
    email: emailField,
});
export const otpSchema = z.object({
    otp: z.string().trim().min(4, "Enter the 4-digit verification code"),
});
export const resetPasswordSchema = z
    .object({
    password: passwordField,
    confirmPassword: z.string().min(1, "Please confirm your new password"),
})
    .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
});
