import { cn } from "cn"
import { InstagramIcon } from "@/components/icons/social"
import { SectionHeading } from "@/components/section-heading"
import { Button } from "@/components/ui/button"
import { site } from "@/content/site"

export function SchoolLife() {
  const { schoolLife, social } = site

  return (
    <section id="vida-na-escola" aria-labelledby="vida-title" className="bg-secondary/60 py-14 lg:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading
            id="vida-title"
            align="left"
            eyebrow="Vida na escola"
            title={schoolLife.title}
            description={schoolLife.description}
          />
          <Button
            asChild
            variant="outline"
            size="lg"
            className="h-12 shrink-0 rounded-full border-brand-purple/25 bg-white px-6 font-bold text-brand-purple hover:bg-brand-purple hover:text-primary-foreground"
          >
            <a href={social.instagram.url} target="_blank" rel="noopener noreferrer">
              <InstagramIcon className="size-5" />
              Seguir {social.instagram.handle}
            </a>
          </Button>
        </div>

        <ul className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
          {schoolLife.photos.map((photo) => {
            const tall = "tall" in photo && photo.tall
            return (
              <li
                key={photo.caption}
                className={cn(
                  "group relative aspect-square overflow-hidden rounded-3xl bg-muted",
                  tall && "col-span-2 aspect-[4/5] sm:aspect-[16/11] lg:col-span-1 lg:row-span-2 lg:aspect-auto",
                )}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
                {/* On phones the small tiles are too busy for an overlaid caption; the alt text still describes them */}
                <div
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-brand-purple-deep/90 to-transparent",
                    !tall && "max-sm:hidden",
                  )}
                />
                <p
                  aria-hidden="true"
                  className={cn(
                    "absolute right-4 bottom-4 left-4 text-sm font-bold text-white drop-shadow sm:text-base",
                    !tall && "max-sm:hidden",
                  )}
                >
                  {photo.caption}
                </p>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
