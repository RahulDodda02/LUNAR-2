import { ArrowUpRight } from 'lucide-react'

const needs = ['Selecting an AI tool', 'Preparing our data', 'Monitoring live AI', 'Regulatory verification']

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="px-6 py-24 lg:px-10">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl border border-border bg-card px-8 py-16 md:px-16 md:py-24">
        <div aria-hidden className="eclipse-ring absolute -bottom-64 -right-40 size-[40rem]" />
        <div className="relative max-w-2xl">
          <p className="text-xs uppercase tracking-[0.4em] text-flare">Plan your launch</p>
          <h2 id="contact-title" className="mt-4 text-balance font-display text-3xl leading-tight text-steel md:text-5xl">
            Where is your AI program today?
          </h2>
          <p className="mt-6 text-pretty text-lg leading-relaxed text-muted-foreground">
            Tell us where you are in the journey. A LUNAR specialist will reply within one business day with a
            recommended flight plan.
          </p>
          <ul className="mt-10 flex flex-wrap gap-3">
            {needs.map((need) => (
              <li key={need}>
                <a
                  href={`mailto:hello@lunar.ai?subject=${encodeURIComponent(`Briefing request: ${need}`)}`}
                  className="group flex items-center gap-2 rounded-full border border-border bg-background/60 px-5 py-2.5 text-sm text-foreground transition-colors hover:border-flare hover:text-flare"
                >
                  {need}
                  <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </li>
            ))}
          </ul>
          <a
            href="mailto:hello@lunar.ai?subject=Briefing%20request"
            className="mt-10 inline-block rounded-full bg-flare px-8 py-3.5 text-sm font-semibold text-accent-foreground transition-transform hover:scale-[1.03]"
          >
            Book a briefing
          </a>
        </div>
      </div>
    </section>
  )
}
