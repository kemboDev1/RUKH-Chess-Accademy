import { cn } from "@/lib/utils";

interface RukhLogoProps {
  size?: "sm" | "md" | "lg";
  showText?: boolean;
  subtitle?: string;
  className?: string;
}

export function RukhLogo({
  size = "md",
  showText = true,
  subtitle = "CHESS ACADEMY",
  className,
}: RukhLogoProps) {
  const iconSizes = {
    sm: "h-8 w-8 rounded-lg",
    md: "h-10 w-10 rounded-xl",
    lg: "h-14 w-14 rounded-2xl",
  };

  const titleSizes = {
    sm: "text-base tracking-[0.14em]",
    md: "text-lg tracking-[0.16em]",
    lg: "text-2xl tracking-[0.18em]",
  };

  return (
    <div className={cn("inline-flex items-center gap-3 select-none", className)}>
      <div
        className={cn(
          "relative flex shrink-0 items-center justify-center overflow-hidden border border-gold/45 bg-gradient-to-br from-[#162238] via-[#0d1526] to-[#070b14] shadow-lg shadow-gold/10",
          iconSizes[size]
        )}
      >
        <svg viewBox="0 0 64 64" fill="none" className="h-full w-full p-1">
          <defs>
            <linearGradient id="rukhGoldMark" x1="14" y1="12" x2="50" y2="54" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#fae08c" />
              <stop offset="52%" stopColor="#d4af37" />
              <stop offset="100%" stopColor="#a07619" />
            </linearGradient>
          </defs>
          <path
            d="M18 14h6v6.5h5V14h6v6.5h5V14h6v10.5l-5.2 4.2v14.8l5.2 4.5H18l5.2-4.5V28.7L18 24.5V14z"
            fill="url(#rukhGoldMark)"
          />
          <rect x="29.5" y="29" width="5" height="9.5" rx="2.5" fill="#0b1220" />
          <rect x="14.5" y="49.5" width="35" height="4.8" rx="2.4" fill="url(#rukhGoldMark)" />
        </svg>
      </div>

      {showText && (
        <div className="leading-none">
          <span
            className={cn(
              "block font-heading font-extrabold text-text",
              titleSizes[size]
            )}
          >
            RUKH
          </span>
          {subtitle && (
            <span className="mt-1 block text-[9.5px] font-semibold uppercase tracking-[0.26em] text-gold">
              {subtitle}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
