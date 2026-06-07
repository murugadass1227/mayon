type MayonLogoProps = {
  className?: string;
  iconSize?: number;
  showText?: boolean;
  variant?: "dark" | "light";
};

function LogoMark({ size, variant }: { size: number; variant: "dark" | "light" }) {
  const ring = variant === "light" ? "#FFFFFF55" : "#D9D3C8";
  const fill = variant === "light" ? "#FFFFFF" : "#2D4A3E";
  const petal = variant === "light" ? "#2D4A3E" : "#F5F0E8";

  return (
    <svg width={size} height={size} viewBox="0 0 52 52" aria-hidden className="shrink-0">
      <circle cx="26" cy="26" r="24" fill="none" stroke={ring} strokeWidth="1.2" />
      <circle cx="26" cy="26" r="17.5" fill={fill} />
      <g fill={petal} transform="translate(26 27)">
        <ellipse cx="0" cy="5" rx="4.2" ry="7.5" />
        <ellipse cx="-7" cy="1" rx="4" ry="7" transform="rotate(-28 -7 1)" />
        <ellipse cx="7" cy="1" rx="4" ry="7" transform="rotate(28 7 1)" />
        <ellipse cx="-4.5" cy="-5" rx="3.2" ry="5.5" transform="rotate(-12 -4.5 -5)" />
        <ellipse cx="4.5" cy="-5" rx="3.2" ry="5.5" transform="rotate(12 4.5 -5)" />
      </g>
    </svg>
  );
}

export default function MayonLogo({
  className,
  iconSize = 52,
  showText = true,
  variant = "dark",
}: MayonLogoProps) {
  const titleColor = variant === "light" ? "text-white" : "text-[color:var(--color-charcoal)]";
  const subtitleColor = variant === "light" ? "text-white/75" : "text-[#6B6B6B]";

  return (
    <span className={`inline-flex items-center gap-3 ${className ?? ""}`}>
      <LogoMark size={iconSize} variant={variant} />
      {showText ? (
        <span className="leading-none">
          <span
            className={`block font-logo text-[22px] font-[700] tracking-[0.08em] ${titleColor}`}
          >
            MAYON
          </span>
          <span
            className={`mt-1 block font-body text-[10px] font-[400] tracking-[0.34em] uppercase ${subtitleColor}`}
          >
            Aesthetic Centre
          </span>
        </span>
      ) : null}
    </span>
  );
}

function PhoneIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2Z" />
    </svg>
  );
}

export { PhoneIcon, LogoMark };

function MayonLogoImage({ className }: { className?: string }) {
  return (
    <div
      className={`logo-forest shrink-0 ${className ?? ""}`}
      role="img"
      aria-label="Mayon Aesthetic Centre"
    />
  );
}

export { MayonLogoImage };
