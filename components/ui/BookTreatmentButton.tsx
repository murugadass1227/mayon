import { CLINIC, buildWhatsAppQuickBookMessage } from "@/lib/contact";

function ArrowIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M5 12h14M13 6l6 6-6 6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

type BookTreatmentButtonProps = {
  treatment: string;
  className?: string;
};

export default function BookTreatmentButton({ treatment, className = "" }: BookTreatmentButtonProps) {
  return (
    <a
      href={`${CLINIC.whatsappUrl}?text=${buildWhatsAppQuickBookMessage(treatment)}`}
      target="_blank"
      rel="noreferrer"
      className={`btn-luxury btn-luxury-primary focus-luxury inline-flex h-10 w-fit items-center justify-center gap-2 px-5 text-[13px] ${className}`}
    >
      Book this treatment
      <ArrowIcon />
    </a>
  );
}
