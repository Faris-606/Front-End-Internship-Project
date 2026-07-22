import { z } from "zod";

export const CURRENCIES = ["USD", "EUR", "GBP", "JPY", "CAD", "AUD"] as const;
export const DATE_FORMATS = ["MM/DD/YYYY", "DD/MM/YYYY", "YYYY-MM-DD"] as const;
export const THEMES = ["light", "dark", "system"] as const;

export const settingsSchema = z.object({
  displayName: z
    .string()
    .trim()
    .min(2, "Display name must be at least 2 characters")
    .max(50, "Display name must be at most 50 characters"),
  email: z
    .string()
    .trim()
    .min(1, "Email is required")
    .email("Enter a valid email address"),
  defaultCurrency: z.enum(CURRENCIES, {
    errorMap: () => ({ message: "Select a valid currency" }),
  }),
  dateFormat: z.enum(DATE_FORMATS, {
    errorMap: () => ({ message: "Select a valid date format" }),
  }),
  theme: z.enum(THEMES, {
    errorMap: () => ({ message: "Select a valid theme" }),
  }),
  emailNotifications: z.boolean(),
  apiKey: z
    .string()
    .trim()
    .refine(
      (value) => value === "" || value.length >= 16,
      "API key must be at least 16 characters when provided",
    ),
});

export type SettingsFormValues = z.infer<typeof settingsSchema>;

export const defaultSettings: SettingsFormValues = {
  displayName: "",
  email: "",
  defaultCurrency: "USD",
  dateFormat: "MM/DD/YYYY",
  theme: "system",
  emailNotifications: true,
  apiKey: "",
};
