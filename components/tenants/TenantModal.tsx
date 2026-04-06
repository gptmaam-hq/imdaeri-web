"use client";

import { useState } from "react";
import type { Tenant, TenantCreate } from "@/lib/types";

interface Props {
  mode: "create" | "edit";
  initialData?: Tenant;
  onSubmit: (data: TenantCreate) => Promise<void>;
  onClose: () => void;
}

export default function TenantModal({ mode, initialData, onSubmit, onClose }: Props) {
  const [form, setForm] = useState<TenantCreate>({
    unit:        initialData?.unit        ?? "",
    name:        initialData?.name        ?? "",
    rent_amount: initialData?.rent_amount ?? 0,
    due_day:     initialData?.due_day     ?? 5,
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const set = (k: keyof TenantCreate, v: string | number) =>
    setForm((prev) => ({ ...prev, [k]: v }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      await onSubmit(form);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "저장 실패");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md mx-4">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h2 className="font-semibold text-gray-800">
            {mode === "create" ? "세입자 추가" : "세입자 수정"}
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-xl leading-none">×</button>
        </div>

        <form onSubmit={handleSubmit} className="px-6 py-5 space-y-4">
          <Field label="호수" required>
            <input
              className="input"
              placeholder="예) 101호"
              value={form.unit}
              onChange={(e) => set("unit", e.target.value)}
              disabled={mode === "edit"}
              required
            />
          </Field>

          <Field label="이름" required>
            <input
              className="input"
              placeholder="세입자 이름"
              value={form.name}
              onChange={(e) => set("name", e.target.value)}
              required
            />
          </Field>

          <Field label="월세액 (원)" required>
            <input
              className="input"
              type="number"
              min={1}
              placeholder="550000"
              value={form.rent_amount || ""}
              onChange={(e) => set("rent_amount", parseInt(e.target.value) || 0)}
              required
            />
          </Field>

          <Field label="입금예정일 (매월)" required>
            <input
              className="input"
              type="number"
              min={1}
              max={31}
              placeholder="5"
              value={form.due_day || ""}
              onChange={(e) => set("due_day", parseInt(e.target.value) || 1)}
              required
            />
          </Field>

          {error && <p className="text-sm text-red-600">{error}</p>}

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2 rounded-lg border border-gray-200 text-sm text-gray-600 hover:bg-gray-50"
            >
              취소
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="flex-1 py-2 rounded-lg bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 disabled:opacity-50"
            >
              {submitting ? "저장 중..." : "저장"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label}{required && <span className="text-red-500 ml-0.5">*</span>}
      </label>
      {children}
    </div>
  );
}
