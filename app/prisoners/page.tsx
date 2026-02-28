import { prisoners } from "@/lib/prisoners-data";
import PrisonerCard from "@/components/PrisonerCard";
import PrisonersFilters from "./PrisonersFilters";
import { PrisonerStatus, PrisonerCategory } from "@/types/prisoner";

export const metadata = {
  title: "All Cases | Azerbaijani Political Prisoners Registry",
};

export default async function PrisonersPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; category?: string; q?: string }>;
}) {
  const params = await searchParams;
  const statusFilter = params.status ?? "all";
  const categoryFilter = params.category ?? "all";
  const query = (params.q ?? "").toLowerCase().trim();

  const filtered = prisoners.filter((p) => {
    const matchStatus =
      statusFilter === "all" || p.status === (statusFilter as PrisonerStatus);
    const matchCategory =
      categoryFilter === "all" ||
      p.category === (categoryFilter as PrisonerCategory);
    const matchQuery =
      !query ||
      p.name.toLowerCase().includes(query) ||
      p.description.toLowerCase().includes(query) ||
      p.occupation.toLowerCase().includes(query) ||
      p.charges.some((c) => c.toLowerCase().includes(query));
    return matchStatus && matchCategory && matchQuery;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">All Cases</h1>
        <p className="text-slate-500 mt-2">
          Documenting {prisoners.length} individuals imprisoned or persecuted in Azerbaijan
        </p>
      </div>

      <PrisonersFilters
        statusFilter={statusFilter}
        categoryFilter={categoryFilter}
        query={query}
        totalResults={filtered.length}
      />

      {filtered.length === 0 ? (
        <div className="text-center py-20 text-slate-400">
          <div className="text-4xl mb-3">🔍</div>
          <p className="text-lg font-medium text-slate-600">No cases found</p>
          <p className="text-sm mt-1">Try adjusting your filters or search query</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((prisoner) => (
            <PrisonerCard key={prisoner.id} prisoner={prisoner} />
          ))}
        </div>
      )}
    </div>
  );
}
