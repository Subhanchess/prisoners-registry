"use client";

import { useRouter, usePathname } from "next/navigation";
import { useCallback } from "react";

const STATUS_OPTIONS = [
  { value: "all", label: "All Statuses" },
  { value: "imprisoned", label: "Currently Imprisoned" },
  { value: "released", label: "Released" },
  { value: "under_house_arrest", label: "House Arrest" },
  { value: "deceased", label: "Deceased" },
];

const CATEGORY_OPTIONS = [
  { value: "all", label: "All Categories" },
  { value: "journalist", label: "Journalists" },
  { value: "activist", label: "Activists" },
  { value: "lawyer", label: "Lawyers" },
  { value: "politician", label: "Politicians" },
  { value: "blogger", label: "Bloggers" },
  { value: "youth", label: "Youth Activists" },
  { value: "religious", label: "Religious Figures" },
];

export default function PrisonersFilters({
  statusFilter,
  categoryFilter,
  query,
  totalResults,
}: {
  statusFilter: string;
  categoryFilter: string;
  query: string;
  totalResults: number;
}) {
  const router = useRouter();
  const pathname = usePathname();

  const updateParam = useCallback(
    (key: string, value: string) => {
      const params = new URLSearchParams();
      if (key !== "status" && statusFilter !== "all") params.set("status", statusFilter);
      if (key !== "category" && categoryFilter !== "all") params.set("category", categoryFilter);
      if (key !== "q" && query) params.set("q", query);
      if (value && value !== "all") params.set(key, value);
      router.push(`${pathname}?${params.toString()}`);
    },
    [router, pathname, statusFilter, categoryFilter, query]
  );

  return (
    <div className="mb-8 space-y-4">
      {/* Search */}
      <div className="relative max-w-md">
        <svg
          className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
        <input
          type="text"
          defaultValue={query}
          placeholder="Search by name, charges, occupation..."
          className="w-full pl-9 pr-4 py-2.5 border border-slate-200 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
          onChange={(e) => {
            clearTimeout((window as any).__searchTimer);
            (window as any).__searchTimer = setTimeout(() => {
              updateParam("q", e.target.value);
            }, 400);
          }}
        />
      </div>

      {/* Filters row */}
      <div className="flex flex-wrap gap-3 items-center">
        <select
          value={statusFilter}
          onChange={(e) => updateParam("status", e.target.value)}
          className="border border-slate-200 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-red-500 cursor-pointer"
        >
          {STATUS_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>

        <select
          value={categoryFilter}
          onChange={(e) => updateParam("category", e.target.value)}
          className="border border-slate-200 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-red-500 cursor-pointer"
        >
          {CATEGORY_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>

        <span className="text-sm text-slate-500 ml-auto">
          {totalResults} case{totalResults !== 1 ? "s" : ""} found
        </span>
      </div>
    </div>
  );
}
