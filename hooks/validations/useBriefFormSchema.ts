"use client";

import { useTranslation } from "react-i18next";
import { z } from "zod";

// Function to create the brief form schema with i18n support
export function useBriefFormSchema() {
  const { t } = useTranslation();

  const fieldRequired = t("required");

  const briefFormSchema = z.object({
    name: z.string().min(1, fieldRequired),
    company: z.string().min(1, fieldRequired),
    phone: z.string().min(1, fieldRequired),
    email: z.string().min(1, fieldRequired).email(t("email")),
    budget: z.string().min(1, fieldRequired),
    timeline: z.string().optional(),
    projectTypes: z.array(z.string()).min(1, fieldRequired),
    details: z.string().optional(),
    hearAbout: z.string().optional(),
  });

  return briefFormSchema;
}
