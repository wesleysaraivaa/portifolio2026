import { useRef, useState, type KeyboardEvent } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { skillCategories } from '@/data/skills'
import { cn } from '@/lib/utils'

function navigateTabs(event: KeyboardEvent<HTMLButtonElement>, index: number, columns: number) {
  const count = skillCategories.length
  const positions: Record<string, number> = {
    ArrowLeft: (index + count - 1) % count,
    ArrowUp: (index + count - columns) % count,
    ArrowRight: (index + 1) % count,
    ArrowDown: (index + columns) % count,
    Home: 0,
    End: count - 1,
  }
  const next = positions[event.key]
  if (next === undefined) return

  event.preventDefault()
  const button = event.currentTarget.parentElement?.querySelectorAll('button')[next]
  button?.focus()
}

export function Skills() {
  const section = useRef<HTMLElement>(null)
  const [active, setActive] = useState(skillCategories[0].id)
  const [columns, setColumns] = useState(2)

  useGSAP(() => {
    const media = gsap.matchMedia(section)
    media.add({ tablet: '(min-width: 640px)', desktop: '(min-width: 901px)' }, ({ conditions }) => {
      setColumns(conditions?.desktop ? 1 : 3)
      return () => setColumns(2)
    })
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo('.signal-grid', { yPercent: 4 }, {
        yPercent: -4,
        ease: 'none',
        scrollTrigger: { trigger: section.current, start: 'top bottom', end: 'bottom top', scrub: .4 },
      })
    })
    return () => media.revert()
  }, { scope: section })

  return (
    <section
      id="habilidades"
      ref={section}
      aria-labelledby="skills-title"
      className={cn(
        'relative isolate overflow-clip bg-[#09090b] font-[Geist_Variable,system-ui,sans-serif] text-(--signal-ink)',
        'bg-[radial-gradient(ellipse_at_68%_52%,#1e2b3b,transparent_60%),radial-gradient(ellipse_at_12%_66%,#141a23,transparent_45%)]',
      )}
    >
      <div
        aria-hidden="true"
        className="signal-grid inset-y-[-5%]! mask-[radial-gradient(ellipse_55%_60%_at_70%_50%,#000,transparent)]!"
      />
      <div
        className={cn(
          'mx-auto grid max-w-[1720px] gap-6 px-(--signal-gutter) py-[clamp(48px,9vw,72px)]',
          '[--skills-gap:clamp(32px,5vw,80px)] min-[901px]:grid-cols-[minmax(250px,1fr)_2.4fr] min-[901px]:gap-(--skills-gap)',
          'min-[901px]:py-[clamp(64px,7.5vw,120px)]',
        )}
      >
        <div>
          <h2
            id="skills-title"
            className={cn(
              'mb-6 text-[clamp(2rem,6.5vw,3.25rem)] leading-[1.05] font-medium tracking-[-0.048em]',
              'min-[901px]:mb-8 min-[901px]:text-[clamp(2.25rem,3.8vw,4rem)]',
            )}
          >
            Habilidades
          </h2>
          <div
            role="tablist"
            aria-label="Categorias de habilidades"
            aria-orientation={columns === 1 ? 'vertical' : 'horizontal'}
            className="grid grid-cols-2 gap-x-3 min-[640px]:grid-cols-3 min-[901px]:grid-cols-1"
          >
            {skillCategories.map(({ id, label, icon: Icon }, index) => (
              <button
                key={id}
                id={`tab-${id}`}
                type="button"
                role="tab"
                aria-selected={active === id}
                aria-controls={`panel-${id}`}
                tabIndex={active === id ? 0 : -1}
                onClick={() => setActive(id)}
                onFocus={() => setActive(id)}
                onKeyDown={(event) => navigateTabs(event, index, columns)}
                className={cn(
                  'group relative flex min-h-12 cursor-pointer items-center gap-2 border-b border-[#eff2f7]/10 text-left text-[13px] font-medium',
                  'min-[370px]:text-sm min-[640px]:gap-3 min-[901px]:min-h-14 min-[901px]:gap-4 min-[901px]:text-base',
                  'motion-safe:transition-colors motion-safe:duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--signal-blue)',
                  active === id
                    ? 'border-(--signal-blue)/70 text-(--signal-ink)'
                    : 'text-(--signal-muted) hover:text-(--signal-ink)',
                )}
              >
                <Icon
                  aria-hidden="true"
                  strokeWidth={1.6}
                  className={cn(
                    'size-4 shrink-0 sm:size-5 motion-safe:transition-transform motion-safe:duration-280 motion-safe:ease-(--signal-ease)',
                    'motion-safe:group-hover:-translate-y-0.5',
                    active === id && 'text-(--signal-blue)',
                  )}
                />
                {label}
                <span
                  aria-hidden="true"
                  className={cn(
                    'pointer-events-none absolute top-1/2 right-0 hidden size-1.5 -translate-y-1/2 rounded-full bg-[#e9af87] shadow-[0_0_10px_#e9af8780]',
                    'after:absolute after:top-1/2 after:left-full after:h-px after:w-(--skills-gap) after:bg-linear-to-r after:from-[#e9af87] after:to-[#e9af87]/20',
                    'motion-safe:transition-opacity motion-safe:duration-300 min-[901px]:block',
                    active !== id && 'opacity-0',
                  )}
                />
              </button>
            ))}
          </div>
        </div>

        <div
          className={cn(
            'relative grid rounded-xl border border-[#c9d7e8]/15 p-3 sm:p-5 lg:p-8',
            'bg-[radial-gradient(ellipse_at_0%_10%,#33455a80,transparent_60%),radial-gradient(ellipse_at_96%_100%,#98624126,transparent_55%),linear-gradient(145deg,#17202a,#0e1117_65%)]',
            'shadow-[0_24px_60px_-18px_#000b,inset_0_1px_0_#ffffff0d,inset_0_-1px_0_#0006]',
            'before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit]',
            'before:bg-[repeating-linear-gradient(115deg,#ffffff03_0_1px,transparent_1px_5px)]',
            'before:mask-[linear-gradient(130deg,#000,transparent_65%)]',
          )}
        >
          {skillCategories.map(({ id, skills }) => (
            <div
              key={id}
              id={`panel-${id}`}
              role="tabpanel"
              aria-labelledby={`tab-${id}`}
              aria-hidden={active !== id}
              tabIndex={active === id ? 0 : -1}
              className={cn(
                'col-start-1 row-start-1 grid min-w-0 items-center rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--signal-blue)',
                'motion-safe:transition-[opacity,translate] motion-safe:duration-300 motion-safe:ease-(--signal-ease)',
                'motion-safe:starting:translate-y-1 motion-safe:starting:opacity-0',
                active !== id && 'invisible translate-y-1 opacity-0 max-sm:hidden',
              )}
            >
              <ul className="flex flex-wrap justify-center gap-y-5 py-3 sm:gap-y-8">
                {skills.map(({ label, icon: Icon, color }) => (
                  <li
                    key={label}
                    className={cn(
                      'group relative flex w-1/2 flex-col items-center gap-2 px-1 text-center text-sm leading-tight font-medium text-balance',
                      'sm:gap-3 sm:px-2 min-[1040px]:text-base',
                      'before:absolute before:-inset-y-4 before:inset-x-0 before:pointer-events-none before:opacity-0',
                      'before:bg-[radial-gradient(ellipse_closest-side,#8ebdff17,transparent)] motion-safe:before:transition-opacity motion-safe:before:duration-300 hover:before:opacity-100',
                      skills.length % 4 === 0 ? 'sm:w-1/4' : 'sm:w-1/3',
                    )}
                  >
                    <Icon
                      aria-hidden="true"
                      color={color}
                      strokeWidth={1.5}
                      className={cn(
                        'size-8 text-(--signal-blue) saturate-75 drop-shadow-[0_4px_6px_#0006] sm:size-10',
                        skills.length <= 4 && 'md:size-12',
                        'motion-safe:transition-[translate,filter] motion-safe:duration-300 motion-safe:ease-(--signal-ease)',
                        'motion-safe:group-hover:-translate-y-1 group-hover:saturate-100',
                      )}
                    />
                    {label}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
