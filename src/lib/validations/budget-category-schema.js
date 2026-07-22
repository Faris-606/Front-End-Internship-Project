import { z } from "zod";

export const budgetCategorySchema = z.object({
  name: z
    .string()
    .min(1, "Name is required")
    .trim(),
  amount: z
    .coerce.number({
      invalid_type_error: "Amount must be a number",
    })
    .positive("Amount must be greater than zero"),
  currency: z.enum(["USD", "EUR", "GBP"], {
    errorMap: () => ({ message: "Please select a currency" }),
  }),
});