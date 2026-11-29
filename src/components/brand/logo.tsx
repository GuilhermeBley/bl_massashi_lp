import { cn } from "cn"

type BrandDotsProps = {
  className?: string
  /** Use on dark backgrounds: the purple dot turns lime so it stays visible. */
  inverted?: boolean
}

/** The three dots from the Matamura logo: green, green, purple. */
export function BrandDots({ className, inverted = false }: BrandDotsProps) {
  return (
    <span aria-hidden="true" className={cn("inline-flex items-center gap-[0.18em]", className)}>
      <span className="size-[0.62em] rounded-full bg-brand-green" />
      <span className="size-[0.62em] rounded-full bg-brand-green" />
      <span
        className={cn("size-[0.62em] rounded-full", inverted ? "bg-brand-lime" : "bg-brand-purple")}
      />
    </span>
  )
}

type LogoProps = {
  className?: string
  inverted?: boolean
}

/** Wordmark: dots + MATAMURA + ENSINO DE IDIOMAS, recreated in HTML/CSS. */
export function Logo({ className, inverted = false }: LogoProps) {
  return (
    <span className={cn("inline-flex flex-col items-start leading-none select-none", className)}>
      <BrandDots inverted={inverted} className="mb-[0.18em] text-[0.9em]" />
      <span
        className={cn(
          "text-[1.45em] font-black tracking-[-0.01em]",
          inverted ? "text-white" : "text-brand-purple",
        )}
      >
        MATAMURA
      </span>
      <span
        className={cn(
          "mt-[0.12em] text-[0.62em] font-semibold tracking-[0.06em]",
          inverted ? "text-brand-lime" : "text-brand-green-ink",
        )}
      >
        ENSINO DE IDIOMAS
      </span>
    </span>
  )
}
