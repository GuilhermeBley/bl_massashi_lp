import type { ReactNode } from "react"
import { cn } from "cn"
import { BrandDots } from "@/components/brand/logo"

type SectionHeadingProps = {
  id?: string
  eyebrow?: string
  title: ReactNode
  description?: ReactNode
  align?: "left" | "center"
  inverted?: boolean
  className?: string
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  align = "center",
  inverted = false,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex max-w-2xl flex-col gap-4",
        align === "center" ? "mx-auto items-center text-center" : "items-start text-left",
        className,
      )}
    >
      {eyebrow && (
        <p
          className={cn(
            "inline-flex items-center gap-2 text-xs font-bold tracking-[0.18em] uppercase",
            inverted ? "text-brand-lime" : "text-brand-purple-bright",
          )}
        >
          <BrandDots inverted={inverted} className="text-[0.9rem]" />
          {eyebrow}
        </p>
      )}
      <h2
        id={id}
        className={cn(
          "text-3xl font-extrabold tracking-tight text-balance sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]",
          inverted ? "text-white" : "text-brand-purple-deep",
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "text-base text-pretty sm:text-lg",
            inverted ? "text-white/80" : "text-muted-foreground",
          )}
        >
          {description}
        </p>
      )}
    </div>
  )
}
