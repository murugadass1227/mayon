import { Suspense } from "react";
import { requireAdminPage } from "@/lib/auth/admin";
import { getActiveAdminBrand } from "@/lib/auth/admin-brand";
import { getAdminAppointments } from "@/lib/queries/admin";
import { AppointmentsManagerClient } from "@/components/admin/AppointmentsManagerClient";

export default async function AdminAppointmentsPage() {
  const [admin, activeBrand] = await Promise.all([requireAdminPage(), getActiveAdminBrand()]);
  const data = await getAdminAppointments(activeBrand);

  return (
    <Suspense fallback={<div className="h-96 animate-pulse rounded-2xl bg-white" />}>
      <AppointmentsManagerClient
        key={activeBrand}
        brandKey={activeBrand}
        enquiries={data.enquiries}
        historyByEnquiry={data.historyByEnquiry}
        userRole={admin.profile.role}
      />
    </Suspense>
  );
}
