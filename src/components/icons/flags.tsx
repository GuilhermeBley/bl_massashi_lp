import { useId, type SVGProps } from "react"

export type FlagCode = "uk" | "jp" | "br"

type FlagProps = SVGProps<SVGSVGElement> & { code: FlagCode }

const labels: Record<FlagCode, string> = {
  uk: "Bandeira do Reino Unido",
  jp: "Bandeira do Japão",
  br: "Bandeira do Brasil",
}

/**
 * SVG flags: Windows doesn't render flag emoji (🇬🇧 shows up as "GB"),
 * so the flags are drawn instead. Decorative by default.
 */
export function Flag({ code, ...props }: FlagProps) {
  const svgProps = { role: "img", "aria-label": labels[code], ...props }
  if (code === "jp") return <FlagJapan {...svgProps} />
  if (code === "br") return <FlagBrazil {...svgProps} />
  return <FlagUK {...svgProps} />
}

function FlagUK(props: SVGProps<SVGSVGElement>) {
  const id = useId()
  const clipAll = `${id}-s`
  const clipDiag = `${id}-t`
  return (
    <svg viewBox="0 0 60 30" preserveAspectRatio="xMidYMid slice" {...props}>
      <clipPath id={clipAll}>
        <path d="M0 0v30h60V0z" />
      </clipPath>
      <clipPath id={clipDiag}>
        <path d="M30 15h30v15zv15H0zH0V0zV0h30z" />
      </clipPath>
      <g clipPath={`url(#${clipAll})`}>
        <path d="M0 0v30h60V0z" fill="#012169" />
        <path d="M0 0l60 30m0-30L0 30" stroke="#fff" strokeWidth="6" />
        <path d="M0 0l60 30m0-30L0 30" clipPath={`url(#${clipDiag})`} stroke="#C8102E" strokeWidth="4" />
        <path d="M30 0v30M0 15h60" stroke="#fff" strokeWidth="10" />
        <path d="M30 0v30M0 15h60" stroke="#C8102E" strokeWidth="6" />
      </g>
    </svg>
  )
}

function FlagJapan(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 60 40" preserveAspectRatio="xMidYMid slice" {...props}>
      <rect width="60" height="40" fill="#fff" />
      <circle cx="30" cy="20" r="12" fill="#BC002D" />
    </svg>
  )
}

function FlagBrazil(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 60 42" preserveAspectRatio="xMidYMid slice" {...props}>
      <rect width="60" height="42" fill="#009C3B" />
      <path d="M30 4.5 55 21 30 37.5 5 21z" fill="#FFDF00" />
      <circle cx="30" cy="21" r="9.5" fill="#002776" />
      <path d="M21 19.2c6-1.6 12.4-.9 18 2.2" stroke="#fff" strokeWidth="1.6" fill="none" />
    </svg>
  )
}
