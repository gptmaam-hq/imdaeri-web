import type { PaymentStatus } from "@/lib/types";

const STYLES: Record<PaymentStatus, string> = {
  "정상입금": "bg-green-100  text-green-800",
  "현금수납": "bg-blue-100   text-blue-800",
  "미확인":   "bg-red-100    text-red-800",
  "확인요청": "bg-yellow-100 text-yellow-800",
};

export default function StatusBadge({ status }: { status: PaymentStatus }) {
  return (
    <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${STYLES[status] ?? "bg-gray-100 text-gray-700"}`}>
      {status}
    </span>
  );
}
