import { Suspense } from "react";
import { getActiveAdminBrand } from "@/lib/auth/admin-brand";
import { getAdminTreatmentsCatalogue } from "@/lib/queries/admin";
import { TreatmentsManagerClient } from "@/components/admin/TreatmentsManagerClient";

export default async function AdminServicesPage() {
  const activeBrand = await getActiveAdminBrand();
  const scope =
    activeBrand === "elara" ? "elara" : activeBrand === "academy" ? "academy" : "services";

  const { categories, subcategories, treatments } = await getAdminTreatmentsCatalogue(activeBrand);

  const scopedCategories = categories.filter((c) => c.page_scope === scope);
  const catIds = new Set(scopedCategories.map((c) => c.id));
  const scopedSubcategories = subcategories.filter((s) => catIds.has(s.category_id));
  const scopedTreatments = treatments.filter((t) => catIds.has(t.category_id));

  return (
    <Suspense fallback={<div className="h-96 animate-pulse rounded-2xl bg-white" />}>
      <TreatmentsManagerClient
        key={`${activeBrand}-${scope}`}
        brandKey={activeBrand}
        categories={scopedCategories}
        subcategories={scopedSubcategories}
        treatments={scopedTreatments}
        scope={scope}
      />
    </Suspense>
  );
}
