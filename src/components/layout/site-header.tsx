import { useEffect, useState } from "react"
import { cn } from "cn"
import { MenuIcon } from "lucide-react"
import { Logo } from "@/components/brand/logo"
import { WhatsAppIcon } from "@/components/icons/social"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { site, whatsappLink } from "@/content/site"

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full transition-[background-color,box-shadow,border-color] duration-300",
        scrolled
          ? "border-b border-border/70 bg-background/85 shadow-[0_8px_30px_-12px_rgb(60_10_90/0.18)] backdrop-blur-md"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
        <a href="#inicio" aria-label={`${site.name}: voltar ao início`} className="rounded-md">
          <Logo withTagline compact className="text-base" />
        </a>

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {site.nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="rounded-full px-3.5 py-2 text-sm font-semibold text-brand-purple-deep/80 transition-colors hover:bg-secondary hover:text-brand-purple"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Button
            asChild
            className="hidden h-10 rounded-full px-5 font-bold shadow-[0_8px_20px_-8px_var(--brand-purple)] sm:inline-flex"
          >
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon className="size-4" />
              Fale com a gente
            </a>
          </Button>

          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="rounded-full lg:hidden" aria-label="Abrir menu">
                <MenuIcon className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[85%] max-w-sm gap-0 p-0">
              <SheetHeader className="border-b px-6 py-5">
                <SheetTitle asChild>
                  <span>
                    <Logo withTagline compact className="text-base" />
                  </span>
                </SheetTitle>
                <SheetDescription className="sr-only">Navegação do site</SheetDescription>
              </SheetHeader>
              <nav aria-label="Menu" className="flex flex-col gap-1 p-4">
                {site.nav.map((item) => (
                  <SheetClose asChild key={item.href}>
                    <a
                      href={item.href}
                      className="rounded-xl px-4 py-3 text-base font-semibold text-brand-purple-deep hover:bg-secondary"
                    >
                      {item.label}
                    </a>
                  </SheetClose>
                ))}
              </nav>
              <div className="mt-auto p-6">
                <Button asChild size="lg" className="h-12 w-full rounded-full font-bold">
                  <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                    <WhatsAppIcon className="size-5" />
                    {site.whatsapp.display}
                  </a>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
