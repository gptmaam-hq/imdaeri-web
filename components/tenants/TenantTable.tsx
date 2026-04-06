import type { Tenant } from "@/lib/types";

interface Props {
  tenants: Tenant[];
  onEdit:   (t: Tenant) => void;
  onDelete: (t: Tenant) => void;
}

export default function TenantTable({ tenants, onEdit, onDelete }: Props) {
  if (tenants.length === 0) {
    return (
      <div className="bg-white rounded-xl border border-gray-200 py-12 text-center text-sm text-gray-400">
        등록된 세입자가 없습니다. 세입자를 추가해주세요.
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
      <table className="w-full text-sm">
        <thead className="bg-gray-50 border-b border-gray-200">
          <tr className="text-xs text-gray-500 font-medium">
            <th className="px-5 py-3 text-left">호수</th>
            <th className="px-5 py-3 text-left">이름</th>
            <th className="px-5 py-3 text-right">월세액</th>
            <th className="px-5 py-3 text-right">입금예정일</th>
            <th className="px-5 py-3 text-right">관리</th>
          </tr>
        </thead>
        <tbody>
          {tenants.map((t) => (
            <tr key={t.unit} className="border-b border-gray-50 hover:bg-gray-50">
              <td className="px-5 py-3 font-semibold text-gray-700">{t.unit}</td>
              <td className="px-5 py-3 text-gray-700">{t.name}</td>
              <td className="px-5 py-3 text-right text-gray-700">{t.rent_amount.toLocaleString("ko-KR")}원</td>
              <td className="px-5 py-3 text-right text-gray-500">매월 {t.due_day}일</td>
              <td className="px-5 py-3 text-right">
                <button
                  onClick={() => onEdit(t)}
                  className="text-indigo-600 hover:text-indigo-800 mr-3 text-xs"
                >수정</button>
                <button
                  onClick={() => onDelete(t)}
                  className="text-red-500 hover:text-red-700 text-xs"
                >삭제</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
