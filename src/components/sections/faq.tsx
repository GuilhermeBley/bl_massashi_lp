import { MessageCircleQuestionIcon } from "lucide-react"
import { WhatsAppIcon } from "@/components/icons/social"
import { SectionHeading } from "@/components/section-heading"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import { site, whatsappLink } from "@/content/site"

export function Faq() {
  return (
    <section id="duvidas" aria-labelledby="duvidas-title" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="flex flex-col items-start gap-8">
          <SectionHeading
            id="duvidas-title"
            align="left"
            eyebrow="Dúvidas"
            title="Perguntas frequentes"
            description="Não achou o que procurava? A gente responde rapidinho no WhatsApp."
          />
          <div className="flex w-full items-center gap-4 rounded-3xl bg-secondary p-5">
            <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-2xl bg-brand-purple text-brand-lime">
              <MessageCircleQuestionIcon className="size-6" aria-hidden="true" />
            </span>
            <div className="flex flex-1 flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm font-semibold text-brand-purple-deep">Ainda com dúvida?</p>
              <Button asChild size="sm" className="h-9 rounded-full px-4 font-bold">
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon className="size-4" />
                  Perguntar
                </a>
              </Button>
            </div>
          </div>
        </div>

        <Accordion type="single" collapsible defaultValue="item-0" className="rounded-3xl border bg-card px-6 shadow-xs sm:px-8">
          {site.faq.map((item, index) => (
            <AccordionItem key={item.q} value={`item-${index}`}>
              <AccordionTrigger className="py-5 text-base font-bold text-brand-purple-deep hover:text-brand-purple hover:no-underline">
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="pb-5 text-base leading-relaxed text-muted-foreground">
                {item.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
