"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Button,
  Checkbox,
  Field,
  Input,
  Select,
} from "@/components/ui/form-fields";
import {
  CURRENCIES,
  DATE_FORMATS,
  THEMES,
  defaultSettings,
  settingsSchema,
  type SettingsFormValues,
} from "@/lib/validations/settings-schema";

export function SettingsForm() {
  const [savedMessage, setSavedMessage] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<SettingsFormValues>({
    resolver: zodResolver(settingsSchema),
    defaultValues: defaultSettings,
    mode: "onBlur",
  });

  async function onSubmit(values: SettingsFormValues) {
    setSavedMessage(null);

    // Simulate API persistence — replace with a server action or fetch call.
    await new Promise((resolve) => setTimeout(resolve, 600));

    reset(values);
    setSavedMessage("Settings saved successfully.");
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-8">
      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold">Profile</h2>
          <p className="text-sm text-muted-foreground">
            Basic account details used across the app.
          </p>
        </div>

        <Field label="Display name" error={errors.displayName?.message}>
          <Input
            {...register("displayName")}
            hasError={Boolean(errors.displayName)}
            placeholder="Jane Doe"
            autoComplete="name"
          />
        </Field>

        <Field label="Email" error={errors.email?.message}>
          <Input
            {...register("email")}
            hasError={Boolean(errors.email)}
            type="email"
            placeholder="jane@example.com"
            autoComplete="email"
          />
        </Field>
      </section>

      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold">Preferences</h2>
          <p className="text-sm text-muted-foreground">
            Customize how financial data is displayed.
          </p>
        </div>

        <Field label="Default currency" error={errors.defaultCurrency?.message}>
          <Select
            {...register("defaultCurrency")}
            hasError={Boolean(errors.defaultCurrency)}
          >
            {CURRENCIES.map((currency) => (
              <option key={currency} value={currency}>
                {currency}
              </option>
            ))}
          </Select>
        </Field>

        <Field label="Date format" error={errors.dateFormat?.message}>
          <Select {...register("dateFormat")} hasError={Boolean(errors.dateFormat)}>
            {DATE_FORMATS.map((format) => (
              <option key={format} value={format}>
                {format}
              </option>
            ))}
          </Select>
        </Field>

        <Field label="Theme" error={errors.theme?.message}>
          <Select {...register("theme")} hasError={Boolean(errors.theme)}>
            {THEMES.map((theme) => (
              <option key={theme} value={theme}>
                {theme.charAt(0).toUpperCase() + theme.slice(1)}
              </option>
            ))}
          </Select>
        </Field>
      </section>

      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold">Notifications & API</h2>
          <p className="text-sm text-muted-foreground">
            Control alerts and connect external data sources.
          </p>
        </div>

        <Field label="Email notifications">
          <Checkbox
            {...register("emailNotifications")}
            label="Send me weekly portfolio summaries"
          />
        </Field>

        <Field
          label="API key"
          error={errors.apiKey?.message}
          hint="Optional. Leave blank to use demo data."
        >
          <Input
            {...register("apiKey")}
            hasError={Boolean(errors.apiKey)}
            type="password"
            placeholder="sk-..."
            autoComplete="off"
          />
        </Field>
      </section>

      <div className="flex flex-wrap items-center gap-3 border-t border-border pt-6">
        <Button type="submit" disabled={isSubmitting || !isDirty}>
          {isSubmitting ? "Saving..." : "Save settings"}
        </Button>
        <Button
          type="button"
          variant="secondary"
          disabled={isSubmitting || !isDirty}
          onClick={() => {
            reset(defaultSettings);
            setSavedMessage(null);
          }}
        >
          Reset
        </Button>
        {savedMessage && (
          <p role="status" className="text-sm text-success">
            {savedMessage}
          </p>
        )}
      </div>
    </form>
  );
}
