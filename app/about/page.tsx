import Link from "next/link";

export const metadata = {
  title: "About | Azerbaijani Political Prisoners Registry",
};

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-slate-900 mb-2">About This Registry</h1>
      <p className="text-slate-500 mb-10">
        Mission, methodology, and how you can help
      </p>

      <div className="prose prose-slate max-w-none space-y-10">
        <section>
          <h2 className="text-xl font-semibold text-slate-900 mb-4">Our Mission</h2>
          <p className="text-slate-600 leading-relaxed">
            The Azerbaijani Political Prisoners Registry is an independent documentation
            platform dedicated to recording and publicizing the cases of individuals
            imprisoned in Azerbaijan for the peaceful exercise of their fundamental human
            rights — including freedom of expression, freedom of assembly, and freedom
            of the press.
          </p>
          <p className="text-slate-600 leading-relaxed mt-3">
            By maintaining a public, accessible record, we aim to ensure that those
            imprisoned are not forgotten, to support advocacy efforts for their release,
            and to provide verified information for journalists, researchers, diplomats,
            and the public.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-900 mb-4">Background</h2>
          <p className="text-slate-600 leading-relaxed">
            Azerbaijan has been repeatedly cited by leading international human rights
            organizations as one of the most repressive countries in Europe and Central
            Asia with respect to freedom of the press and civil liberties. The government
            of President Ilham Aliyev has systematically targeted journalists,
            bloggers, lawyers, political opposition members, and civil society activists.
          </p>
          <p className="text-slate-600 leading-relaxed mt-3">
            Common methods of repression include fabricated criminal charges — most
            frequently drug possession, tax evasion, hooliganism, and currency
            smuggling — which provide a veneer of legality while effectively silencing
            dissent. International human rights bodies have repeatedly found these
            prosecutions to be politically motivated.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-900 mb-4">Methodology</h2>
          <p className="text-slate-600 leading-relaxed">
            Cases included in this registry meet the following criteria:
          </p>
          <ul className="mt-3 space-y-2">
            {[
              "The individual has been arrested, imprisoned, or subjected to serious legal persecution in Azerbaijan.",
              "The arrest or persecution is credibly linked to the individual's exercise of fundamental rights (journalism, activism, political opposition, legal work, etc.).",
              "The case has been documented by at least one reputable international organization (Amnesty International, Human Rights Watch, CPJ, RSF, Freedom Now, etc.).",
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3 text-slate-600">
                <span className="w-5 h-5 bg-red-100 text-red-700 rounded-full text-xs flex items-center justify-center flex-shrink-0 mt-0.5 font-semibold">
                  {i + 1}
                </span>
                {item}
              </li>
            ))}
          </ul>
          <p className="text-slate-600 leading-relaxed mt-4">
            All information is sourced from publicly available reports, court records,
            and statements from reputable human rights organizations. We strive for
            accuracy and update cases as new information becomes available.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-900 mb-4">
            Key Partner Organizations
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              {
                name: "Amnesty International",
                desc: "Campaigns for the release of prisoners of conscience worldwide.",
              },
              {
                name: "Human Rights Watch",
                desc: "Investigates and reports on human rights abuses globally.",
              },
              {
                name: "Committee to Protect Journalists (CPJ)",
                desc: "Defends press freedom and supports journalists under threat.",
              },
              {
                name: "Reporters Without Borders (RSF)",
                desc: "Advocates for freedom of information and press freedom.",
              },
              {
                name: "Freedom Now",
                desc: "Provides legal advocacy for political prisoners worldwide.",
              },
              {
                name: "OCCRP",
                desc: "Investigative journalism exposing corruption and crime.",
              },
            ].map((org) => (
              <div
                key={org.name}
                className="border border-slate-200 rounded-lg p-4 bg-white"
              >
                <div className="font-semibold text-slate-900 text-sm">{org.name}</div>
                <div className="text-slate-500 text-xs mt-1">{org.desc}</div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-900 mb-4">How to Help</h2>
          <div className="space-y-4">
            {[
              {
                title: "Raise Awareness",
                desc: "Share individual cases on social media and in your networks. Public attention creates pressure for releases.",
              },
              {
                title: "Contact Representatives",
                desc: "Write to your government representatives urging them to raise political prisoner cases in bilateral meetings with Azerbaijan.",
              },
              {
                title: "Support Human Rights Organizations",
                desc: "Donate to or volunteer with organizations that provide legal assistance and advocacy for political prisoners.",
              },
              {
                title: "Submit Information",
                desc: "If you have verified information about additional cases not yet in this registry, please reach out so we can review and document them.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="flex gap-4 p-4 bg-white border border-slate-200 rounded-lg"
              >
                <div className="w-2 bg-red-500 rounded-full flex-shrink-0" />
                <div>
                  <div className="font-semibold text-slate-900">{item.title}</div>
                  <div className="text-slate-600 text-sm mt-1">{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="border-t border-slate-200 pt-8 text-sm text-slate-500">
          <p>
            This registry is maintained for human rights documentation and advocacy
            purposes. All case information is sourced from publicly available,
            verifiable sources. We do not accept funding that could compromise our
            independence.
          </p>
          <Link
            href="/prisoners"
            className="inline-block mt-4 text-red-600 hover:text-red-700 font-medium"
          >
            ← View all documented cases
          </Link>
        </div>
      </div>
    </div>
  );
}
