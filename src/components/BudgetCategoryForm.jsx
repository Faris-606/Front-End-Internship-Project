"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { budgetCategorySchema } from "@/lib/validations/budget-schema";

export default function BudgetCategoryForm({ onSubmit }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: zodResolver(budgetCategorySchema),
  });

  const submitHandler = (data) => {
    onSubmit?.(data);
    reset();
  };

  return (
    <form onSubmit={handleSubmit(submitHandler)} noValidate>
      <div>
        <label htmlFor="name">Category name</label>
        <input id="name" type="text" {...register("name")} />
        {errors.name && <p role="alert">{errors.name.message}</p>}
      </div>

      <div>
        <label htmlFor="amount">Amount</label>
        <input id="amount" type="text" {...register("amount")} />
        {errors.amount && <p role="alert">{errors.amount.message}</p>}
      </div>

      <div>
        <label htmlFor="currency">Currency</label>
        <select id="currency" {...register("currency")} defaultValue="">
          <option value="" disabled>
            Select currency
          </option>
          <option value="USD">USD</option>
          <option value="EUR">EUR</option>
          <option value="GBP">GBP</option>
        </select>
        {errors.currency && <p role="alert">{errors.currency.message}</p>}
      </div>

      <button type="submit">Save</button>
    </form>
  );
}