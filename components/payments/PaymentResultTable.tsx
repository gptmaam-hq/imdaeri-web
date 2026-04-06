"use client";

import { useState } from "react";
import type { PaymentResult } from "@/lib/types";
import StatusBadge from "./StatusBadge";

interface Props {
  results: PaymentResult[];
  onConfirmCash: (unit: string) => Promise<void>;
}

export default function PaymentResultTable({ results, onConfirmCash }: Props) {
  const [confirming, setConfirming] = useState<string | null>(null);

  const handleConfirm = async (unit: string) => {
    setConfirming(unit);
    try {
      await onConfirmCash(unit);
    } finally {
      setConfirming(null);
    }
  };

  const isPending = (status: string) => status === "미확인" || status === "확인요청";

  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
      <table className="w-full text-sm">
        <thead className="bg-gray-50 border-b border-gray-200">
          <tr className="text-xs text-gray-500 font-medium">
            <th className="px-5 py-3 text-left">호수</th>
            <th className="px-5 py-3 text-left">세입자</th>
            <th className="px-5 py-3 text-right">임대료</th>
            <th className="px-5 py-3 text-center">상태</th>
            <th className="px-5 py-3 text-left">입금자</th>
            <th className="px-5 py-3 text-right">입금액</th>
            <th className="px-5 py-3 text-left">입금일</th>
            <th className="px-5 py-3 text-center">액션</th>
          </tr>
        </thead>
        <tbody>
          {results.map((r) => (
            <tr
              key={r.unit}
              className={`border-b border-gray-50 ${isPending(r.status) ? "bg-red-50" : "hover:bg-gray-50"}`}
            >
              <td className="px-5 py-3 font-semibold text-gray-700">{r.unit}</td>
              <td className="px-5 py-3 text-gray-700">{r.name}</td>
              <td className="px-5 py-3 text-right text-gray-600">{r.rent_amount.toLocaleString("ko-KR")}원</td>
              <td className="px-5 py-3 text-center">
                <StatusBadge status={r.status} />
              </td>
              <td className="px-5 py-3 text-gray-600">{r.transaction?.depositor ?? "—"}</td>
              <td className="px-5 py-3 text-right text-gray-600">
                {r.transaction ? `${r.transaction.amount.toLocaleString("ko-KR")}원` : "—"}
              </td>
              <td className="px-5 py-3 text-gray-500">{r.transaction?.date ?? "—"}</td>
              <td className="px-5 py-3 text-center">
                {isPending(r.status) && (
                  <button
                    onClick={() => handleConfirm(r.unit)}
                    disabled={confirming === r.unit}
                    className="px-3 py-1 text-xs bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 flex items-center gap-1 mx-auto"
                  >
                    {confirming === r.unit && (
                      <span className="inline-block w-2.5 h-2.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    )}
                    현금확인
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
