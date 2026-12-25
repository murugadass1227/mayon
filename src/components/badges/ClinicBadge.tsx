import { cn } from "@/lib/utils/cn";
import { AppIcon } from "@/components/icons/IconRegistry";
import type { AppointmentStatus } from "@/types/database";

type ClinicBadgeVariant = "ivory" | "gold" | "forest" | "sage" | "outline";

export function ClinicBadge({
  children,
  icon,
  variant = "ivory",
  className,
}: {
  children: React.ReactNode;
  icon?: string;
  variant?: ClinicBadgeVariant;
  className?: string;
}) {
  const variantClasses: Record<ClinicBadgeVariant, string> = {
    ivory:
      "border-[#DDDCD5] bg-white/90 text-[#234638] shadow-[0_4px_14px_rgba(24,56,45,0.06)]",
    gold:
      "border-[#C2A36B]/55 bg-[#C2A36B]/14 text-[#18382D]",
    forest:
      "border-[#234638] bg-[#234638] text-[#F8F5EF]",
    sage:
      "border-[#4F6358]/25 bg-[#E1E8DF] text-[#18382D]",
    outline:
      "border-white/35 bg-white/10 text-[#F8F5EF]",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-body text-[9.5px] font-semibold uppercase tracking-[0.09em] sm:gap-1.5 sm:px-3 sm:py-1 sm:text-[11px] sm:tracking-[0.12em]",
        variantClasses[variant],
        className
      )}
    >
      {icon ? <AppIcon name={icon} className="h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5" strokeWidth={2} /> : null}
      <span>{children}</span>
    </span>
  );
}

const ADMIN_STATUS_STYLES: Record<
  string,
  { label: string; icon: string; className: string }
> = {
  published: {
    label: "Published",
    icon: "CheckCircle2",
    className: "border-emerald-700/25 bg-emerald-50 text-emerald-900",
  },
  draft: {
    label: "Draft",
    icon: "FileText",
    className: "border-amber-700/25 bg-amber-50 text-amber-900",
  },
  active: {
    label: "Active",
    icon: "CheckCircle2",
    className: "border-emerald-700/25 bg-emerald-50 text-emerald-900",
  },
  inactive: {
    label: "Inactive",
    icon: "AlertCircle",
    className: "border-stone-400/40 bg-stone-100 text-stone-700",
  },
  new: {
    label: "New",
    icon: "Sparkles",
    className: "border-sky-700/25 bg-sky-50 text-sky-900",
  },
  contacted: {
    label: "Contacted",
    icon: "Phone",
    className: "border-amber-700/25 bg-amber-50 text-amber-900",
  },
  confirmed: {
    label: "Confirmed",
    icon: "CalendarDays",
    className: "border-[#234638]/30 bg-[#E1E8DF] text-[#18382D]",
  },
  completed: {
    label: "Completed",
    icon: "Check",
    className: "border-emerald-700/25 bg-emerald-50 text-emerald-900",
  },
  cancelled: {
    label: "Cancelled",
    icon: "X",
    className: "border-rose-700/25 bg-rose-50 text-rose-900",
  },
};

export function AdminStatusBadge({
  status,
  className,
}: {
  status: AppointmentStatus | "published" | "draft" | "active" | "inactive" | string;
  className?: string;
}) {
  const key = status.toLowerCase();
  const cfg = ADMIN_STATUS_STYLES[key] ?? {
    label: status,
    icon: "CheckCircle2",
    className: "border-[#DDDCD5] bg-stone-50 text-[#262724]",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-body text-[11px] font-semibold tracking-wide",
        cfg.className,
        className
      )}
    >
      <AppIcon name={cfg.icon} className="h-3 w-3 shrink-0" strokeWidth={2} />
      <span>{cfg.label}</span>
    </span>
  );
}
