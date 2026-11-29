import { WhatsAppIcon } from "@/components/icons/social"
import { SectionHeading } from "@/components/section-heading"
import { Button } from "@/components/ui/button"
import { site, whatsappLink } from "@/content/site"

export function HowItWorks() {
  return (
    <section aria-labelledby="como-funciona-title" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-24">
      <SectionHeading id="como-funciona-title" eyebrow="Como começar" title="Três passos até a sua primeira aula" />

      <ol className="relative mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
        <span
          aria-hidden="true"
          className="absolute top-8 right-[16%] left-[16%] hidden border-t-2 border-dashed border-brand-purple/20 md:block"
        />
        {site.steps.map((step, index) => (
          <li key={step.title} className="relative flex flex-col items-center gap-4 text-center">
            <span className="relative inline-flex size-16 items-center justify-center rounded-full border-4 border-background bg-brand-purple text-2xl font-black text-white shadow-[0_12px_30px_-12px_var(--brand-purple)]">
              {index + 1}
              {index === site.steps.length - 1 && (
                <span aria-hidden="true" className="absolute -top-1 -right-1 size-5 rounded-full bg-brand-lime ring-4 ring-background" />
              )}
            </span>
            <h3 className="text-xl font-extrabold text-brand-purple-deep">{step.title}</h3>
            <p className="max-w-xs text-muted-foreground">{step.text}</p>
          </li>
        ))}
      </ol>

      <div className="mt-14 flex justify-center">
        <Button asChild size="lg" className="h-13 rounded-full px-8 text-base font-bold">
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon className="size-5" />
            Dar o primeiro passo
          </a>
        </Button>
      </div>
    </section>
  )
}
