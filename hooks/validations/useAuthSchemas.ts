"use client";

import { useTranslation } from "react-i18next";
import { z } from "zod";

// Function to create schemas with i18n support
export function useAuthSchemas() {
  const { t } = useTranslation();

  // Reusable password schema
  const passwordSchema = z
    .string()
    .min(8, t("minLength", { field: t("passwordLabel"), length: 8 }))
    .max(100, t("maxLength", { field: t("passwordLabel"), length: 100 }));

  // Sign up schema
  const signUpSchema = z.object({
    name: z
      .string()
      .min(2, t("minLength", { field: t("nameLabel"), length: 2 })),
    email: z.string().email(t("email")),
    password: passwordSchema,
  });

  // Login schema
  const loginSchema = z.object({
    email: z.string().email(t("email")),
    password: z.string().min(1, t("required", { field: t("passwordLabel") })),
    rememberMe: z.boolean().optional(),
  });

  // Forgot password schema
  const forgotPasswordSchema = z.object({
    email: z.string().email(t("email")),
  });

  // Verify OTP schema
  const verifyOtpSchema = z.object({
    otp: z.string().length(6, t("invalidOtp")),
  });

  // Reset password schema
  const resetPasswordSchema = z
    .object({
      password: passwordSchema,
      confirmPassword: z.string(),
    })
    .refine((data) => data.password === data.confirmPassword, {
      message: t("passwordMatch"),
      path: ["confirmPassword"],
    });

  return {
    signUpSchema,
    loginSchema,
    forgotPasswordSchema,
    verifyOtpSchema,
    resetPasswordSchema,
  };
}
