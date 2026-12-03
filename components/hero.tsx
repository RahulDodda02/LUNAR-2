'use client'

import dynamic from 'next/dynamic'
import Image from 'next/image'
import { Component, useEffect, useRef, useState, type ReactNode } from 'react'
import { ArrowDown, ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'

const MoonScene = dynamic(() => import('./moon-scene').then((m) => m.MoonScene), { ssr: false })

const capabilities = [
  { title: 'Find', body: 'The AI tools and models that fit your business.' },
  { title: 'Refine', body: 'Your data and systems so AI runs on them.' },
  { title: 'Monitor', body: 'Every model, every day, in production.' },
  { title: 'Verify', body: 'Against the rules your industry demands.' },
]

const stageLabels = ['Eclipse', 'Emergence', 'Full moon']

function stageClass(isActive: boolean) {
  return cn(
    'transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]',
    isActive ? 'translate-y-0 opacity-100 blur-0' : 'translate-y-6 opacity-0 blur-sm',
  )
}

const delay = (ms: number) => ({ transitionDelay: `${ms}ms` })

function supportsWebGL() {
  try {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
    const canvas = document.createElement('canvas')
    // Software rasterisers (no real GPU) report a major performance caveat; serve them the static moon.
    const options = { failIfMajorPerformanceCaveat: true }
    const gl = (canvas.getContext('webgl2', options) ?? canvas.getContext('webgl', options)) as
      | WebGLRenderingContext
      | null
    if (!gl) return false
    gl.getExtension('WEBGL_lose_context')?.loseContext()
    return true
  } catch {
    return false
  }
}

class SceneBoundary extends Component<{ onError: () => void; children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  componentDidCatch() {
    this.props.onError()
  }
  render() {
    return this.state.failed ? null : this.props.children
  }
}

const fallbackTransforms = [
  'translate(18%, 4%) scale(0.8) rotate(-8deg)',
  'translate(24%, -8%) scale(0.95) rotate(0deg)',
  'translate(28%, 2%) scale(0.75) rotate(8deg)',
]

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const [stage, setStage] = useState(0)
  const [webgl, setWebgl] = useState<boolean | null>(null)

  useEffect(() => {
    setWebgl(supportsWebGL())
  }, [])

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const onScroll = () => {
      const rect = el.getBoundingClientRect()
      const distance = rect.height - window.innerHeight
      const p = distance > 0 ? Math.min(1, Math.max(0, -rect.top / distance)) : 0
      setStage(p < 0.3 ? 0 : p < 0.66 ? 1 : 2)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <section id="top" ref={ref} aria-labelledby="hero-title" className="relative h-[320vh]">
      <div className="sticky top-0 h-svh overflow-hidden">
        <div aria-hidden className="hero-sky absolute inset-0" />
        <div className="absolute inset-0">
          {webgl === true && (
            <SceneBoundary onError={() => setWebgl(false)}>
              <MoonScene trackRef={ref} />
            </SceneBoundary>
          )}
          {webgl === false && (
            <div
              className="absolute inset-0 transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{
                transform: fallbackTransforms[stage],
                maskImage: 'radial-gradient(ellipse 42% 48% at center, #000 60%, transparent 100%)',
                WebkitMaskImage: 'radial-gradient(ellipse 42% 48% at center, #000 60%, transparent 100%)',
              }}
            >
              <Image
                src="/images/moon-fallback.png"
                alt=""
                fill
                priority
                sizes="100vw"
                className="object-contain mix-blend-multiply"
              />
            </div>
          )}
        </div>

        <div className="relative mx-auto grid h-full max-w-7xl px-6 pb-24 pt-24 lg:px-10">
          <div className="grid items-end lg:items-center [&>*]:col-start-1 [&>*]:row-start-1">
            <div aria-hidden={stage !== 0} className={cn('max-w-xl', stage !== 0 && 'pointer-events-none')}>
              <p className={cn('text-xs uppercase tracking-[0.35em] text-flare', stageClass(stage === 0))}>
                AI selection · Integration · Monitoring · Verification
              </p>
              <h1
                id="hero-title"
                className={cn(
                  'mt-6 text-balance font-display text-4xl leading-[1.1] text-steel md:text-6xl',
                  stageClass(stage === 0),
                )}
                style={delay(75)}
              >
                Take your company to the moon with AI you can trust.
              </h1>
              <p
                className={cn(
                  'mt-6 max-w-md text-pretty text-lg leading-relaxed text-muted-foreground',
                  stageClass(stage === 0),
                )}
                style={delay(150)}
              >
                LUNAR finds the right AI for your business, prepares your systems to run it, and keeps it monitored
                and compliant long after launch.
              </p>
              <div className={cn('mt-10 flex flex-wrap items-center gap-3', stageClass(stage === 0))} style={delay(225)}>
                <a
                  href="#contact"
                  tabIndex={stage === 0 ? undefined : -1}
                  className="group inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-colors hover:bg-foreground/85"
                >
                  Plan your launch
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                </a>
                <a
                  href="#services"
                  tabIndex={stage === 0 ? undefined : -1}
                  className="rounded-full border border-foreground/15 bg-card/60 px-6 py-3 text-sm font-medium text-foreground backdrop-blur transition-colors hover:border-foreground/40"
                >
                  See the mission
                </a>
              </div>
            </div>

            <div aria-hidden={stage !== 1} className={cn('max-w-lg', stage !== 1 && 'pointer-events-none')}>
              <p className={cn('text-xs uppercase tracking-[0.35em] text-flare', stageClass(stage === 1))}>
                The problem
              </p>
              <h2
                className={cn(
                  'mt-6 text-balance font-display text-3xl leading-[1.15] text-steel md:text-5xl',
                  stageClass(stage === 1),
                )}
                style={delay(75)}
              >
                Every AI mission starts in the dark.
              </h2>
              <p
                className={cn(
                  'mt-6 text-pretty text-lg leading-relaxed text-muted-foreground',
                  stageClass(stage === 1),
                )}
                style={delay(150)}
              >
                Which tool fits? Is our data ready? Will it drift? Will it pass an audit? Most companies can&apos;t
                see the answers. We bring every one of them into the light.
              </p>
            </div>

            <div aria-hidden={stage !== 2} className={cn('max-w-lg', stage !== 2 && 'pointer-events-none')}>
              <p className={cn('text-xs uppercase tracking-[0.35em] text-flare', stageClass(stage === 2))}>
                What we do
              </p>
              <ul className="mt-6 flex flex-col">
                {capabilities.map((c, i) => (
                  <li
                    key={c.title}
                    className={cn(
                      'flex items-baseline gap-6 border-t border-foreground/10 py-5',
                      stageClass(stage === 2),
                    )}
                    style={delay(75 + i * 75)}
                  >
                    <span className="w-28 shrink-0 font-display text-xl text-foreground md:text-2xl">{c.title}</span>
                    <span className="text-pretty leading-relaxed text-muted-foreground">{c.body}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="absolute inset-x-0 bottom-0 mx-auto flex max-w-7xl items-center justify-between px-6 pb-8 lg:px-10">
          <p className="flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-muted-foreground">
            <ArrowDown className="size-3.5 animate-bounce text-flare" />
            Scroll
          </p>
          <ol className="flex items-center gap-4" aria-label="Hero progress">
            {stageLabels.map((label, i) => (
              <li
                key={label}
                aria-current={stage === i ? 'step' : undefined}
                className={cn(
                  'flex items-center gap-2 text-xs uppercase tracking-[0.25em] transition-colors duration-500',
                  stage === i ? 'text-foreground' : 'text-muted-foreground/60',
                )}
              >
                <span
                  aria-hidden
                  className={cn(
                    'h-px transition-all duration-700',
                    stage === i ? 'w-8 bg-flare' : 'w-3 bg-foreground/25',
                  )}
                />
                <span className="hidden sm:inline">{label}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
