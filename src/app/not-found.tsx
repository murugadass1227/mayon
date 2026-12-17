import Link from "next/link";
import { AppIcon } from "@/components/icons/IconRegistry";

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F8F5EF] px-4 py-16">
      <div className="card-luxury max-w-lg p-8 text-center sm:p-10">
        <p className="label-luxury text-[#4F6358]">Mayon Aesthetic Centre</p>
        <h1 className="mt-3 font-heading text-[36px] font-semibold text-[#262724]">
          Page Not Found
        </h1>
        <p className="mt-3 font-body text-[15px] leading-relaxed text-[#6B7069]">
          The page you are looking for is not available. Explore our treatments or book a
          consultation with our Velachery clinic.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn-luxury btn-luxury-primary focus-luxury px-6">
            <AppIcon name="ArrowLeft" className="h-4 w-4" />
            <span>Back to Home</span>
          </Link>
          <Link href="/services" className="btn-luxury btn-luxury-outline focus-luxury px-6">
            <span>View Services</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
