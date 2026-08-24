import { useMemo, useState } from 'react'
import { PROJECTS, type ProjectStatus } from '../data/portfolio'
import { useCardLight } from '../hooks/useCardLight'
import { Reveal } from './Reveal'

const FILTERS: Array<'All' | ProjectStatus> = [
  'All',
  'Featured',
  'Completed',
  'In Progress',
  'Archived',
]

export function Projects() {
  const [active, setActive] = useState<(typeof FILTERS)[number]>('All')
  const { onPointerMove } = useCardLight()

  const visible = useMemo(() => {
    if (active === 'All') return PROJECTS
    return PROJECTS.filter((p) => p.status.includes(active))
  }, [active])

  return (
    <section id="projects" className="section-pad border-t border-line bg-snow">
      <div className="container-page">
        <Reveal className="mb-10 max-w-2xl">
          <p className="eyebrow">Portfolio</p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Featured projects
          </h2>
          <p className="mt-4 text-mist">
            Selected e-commerce and content platforms spanning grocery, culinary, apparel, and home
            goods.
          </p>
        </Reveal>

        <div className="mb-8 flex flex-wrap gap-2">
          {FILTERS.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActive(filter)}
              className={active === filter ? 'filter-chip-active' : 'filter-chip'}
            >
              {filter === 'Featured' ? '★ Featured' : filter}
            </button>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {visible.map((project, i) => (
            <Reveal key={project.id} delay={i * 80} from={i % 2 === 0 ? 'left' : 'right'}>
              <article
                className="card-light group overflow-hidden rounded-2xl border border-line bg-panel shadow-[0_12px_32px_rgba(0,0,0,0.28)] transition duration-300 hover:-translate-y-1.5 hover:border-accent/35 hover:shadow-[0_20px_44px_rgba(61,214,140,0.12)]"
                onPointerMove={onPointerMove}
              >
                <a
                  href={project.url}
                  target="_blank"
                  rel="noreferrer"
                  className="relative block aspect-[16/10] overflow-hidden bg-ink-soft"
                >
                  <img
                    src={project.image}
                    alt={`${project.title} website preview`}
                    className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-snow/80 via-snow/10 to-transparent"
                    aria-hidden
                  />
                  <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                    <div className="flex flex-wrap gap-2">
                      {project.status.map((status) => (
                        <span
                          key={status}
                          className="rounded-full bg-snow/80 px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-ink uppercase shadow-sm backdrop-blur-sm"
                        >
                          {status}
                        </span>
                      ))}
                    </div>
                  </div>
                </a>

                <div className="bg-panel p-5 sm:p-6">
                  <h3 className="font-display text-2xl font-semibold tracking-tight text-ink">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-mist sm:text-base">
                    {project.summary}
                  </p>
                  <p className="mt-3 hidden text-sm leading-relaxed text-mist/90 sm:block">
                    {project.description}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-md bg-ink-soft px-2.5 py-1 text-xs font-medium text-accent"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-5 inline-flex text-sm font-semibold text-accent transition group-hover:text-accent-soft"
                  >
                    Visit →
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
