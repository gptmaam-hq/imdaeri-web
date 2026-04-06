"use client";

import { useState } from "react";
import { paymentApi } from "@/lib/api/payments";
import type { PaymentResult } from "@/lib/types";

export function usePayments() {
  const today = new Date();
  const [year, setYear]   = useState(today.getFullYear());
  const [month, setMonth] = useState(today.getMonth() + 1);
  const [results, setResults] = useState<PaymentResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState<string | null>(null);

  const runReconcile = async () => {
    setLoading(true);
    setError(null);
    try {
      setResults(await paymentApi.reconcile(year, month));
    } catch (e) {
      setError(e instanceof Error ? e.message : "대조 실패");
    } finally {
      setLoading(false);
    }
  };

  const confirmCash = async (unit: string) => {
    const updated = await paymentApi.confirmCash(unit, year, month);
    setResults((prev) =>
      prev.map((r) => (r.unit === unit ? updated : r))
    );
  };

  return { year, month, setYear, setMonth, results, loading, error, runReconcile, confirmCash };
}
