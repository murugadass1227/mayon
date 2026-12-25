"use client";

import { useMemo, useState, useTransition } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import * as Dialog from "@radix-ui/react-dialog";
import type { ColumnDef } from "@tanstack/react-table";
import { format } from "date-fns";
import { toast } from "sonner";
import {
  purgeExpiredAppointmentsAction,
  updateAppointmentStatusAction,
} from "@/actions/appointments";
import { AppIcon, SiWhatsapp } from "@/components/icons/IconRegistry";
import { AdminStatusBadge } from "@/components/badges/ClinicBadge";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { DataTable } from "@/components/admin/DataTable";
import type {
  AdminRole,
  AppointmentEnquiryRow,
  AppointmentStatus,
  AppointmentStatusHistoryRow,
  BrandKey,
} from "@/types/database";

const STATUS_OPTIONS: AppointmentStatus[] = [
  "new",
  "contacted",
  "confirmed",
  "completed",
  "cancelled",
];

function formatWhatsAppReplyHref(enquiry: AppointmentEnquiryRow) {
  const digits = enquiry.phone.replace(/\D/g, "");
  const cleanPhone = digits.length === 10 ? `91${digits}` : digits;
  const senderLabel =
    enquiry.brand_key === "academy"
      ? "MAP Academy Admissions"
      : enquiry.brand_key === "elara"
        ? "MayonElara"
        : "Mayon Aesthetic Centre";
  const text = encodeURIComponent(
    `Hello ${enquiry.full_name}, thank you for contacting ${senderLabel} regarding ${enquiry.treatment_category} (Ref: ${enquiry.reference_code}). We are happy to assist you further.`
  );
  return `https://wa.me/${cleanPhone}?text=${text}`;
}

export function AppointmentsManagerClient({
  brandKey = "mayon",
  enquiries,
  historyByEnquiry,
  userRole,
}: {
  brandKey?: BrandKey;
  enquiries: AppointmentEnquiryRow[];
  historyByEnquiry: Record<string, AppointmentStatusHistoryRow[]>;
  userRole: AdminRole;
}) {
  void brandKey;
  const router = useRouter();
  const searchParams = useSearchParams();
  const [statusFilter, setStatusFilter] = useState(searchParams.get("status") || "all");
  const [treatmentFilter, setTreatmentFilter] = useState("all");
  const [dateFilter, setDateFilter] = useState("");
  const [selected, setSelected] = useState<AppointmentEnquiryRow | null>(null);
  const [nextStatus, setNextStatus] = useState<AppointmentStatus>("new");
  const [adminNotes, setAdminNotes] = useState("");
  const [historyNote, setHistoryNote] = useState("");
  const [confirmPurgeOpen, setConfirmPurgeOpen] = useState(false);
  const [confirmStatusOpen, setConfirmStatusOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  const treatmentOptions = useMemo(
    () => Array.from(new Set(enquiries.map((e) => e.treatment_category))).sort(),
    [enquiries]
  );

  const filtered = useMemo(() => {
    return enquiries.filter((row) => {
      if (statusFilter !== "all" && row.status !== statusFilter) return false;
      if (treatmentFilter !== "all" && row.treatment_category !== treatmentFilter) return false;
      if (dateFilter && row.preferred_date !== dateFilter) return false;
      return true;
    });
  }, [enquiries, statusFilter, treatmentFilter, dateFilter]);

  const openDetails = (row: AppointmentEnquiryRow) => {
    setSelected(row);
    setNextStatus(row.status);
    setAdminNotes(row.admin_notes ?? "");
    setHistoryNote("");
  };

  const handleSaveStatus = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selected) return;
    setConfirmStatusOpen(true);
  };

  const executeSaveStatus = () => {
    if (!selected) return;
    startTransition(async () => {
      const res = await updateAppointmentStatusAction({
        enquiryId: selected.id,
        status: nextStatus,
        adminNotes,
        historyNote,
      });
      if (res.error) {
        toast.error(res.error);
        return;
      }
      toast.success(`Enquiry ${selected.reference_code} updated to ${nextStatus}.`);
      setConfirmStatusOpen(false);
      setSelected(null);
      router.refresh();
    });
  };

  const columns: ColumnDef<AppointmentEnquiryRow, unknown>[] = [
    {
      accessorKey: "reference_code",
      header: "Reference",
      cell: ({ row }) => (
        <span className="font-mono text-[12px] font-semibold text-[#234638]">
          {row.original.reference_code}
        </span>
      ),
    },
    {
      accessorKey: "full_name",
      header: "Patient / Client",
      cell: ({ row }) => (
        <div>
          <p className="font-semibold text-[#262724]">{row.original.full_name}</p>
          <p className="text-[12px] text-[#6B7069]">{row.original.phone}</p>
        </div>
      ),
    },
    {
      accessorKey: "treatment_category",
      header: "Treatment",
    },
    {
      accessorKey: "preferred_date",
      header: "Preferred Slot",
      cell: ({ row }) => (
        <div>
          <p>{row.original.preferred_date}</p>
          {row.original.preferred_time ? (
            <p className="text-[12px] text-[#6B7069]">{row.original.preferred_time}</p>
          ) : null}
        </div>
      ),
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }) => <AdminStatusBadge status={row.original.status} />,
    },
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }) => {
        const r = row.original;
        return (
          <div className="flex items-center gap-1.5">
            <a
              href={`tel:${r.phone}`}
              aria-label={`Call ${r.full_name}`}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#DDDCD5] text-[#234638] hover:bg-[#F8F5EF]"
            >
              <AppIcon name="Phone" className="h-3.5 w-3.5" />
            </a>
            <a
              href={formatWhatsAppReplyHref(r)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`WhatsApp ${r.full_name}`}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-emerald-200 text-emerald-800 hover:bg-emerald-50"
            >
              <SiWhatsapp className="h-3.5 w-3.5" aria-hidden />
            </a>
            <button
              type="button"
              onClick={() => openDetails(r)}
              className="rounded-lg border border-[#DDDCD5] px-3 py-1 text-[12px] font-medium text-[#234638] hover:bg-[#F8F5EF]"
            >
              Manage
            </button>
          </div>
        );
      },
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#DDDCD5] bg-white p-5">
        <div>
          <h2 className="font-heading text-[22px] font-semibold text-[#262724]">
            Appointment Enquiries
          </h2>
          <p className="mt-1 font-body text-[13px] text-[#6B7069]">
            Enquiries remain pending until clinic staff contact the client and confirm an
            available appointment slot.
          </p>
        </div>

        {userRole === "super_admin" ? (
          <button
            type="button"
            onClick={() => setConfirmPurgeOpen(true)}
            className="btn-luxury btn-luxury-outline px-4 text-[11px]"
          >
            Run Retention Cleanup
          </button>
        ) : null}
      </div>

      <DataTable
        columns={columns}
        data={filtered}
        searchPlaceholder="Search by name, phone, or reference code…"
        emptyTitle="No enquiries match your filters"
        emptyDescription="When clients submit the consultation form, enquiries appear here automatically."
        filterSlot={
          <>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              aria-label="Filter by status"
              className="input-luxury min-w-0 w-full text-[13px] sm:w-auto sm:max-w-[200px]"
            >
              <option value="all">All Statuses</option>
              {STATUS_OPTIONS.map((st) => (
                <option key={st} value={st}>
                  {st.charAt(0).toUpperCase() + st.slice(1)}
                </option>
              ))}
            </select>

            <select
              value={treatmentFilter}
              onChange={(e) => setTreatmentFilter(e.target.value)}
              aria-label="Filter by treatment"
              className="input-luxury min-w-0 w-full truncate text-[13px] sm:w-auto sm:max-w-[220px]"
            >
              <option value="all">All Treatments</option>
              {treatmentOptions.map((tr) => (
                <option key={tr} value={tr}>
                  {tr}
                </option>
              ))}
            </select>

            <input
              type="date"
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              aria-label="Filter by preferred date"
              className="input-luxury min-w-0 w-full max-w-full text-[13px] sm:w-auto"
            />

            {dateFilter ? (
              <button
                type="button"
                onClick={() => setDateFilter("")}
                className="text-[12px] font-medium text-[#234638] underline"
              >
                Clear date
              </button>
            ) : null}
          </>
        }
        renderMobileCard={(r) => (
          <div className="rounded-2xl border border-[#DDDCD5] bg-white p-4 space-y-2.5">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="font-mono text-[11px] font-semibold text-[#4F6358]">
                  {r.reference_code}
                </p>
                <p className="font-heading text-[17px] font-semibold">{r.full_name}</p>
                <p className="text-[12.5px] text-[#6B7069]">
                  {r.treatment_category} · {r.preferred_date}
                </p>
              </div>
              <AdminStatusBadge status={r.status} />
            </div>
            <div className="flex flex-wrap gap-2 pt-1">
              <a href={`tel:${r.phone}`} className="btn-luxury btn-luxury-outline px-4 text-[11px]">
                Call
              </a>
              <a
                href={formatWhatsAppReplyHref(r)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-luxury btn-luxury-outline px-4 text-[11px]"
              >
                WhatsApp
              </a>
              <button
                type="button"
                onClick={() => openDetails(r)}
                className="btn-luxury btn-luxury-primary px-4 text-[11px]"
              >
                Manage
              </button>
            </div>
          </div>
        )}
      />

      {/* Enquiry Details & Status Update Dialog */}
      <Dialog.Root open={Boolean(selected)} onOpenChange={(o) => !o && setSelected(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-[70] bg-[#18382D]/45 backdrop-blur-xs" />
          <Dialog.Content className="fixed left-1/2 top-1/2 z-[71] max-h-[90dvh] w-[min(94vw,640px)] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-2xl border border-[#DDDCD5] bg-white p-4 shadow-2xl sm:p-6">
            {selected ? (
              <>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-mono text-[12px] font-semibold text-[#4F6358]">
                      {selected.reference_code}
                    </p>
                    <Dialog.Title className="mt-1 font-heading text-[22px] font-semibold text-[#262724]">
                      {selected.full_name}
                    </Dialog.Title>
                  </div>
                  <AdminStatusBadge status={selected.status} />
                </div>

                <div className="mt-4 grid grid-cols-1 gap-3 rounded-xl border border-[#DDDCD5] bg-[#F8F5EF]/60 p-4 text-[13.5px] sm:grid-cols-2">
                  <div>
                    <p className="text-[11px] font-semibold uppercase text-[#6B7069]">Phone</p>
                    <a href={`tel:${selected.phone}`} className="font-medium text-[#234638]">
                      {selected.phone}
                    </a>
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase text-[#6B7069]">Email</p>
                    <p>{selected.email || "Not provided"}</p>
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase text-[#6B7069]">Treatment</p>
                    <p className="font-medium">{selected.treatment_category}</p>
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase text-[#6B7069]">
                      Preferred Slot (Unconfirmed)
                    </p>
                    <p>
                      {selected.preferred_date}{" "}
                      {selected.preferred_time ? `at ${selected.preferred_time}` : ""}
                    </p>
                  </div>
                  <div className="sm:col-span-2">
                    <p className="text-[11px] font-semibold uppercase text-[#6B7069]">
                      Client Notes
                    </p>
                    <p className="mt-0.5 text-[#262724]">{selected.notes || "No notes provided"}</p>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-2.5">
                  <a
                    href={`tel:${selected.phone}`}
                    className="btn-luxury btn-luxury-outline px-4 text-[11px]"
                  >
                    <AppIcon name="Phone" className="h-3.5 w-3.5" />
                    <span>Click to Call</span>
                  </a>
                  <a
                    href={formatWhatsAppReplyHref(selected)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-luxury btn-luxury-primary px-4 text-[11px]"
                  >
                    <SiWhatsapp className="h-3.5 w-3.5" aria-hidden />
                    <span>Message on WhatsApp</span>
                  </a>
                </div>

                <form onSubmit={handleSaveStatus} className="mt-5 space-y-4 border-t border-[#DDDCD5] pt-4">
                  <div>
                    <label className="mb-1 block text-[11px] font-semibold uppercase text-[#6B7069]">
                      Appointment Status
                    </label>
                    <select
                      value={nextStatus}
                      onChange={(e) => setNextStatus(e.target.value as AppointmentStatus)}
                      className="input-luxury"
                    >
                      {STATUS_OPTIONS.map((st) => (
                        <option key={st} value={st}>
                          {st.charAt(0).toUpperCase() + st.slice(1)}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="mb-1 block text-[11px] font-semibold uppercase text-[#6B7069]">
                      Status History Note (optional)
                    </label>
                    <input
                      value={historyNote}
                      onChange={(e) => setHistoryNote(e.target.value)}
                      placeholder="e.g., Confirmed 4:30 PM slot with patient on call"
                      className="input-luxury"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-[11px] font-semibold uppercase text-[#6B7069]">
                      Internal Clinic Notes (private)
                    </label>
                    <textarea
                      rows={2}
                      value={adminNotes}
                      onChange={(e) => setAdminNotes(e.target.value)}
                      className="input-luxury"
                    />
                  </div>

                  <div className="flex justify-end gap-2">
                    <Dialog.Close asChild>
                      <button type="button" className="btn-luxury btn-luxury-outline px-5 text-[12px]">
                        Close
                      </button>
                    </Dialog.Close>
                    <button
                      type="submit"
                      disabled={isPending}
                      className="btn-luxury btn-luxury-primary px-6 text-[12px]"
                    >
                      {isPending ? "Updating…" : "Update Status"}
                    </button>
                  </div>
                </form>

                {/* Status History Timeline */}
                <div className="mt-6 border-t border-[#DDDCD5] pt-4">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#6B7069]">
                    Status History
                  </p>
                  <ul className="mt-2.5 space-y-2">
                    {(historyByEnquiry[selected.id] ?? []).map((h) => (
                      <li
                        key={h.id}
                        className="rounded-xl border border-[#DDDCD5]/80 bg-[#F8F5EF]/50 px-3.5 py-2.5 text-[12.5px]"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-semibold capitalize text-[#234638]">
                            {h.previous_status ? `${h.previous_status} → ${h.new_status}` : h.new_status}
                          </span>
                          <span className="text-[11px] text-[#6B7069]">
                            {format(new Date(h.created_at), "dd MMM yyyy, HH:mm")}
                          </span>
                        </div>
                        {h.note ? <p className="mt-1 text-[#6B7069]">{h.note}</p> : null}
                      </li>
                    ))}
                  </ul>
                </div>
              </>
            ) : null}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>

      <ConfirmDialog
        open={confirmStatusOpen}
        onOpenChange={setConfirmStatusOpen}
        title="Update Enquiry Status?"
        description={`Save status as "${nextStatus}" and update clinic notes for ${selected?.reference_code ?? "this enquiry"}?`}
        confirmLabel="Update Status"
        destructive={false}
        loading={isPending}
        onConfirm={executeSaveStatus}
      />

      <ConfirmDialog
        open={confirmPurgeOpen}
        onOpenChange={setConfirmPurgeOpen}
        title="Run Data Retention Cleanup"
        description="Permanently remove completed or cancelled appointment enquiries older than your configured retention period?"
        confirmLabel="Clean Up Expired"
        loading={isPending}
        onConfirm={() => {
          startTransition(async () => {
            const res = await purgeExpiredAppointmentsAction();
            if (res.error) toast.error(res.error);
            else {
              toast.success(`Removed ${res.count} expired record(s).`);
              setConfirmPurgeOpen(false);
              router.refresh();
            }
          });
        }}
      />
    </div>
  );
}
