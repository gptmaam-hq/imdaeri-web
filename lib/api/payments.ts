import { apiFetch } from "./client";
import type { MonthlySummary, PaymentResult } from "../types";

export const paymentApi = {
  reconcile: (year: number, month: number) =>
    apiFetch<PaymentResult[]>("/api/v1/payments/reconcile", {
      method: "POST",
      body: JSON.stringify({ year, month }),
    }),

  confirmCash: (unit: string, year: number, month: number) =>
    apiFetch<PaymentResult>("/api/v1/payments/confirm-cash", {
      method: "POST",
      body: JSON.stringify({ unit, year, month, message: "현금확인" }),
    }),

  summary: (year: number, month: number) =>
    apiFetch<MonthlySummary>(`/api/v1/payments/summary/${year}/${month}`),
};
