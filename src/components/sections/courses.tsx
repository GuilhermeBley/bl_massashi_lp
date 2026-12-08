import { cn } from "cn"
import { ArrowRightIcon, CheckIcon } from "lucide-react"
import { Flag } from "@/components/icons/flags"
import { SectionHeading } from "@/components/section-heading"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { type Course, site, whatsappLink } from "@/content/site"

export function Courses() {
  return (
    <section id="cursos" aria-labelledby="cursos-title" className="mx-auto max-w-6xl px-5 pt-8 pb-14 sm:px-8 lg:pt-10 lg:pb-20">
      <SectionHeading
        id="cursos-title"
        eyebrow="Cursos"
        title="Escolha seu próximo idioma"
        description="Dois idiomas, o mesmo cuidado: turmas presenciais e online, pensadas para cada idade e para cada objetivo."
      />

      <div className="mt-14 grid gap-6 md:grid-cols-2 lg:gap-8">
        {site.courses.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>

      <p className="mx-auto mt-10 flex w-fit flex-wrap items-center justify-center gap-x-3 gap-y-1 rounded-full border border-dashed border-brand-purple/25 px-5 py-3 text-center text-sm text-brand-purple-deep">
        <Flag code={site.extraLanguage.flag} aria-hidden="true" className="h-4 w-6 rounded-[3px] shadow-xs" />
        <span className="font-semibold">{site.extraLanguage.text}</span>
        <a
          href={whatsappLink(site.extraLanguage.message)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-bold text-brand-purple-bright underline-offset-4 hover:underline"
        >
          {site.extraLanguage.cta}
          <ArrowRightIcon className="size-3.5" />
        </a>
      </p>
    </section>
  )
}

function CourseCard({ course }: { course: Course }) {
  const isJapanese = course.id === "japones"

  return (
    <Card className="group gap-0 overflow-hidden rounded-[1.75rem] border-brand-purple/10 py-0 shadow-[0_30px_60px_-40px_var(--brand-purple)] transition-transform duration-300 hover:-translate-y-1">
      <div
        className={cn(
          "relative isolate flex min-h-52 flex-col justify-between overflow-hidden p-7 sm:p-8",
          isJapanese ? "bg-brand-purple text-white" : "bg-brand-lime text-brand-purple-deep",
        )}
      >
        <span
          aria-hidden="true"
          className={cn(
            "absolute -right-4 -bottom-10 -z-10 text-[9rem] leading-none font-black opacity-15 transition-transform duration-500 group-hover:-rotate-6",
            isJapanese && "font-jp",
          )}
        >
          {isJapanese ? "あ" : "Aa"}
        </span>

        <div className="flex items-center justify-between gap-4">
          <Flag
            code={course.flag}
            aria-hidden="true"
            className="h-9 w-13 rounded-lg shadow-md ring-2 ring-white/70"
          />
          <span
            lang={course.lang}
            className={cn(
              "rounded-full px-3 py-1 text-sm font-bold",
              isJapanese ? "bg-white/12 text-brand-lime" : "bg-brand-purple-deep/10",
            )}
          >
            {course.native}
          </span>
        </div>

        <div>
          <p lang={course.lang} className={cn("text-lg font-semibold opacity-80", isJapanese && "font-jp")}>
            {course.greeting}
          </p>
          <h3 className="text-4xl font-black tracking-tight sm:text-5xl">{course.name}</h3>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-6 p-7 sm:p-8">
        <p className="text-base text-pretty text-muted-foreground">{course.description}</p>

        <ul className="flex flex-col gap-3">
          {course.highlights.map((item) => (
            <li key={item} className="flex items-start gap-3 text-sm font-medium text-brand-purple-deep">
              <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-brand-green/20 text-brand-green-ink">
                <CheckIcon className="size-3.5" strokeWidth={3} />
              </span>
              {item}
            </li>
          ))}
        </ul>

        <Button
          asChild
          size="lg"
          variant={isJapanese ? "default" : "outline"}
          className={cn(
            "mt-auto h-12 w-full rounded-full text-base font-bold",
            !isJapanese &&
              "border-brand-purple text-brand-purple hover:bg-brand-purple hover:text-primary-foreground",
          )}
        >
          <a href={whatsappLink(course.message)} target="_blank" rel="noopener noreferrer">
            {course.cta}
            <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-0.5" />
          </a>
        </Button>
      </div>
    </Card>
  )
}
