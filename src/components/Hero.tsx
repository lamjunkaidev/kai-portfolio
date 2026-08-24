import { useRef, type PointerEvent } from 'react'
import { PROFILE } from '../data/portfolio'

export function Hero() {
  const frameRef = useRef<HTMLDivElement>(null)

  function onMove(e: PointerEvent<HTMLDivElement>) {
    const el = frameRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    el.style.transform = `rotateX(${py * -8}deg) rotateY(${px * 10}deg) translateY(-4px)`
  }

  function onLeave() {
    const el = frameRef.current
    if (!el) return
    el.style.transform = ''
  }

  return (
    <section id="top" className="relative min-h-[100svh] overflow-hidden grid-glow">
      <div className="pointer-events-none absolute -left-24 top-24 h-72 w-72 rounded-full bg-accent/20 blur-3xl animate-orb" />
      <div
        className="pointer-events-none absolute -right-16 bottom-10 h-80 w-80 rounded-full bg-warm/15 blur-3xl animate-orb"
        style={{ animationDelay: '1.4s' }}
      />

      <div className="container-page relative flex min-h-[100svh] flex-col justify-center pb-16 pt-28 lg:pb-20 lg:pt-24">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div>
            <p className="eyebrow animate-rise">
              {PROFILE.location} · {PROFILE.experienceYears} years
            </p>
            <h1 className="title-shine animate-rise-delay-1 mt-5 font-display text-4xl font-bold leading-[1.05] tracking-tight text-balance text-ink sm:text-5xl lg:text-6xl">
              {PROFILE.name}
            </h1>
            <p className="animate-rise-delay-1 mt-4 font-display text-xl text-accent sm:text-2xl">
              {PROFILE.title}
            </p>
            <p className="animate-rise-delay-2 mt-6 max-w-xl text-base leading-relaxed text-mist sm:text-lg">
              {PROFILE.headline}
            </p>

            <div className="animate-rise-delay-2 mt-8 flex flex-wrap gap-3">
              <a href="#projects" className="btn-primary">
                View projects
              </a>
              <a href="#contact" className="btn-secondary">
                Contact
              </a>
              <a href={PROFILE.github} target="_blank" rel="noreferrer" className="btn-secondary">
                GitHub
              </a>
              <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="btn-secondary">
                LinkedIn
              </a>
            </div>

            <dl className="mt-12 grid max-w-lg grid-cols-3 gap-4 border-t border-line pt-8">
              {PROFILE.highlights.map((item) => (
                <div key={item.label}>
                  <dt className="text-xs tracking-wide text-mist uppercase">{item.label}</dt>
                  <dd className="mt-1 font-display text-lg font-semibold text-ink sm:text-xl">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div
            className="relative mx-auto w-full max-w-md lg:max-w-none"
            style={{ perspective: '1200px' }}
            onPointerMove={onMove}
            onPointerLeave={onLeave}
          >
            <div
              ref={frameRef}
              className="relative transition-transform duration-200 ease-out will-change-transform"
            >
              <div
                className="pointer-events-none absolute -inset-3 rounded-[2.35rem] bg-gradient-to-br from-accent/30 via-transparent to-warm/20 blur-sm"
                aria-hidden
              />
              <div className="absolute inset-5 rounded-full border border-accent/25 animate-pulse-ring" />

              <figure className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-panel shadow-[0_28px_70px_rgba(0,0,0,0.45)]">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <img
                    src={PROFILE.avatar}
                    alt={`${PROFILE.name} — professional portrait`}
                    className="h-full w-full object-cover object-[center_12%]"
                    width={682}
                    height={968}
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-b from-accent/10 via-transparent to-snow/40"
                    aria-hidden
                  />
                </div>

                <figcaption className="relative border-t border-line bg-panel/95 px-6 py-5 backdrop-blur-sm">
                  <div className="flex items-end justify-between gap-3">
                    <div>
                      <p className="font-display text-lg font-semibold text-ink">
                        {PROFILE.shortName}
                      </p>
                      <p className="mt-0.5 text-sm text-mist">Available for remote & hybrid work</p>
                    </div>
                    <span className="mb-0.5 inline-flex h-2.5 w-2.5 rounded-full bg-accent shadow-[0_0_0_4px_rgba(61,214,140,0.22)]" />
                  </div>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
