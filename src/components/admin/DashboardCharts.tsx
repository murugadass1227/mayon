"use client";

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const STATUS_COLORS: Record<string, string> = {
  new: "#0284c7",
  contacted: "#d97706",
  confirmed: "#234638",
  completed: "#059669",
  cancelled: "#e11d48",
};

export function DashboardCharts({
  dailyTrends,
  statusDistribution,
}: {
  dailyTrends: { date: string; enquiries: number; confirmed: number }[];
  statusDistribution: { status: string; count: number }[];
}) {
  const hasTrends = dailyTrends.length > 0;
  const hasDistribution = statusDistribution.some((item) => item.count > 0);

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Appointment Trends */}
      <div className="rounded-2xl border border-[#DDDCD5] bg-white p-5 shadow-xs lg:col-span-7 sm:p-6">
        <h2 className="font-heading text-[19px] font-semibold text-[#262724]">
          Appointment Enquiry Trends
        </h2>
        <p className="mt-1 font-body text-[12.5px] text-[#6B7069]">
          Daily recorded enquiries and confirmed/completed bookings over recent activity.
        </p>

        {!hasTrends ? (
          <div className="mt-6 flex h-[240px] items-center justify-center rounded-xl border border-dashed border-[#DDDCD5] bg-[#F8F5EF]/60 px-4 text-center font-body text-[13px] text-[#6B7069]">
            No appointment enquiries recorded yet. Trends will populate automatically from real
            bookings.
          </div>
        ) : (
          <div className="mt-5 h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={dailyTrends} margin={{ top: 8, right: 12, left: -16, bottom: 0 }}>
                <defs>
                  <linearGradient id="mayonEnquiryGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#234638" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#234638" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#DDDCD5" />
                <XAxis dataKey="date" tick={{ fontSize: 11, fill: "#6B7069" }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: "#6B7069" }} />
                <Tooltip
                  contentStyle={{
                    borderRadius: "12px",
                    borderColor: "#DDDCD5",
                    fontSize: "12px",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="enquiries"
                  name="Total Enquiries"
                  stroke="#234638"
                  strokeWidth={2}
                  fill="url(#mayonEnquiryGrad)"
                />
                <Area
                  type="monotone"
                  dataKey="confirmed"
                  name="Confirmed / Completed"
                  stroke="#C2A36B"
                  strokeWidth={2}
                  fill="transparent"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>

      {/* Status Distribution */}
      <div className="rounded-2xl border border-[#DDDCD5] bg-white p-5 shadow-xs lg:col-span-5 sm:p-6">
        <h2 className="font-heading text-[19px] font-semibold text-[#262724]">
          Status Distribution
        </h2>
        <p className="mt-1 font-body text-[12.5px] text-[#6B7069]">
          Current breakdown across enquiry lifecycle stages.
        </p>

        {!hasDistribution ? (
          <div className="mt-6 flex h-[240px] items-center justify-center rounded-xl border border-dashed border-[#DDDCD5] bg-[#F8F5EF]/60 px-4 text-center font-body text-[13px] text-[#6B7069]">
            No enquiries yet to display status distribution.
          </div>
        ) : (
          <div className="mt-5 h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={statusDistribution}
                margin={{ top: 8, right: 12, left: -16, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#DDDCD5" />
                <XAxis dataKey="status" tick={{ fontSize: 11, fill: "#6B7069" }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: "#6B7069" }} />
                <Tooltip
                  contentStyle={{
                    borderRadius: "12px",
                    borderColor: "#DDDCD5",
                    fontSize: "12px",
                  }}
                />
                <Bar dataKey="count" name="Enquiries" radius={[6, 6, 0, 0]}>
                  {statusDistribution.map((entry) => (
                    <Cell
                      key={entry.status}
                      fill={STATUS_COLORS[entry.status] ?? "#234638"}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>
    </div>
  );
}
