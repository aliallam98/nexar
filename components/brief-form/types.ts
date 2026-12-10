"use client";

export const PROJECT_TYPES = [
  "Website",
  "Mobile App",
  "Ecommerce",
  "Custom Software",
  "AI",
  "UI & UX",
] as const;

export interface BriefFormValues {
  name: string;
  company: string;
  phone: string;
  email: string;
  budget: string;
  timeline: string;
  projectTypes: string[];
  details: string;
  hearAbout: string;
}

export const defaultValues: BriefFormValues = {
  name: "",
  company: "",
  phone: "",
  email: "",
  budget: "",
  timeline: "",
  projectTypes: [],
  details: "",
  hearAbout: "",
};
