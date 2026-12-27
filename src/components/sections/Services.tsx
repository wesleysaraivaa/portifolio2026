import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ArrowUpRight } from 'lucide-react'
import { services } from '@/data/services'
import { followSection } from '@/lib/navigation'
import { cn } from '@/lib/utils'

export function Services() {
  const section = useRef<HTMLElement>(null)

  useGSAP(() => {
    const media = gsap.matchMedia(section)
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo('.signal-grid', { yPercent: -3 }, {
        yPercent: 3,
        ease: 'none',
        scrollTrigger: { trigger: section.current, start: 'top bottom', end: 'bottom top', scrub: .4 },
      })
    })
    return () => media.revert()
  }, { scope: section })

  return (
    <section
      id="servicos"
      ref={section}
      aria-labelledby="services-title"
      className={cn(
        'relative isolate overflow-clip font-[Geist_Variable,system-ui,sans-serif] text-(--signal-ink)',
        'bg-[radial-gradient(ellipse_at_10%_38%,#192433,transparent_48%),radial-gradient(ellipse_at_86%_55%,#51382c4d,transparent_45%),linear-gradient(180deg,#09090b,#101319_55%,#09090b)]',
      )}
    >
      <div
        aria-hidden="true"
        className="signal-grid inset-[-4%_0]! mask-[radial-gradient(ellipse_65%_60%_at_20%_45%,#000,transparent)]!"
      />
      <div className="mx-auto max-w-[1720px] px-(--signal-gutter) py-[clamp(48px,9vw,72px)] min-[901px]:py-[clamp(64px,7.5vw,120px)]">
        <h2
          id="services-title"
          className={cn(
            'mb-7 text-[clamp(2rem,6.5vw,3.25rem)] leading-[1.05] font-medium tracking-[-0.048em]',
            'min-[901px]:mb-9 min-[901px]:text-[clamp(2.25rem,3.8vw,4rem)]',
          )}
        >
          Serviços
        </h2>

        <ul className="border-t border-(--signal-line)">
          {services.map(({ id, title, description, icon: Icon, image }) => (
            <li key={id} className="border-b border-(--signal-line)">
              <a
                href="#contato"
                onClick={(event) => followSection(event)}
                aria-label={`${title} — solicitar serviço`}
                aria-describedby={`service-description-${id}`}
                className={cn(
                  'group relative isolate grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-3 py-6',
                  'sm:grid-cols-[1fr_30%_auto] sm:gap-x-6',
                  'lg:grid-cols-[1.1fr_1.2fr_0.8fr_auto] lg:gap-x-[2.4vw]',
                  'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--signal-blue)',
                  'before:absolute before:inset-0 before:-z-1 before:bg-linear-to-r before:from-[#80baff0a] before:via-transparent before:to-[#ffcc990a]',
                  'before:shadow-[0_12px_28px_-12px_#0008,inset_0_1px_0_#ffffff0d]',
                  'before:opacity-0 motion-safe:before:transition-opacity motion-safe:before:duration-300 hover:before:opacity-100 focus-visible:before:opacity-100',
                )}
              >
                <h3 className="flex items-center gap-3 text-[clamp(1.125rem,2.4vw,1.75rem)] leading-tight font-medium tracking-[-0.032em] text-balance lg:gap-4">
                  <Icon
                    aria-hidden="true"
                    strokeWidth={1.5}
                    className="size-5 shrink-0 text-(--signal-blue) lg:size-6"
                  />
                  {title}
                </h3>
                <p
                  id={`service-description-${id}`}
                  className="col-span-2 text-sm leading-relaxed text-pretty text-(--signal-muted) sm:col-span-1 sm:col-start-1 sm:row-start-2 lg:col-start-2 lg:row-start-1 lg:text-base"
                >
                  {description}
                </p>
                <div
                  aria-hidden="true"
                  className={cn(
                    'relative -my-6 hidden self-stretch overflow-hidden sm:col-start-2 sm:row-span-2 sm:row-start-1 sm:block',
                    'lg:col-start-3 lg:row-span-1 lg:min-h-[clamp(124px,10vw,150px)]',
                    'mask-[linear-gradient(90deg,transparent,#000_28%_73%,transparent)]',
                    'after:absolute after:inset-0 after:bg-linear-to-b after:from-[#0c1016]/50 after:via-transparent after:to-[#0c1016]/60',
                  )}
                >
                  <img
                    src={image}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className={cn(
                      'absolute inset-0 size-full object-cover object-[50%_65%] opacity-70 saturate-50',
                      'motion-safe:transition-[scale,opacity,filter] motion-safe:duration-700 motion-safe:ease-(--signal-ease)',
                      'group-hover:opacity-95 group-hover:saturate-75 motion-safe:group-hover:scale-105',
                    )}
                  />
                </div>
                <ArrowUpRight
                  aria-hidden="true"
                  strokeWidth={1.5}
                  className={cn(
                    'col-start-2 row-start-1 size-5 text-(--signal-muted) sm:col-start-3 sm:row-span-2 sm:size-6 lg:col-start-4 lg:row-span-1',
                    'motion-safe:transition-[translate,color] motion-safe:duration-300 motion-safe:ease-(--signal-ease)',
                    'group-hover:text-(--signal-blue) group-focus-visible:text-(--signal-blue)',
                    'motion-safe:group-hover:translate-x-1 motion-safe:group-hover:-translate-y-1',
                  )}
                />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
