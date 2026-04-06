"use client";

import { usePayments } from "@/hooks/usePayments";
import PeriodSelector from "@/components/payments/PeriodSelector";
import PaymentResultTable from "@/components/payments/PaymentResultTable";

export default function PaymentsPage() {
  const { year, month, setYear, setMonth, results, loading, error, runReconcile, confirmCash } = usePayments();

  const matched  = results.filter((r) => r.status === "정상입금").length;
  const cash     = results.filter((r) => r.status === "현금수납").length;
  const pending  = results.filter((r) => r.status === "미확인" || r.status === "확인요청").length;

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">납부 관리</h1>
        <p className="text-sm text-gray-500 mt-1">입금 내역을 대조하고 현금 수납을 확인합니다.</p>
      </div>

      <PeriodSelector
        year={year} month={month} loading={loading}
        onYearChange={setYear} onMonthChange={setMonth}
        onRun={runReconcile}
      />

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {results.length > 0 && (
        <>
          <div className="flex gap-4 text-sm">
            <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full">✅ 정상입금 {matched}건</span>
            <span className="px-3 py-1 bg-blue-100  text-blue-700  rounded-full">💵 현금수납 {cash}건</span>
            {pending > 0 && (
              <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full">❓ 미확인 {pending}건</span>
            )}
          </div>

          <PaymentResultTable results={results} onConfirmCash={confirmCash} />
        </>
      )}

      {!loading && results.length === 0 && (
        <div className="bg-white rounded-xl border border-gray-200 py-16 text-center text-sm text-gray-400">
          기간을 선택하고 대조 실행 버튼을 눌러주세요.
        </div>
      )}
    </div>
  );
}
