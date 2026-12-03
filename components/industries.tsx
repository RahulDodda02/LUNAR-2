'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'

const industries = [
  {
    id: 'healthcare',
    name: 'Healthcare',
    summary: 'Clinical and operational AI that protects patient data and stands up to clinical review.',
    frameworks: ['HIPAA', 'FDA SaMD guidance', 'HITRUST'],
    outcomes: ['PHI-safe data pipelines', 'Model validation for clinical use', 'Audit trails for every prediction'],
  },
  {
    id: 'finance',
    name: 'Financial services',
    summary: 'Explainable models for lending, fraud and advisory that satisfy examiners and model-risk teams.',
    frameworks: ['SR 11-7', 'SOC 2', 'Fair lending / ECOA'],
    outcomes: ['Model risk documentation', 'Bias and fairness testing', 'Explainability reports'],
  },
  {
    id: 'government',
    name: 'Government',
    summary: 'Responsible AI for public agencies, built for transparency and strict security boundaries.',
    frameworks: ['NIST AI RMF', 'FedRAMP', 'OMB AI policy'],
    outcomes: ['Risk management frameworks', 'Secure deployment patterns', 'Public accountability reporting'],
  },
  {
    id: 'global',
    name: 'Global enterprise',
    summary: 'One AI program that holds up across every region you operate in.',
    frameworks: ['EU AI Act', 'ISO/IEC 42001', 'GDPR'],
    outcomes: ['Risk classification of AI systems', 'Conformity documentation', 'Cross-region data controls'],
  },
]

export function Industries() {
  const [selected, setSelected] = useState(industries[0].id)
  const current = industries.find((i) => i.id === selected) ?? industries[0]

  return (
    <section id="industries" aria-labelledby="industries-title" className="border-y border-border bg-muted/50 px-6 py-24 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.4em] text-flare">Built for regulated orbits</p>
            <h2 id="industries-title" className="mt-4 text-balance font-display text-3xl leading-tight text-steel md:text-4xl">
              Verification shaped to the rules you answer to.
            </h2>
          </div>
          <p className="max-w-sm leading-relaxed text-muted-foreground">
            Select your industry to see the frameworks we align to and what we deliver.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-[18rem_1fr]">
          <div role="tablist" aria-label="Industries" aria-orientation="vertical" className="flex gap-2 overflow-x-auto lg:flex-col">
            {industries.map((industry) => {
              const isActive = industry.id === selected
              return (
                <button
                  key={industry.id}
                  role="tab"
                  id={`tab-${industry.id}`}
                  aria-selected={isActive}
                  aria-controls={`panel-${industry.id}`}
                  onClick={() => setSelected(industry.id)}
                  className={cn(
                    'group flex shrink-0 items-center justify-between gap-6 rounded-xl border px-5 py-4 text-left transition-all',
                    isActive
                      ? 'border-flare/60 bg-card text-foreground shadow-sm'
                      : 'border-border text-muted-foreground hover:border-foreground/30 hover:text-foreground',
                  )}
                >
                  <span className="font-medium">{industry.name}</span>
                  <span
                    aria-hidden
                    className={cn(
                      'size-2 rounded-full transition-all',
                      isActive ? 'bg-flare shadow-[0_0_12px_2px] shadow-flare/60' : 'bg-foreground/20',
                    )}
                  />
                </button>
              )
            })}
          </div>

          <div
            key={current.id}
            role="tabpanel"
            id={`panel-${current.id}`}
            aria-labelledby={`tab-${current.id}`}
            className="relative overflow-hidden rounded-2xl border border-border bg-card p-8 shadow-sm animate-in fade-in slide-in-from-bottom-4 duration-500 md:p-12"
          >
            <div aria-hidden className="eclipse-ring absolute -right-32 -top-32 size-96 opacity-70" />
            <h3 className="relative font-display text-2xl text-foreground md:text-3xl">{current.name}</h3>
            <p className="relative mt-4 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">{current.summary}</p>
            <div className="relative mt-10 grid gap-10 md:grid-cols-2">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Frameworks</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {current.frameworks.map((f) => (
                    <li key={f} className="rounded-full border border-flare/40 px-4 py-1.5 text-sm text-foreground">
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">What you get</p>
                <ul className="mt-4 flex flex-col gap-3">
                  {current.outcomes.map((o) => (
                    <li key={o} className="flex items-center gap-3 text-foreground">
                      <span aria-hidden className="h-px w-4 bg-flare" />
                      {o}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
