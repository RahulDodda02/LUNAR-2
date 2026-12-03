'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'

const phases = [
  {
    key: 'discover',
    phase: 'Phase I',
    title: 'Discover',
    lead: 'Find the AI that actually fits.',
    body: 'We map your workflows, constraints and goals, then evaluate the tools and models on the market — commercial, open-source and custom — so you invest in what moves the needle, not what trends.',
    points: ['Use-case & ROI mapping', 'Vendor and model evaluation', 'Build vs. buy recommendation'],
    image: '/images/discover.png',
    alt: 'White radio telescope scanning above a pale lunar surface',
  },
  {
    key: 'refine',
    phase: 'Phase II',
    title: 'Refine',
    lead: 'Prepare your data and systems for liftoff.',
    body: 'We clean, structure and secure your data, then engineer the pipelines and integrations that connect AI to the systems your teams already use.',
    points: ['Data quality & governance', 'Pipelines and API integration', 'Security & access controls'],
    image: '/images/refine.png',
    alt: 'Glass and aluminium modules assembling into a data lattice',
  },
  {
    key: 'monitor',
    phase: 'Phase III',
    title: 'Monitor',
    lead: 'Keep every model on course.',
    body: 'Continuous observation of accuracy, drift, bias, cost and uptime — with alerts and human review before small deviations become expensive ones.',
    points: ['Drift & performance tracking', 'Bias and safety alerts', 'Cost and usage telemetry'],
    image: '/images/monitor.png',
    alt: 'The moon encircled by orbital rings and tracking satellites',
  },
  {
    key: 'verify',
    phase: 'Phase IV',
    title: 'Verify',
    lead: 'Prove it to regulators, auditors and customers.',
    body: 'Documented evidence that your AI meets the standards your industry and governments require — tailored to your sector, region and risk level.',
    points: ['Regulatory gap assessments', 'Audit-ready documentation', 'Ongoing compliance attestations'],
    image: '/images/verify.png',
    alt: 'A silver eclipse with a gold corona behind a verification grid',
  },
]

export function Services() {
  const [active, setActive] = useState(0)
  const stepRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.index))
        }
      },
      { rootMargin: '-50% 0px -50% 0px' },
    )
    for (const el of stepRefs.current) if (el) observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="services" aria-labelledby="services-title" className="relative px-6 py-24 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.4em] text-flare">The mission</p>
          <h2 id="services-title" className="mt-4 text-balance font-display text-3xl leading-tight text-steel md:text-4xl">
            Four phases from first idea to trusted, compliant AI.
          </h2>
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="sticky top-24 hidden self-start h-[calc(100svh-8rem)] overflow-hidden rounded-2xl border border-border lg:block">
            {phases.map((p, i) => (
              <Image
                key={p.key}
                src={p.image}
                alt={p.alt}
                fill
                sizes="50vw"
                className={cn(
                  'object-cover transition-[clip-path,transform] duration-[1100ms] ease-[cubic-bezier(0.77,0,0.175,1)]',
                  i === active
                    ? 'scale-100 [clip-path:inset(0_0_0_0)]'
                    : i < active
                      ? 'scale-105 [clip-path:inset(0_0_100%_0)]'
                      : 'scale-110 [clip-path:inset(100%_0_0_0)]',
                )}
              />
            ))}
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-foreground/0 to-transparent" />
            <p className="absolute left-8 top-8 rounded-full border border-foreground/10 bg-card/70 px-3 py-1 text-xs uppercase tracking-[0.3em] text-foreground backdrop-blur">
              {phases[active].phase}
            </p>
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-8">
              <p key={phases[active].key} className="font-display text-5xl text-background animate-in fade-in slide-in-from-bottom-4 duration-700">
                {phases[active].title}
              </p>
              <ol className="flex gap-2" aria-label="Phase progress">
                {phases.map((p, i) => (
                  <li
                    key={p.key}
                    className={cn(
                      'h-1 rounded-full transition-all duration-500',
                      i === active ? 'w-10 bg-flare' : 'w-4 bg-background/50',
                    )}
                  >
                    <span className="sr-only">{p.title}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="flex flex-col">
            {phases.map((p, i) => (
              <div
                key={p.key}
                data-index={i}
                ref={(el) => {
                  stepRefs.current[i] = el
                }}
                className={cn(
                  'flex flex-col justify-center gap-6 py-12 transition-opacity duration-700 lg:min-h-[85svh]',
                  i === active ? 'lg:opacity-100' : 'lg:opacity-30',
                )}
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border lg:hidden">
                  <Image src={p.image} alt={p.alt} fill sizes="100vw" className="object-cover" />
                </div>
                <p className="text-xs uppercase tracking-[0.4em] text-muted-foreground">{p.phase}</p>
                <h3 className="font-display text-3xl text-foreground md:text-4xl">{p.title}</h3>
                <p className="text-pretty text-xl text-foreground">{p.lead}</p>
                <p className="text-pretty leading-relaxed text-muted-foreground">{p.body}</p>
                <ul className="flex flex-col gap-3 border-t border-border pt-6">
                  {p.points.map((point) => (
                    <li key={point} className="flex items-center gap-3 text-sm text-foreground">
                      <span aria-hidden className="size-1.5 rounded-full bg-flare" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
