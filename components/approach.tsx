'use client'

import { useScrollProgress } from '@/hooks/use-scroll-progress'

const statement =
  'AI is only as valuable as it is trustworthy. We choose it carefully, integrate it properly, watch it constantly and prove it works — so you can launch with confidence.'

const principles = [
  { title: 'Vendor-neutral', body: 'We recommend what fits you, never what pays us.' },
  { title: 'Human in the loop', body: 'Every alert and attestation is reviewed by a specialist.' },
  { title: 'Evidence over promises', body: 'Every claim we make comes with documentation.' },
]

export function Approach() {
  const ref = useScrollProgress<HTMLElement>()
  const words = statement.split(' ')

  return (
    <section
      id="approach"
      ref={ref}
      aria-labelledby="approach-title"
      className="relative h-[280vh]"
      style={{ '--p': 0 } as React.CSSProperties}
    >
      <div className="sticky top-0 h-svh overflow-hidden">
        <div
          className="absolute inset-0 flex flex-col items-center justify-center bg-foreground px-6 text-background"
          style={{ clipPath: 'circle(clamp(4%, calc(var(--p) * 320%), 110%) at 50% 50%)' }}
        >
          <div
            aria-hidden
            className="eclipse-ring eclipse-ring-light absolute size-[min(90vw,46rem)]"
            style={{ transform: 'rotate(calc(var(--p) * 260deg)) scale(calc(0.7 + var(--p) * 0.45))' }}
          />
          <h2 id="approach-title" className="sr-only">
            Our approach
          </h2>
          <p className="relative max-w-4xl text-center font-display text-2xl leading-snug md:text-4xl">
            {words.map((word, i) => (
              <span
                key={i}
                style={{
                  opacity: `clamp(0.12, calc((var(--p) * 1.7 - 0.35 - ${i / words.length}) * 8), 1)`,
                }}
              >
                {word}{' '}
              </span>
            ))}
          </p>
          <ul
            className="relative mt-14 grid w-full max-w-4xl gap-6 md:grid-cols-3"
            style={{
              opacity: 'clamp(0, calc((var(--p) - 0.75) * 6), 1)',
              transform: 'translateY(calc((1 - clamp(0, calc((var(--p) - 0.75) * 6), 1)) * 24px))',
            }}
          >
            {principles.map((p) => (
              <li key={p.title} className="border-t border-flare/60 pt-4">
                <p className="font-medium">{p.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-background/65">{p.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
