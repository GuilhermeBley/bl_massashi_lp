import type { LucideIcon } from "lucide-react"
import { CrownIcon, PartyPopperIcon, SproutIcon, UsersIcon } from "lucide-react"
import { SectionHeading } from "@/components/section-heading"
import { site } from "@/content/site"

const icons: Record<(typeof site.differentials.items)[number]["icon"], LucideIcon> = {
  crown: CrownIcon,
  users: UsersIcon,
  party: PartyPopperIcon,
  sprout: SproutIcon,
}

export function WhyUs() {
  const { differentials } = site

  return (
    <section
      id="diferenciais"
      aria-labelledby="diferenciais-title"
      className="relative isolate overflow-hidden bg-brand-purple-deep py-20 text-white lg:py-28"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-32 left-1/2 size-[40rem] -translate-x-1/2 rounded-full bg-brand-purple-bright/30 blur-3xl" />
        <div className="dot-grid absolute right-6 bottom-8 h-32 w-48 text-white/10" />
        <svg
          className="absolute -bottom-px left-0 h-10 w-full text-background sm:h-16"
          viewBox="0 0 1440 80"
          preserveAspectRatio="none"
        >
          <path d="M0 80V40C240 0 480 0 720 30s480 50 720 10v40Z" fill="currentColor" />
        </svg>
      </div>

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          id="diferenciais-title"
          inverted
          eyebrow="Por que a Matamura"
          title={
            <>
              Aqui você é <span className="brush brush-solid mx-1.5 text-brand-purple-deep">VIP</span>.
            </>
          }
          description={differentials.subtitle}
        />

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {differentials.items.map((item) => {
            const Icon = icons[item.icon]
            return (
              <li
                key={item.title}
                className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/[0.06] p-6 backdrop-blur-sm transition-colors hover:bg-white/[0.1]"
              >
                <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-brand-lime text-brand-purple-deep">
                  <Icon className="size-6" aria-hidden="true" />
                </span>
                <h3 className="text-lg font-extrabold">{item.title}</h3>
                <p className="text-sm leading-relaxed text-white/75">{item.text}</p>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
