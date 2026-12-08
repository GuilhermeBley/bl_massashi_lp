import { MapPinIcon } from "lucide-react"
import { Logo } from "@/components/brand/logo"
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "@/components/icons/social"
import { site, whatsappLink } from "@/content/site"

export function SiteFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-brand-purple-deep text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="flex flex-col gap-4">
          <Logo inverted withTagline className="self-start text-2xl" />
          <p className="max-w-xs text-sm text-white/70">
            Inglês e japonês para todas as idades: presencial em {site.city}-{site.state} e online para todo o
            Brasil e o mundo.
          </p>
        </div>

        <nav aria-label="Rodapé">
          <h3 className="mb-4 text-xs font-bold tracking-[0.18em] text-brand-lime uppercase">Navegue</h3>
          <ul className="flex flex-col gap-2.5 text-sm">
            {site.nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="text-white/80 transition-colors hover:text-white">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="mb-4 text-xs font-bold tracking-[0.18em] text-brand-lime uppercase">Contato</h3>
          <ul className="flex flex-col gap-3 text-sm">
            <li>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 text-white/80 hover:text-white"
              >
                <WhatsAppIcon className="size-4" />
                {site.whatsapp.display}
              </a>
            </li>
            <li>
              <a
                href={site.social.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 text-white/80 hover:text-white"
              >
                <InstagramIcon className="size-4" />
                {site.social.instagram.handle}
              </a>
            </li>
            <li>
              <a
                href={site.social.facebook.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 text-white/80 hover:text-white"
              >
                <FacebookIcon className="size-4" />
                {site.social.facebook.handle}
              </a>
            </li>
            <li>
              <a
                href={site.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-start gap-2.5 text-white/80 hover:text-white"
              >
                <MapPinIcon className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                {site.address}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <p className="mx-auto max-w-6xl px-5 py-6 text-xs text-white/55 sm:px-8">
          © {year} {site.legalName}. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  )
}
