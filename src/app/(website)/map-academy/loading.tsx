export default function MapAcademyLoading() {
  return (
    <div className="min-h-screen bg-[#FFFFFF] pt-[64px] sm:pt-[78px]">
      <div className="relative flex min-h-[72svh] items-center bg-[#061d39] px-6 py-16 text-white">
        <div className="container-luxury max-w-2xl space-y-5">
          <div className="h-3 w-36 animate-pulse rounded-full bg-[#f1cf8d]/40" />
          <div className="h-14 w-3/4 animate-pulse rounded-xl bg-white/15" />
          <div className="h-5 w-full animate-pulse rounded-lg bg-white/10" />
          <div className="flex gap-3 pt-4">
            <div className="h-12 w-48 animate-pulse rounded-full bg-[#f1cf8d]/50" />
            <div className="h-12 w-36 animate-pulse rounded-full border border-white/25 bg-white/5" />
          </div>
        </div>
      </div>
    </div>
  );
}
