import { Suspense } from "react";
import { getAdminPageWithSections, getAdminTreatmentsCatalogue } from "@/lib/queries/admin";
import { PmuManagerClient } from "@/components/admin/PmuManagerClient";

export default async function AdminPmuPage() {
  const [{ categories, subcategories, treatments }, { sections }] = await Promise.all([
    getAdminTreatmentsCatalogue(),
    getAdminPageWithSections("pmu"),
  ]);

  const pmuCategories = categories.filter((c) => c.page_scope === "pmu");
  const pmuIds = new Set(pmuCategories.map((c) => c.id));

  return (
    <Suspense fallback={<div className="h-96 animate-pulse rounded-2xl bg-white" />}>
      <PmuManagerClient
        categories={pmuCategories}
        subcategories={subcategories.filter((s) => pmuIds.has(s.category_id))}
        treatments={treatments.filter((t) => pmuIds.has(t.category_id))}
        sections={sections}
      />
    </Suspense>
  );
}
