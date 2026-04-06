import type { MonthlySummary } from "@/lib/types";

interface Props {
  summary: MonthlySummary;
}

const CARDS = [
  { key: "matched" as const, label: "정상입금", color: "bg-green-50 border-green-200 text-green-700", numColor: "text-green-600" },
  { key: "cash"    as const, label: "현금수납", color: "bg-blue-50  border-blue-200  text-blue-700",  numColor: "text-blue-600"  },
  { key: "pending" as const, label: "미확인",   color: "bg-red-50   border-red-200   text-red-700",   numColor: "text-red-600"   },
];

export default function SummaryCards({ summary }: Props) {
  return (
    <div className="grid grid-cols-3 gap-4">
      {CARDS.map(({ key, label, color, numColor }) => (
        <div key={key} className={`rounded-xl border p-5 ${color}`}>
          <p className="text-sm font-medium">{label}</p>
          <p className={`text-3xl font-bold mt-1 ${numColor}`}>{summary[key]}</p>
          <p className="text-xs mt-1 opacity-70">전체 {summary.total}명 중</p>
        </div>
      ))}
    </div>
  );
}
