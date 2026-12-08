import type { ReactNode } from "react"
import { ArrowDownIcon, CrownIcon, GlobeIcon, MapPinIcon } from "lucide-react"
import { BrandDots } from "@/components/brand/logo"
import { Flag, type FlagCode } from "@/components/icons/flags"
import { WhatsAppIcon } from "@/components/icons/social"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { site, whatsappLink } from "@/content/site"

export function Hero() {
  const { hero } = site

  return (
    <section id="inicio" aria-labelledby="hero-title" className="relative isolate overflow-x-clip">
      {/* Background decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 mask-[linear-gradient(to_bottom,black_70%,transparent)]"
      >
        <div className="absolute -top-40 -right-32 size-[34rem] rounded-full bg-brand-purple-bright/15 blur-3xl" />
        <div className="absolute top-1/2 -left-40 size-[26rem] rounded-full bg-brand-lime/25 blur-3xl" />
        <div className="dot-grid absolute top-24 right-[8%] h-40 w-56 text-brand-purple/15" />
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 pt-10 pb-12 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:pt-16 lg:pb-14">
        <div className="flex flex-col items-start gap-7">
          <Badge
            variant="secondary"
            className="gap-1.5 rounded-full border-brand-purple/10 px-3.5 py-1.5 text-xs font-semibold whitespace-normal text-brand-purple"
          >
            <GlobeIcon className="size-3.5 shrink-0" />
            {hero.eyebrow}
          </Badge>

          <h1
            id="hero-title"
            className="text-[2.6rem] leading-[1.05] font-black tracking-tight text-balance text-brand-purple-deep sm:text-6xl lg:text-[4.1rem]"
          >
            {hero.titleStart} <span className="brush">{hero.titleHighlight}</span>.
          </h1>

          <p className="max-w-xl text-lg text-pretty text-muted-foreground sm:text-xl">
            Na Matamura Ensino de Idiomas, cada aluno é acompanhado de perto. Do primeiro{" "}
            <span lang="en">“hello”</span> ao primeiro <span lang="ja">“こんにちは”</span>, você aprende
            com um time próximo, animado e cheio de cultura.
          </p>

          <ul aria-label="Como são as aulas" className="grid w-full gap-3 sm:max-w-xl sm:grid-cols-2">
            {site.modalities.map((modality) => {
              const isOnline = modality.id === "online"
              const Icon = isOnline ? GlobeIcon : MapPinIcon
              return (
                <li
                  key={modality.id}
                  className="flex items-center gap-3 rounded-2xl border border-brand-purple/10 bg-white/80 px-4 py-3 shadow-xs"
                >
                  <span
                    aria-hidden="true"
                    className={
                      isOnline
                        ? "inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-lime text-brand-purple-deep"
                        : "inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-purple text-white"
                    }
                  >
                    <Icon className="size-5" />
                  </span>
                  <span className="flex flex-col leading-tight">
                    <span className="font-extrabold text-brand-purple-deep">{modality.title}</span>
                    <span className="text-sm text-muted-foreground">{modality.text}</span>
                  </span>
                </li>
              )
            })}
          </ul>

          <ul aria-label="Para quem são as turmas" className="flex flex-wrap gap-2">
            {hero.audiences.map((audience) => (
              <li
                key={audience}
                className="rounded-full border border-brand-purple/15 bg-white px-4 py-1.5 text-sm font-semibold text-brand-purple-deep shadow-xs"
              >
                {audience}
              </li>
            ))}
          </ul>

          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Button
              asChild
              size="lg"
              className="h-13 rounded-full px-7 text-base font-bold shadow-[0_14px_30px_-12px_var(--brand-purple)]"
            >
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon className="size-5" />
                {hero.primaryCta}
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-13 rounded-full border-brand-purple/25 bg-white/70 px-7 text-base font-bold text-brand-purple hover:bg-brand-lime hover:text-brand-purple-deep"
            >
              <a href="#cursos">
                {hero.secondaryCta}
                <ArrowDownIcon className="size-4" />
              </a>
            </Button>
          </div>
        </div>

        <ChatPreview />
      </div>
    </section>
  )
}

/** A mock "lesson chat": the logo's three dots double as the typing indicator. */
function ChatPreview() {
  return (
    <div className="relative mx-auto w-full max-w-md lg:mr-0">
      <div
        aria-hidden="true"
        className="absolute -top-5 -left-3 z-10 inline-flex -rotate-6 items-center gap-2 rounded-2xl bg-brand-lime px-4 py-2.5 text-sm font-extrabold text-brand-purple-deep shadow-lg sm:-left-8"
      >
        <CrownIcon className="size-4" />
        {site.tagline}
      </div>

      <figure
        aria-label="Exemplo de conversa em uma aula de inglês e japonês"
        className="relative rounded-[2rem] bg-brand-purple p-5 text-white shadow-[0_40px_80px_-30px_var(--brand-purple)] sm:p-7"
      >
        <figcaption className="mb-6 flex items-center justify-between">
          <span className="inline-flex items-center gap-3">
            <span className="inline-flex size-10 items-center justify-center rounded-full bg-white">
              <BrandDots className="text-[0.8rem]" />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="text-sm font-bold">Aula de hoje</span>
              <span className="text-xs text-white/60">Inglês + Japonês</span>
            </span>
          </span>
          <span className="rounded-full bg-white/10 px-3 py-1 text-[0.7rem] font-bold tracking-wider text-brand-lime uppercase">
            Turma VIP
          </span>
        </figcaption>

        <div className="flex flex-col gap-3">
          <Bubble from="teacher" label="Teacher" flag="uk">
            <span lang="en">Hello! How are you today?</span>
          </Bubble>
          <Bubble from="teacher" label="Sensei" flag="jp">
            <span lang="ja" className="text-lg">
              こんにちは！元気ですか？
            </span>
            <span className="mt-0.5 block text-xs text-white/60 italic">Konnichiwa! Genki desu ka?</span>
          </Bubble>
          <Bubble from="student" label="Você">
            <span lang="en">I'm great!</span> <span lang="ja">元気です！</span> 😄
          </Bubble>

          <div
            aria-hidden="true"
            className="mt-1 inline-flex w-fit items-center gap-1.5 rounded-2xl rounded-bl-md bg-white/10 px-4 py-3"
          >
            <span className="size-2 animate-bounce rounded-full bg-logo-dot-light [animation-delay:-0.3s]" />
            <span className="size-2 animate-bounce rounded-full bg-logo-green [animation-delay:-0.15s]" />
            <span className="size-2 animate-bounce rounded-full bg-logo-dot-purple" />
          </div>
        </div>
      </figure>

      <div
        aria-hidden="true"
        className="animate-float absolute -right-3 -bottom-7 flex gap-2 sm:-right-6"
      >
        <span className="inline-flex size-14 rotate-6 items-center justify-center rounded-2xl bg-white font-jp text-2xl font-bold text-brand-purple shadow-xl">
          あ
        </span>
        <span className="inline-flex size-14 -rotate-3 items-center justify-center rounded-2xl bg-white text-2xl font-black text-brand-green-ink shadow-xl">
          Aa
        </span>
      </div>
    </div>
  )
}

type BubbleProps = {
  from: "teacher" | "student"
  label: string
  flag?: FlagCode
  children: ReactNode
}

function Bubble({ from, label, flag, children }: BubbleProps) {
  const isStudent = from === "student"
  return (
    <div className={isStudent ? "flex flex-col items-end" : "flex flex-col items-start"}>
      <span className="mb-1 inline-flex items-center gap-1.5 px-1 text-[0.7rem] font-semibold text-white/60">
        {flag && <Flag code={flag} aria-hidden="true" className="h-2.5 w-3.5 rounded-[2px]" />}
        {label}
      </span>
      <p
        className={
          isStudent
            ? "max-w-[85%] rounded-2xl rounded-br-md bg-brand-lime px-4 py-3 font-semibold text-brand-purple-deep"
            : "max-w-[85%] rounded-2xl rounded-bl-md bg-white/12 px-4 py-3 font-medium"
        }
      >
        {children}
      </p>
    </div>
  )
}
