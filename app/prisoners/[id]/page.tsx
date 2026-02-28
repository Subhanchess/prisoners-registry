import { getPrisonerById, prisoners } from "@/lib/prisoners-data";
import { notFound } from "next/navigation";
import Link from "next/link";

export async function generateStaticParams() {
  return prisoners.map((p) => ({ id: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const prisoner = getPrisonerById(id);
  if (!prisoner) return { title: "Not Found" };
  return {
    title: `${prisoner.name} | Azerbaijani Political Prisoners Registry`,
    description: prisoner.description.slice(0, 160),
  };
}

const statusConfig: Record<
  string,
  { label: string; color: string; bg: string }
> = {
  imprisoned: {
    label: "Currently Imprisoned",
    color: "text-red-700",
    bg: "bg-red-50 border-red-200",
  },
  released: {
    label: "Released",
    color: "text-green-700",
    bg: "bg-green-50 border-green-200",
  },
  under_house_arrest: {
    label: "Under House Arrest",
    color: "text-yellow-700",
    bg: "bg-yellow-50 border-yellow-200",
  },
  deceased: {
    label: "Deceased",
    color: "text-slate-600",
    bg: "bg-slate-100 border-slate-200",
  },
  acquitted: {
    label: "Acquitted",
    color: "text-blue-700",
    bg: "bg-blue-50 border-blue-200",
  },
};

const categoryLabels: Record<string, string> = {
  journalist: "Journalist",
  activist: "Human Rights Activist / Defender",
  politician: "Politician",
  blogger: "Blogger / Online Journalist",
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

export default async function PrisonerDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const prisoner = getPrisonerById(id);
  if (!prisoner) notFound();

  const status = statusConfig[prisoner.status] ?? statusConfig.imprisoned;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Breadcrumb */}
      <nav className="text-sm text-slate-500 mb-6">
        <Link href="/" className="hover:text-slate-700">Home</Link>
        <span className="mx-2">/</span>
        <Link href="/prisoners" className="hover:text-slate-700">Prisoners</Link>
        <span className="mx-2">/</span>
        <span className="text-slate-900">{prisoner.name}</span>
      </nav>

      {/* Header card */}
      <div className={`border rounded-xl p-6 mb-8 ${status.bg}`}>
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">
              {prisoner.name}
            </h1>
            {prisoner.nameAz && (
              <p className="text-slate-500 text-lg mt-1">{prisoner.nameAz}</p>
            )}
            <p className="text-slate-600 mt-2">
              {categoryLabels[prisoner.category] ?? prisoner.category} ·{" "}
              {prisoner.occupation}
            </p>
          </div>
          <span
            className={`text-sm font-semibold px-4 py-2 rounded-full border whitespace-nowrap ${status.bg} ${status.color} self-start`}
          >
            {status.label}
          </span>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {/* Main content */}
        <div className="md:col-span-2 space-y-8">
          {/* Description */}
          <section>
            <h2 className="text-lg font-semibold text-slate-900 mb-3">
              Case Summary
            </h2>
            <p className="text-slate-600 leading-relaxed">{prisoner.description}</p>
          </section>

          {/* Charges */}
          <section>
            <h2 className="text-lg font-semibold text-slate-900 mb-3">
              Charges
            </h2>
            <ul className="space-y-2">
              {prisoner.charges.map((charge, i) => (
                <li key={i} className="flex items-start gap-2 text-slate-600">
                  <span className="w-1.5 h-1.5 bg-red-400 rounded-full mt-2 flex-shrink-0" />
                  {charge}
                </li>
              ))}
            </ul>
            {prisoner.sentence && (
              <div className="mt-4 p-3 bg-slate-100 rounded-lg text-sm">
                <span className="font-medium text-slate-700">Sentence: </span>
                <span className="text-slate-600">{prisoner.sentence}</span>
              </div>
            )}
          </section>

          {/* Organizations */}
          {prisoner.organizations && prisoner.organizations.length > 0 && (
            <section>
              <h2 className="text-lg font-semibold text-slate-900 mb-3">
                Affiliated Organizations
              </h2>
              <div className="flex flex-wrap gap-2">
                {prisoner.organizations.map((org) => (
                  <span
                    key={org}
                    className="bg-slate-100 text-slate-700 px-3 py-1 rounded-full text-sm"
                  >
                    {org}
                  </span>
                ))}
              </div>
            </section>
          )}

          {/* Awards */}
          {prisoner.awards && prisoner.awards.length > 0 && (
            <section>
              <h2 className="text-lg font-semibold text-slate-900 mb-3">
                Awards & Recognition
              </h2>
              <ul className="space-y-2">
                {prisoner.awards.map((award, i) => (
                  <li key={i} className="flex items-start gap-2 text-slate-600 text-sm">
                    <span className="text-amber-500 mt-0.5">★</span>
                    {award}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Sources */}
          {prisoner.sources && prisoner.sources.length > 0 && (
            <section>
              <h2 className="text-lg font-semibold text-slate-900 mb-3">
                Sources
              </h2>
              <ul className="space-y-2">
                {prisoner.sources.map((src, i) => (
                  <li key={i}>
                    <a
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-red-600 hover:text-red-700 text-sm underline underline-offset-2"
                    >
                      {src.label} ↗
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
            <h3 className="font-semibold text-slate-900 text-sm uppercase tracking-wide">
              Key Facts
            </h3>

            {prisoner.age && (
              <div>
                <div className="text-xs text-slate-400 uppercase tracking-wide">Age</div>
                <div className="text-slate-900 font-medium">{prisoner.age}</div>
              </div>
            )}

            {prisoner.dateOfBirth && (
              <div>
                <div className="text-xs text-slate-400 uppercase tracking-wide">Date of Birth</div>
                <div className="text-slate-900 font-medium">{formatDate(prisoner.dateOfBirth)}</div>
              </div>
            )}

            <div>
              <div className="text-xs text-slate-400 uppercase tracking-wide">Detained</div>
              <div className="text-slate-900 font-medium">{formatDate(prisoner.detentionDate)}</div>
            </div>

            {prisoner.releaseDate && (
              <div>
                <div className="text-xs text-slate-400 uppercase tracking-wide">Released</div>
                <div className="text-slate-900 font-medium">{formatDate(prisoner.releaseDate)}</div>
              </div>
            )}

            {prisoner.prison && (
              <div>
                <div className="text-xs text-slate-400 uppercase tracking-wide">Facility</div>
                <div className="text-slate-900 font-medium">{prisoner.prison}</div>
              </div>
            )}

            <div>
              <div className="text-xs text-slate-400 uppercase tracking-wide">Category</div>
              <div className="text-slate-900 font-medium">
                {categoryLabels[prisoner.category] ?? prisoner.category}
              </div>
            </div>
          </div>

          <Link
            href="/prisoners"
            className="block text-center text-sm text-red-600 hover:text-red-700 border border-red-200 rounded-lg py-2.5 transition-colors"
          >
            ← Back to all cases
          </Link>
        </div>
      </div>
    </div>
  );
}
