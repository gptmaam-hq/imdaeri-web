interface Props {
  year: number;
  month: number;
  loading: boolean;
  onYearChange:  (y: number) => void;
  onMonthChange: (m: number) => void;
  onRun: () => void;
}

export default function PeriodSelector({ year, month, loading, onYearChange, onMonthChange, onRun }: Props) {
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 3 }, (_, i) => currentYear - 1 + i);
  const months = Array.from({ length: 12 }, (_, i) => i + 1);

  return (
    <div className="bg-white rounded-xl border border-gray-200 px-5 py-4 flex items-center gap-4">
      <span className="text-sm font-medium text-gray-700">대조 기간</span>

      <select
        value={year}
        onChange={(e) => onYearChange(Number(e.target.value))}
        className="border border-gray-300 rounded-lg px-3 py-1.5 text-sm"
      >
        {years.map((y) => <option key={y} value={y}>{y}년</option>)}
      </select>

      <select
        value={month}
        onChange={(e) => onMonthChange(Number(e.target.value))}
        className="border border-gray-300 rounded-lg px-3 py-1.5 text-sm"
      >
        {months.map((m) => <option key={m} value={m}>{m}월</option>)}
      </select>

      <button
        onClick={onRun}
        disabled={loading}
        className="ml-auto px-5 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 disabled:opacity-50 flex items-center gap-2"
      >
        {loading && <span className="inline-block w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin" />}
        {loading ? "대조 중..." : "대조 실행"}
      </button>
    </div>
  );
}
