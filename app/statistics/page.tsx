import { getStatistics, prisoners } from "@/lib/prisoners-data";
import Link from "next/link";

export const metadata = {
  title: "Statistics | Azerbaijani Political Prisoners Registry",
};

export default function StatisticsPage() {
  const stats = getStatistics();

  const byYear = prisoners.reduce<Record<number, number>>((acc, p) => {
    const year = new Date(p.detentionDate).getFullYear();
    acc[year] = (acc[year] ?? 0) + 1;
    return acc;
  }, {});

  const sortedYears = Object.entries(byYear).sort(([a], [b]) => Number(a) - Number(b));
  const maxCount = Math.max(...Object.values(byYear));

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-slate-900">Statistics</h1>
        <p className="text-slate-500 mt-2">
          Aggregate data from {stats.total} documented cases
        </p>
      </div>

      {/* Status overview */}
      <section className="mb-12">
        <h2 className="text-xl font-semibold text-slate-900 mb-5">By Status</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Currently Imprisoned", value: stats.currentlyImprisoned, color: "bg-red-600 text-white" },
            { label: "Released", value: stats.released, color: "bg-green-100 text-green-900 border border-green-200" },
            { label: "House Arrest", value: stats.underHouseArrest, color: "bg-yellow-100 text-yellow-900 border border-yellow-200" },
            { label: "Total Documented", value: stats.total, color: "bg-slate-900 text-white" },
          ].map((item) => (
            <div key={item.label} className={`rounded-xl p-5 text-center ${item.color}`}>
              <div className="text-4xl font-bold">{item.value}</div>
              <div className="text-sm mt-1 opacity-80">{item.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* By category */}
      <section className="mb-12">
        <h2 className="text-xl font-semibold text-slate-900 mb-5">By Category</h2>
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          {[
            { label: "Journalists", count: stats.journalists, href: "/prisoners?category=journalist" },
            { label: "Activists & Human Rights Defenders", count: stats.activists, href: "/prisoners?category=activist" },
            { label: "Lawyers", count: stats.lawyers, href: "/prisoners?category=lawyer" },
            { label: "Politicians", count: stats.politicians, href: "/prisoners?category=politician" },
            { label: "Bloggers & Online Journalists", count: stats.bloggers, href: "/prisoners?category=blogger" },
            { label: "Youth Activists", count: stats.youth, href: "/prisoners?category=youth" },
          ].map((item, i, arr) => (
            <Link
              key={item.label}
              href={item.href}
              className={`flex items-center justify-between px-5 py-4 hover:bg-slate-50 transition-colors ${
                i < arr.length - 1 ? "border-b border-slate-100" : ""
              }`}
            >
              <span className="text-slate-700 font-medium">{item.label}</span>
              <div className="flex items-center gap-4">
                <div className="w-32 bg-slate-100 rounded-full h-2 overflow-hidden">
                  <div
                    className="bg-red-500 h-2 rounded-full"
                    style={{ width: `${(item.count / stats.total) * 100}%` }}
                  />
                </div>
                <span className="text-slate-900 font-semibold w-6 text-right">{item.count}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Detentions by year */}
      <section className="mb-12">
        <h2 className="text-xl font-semibold text-slate-900 mb-5">
          Detentions by Year
        </h2>
        <div className="bg-white border border-slate-200 rounded-xl p-6">
          <div className="flex items-end gap-3 h-40">
            {sortedYears.map(([year, count]) => (
              <div key={year} className="flex flex-col items-center gap-2 flex-1">
                <span className="text-xs font-semibold text-slate-600">{count}</span>
                <div
                  className="w-full bg-red-500 rounded-t"
                  style={{ height: `${(count / maxCount) * 100}%`, minHeight: "8px" }}
                />
                <span className="text-xs text-slate-400">{year}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Note */}
      <div className="bg-amber-50 border border-amber-200 rounded-xl p-5 text-sm text-amber-800">
        <strong>Note:</strong> This registry documents a selection of well-known cases.
        The actual number of political prisoners in Azerbaijan is believed to be
        significantly higher. Organizations such as{" "}
        <strong>Amnesty International</strong> and <strong>Human Rights Watch</strong>{" "}
        continue to document additional cases.
      </div>
    </div>
  );
}
