import Link from "next/link";
import type { Tenant } from "@/lib/types";

export default function TenantPreviewTable({ tenants }: { tenants: Tenant[] }) {
  const preview = tenants.slice(0, 5);

  return (
    <div className="bg-white rounded-xl border border-gray-200">
      <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
        <h3 className="font-semibold text-gray-800">세입자 현황</h3>
        <Link href="/tenants" className="text-sm text-indigo-600 hover:underline">
          전체 보기 →
        </Link>
      </div>
      <table className="w-full text-sm">
        <thead>
          <tr className="text-xs text-gray-400 border-b border-gray-100">
            <th className="px-5 py-2 text-left font-medium">호수</th>
            <th className="px-5 py-2 text-left font-medium">이름</th>
            <th className="px-5 py-2 text-right font-medium">월세</th>
            <th className="px-5 py-2 text-right font-medium">입금예정일</th>
          </tr>
        </thead>
        <tbody>
          {preview.map((t) => (
            <tr key={t.unit} className="border-b border-gray-50 hover:bg-gray-50">
              <td className="px-5 py-3 font-medium text-gray-700">{t.unit}</td>
              <td className="px-5 py-3 text-gray-600">{t.name}</td>
              <td className="px-5 py-3 text-right text-gray-700">{t.rent_amount.toLocaleString("ko-KR")}원</td>
              <td className="px-5 py-3 text-right text-gray-500">매월 {t.due_day}일</td>
            </tr>
          ))}
        </tbody>
      </table>
      {tenants.length === 0 && (
        <p className="px-5 py-6 text-center text-sm text-gray-400">등록된 세입자가 없습니다.</p>
      )}
    </div>
  );
}
