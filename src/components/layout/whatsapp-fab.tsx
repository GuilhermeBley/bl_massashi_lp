import { WhatsAppIcon } from "@/components/icons/social"
import { whatsappLink } from "@/content/site"

/** Floating WhatsApp shortcut, the main conversion channel for the school. */
export function WhatsAppFab() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Conversar com a Matamura Idiomas no WhatsApp"
      className="group fixed right-5 bottom-5 z-30 inline-flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_12px_30px_-8px_rgb(37_211_102/0.7)] transition-transform hover:scale-105 focus-visible:ring-4 focus-visible:ring-[#25D366]/40 focus-visible:outline-none sm:right-7 sm:bottom-7"
    >
      <WhatsAppIcon className="size-7" />
    </a>
  )
}
