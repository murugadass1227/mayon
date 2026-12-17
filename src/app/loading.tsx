export default function Loading() {
  return (
    <div className="min-h-screen bg-[#F8F5EF] pt-[78px]">
      <div className="container-luxury py-16">
        <div className="h-4 w-40 animate-pulse rounded bg-[#DDDCD5]" />
        <div className="mt-4 h-12 w-3/4 max-w-2xl animate-pulse rounded bg-[#DDDCD5]" />
        <div className="mt-4 h-6 w-2/3 max-w-xl animate-pulse rounded bg-[#DDDCD5]/70" />
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="h-64 animate-pulse rounded-2xl bg-[#E1E8DF]/60" />
          <div className="h-64 animate-pulse rounded-2xl bg-[#E1E8DF]/60" />
          <div className="h-64 animate-pulse rounded-2xl bg-[#E1E8DF]/60" />
        </div>
      </div>
    </div>
  );
}
