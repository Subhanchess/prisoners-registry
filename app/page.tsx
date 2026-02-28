import Link from "next/link";
import { prisoners, getStatistics } from "@/lib/prisoners-data";
import PrisonerCard from "@/components/PrisonerCard";
import StatCard from "@/components/StatCard";

export default function Home() {
  const stats = getStatistics();
  const recentImprisoned = prisoners
    .filter((p) => p.status === "imprisoned")
    .slice(0, 3);

  return (
    <div>
      {/* Hero */}
      <section className="bg-slate-900 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-red-600/20 border border-red-500/30 text-red-300 text-xs font-medium px-3 py-1 rounded-full mb-6">
            <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
            {stats.currentlyImprisoned} individuals currently imprisoned
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold mb-5 leading-tight">
            Azerbaijani Political
            <br />
            <span className="text-red-400">Prisoners Registry</span>
          </h1>
          <p className="text-slate-300 text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
            A comprehensive, independently maintained documentation platform
            tracking individuals imprisoned in Azerbaijan for the peaceful
            exercise of their fundamental rights.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/prisoners"
              className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
            >
              View All Cases
            </Link>
            <Link
              href="/prisoners?status=imprisoned"
              className="border border-slate-600 hover:border-slate-400 text-slate-300 hover:text-white px-6 py-3 rounded-lg font-medium transition-colors"
            >
              Currently Imprisoned
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 px-4 bg-slate-800">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <StatCard
              value={stats.currentlyImprisoned}
              label="Currently Imprisoned"
              highlight
            />
            <StatCard value={stats.total} label="Total Cases Documented" />
            <StatCard value={stats.journalists} label="Journalists" />
            <StatCard value={stats.activists} label="Activists & Defenders" />
          </div>
        </div>
      </section>

      {/* Current prisoners highlight */}
      <section className="py-14 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">
                Currently Imprisoned
              </h2>
              <p className="text-slate-500 text-sm mt-1">
                Individuals behind bars today
              </p>
            </div>
            <Link
              href="/prisoners?status=imprisoned"
              className="text-sm text-red-600 hover:text-red-700 font-medium"
            >
              View all →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {recentImprisoned.map((prisoner) => (
              <PrisonerCard key={prisoner.id} prisoner={prisoner} />
            ))}
          </div>
        </div>
      </section>

      {/* Context section */}
      <section className="py-14 px-4 bg-white border-y border-slate-200">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">
            The Situation in Azerbaijan
          </h2>
          <div className="grid md:grid-cols-2 gap-8 text-slate-600 text-sm leading-relaxed">
            <div className="space-y-4">
              <p>
                Azerbaijan has one of the worst records for press freedom and
                civil liberties in the post-Soviet space. The government has
                systematically targeted journalists, human rights defenders,
                opposition politicians, and online activists.
              </p>
              <p>
                Common tactics include fabricated criminal charges — typically
                drug possession, tax evasion, or hooliganism — that are used
                to silence dissent while avoiding the appearance of political
                persecution.
              </p>
            </div>
            <div className="space-y-4">
              <p>
                International organizations including Amnesty International,
                Human Rights Watch, the Committee to Protect Journalists (CPJ),
                and Reporters Without Borders (RSF) have repeatedly documented
                these abuses and called for the release of political prisoners.
              </p>
              <p>
                This registry aims to ensure that the individuals imprisoned
                are not forgotten, and to provide a verified, up-to-date
                resource for advocates, journalists, and researchers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Category breakdown */}
      <section className="py-14 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold text-slate-900 mb-8 text-center">
            Browse by Category
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {[
              { key: "journalist", label: "Journalists", count: stats.journalists, icon: "📰" },
              { key: "activist", label: "Activists", count: stats.activists, icon: "✊" },
              { key: "lawyer", label: "Lawyers", count: stats.lawyers, icon: "⚖️" },
              { key: "politician", label: "Politicians", count: stats.politicians, icon: "🏛️" },
              { key: "blogger", label: "Bloggers", count: stats.bloggers, icon: "💻" },
              { key: "youth", label: "Youth Activists", count: stats.youth, icon: "🎓" },
            ].map((cat) => (
              <Link
                key={cat.key}
                href={`/prisoners?category=${cat.key}`}
                className="bg-white border border-slate-200 rounded-lg p-4 text-center hover:border-red-300 hover:shadow-sm transition-all"
              >
                <div className="text-2xl mb-2">{cat.icon}</div>
                <div className="font-semibold text-slate-900 text-sm">
                  {cat.label}
                </div>
                <div className="text-slate-400 text-xs mt-0.5">
                  {cat.count} cases
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
