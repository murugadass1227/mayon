"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { TreatmentsManagerClient } from "@/components/admin/TreatmentsManagerClient";
import { SectionEditorClient } from "@/components/admin/SectionEditorClient";
import type {
  PageSectionItemRow,
  PageSectionRow,
  TreatmentCategoryRow,
  TreatmentRow,
  TreatmentSubcategoryRow,
} from "@/types/database";
import { cn } from "@/lib/utils/cn";

type FullSection = PageSectionRow & { items: PageSectionItemRow[] };

export function PmuManagerClient({
  categories,
  subcategories,
  treatments,
  sections,
}: {
  categories: TreatmentCategoryRow[];
  subcategories: TreatmentSubcategoryRow[];
  treatments: TreatmentRow[];
  sections: FullSection[];
}) {
  const searchParams = useSearchParams();
  const initialTab = searchParams.get("tab") || "cosmetic";
  const [tab, setTab] = useState(initialTab);

  const cosmeticCats = categories.filter((c) => c.slug === "pmu-cosmetic");
  const paramedicalCats = categories.filter((c) => c.slug === "pmu-paramedical");

  const cosmeticIds = new Set(cosmeticCats.map((c) => c.id));
  const paramedicalIds = new Set(paramedicalCats.map((c) => c.id));

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2 rounded-2xl border border-[#DDDCD5] bg-white p-4">
        {[
          { id: "cosmetic", label: "Cosmetic PMU" },
          { id: "paramedical", label: "Paramedical PMU" },
          { id: "aftercare", label: "Aftercare & Page Sections" },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={cn(
              "rounded-full border px-4 py-1.5 font-body text-[12px] font-semibold uppercase tracking-[0.12em]",
              tab === item.id
                ? "border-[#234638] bg-[#234638] text-white"
                : "border-[#DDDCD5] bg-[#F8F5EF] text-[#6B7069] hover:text-[#234638]"
            )}
          >
            {item.label}
          </button>
        ))}
      </div>

      {tab === "cosmetic" ? (
        <TreatmentsManagerClient
          categories={cosmeticCats}
          subcategories={subcategories.filter((s) => cosmeticIds.has(s.category_id))}
          treatments={treatments.filter((t) => cosmeticIds.has(t.category_id))}
          scope="pmu"
        />
      ) : null}

      {tab === "paramedical" ? (
        <TreatmentsManagerClient
          categories={paramedicalCats}
          subcategories={subcategories.filter((s) => paramedicalIds.has(s.category_id))}
          treatments={treatments.filter((t) => paramedicalIds.has(t.category_id))}
          scope="pmu"
        />
      ) : null}

      {tab === "aftercare" ? (
        <SectionEditorClient
          pageSlug="pmu"
          pageTitle="Permanent Makeup (PMU) Sections & Aftercare"
          routePath="/pmu"
          sections={sections}
        />
      ) : null}
    </div>
  );
}
