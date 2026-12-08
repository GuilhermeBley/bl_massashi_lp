import { GlobeIcon, MapPinIcon } from "lucide-react"
import { BrandDots } from "@/components/brand/logo"
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "@/components/icons/social"
import { Button } from "@/components/ui/button"
import { site, whatsappLink } from "@/content/site"

export function Contact() {
  const { contact, social, whatsapp } = site

  return (
    <section id="contato" aria-labelledby="contato-title" className="px-5 pb-14 sm:px-8 lg:pb-20">
      <div className="relative isolate mx-auto grid max-w-6xl items-center gap-10 overflow-hidden rounded-[2.5rem] bg-brand-purple px-6 py-12 text-white sm:px-12 sm:py-16 lg:grid-cols-[1.25fr_0.75fr] lg:gap-14">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -right-24 -bottom-40 size-[28rem] rounded-full bg-brand-lime/20 blur-3xl" />
          <div className="dot-grid absolute top-8 left-8 h-24 w-40 text-white/10" />
        </div>

        <div className="flex flex-col items-start gap-6">
          <BrandDots inverted className="text-2xl" />
          <h2 id="contato-title" className="text-4xl font-black tracking-tight text-balance sm:text-5xl">
            {contact.title}
          </h2>
          <p className="max-w-lg text-lg text-white/80">{contact.description}</p>

          <Button
            asChild
            size="lg"
            className="h-14 rounded-full bg-brand-lime px-8 text-base font-extrabold text-brand-purple-deep hover:bg-white"
          >
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon className="size-5" />
              {whatsapp.display}
            </a>
          </Button>

          <ul className="mt-2 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-white/85">
            <li>
              <a
                href={social.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-brand-lime"
              >
                <InstagramIcon className="size-5" />
                {social.instagram.handle}
              </a>
            </li>
            <li>
              <a
                href={social.facebook.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-brand-lime"
              >
                <FacebookIcon className="size-5" />
                Matamura Idiomas
              </a>
            </li>
            <li>
              <a
                href={site.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-start gap-2 hover:text-brand-lime"
              >
                <MapPinIcon className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
                {site.address}
              </a>
            </li>
            <li className="inline-flex items-start gap-2">
              <GlobeIcon className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
              Aulas online para todo o Brasil e o mundo
            </li>
          </ul>
        </div>

        <figure className="mx-auto w-full max-w-[17rem] rotate-2 rounded-[1.75rem] bg-white p-2.5 shadow-2xl lg:max-w-xs">
          <img
            src={contact.photo}
            alt={contact.photoAlt}
            loading="lazy"
            decoding="async"
            className="aspect-[3/4] w-full rounded-[1.35rem] object-cover object-[50%_40%]"
          />
          <figcaption className="px-2 pt-2.5 pb-1 text-center text-xs font-bold text-brand-purple">
            Te esperamos aqui! 👋
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
