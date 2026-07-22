import { describe, it, expect } from "vitest";
import { budgetCategorySchema } from "./budget-category-schema";

describe("budgetCategorySchema", () => {
  it("accepts valid input", () => {
    const result = budgetCategorySchema.safeParse({
      name: "Groceries",
      amount: 150,
      currency: "USD",
    });
    expect(result.success).toBe(true);
  });

  it("rejects empty name", () => {
    const result = budgetCategorySchema.safeParse({
      name: "",
      amount: 100,
      currency: "USD",
    });
    expect(result.success).toBe(false);
  });

  it("rejects zero amount", () => {
    const result = budgetCategorySchema.safeParse({
      name: "Rent",
      amount: 0,
      currency: "EUR",
    });
    expect(result.success).toBe(false);
  });

  it("rejects negative amount", () => {
    const result = budgetCategorySchema.safeParse({
      name: "Rent",
      amount: -50,
      currency: "EUR",
    });
    expect(result.success).toBe(false);
  });

  it("rejects non-numeric amount", () => {
    const result = budgetCategorySchema.safeParse({
      name: "Rent",
      amount: "abc",
      currency: "GBP",
    });
    expect(result.success).toBe(false);
  });

  it("rejects invalid currency", () => {
    const result = budgetCategorySchema.safeParse({
      name: "Rent",
      amount: 50,
      currency: "JPY",
    });
    expect(result.success).toBe(false);
  });

  it("rejects missing currency", () => {
    const result = budgetCategorySchema.safeParse({
      name: "Rent",
      amount: 50,
    });
    expect(result.success).toBe(false);
  });
});