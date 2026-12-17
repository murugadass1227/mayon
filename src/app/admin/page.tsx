import Link from "next/link";
import { format } from "date-fns";
import { getActiveAdminBrand } from "@/lib/auth/admin-brand";
import { getAdminDashboardAnalytics } from "@/lib/queries/admin";
import { BRAND_WORKSPACES } from "@/config/brands";
import { AppIcon } from "@/components/icons/IconRegistry";
import { AdminStatusBadge } from "@/components/badges/ClinicBadge";
import { DashboardCharts } from "@/components/admin/DashboardCharts";

export default async function AdminDashboardPage() {
  const activeBrand = await getActiveAdminBrand();
  const brandMeta = BRAND_WORKSPACES[activeBrand];
  const analytics = await getAdminDashboardAnalytics(activeBrand);

  const isAcademy = activeBrand === "academy";
  const isElara = activeBrand === "elara";

  const metrics = [
    {
      label: isAcademy ? "Total Programmes" : "Total Treatments",
      value: analytics.totalTreatments,
      icon: isAcademy ? "GraduationCap" : isElara ? "Gem" : "Stethoscope",
      href: "/admin/services",
    },
    {
      label: isAcademy ? "Published Programmes" : "Published Treatments",
      value: analytics.publishedTreatments,
      icon: "CheckCircle2",
      href: "/admin/services",
    },
    {
      label: isAcademy ? "Total Admissions" : "Total Enquiries",
      value: analytics.totalEnquiries,
      icon: "CalendarDays",
      href: "/admin/appointments",
    },
    {
      label: "New Enquiries",
      value: analytics.newEnquiries,
      icon: "Sparkles",
      href: "/admin/appointments?status=new",
    },
    {
      label: "Confirmed",
      value: analytics.confirmedEnquiries,
      icon: "ShieldCheck",
      href: "/admin/appointments?status=confirmed",
    },
    {
      label: "Completed",
      value: analytics.completedEnquiries,
      icon: "Award",
      href: "/admin/appointments?status=completed",
    },
  ];

  const quickActions =
    activeBrand === "elara"
      ? [
          { label: "Manage Mayon Elara Page", href: "/admin/content/mayon-elara", icon: "Globe" },
          { label: "Update Elara Procedures", href: "/admin/services", icon: "Gem" },
          { label: "Studio Booking Enquiries", href: "/admin/appointments", icon: "CalendarDays" },
          { label: "Studio Testimonials", href: "/admin/testimonials", icon: "HeartPulse" },
          { label: "Elara Media Library", href: "/admin/media", icon: "Image" },
          { label: "Elara SEO & Settings", href: "/admin/settings", icon: "Settings" },
        ]
      : activeBrand === "academy"
        ? [
            { label: "Manage MAP Academy Page", href: "/admin/content/map-academy", icon: "Globe" },
            { label: "Fellowships & Workshops", href: "/admin/services", icon: "GraduationCap" },
            { label: "Admissions & Brochures", href: "/admin/appointments", icon: "CalendarDays" },
            { label: "Upload Course Brochure PDF", href: "/admin/settings", icon: "FileText" },
            { label: "Academy Media Library", href: "/admin/media", icon: "Image" },
            { label: "Academy SEO", href: "/admin/seo", icon: "Search" },
          ]
        : [
            { label: "Manage Home Page", href: "/admin/content/home", icon: "Globe" },
            { label: "Update Services", href: "/admin/services", icon: "Stethoscope" },
            { label: "Manage PMU", href: "/admin/pmu", icon: "Award" },
            { label: "Inside Mayon Videos", href: "/admin/videos", icon: "Video" },
            { label: "Media Library", href: "/admin/media", icon: "Image" },
            { label: "SEO & Settings", href: "/admin/seo", icon: "Search" },
          ];

  return (
    <div className="space-y-6">
      {/* Workspace Banner */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#DDDCD5] bg-white p-4 shadow-xs sm:px-6">
        <div>
          <p className="font-body text-[11px] font-semibold uppercase tracking-[0.16em] text-[#6B7069]">
            Active Workspace
          </p>
          <p className="font-heading text-[20px] font-semibold text-[#262724]">
            {brandMeta.label} — <span className="text-[15px] font-normal text-[#6B7069]">{brandMeta.subtitle}</span>
          </p>
        </div>
        <Link
          href={brandMeta.routePath}
          target="_blank"
          className="focus-luxury inline-flex items-center gap-2 rounded-full border border-[#DDDCD5] bg-[#F8F5EF] px-4 py-2 font-body text-[12px] font-semibold text-[#262724] hover:border-[#C2A36B]"
        >
          <span>Open Live {brandMeta.label}</span>
          <AppIcon name="ExternalLink" className="h-3.5 w-3.5" />
        </Link>
      </div>

      {/* Real Metrics Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {metrics.map((metric) => (
          <Link
            key={metric.label}
            href={metric.href}
            className="focus-luxury rounded-2xl border border-[#DDDCD5] bg-white p-5 shadow-xs transition-all hover:border-[#C2A36B] hover:shadow-md"
          >
            <div className="flex items-center justify-between">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E1E8DF]/75 text-[#234638]">
                <AppIcon name={metric.icon} className="h-5 w-5" />
              </span>
              <AppIcon name="ArrowRight" className="h-4 w-4 text-[#6B7069]" />
            </div>
            <p className="mt-4 font-heading text-[30px] font-bold leading-none text-[#262724]">
              {metric.value}
            </p>
            <p className="mt-1.5 font-body text-[12px] font-medium text-[#6B7069]">
              {metric.label}
            </p>
          </Link>
        ))}
      </div>

      {/* Charts */}
      <DashboardCharts
        dailyTrends={analytics.dailyTrends}
        statusDistribution={analytics.statusDistribution}
      />

      {/* Quick Actions */}
      <div className="rounded-2xl border border-[#DDDCD5] bg-white p-5 shadow-xs sm:p-6">
        <h2 className="font-heading text-[19px] font-semibold text-[#262724]">
          Quick Content Management ({brandMeta.label})
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6">
          {quickActions.map((action) => (
            <Link
              key={action.href + action.label}
              href={action.href}
              className="focus-luxury flex items-center gap-2.5 rounded-xl border border-[#DDDCD5] bg-[#F8F5EF]/70 px-4 py-3 font-body text-[13px] font-medium text-[#262724] transition-colors hover:border-[#234638] hover:bg-[#E1E8DF]/50"
            >
              <AppIcon name={action.icon} className="h-4 w-4 text-[#234638]" />
              <span className="truncate">{action.label}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* Recent Enquiries + Recent Content Updates */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-[#DDDCD5] bg-white p-5 shadow-xs sm:p-6">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-heading text-[19px] font-semibold text-[#262724]">
              Recent {isAcademy ? "Admissions" : "Enquiries"}
            </h2>
            <Link
              href="/admin/appointments"
              className="font-body text-[12px] font-semibold text-[#234638] hover:underline"
            >
              View all
            </Link>
          </div>

          {analytics.recentEnquiries.length === 0 ? (
            <p className="mt-6 rounded-xl border border-dashed border-[#DDDCD5] bg-[#F8F5EF]/50 p-6 text-center font-body text-[13px] text-[#6B7069]">
              No enquiries recorded for {brandMeta.label} yet.
            </p>
          ) : (
            <ul className="mt-4 divide-y divide-[#DDDCD5]/70">
              {analytics.recentEnquiries.map((item) => (
                <li key={item.id} className="flex items-center justify-between gap-3 py-3">
                  <div className="min-w-0">
                    <p className="truncate font-body text-[14px] font-semibold text-[#262724]">
                      {item.full_name}{" "}
                      <span className="font-normal text-[#6B7069]">· {item.reference_code}</span>
                    </p>
                    <p className="truncate font-body text-[12.5px] text-[#6B7069]">
                      {item.treatment_category} · Preferred: {item.preferred_date}
                    </p>
                  </div>
                  <AdminStatusBadge status={item.status} />
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="rounded-2xl border border-[#DDDCD5] bg-white p-5 shadow-xs sm:p-6">
          <h2 className="font-heading text-[19px] font-semibold text-[#262724]">
            Recent Content & Audit Activity
          </h2>

          {analytics.recentAuditLogs.length === 0 ? (
            <p className="mt-6 rounded-xl border border-dashed border-[#DDDCD5] bg-[#F8F5EF]/50 p-6 text-center font-body text-[13px] text-[#6B7069]">
              No recent administrative updates recorded for {brandMeta.label} yet.
            </p>
          ) : (
            <ul className="mt-4 divide-y divide-[#DDDCD5]/70">
              {analytics.recentAuditLogs.map((log) => (
                <li key={log.id} className="py-3">
                  <p className="font-body text-[13.5px] font-medium text-[#262724]">
                    {log.summary}
                  </p>
                  <p className="mt-0.5 font-body text-[11.5px] text-[#6B7069]">
                    {log.actor_email || "System"} ·{" "}
                    {format(new Date(log.created_at), "dd MMM yyyy, HH:mm")}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
