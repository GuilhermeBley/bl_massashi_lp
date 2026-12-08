import { cn } from "cn"

type BrandDotsProps = {
  className?: string
  /**
   * Use on dark backgrounds. The colors never change (light green, green, purple):
   * they sit on a small white pill so the purple dot stays visible.
   */
  inverted?: boolean
}

/** The three dots from the Matamura logo: light green, green, purple. */
export function BrandDots({ className, inverted = false }: BrandDotsProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex items-center gap-[0.18em]",
        inverted && "rounded-full bg-white px-[0.32em] py-[0.26em]",
        className,
      )}
    >
      <span className="size-[0.62em] rounded-full bg-logo-dot-light" />
      <span className="size-[0.62em] rounded-full bg-logo-green" />
      <span
        className="size-[0.62em] rounded-full bg-logo-dot-purple"
      />
    </span>
  )
}

type LogoProps = {
  className?: string
  /** Use on dark backgrounds. */
  inverted?: boolean
  /** Show the "AQUI VOCÊ É VIP!" line under the wordmark, as in the full logo. */
  withTagline?: boolean
  /**
   * For small spaces such as the navbar: tighter rows and a larger tagline,
   * so the whole logo stays short and the tagline stays legible at small sizes.
   */
  compact?: boolean
}

/**
 * Wordmark recreated in HTML/CSS from the school's logo artwork:
 * dots, a heavy MATAMURA, a thin ENSINO DE IDIOMAS stretched to the same width
 * and, optionally, the tagline between two rules.
 */
export function Logo({ className, inverted = false, withTagline = false, compact = false }: LogoProps) {
  return (
    <span
      role="img"
      aria-label={withTagline ? "Matamura Ensino de Idiomas. Aqui você é VIP!" : "Matamura Ensino de Idiomas"}
      className={cn("inline-flex flex-col items-stretch leading-none select-none", className)}
    >
      <BrandDots className={cn("self-start text-[0.55em]", compact ? "mb-[0.26em]" : "mb-[0.42em]")} />
      <span
        className={cn(
          "text-[1.45em] leading-[0.7] font-black tracking-[-0.015em]",
          inverted ? "text-white" : "text-logo-purple",
        )}
      >
        MATAMURA
      </span>
      <span
        className={cn(
          compact ? "mt-[0.3em]" : "mt-[0.32em]",
          "text-[0.84em] leading-[0.7] font-light tracking-[0.01em] [text-align-last:justify] whitespace-nowrap",
          inverted ? "text-brand-lime" : "text-logo-green",
        )}
      >
        ENSINO DE IDIOMAS
      </span>
      {withTagline && (
        <span className={cn("flex items-center", compact ? "mt-[0.3em] gap-[0.3em]" : "mt-[0.42em] gap-[0.4em]")}>
          <span className={cn("h-[max(1px,0.035em)] flex-1", inverted ? "bg-brand-lime/70" : "bg-logo-green")} />
          <span
            className={cn(
              "leading-[0.7] font-bold whitespace-nowrap",
              compact
                ? "pl-[0.16em] text-[0.5em] tracking-[0.16em]"
                : "pl-[0.45em] text-[0.31em] tracking-[0.45em]",
              inverted ? "text-white" : "text-logo-purple",
            )}
          >
            AQUI VOCÊ É VIP!
          </span>
          <span className={cn("h-[max(1px,0.035em)] flex-1", inverted ? "bg-brand-lime/70" : "bg-logo-green")} />
        </span>
      )}
    </span>
  )
}
