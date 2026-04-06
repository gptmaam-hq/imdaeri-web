"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { paymentApi } from "@/lib/api/payments";
import { tenantApi } from "@/lib/api/tenants";
import { ApiError } from "@/lib/api/client";
import SummaryCards from "@/components/dashboard/SummaryCards";
import TenantPreviewTable from "@/components/dashboard/TenantPreviewTable";
import type { MonthlySummary, Tenant } from "@/lib/types";

export default function DashboardPage() {
  const today = new Date();
  const year  = today.getFullYear();
  const month = today.getMonth() + 1;

  const [summary,  setSummary]  = useState<MonthlySummary | null>(null);
  const [tenants,  setTenants]  = useState<Tenant[]>([]);
  const [noData,   setNoData]   = useState(false);
  const [loading,  setLoading]  = useState(true);

  useEffect(() => {
    Promise.all([
      paymentApi.summary(year, month).catch((e) => {
        if (e instanceof ApiError && e.status === 404) { setNoData(true); return null; }
        throw e;
      }),
      tenantApi.list(),
    ]).then(([s, t]) => {
      if (s) setSummary(s);
      setTenants(t);
    }).finally(() => setLoading(false));
  }, [year, month]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-48 text-gray-400 text-sm">
        불러오는 중...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">대시보드</h1>
        <p className="text-sm text-gray-500 mt-1">{year}년 {month}월 수납 현황</p>
      </div>

      {summary ? (
        <SummaryCards summary={summary} />
      ) : noData ? (
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl px-5 py-4 text-sm text-yellow-700 flex items-center justify-between">
          <span>이번 달 입금 대조를 아직 실행하지 않았습니다.</span>
          <Link href="/payments" className="font-medium underline">대조 실행하기 →</Link>
        </div>
      ) : null}

      <TenantPreviewTable tenants={tenants} />
    </div>
  );
}
