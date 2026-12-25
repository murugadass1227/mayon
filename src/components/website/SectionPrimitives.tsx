import type { ReactNode } from "react";
import { AppIcon } from "@/components/icons/IconRegistry";
import { buildWhatsAppQuickBookMessage, DEFAULT_WHATSAPP_URL } from "@/lib/utils/whatsapp";
import { cn } from "@/lib/utils/cn";

export function SectionEyebrow({
  children,
  centered = false,
  tone = "sage",
  className,
}: {
  children: ReactNode;
  centered?: boolean;
  tone?: "default" | "light" | "sage";
  className?: string;
}) {
  const textTone =
    tone === "light"
      ? "text-[#C2A36B]"
      : tone === "default"
        ? "text-[#234638]"
        : "text-[#4F6358]";

  const lineClass =
    tone === "light"
      ? "bg-[#C2A36B]/55"
      : "bg-[#C2A36B]/65";

  return (
    <div
      className={cn(
        "flex items-center gap-2 sm:gap-3",
        centered && "justify-center",
        className
      )}
    >
      <span className={cn("block h-px w-5 shrink-0 sm:w-8", lineClass)} aria-hidden />
      <p className={cn("label-luxury", textTone)}>{children}</p>
      {centered ? <span className={cn("block h-px w-5 shrink-0 sm:w-8", lineClass)} aria-hidden /> : null}
    </div>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  centered = false,
  tone = "sage",
  className,
  titleClassName,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  centered?: boolean;
  tone?: "default" | "light" | "sage";
  className?: string;
  titleClassName?: string;
}) {
  return (
    <header
      className={cn(
        centered ? "mx-auto max-w-3xl text-center" : "max-w-3xl",
        className
      )}
    >
      <SectionEyebrow centered={centered} tone={tone}>
        {eyebrow}
      </SectionEyebrow>
      <h2 className={cn("heading-section mt-2 sm:mt-3.5", titleClassName)}>{title}</h2>
      {description ? (
        <p className="mt-2 font-body text-[12.5px] leading-[1.6] text-[#6B7069] sm:mt-4 sm:text-[15.5px] sm:leading-[1.78]">
          {description}
        </p>
      ) : null}
    </header>
  );
}

export function SectionDivider({ className }: { className?: string }) {
  return <div className={cn("section-flow-divider", className)} aria-hidden />;
}

export function BookTreatmentButton({
  treatment,
  whatsappUrl = DEFAULT_WHATSAPP_URL,
  clinicName,
  customMessage,
  className,
}: {
  treatment: string;
  whatsappUrl?: string;
  clinicName?: string;
  customMessage?: string;
  className?: string;
}) {
  const baseUrl = whatsappUrl || DEFAULT_WHATSAPP_URL;
  const msg = buildWhatsAppQuickBookMessage(treatment, clinicName, customMessage);

  return (
    <a
      href={`${baseUrl}?text=${msg}`}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "btn-luxury btn-luxury-primary focus-luxury group/btn inline-flex w-fit px-4 py-2 text-[10.5px] sm:px-5 sm:py-2.5 sm:text-[12px]",
        className
      )}
    >
      <span>Book this treatment</span>
      <AppIcon
        name="ArrowRight"
        className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:translate-x-0.5"
      />
    </a>
  );
}

export function CarouselNav({
  onPrev,
  onNext,
  prevLabel = "Previous",
  nextLabel = "Next",
  variant = "light",
}: {
  onPrev: () => void;
  onNext: () => void;
  prevLabel?: string;
  nextLabel?: string;
  variant?: "light" | "dark";
}) {
  const btnClass =
    variant === "dark"
      ? "border-white/25 bg-white/10 text-[#F8F5EF] hover:border-[#C2A36B] hover:bg-white/20"
      : "border-[#DDDCD5] bg-white text-[#234638] shadow-xs hover:border-[#C2A36B] hover:bg-[#F8F5EF]";

  return (
    <div className="hidden items-center gap-2.5 sm:flex">
      <button
        type="button"
        onClick={onPrev}
        aria-label={prevLabel}
        className={cn(
          "focus-luxury inline-flex h-11 w-11 items-center justify-center rounded-full border transition-all duration-300",
          btnClass
        )}
      >
        <AppIcon name="ChevronLeft" className="h-4 w-4" />
      </button>
      <button
        type="button"
        onClick={onNext}
        aria-label={nextLabel}
        className={cn(
          "focus-luxury inline-flex h-11 w-11 items-center justify-center rounded-full border transition-all duration-300",
          btnClass
        )}
      >
        <AppIcon name="ChevronRight" className="h-4 w-4" />
      </button>
    </div>
  );
}

export function CarouselDots({
  count,
  activeIndex,
  onSelect,
  variant = "light",
  label = "Carousel pagination",
}: {
  count: number;
  activeIndex: number;
  onSelect: (index: number) => void;
  variant?: "light" | "dark";
  label?: string;
}) {
  if (count <= 1) return null;

  return (
    <div
      role="tablist"
      aria-label={label}
      className="mt-3.5 flex items-center justify-center gap-1.5 sm:hidden"
    >
      {Array.from({ length: count }).map((_, idx) => {
        const active = idx === activeIndex;
        return (
          <button
            key={idx}
            type="button"
            role="tab"
            aria-selected={active}
            aria-label={`Slide ${idx + 1} of ${count}`}
            onClick={() => onSelect(idx)}
            className="flex h-7 min-w-[20px] items-center justify-center px-0.5"
          >
            <span
              className={cn(
                "block h-1.5 rounded-full transition-all duration-300",
                active
                  ? variant === "dark"
                    ? "w-5 bg-[#C2A36B]"
                    : "w-5 bg-[#234638]"
                  : variant === "dark"
                    ? "w-1.5 bg-white/30"
                    : "w-1.5 bg-[#234638]/25"
              )}
            />
          </button>
        );
      })}
    </div>
  );
}
