export default function StatCard({
  value,
  label,
  highlight,
}: {
  value: number;
  label: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={`rounded-lg p-5 text-center ${
        highlight
          ? "bg-red-600 text-white"
          : "bg-white border border-slate-200"
      }`}
    >
      <div
        className={`text-4xl font-bold mb-1 ${
          highlight ? "text-white" : "text-slate-900"
        }`}
      >
        {value}
      </div>
      <div
        className={`text-sm ${highlight ? "text-red-100" : "text-slate-500"}`}
      >
        {label}
      </div>
    </div>
  );
}
