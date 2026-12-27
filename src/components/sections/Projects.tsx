import { useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ArrowUpRight } from 'lucide-react'
import { Github } from '@/components/ui/icons'
import { projects, projectCategories, type Project } from '@/data/projects'
import { cn } from '@/lib/utils'

type Filter = typeof projectCategories[number]['value']

const categoryNames: Record<Project['category'], string> = {
  site: 'Site',
  sistema: 'Sistema',
  estudo: 'Estudo',
  consultoria: 'Consultoria',
}

function ProjectCard({ project, featured }: { project: Project; featured: boolean }) {
  const { title, category, year, image, fullDescription, technologies, projectUrl, repositoryUrl } = project

  return (
    <article
      className={cn(
        'group relative isolate grid min-w-0 content-start gap-5 min-[640px]:gap-6',
        'motion-safe:starting:opacity-0 motion-safe:transition-opacity motion-safe:duration-300',
        featured && 'sm:col-span-2 min-[901px]:grid-cols-[1.55fr_1fr] min-[901px]:items-center min-[901px]:gap-[4vw]',
      )}
    >
      <div
        className={cn(
          'relative isolate aspect-[1.6] rounded-lg bg-[#10141b]',
          project.preview === 'gameboy' && 'max-sm:aspect-[1.2]',
          'shadow-[0_16px_36px_-12px_#000b] ring-1 ring-[#d6e6ff]/12',
          'after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:shadow-[inset_0_1px_0_#ffffff1a]',
          'motion-safe:transition-shadow motion-safe:duration-500 group-hover:shadow-[0_20px_42px_-10px_#000c]',
        )}
      >
        <img
          src={image}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className={cn(
            'pointer-events-none absolute inset-0 -z-1 size-full scale-115 object-cover opacity-25 blur-3xl',
            'motion-safe:transition-opacity motion-safe:duration-700 group-hover:opacity-35 group-focus-within:opacity-35',
          )}
        />
        <div className="absolute inset-0 overflow-hidden rounded-[inherit] drop-shadow-[0_10px_16px_#0006]">
          <img
            src={image}
            alt={`Captura de tela de ${title}`}
            loading="lazy"
            decoding="async"
            className={cn(
              'absolute inset-0 m-auto max-h-full max-w-full rounded-md',
              'motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-(--signal-ease)',
              'motion-safe:group-hover:scale-[1.025] motion-safe:group-focus-within:scale-[1.025]',
              project.preview === 'gameboy' && [
                'h-full scale-110 motion-safe:group-hover:scale-[1.13] motion-safe:group-focus-within:scale-[1.13]',
                '[clip-path:inset(8.5%_8.7%_13%_round_6%_6%_11%_6%/3%_3%_6%_3%)]',
              ],
            )}
            onError={(event) => { event.currentTarget.hidden = true }}
          />
        </div>
      </div>

      <div>
        <p className="flex items-center gap-2.5 text-[13px] text-(--signal-muted)">
          <span className="text-(--signal-blue)">{categoryNames[category]}</span>
          <span className="h-px w-5 bg-(--signal-line)" aria-hidden="true" />
          {year}
        </p>
        <h3
          className={cn(
            'mt-2 text-[clamp(1.25rem,2.1vw,1.75rem)] leading-tight font-medium tracking-[-0.035em] text-balance',
            featured && 'min-[640px]:text-3xl min-[901px]:text-[clamp(1.75rem,2.6vw,2.75rem)] min-[901px]:leading-[1.12]',
          )}
        >
          {title}
        </h3>
        <p className="mt-3 max-w-prose text-sm leading-relaxed text-pretty text-(--signal-muted) lg:text-base">
          {fullDescription}
        </p>
        <ul aria-label="Tecnologias" className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-[13px] text-[#c6ceda]">
          {technologies.map((tech) => <li key={tech}>{tech}</li>)}
        </ul>
        <div className="mt-4 flex items-center gap-6 text-sm font-medium">
          <a
            href={projectUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Ver projeto ${title}`}
            className={cn(
              'flex min-h-11 items-center gap-2 text-(--signal-ink) group-hover:text-(--signal-blue)',
              'after:absolute after:inset-0 after:rounded-lg focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-6 focus-visible:after:outline-(--signal-blue)',
              'motion-safe:transition-colors motion-safe:duration-200',
            )}
          >
            Ver projeto
            <ArrowUpRight
              aria-hidden="true"
              size={17}
              className="motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
            />
          </a>
          {repositoryUrl && (
            <a
              href={repositoryUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`GitHub de ${title}`}
              className="relative flex min-h-11 items-center gap-2 text-(--signal-muted) hover:text-(--signal-ink) focus-visible:outline-(--signal-blue) motion-safe:transition-colors"
            >
              <Github size={16} aria-hidden="true" />
              GitHub
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

export function Projects() {
  const section = useRef<HTMLElement>(null)
  const allProjects = useRef<HTMLButtonElement>(null)
  const [filter, setFilter] = useState<Filter>('todos')
  const filtered = filter === 'todos' ? projects : projects.filter((project) => project.category === filter)

  useGSAP(() => {
    const media = gsap.matchMedia(section)
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo('.signal-grid', { yPercent: 3 }, {
        yPercent: -3,
        ease: 'none',
        scrollTrigger: { trigger: section.current, start: 'top bottom', end: 'bottom top', scrub: .4 },
      })
    })
    return () => media.revert()
  }, { scope: section })

  return (
    <section
      id="projetos"
      ref={section}
      aria-labelledby="projects-title"
      className={cn(
        'relative isolate overflow-clip bg-[#09090b] font-[Geist_Variable,system-ui,sans-serif] text-(--signal-ink)',
        'bg-[radial-gradient(ellipse_75%_640px_at_20%_400px,#1d3348,transparent),radial-gradient(ellipse_55%_600px_at_95%_500px,#5a3a294d,transparent),linear-gradient(180deg,#09090b,#0d1118_26%,#0b0d12_85%,#09090b)]',
        'before:pointer-events-none before:absolute before:inset-0 before:-z-1',
        'before:bg-[radial-gradient(ellipse_74%_30%_at_85%_65%,#1d2c3b,transparent),radial-gradient(ellipse_68%_24%_at_18%_86%,#182538,transparent)]',
      )}
    >
      <div
        aria-hidden="true"
        className={cn(
          'signal-grid inset-[-4%_0]!',
          'mask-[linear-gradient(180deg,transparent_4%,#000_16%,#0008_55%,#000_84%,transparent_96%)]!',
        )}
      />
      <div className="mx-auto max-w-[1720px] px-(--signal-gutter) py-[clamp(48px,9vw,72px)] min-[901px]:py-[clamp(64px,7.5vw,120px)]">
        <header className="mb-8 flex flex-col gap-5 md:mb-12 md:flex-row md:items-center md:justify-between">
          <h2
            id="projects-title"
            className={cn(
              'text-[clamp(2rem,6.5vw,3.25rem)] leading-[1.05] font-medium tracking-[-0.048em]',
              'min-[901px]:text-[clamp(2.25rem,3.8vw,4rem)]',
            )}
          >
            Projetos
          </h2>
          <div
            role="group"
            aria-label="Filtrar projetos por categoria"
            className="flex flex-wrap justify-between gap-x-1 min-[400px]:justify-start min-[400px]:gap-x-5 sm:gap-x-7"
          >
            {projectCategories.map(({ value, label }) => (
              <button
                key={value}
                ref={value === 'todos' ? allProjects : undefined}
                type="button"
                aria-pressed={filter === value}
                aria-controls="project-list"
                onClick={() => setFilter(value)}
                className={cn(
                  'relative min-h-11 min-w-8 cursor-pointer text-[13px] font-medium focus-visible:outline-(--signal-blue) min-[390px]:text-sm',
                  'after:absolute after:inset-x-0 after:bottom-1 after:h-px after:bg-(--signal-blue)',
                  'motion-safe:transition-colors motion-safe:after:transition-transform motion-safe:after:duration-300',
                  filter === value ? 'text-(--signal-ink)' : 'text-(--signal-muted) after:scale-x-0 hover:text-(--signal-ink)',
                )}
              >
                {label}
              </button>
            ))}
          </div>
        </header>
        <p role="status" className="sr-only">
          {filtered.length === 1 ? '1 projeto encontrado' : `${filtered.length} projetos encontrados`}
        </p>
        <div
          id="project-list"
          className="grid gap-y-12 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-16 lg:gap-x-[4vw] lg:gap-y-20"
        >
          {filtered.map((project, index) => (
            <ProjectCard key={project.id} project={project} featured={index === 0} />
          ))}
          {filtered.length === 0 && (
            <div className="py-12 text-center text-(--signal-muted) sm:col-span-2">
              <p>Ainda não há projetos nesta categoria.</p>
              <button
                type="button"
                onClick={() => {
                  setFilter('todos')
                  allProjects.current?.focus()
                }}
                className="mt-2 min-h-11 cursor-pointer text-sm font-medium text-(--signal-blue) underline underline-offset-4"
              >
                Ver todos os projetos
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
