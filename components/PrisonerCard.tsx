import Link from "next/link";
import { Prisoner } from "@/types/prisoner";

const statusConfig: Record<
  string,
  { label: string; color: string; dot: string }
> = {
  imprisoned: {
    label: "Currently Imprisoned",
    color: "bg-red-100 text-red-800",
    dot: "bg-red-500",
  },
  released: {
    label: "Released",
    color: "bg-green-100 text-green-800",
    dot: "bg-green-500",
  },
  under_house_arrest: {
    label: "House Arrest",
    color: "bg-yellow-100 text-yellow-800",
    dot: "bg-yellow-500",
  },
  deceased: {
    label: "Deceased",
    color: "bg-slate-200 text-slate-700",
    dot: "bg-slate-500",
  },
  acquitted: {
    label: "Acquitted",
    color: "bg-blue-100 text-blue-800",
    dot: "bg-blue-500",
  },
};

const categoryLabels: Record<string, string> = {
  journalist: "Journalist",
  activist: "Activist",
  politician: "Politician",
  blogger: "Blogger",
  lawyer: "Lawyer",
  religious: "Religious Figure",
  youth: "Youth Activist",
  other: "Other",
};

function formatDate(dateStr: string): string {
  const d = new Date(dateStr);
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function PrisonerCard({ prisoner }: { prisoner: Prisoner }) {
  const status = statusConfig[prisoner.status] ?? statusConfig.imprisoned;

  return (
    <Link href={`/prisoners/${prisoner.id}`}>
      <div className="bg-white border border-slate-200 rounded-lg p-5 hover:shadow-md hover:border-slate-300 transition-all cursor-pointer h-full flex flex-col">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div>
            <h3 className="font-semibold text-slate-900 text-lg leading-tight">
              {prisoner.name}
            </h3>
            {prisoner.nameAz && (
              <p className="text-slate-500 text-sm">{prisoner.nameAz}</p>
            )}
          </div>
          <span
            className={`text-xs font-medium px-2.5 py-1 rounded-full whitespace-nowrap flex items-center gap-1.5 ${status.color}`}
          >
            <span className={`w-1.5 h-1.5 rounded-full ${status.dot}`} />
            {status.label}
          </span>
        </div>

        <div className="flex items-center gap-2 text-sm text-slate-600 mb-2">
          <span className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded text-xs font-medium">
            {categoryLabels[prisoner.category] ?? prisoner.category}
          </span>
          <span className="text-slate-400">•</span>
          <span>{prisoner.occupation}</span>
        </div>

        <p className="text-slate-600 text-sm leading-relaxed flex-1 mb-4 line-clamp-3">
          {prisoner.description}
        </p>

        <div className="text-xs text-slate-500 space-y-1 border-t border-slate-100 pt-3">
          <div className="flex gap-1">
            <span className="font-medium text-slate-600">Detained:</span>
            <span>{formatDate(prisoner.detentionDate)}</span>
          </div>
          {prisoner.charges.length > 0 && (
            <div className="flex gap-1">
              <span className="font-medium text-slate-600">Charges:</span>
              <span className="line-clamp-1">{prisoner.charges.join(", ")}</span>
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}
