import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { MapPin } from 'lucide-react'
import { experiences } from '@/data/experiences'
import { contactInfo } from '@/data/socialLinks'
import { cn } from '@/lib/utils'

export function About() {
  const section = useRef<HTMLElement>(null)

  useGSAP(() => {
    const media = gsap.matchMedia(section)
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: section.current, start: 'top bottom', end: 'bottom top', scrub: .4 },
      })
        .fromTo('.signal-grid', { yPercent: -3 }, { yPercent: 3 }, 0)
        .fromTo('[data-about-photo]', { yPercent: 5 }, { yPercent: -5 }, 0)
    })
    return () => media.revert()
  }, { scope: section })

  return (
    <section
      id="sobre"
      ref={section}
      aria-labelledby="about-title"
      className={cn(
        'relative isolate overflow-clip font-[Geist_Variable,system-ui,sans-serif] text-(--signal-ink)',
        'bg-[radial-gradient(ellipse_at_75%_30%,#1c2735,transparent_46%),radial-gradient(ellipse_at_94%_56%,rgb(174_109_65/12%),transparent_33%),linear-gradient(165deg,#0c1016,#09090b_84%)]',
      )}
    >
      <div
        aria-hidden="true"
        className={cn(
          'signal-grid inset-y-[-4%]!',
          'mask-[radial-gradient(ellipse_46%_62%_at_78%_43%,#000,transparent)]!',
          'max-[901px]:mask-[radial-gradient(ellipse_82%_44%_at_52%_28%,#000,transparent)]!',
        )}
      />
      <div
        className={cn(
          'mx-auto grid max-w-[1720px] items-start gap-6 px-(--signal-gutter) py-[clamp(48px,9vw,72px)]',
          'min-[901px]:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] min-[901px]:grid-rows-[auto_1fr_auto]',
          'min-[901px]:gap-x-[clamp(40px,6.5vw,120px)] min-[901px]:gap-y-7 min-[901px]:py-[clamp(64px,7.5vw,120px)]',
        )}
      >
        <header>
          <h2
            id="about-title"
            className="flex items-center gap-3 text-sm leading-normal font-medium tracking-normal before:h-px before:w-6 before:bg-(--signal-blue)"
          >
            Sobre mim
          </h2>
          <p
            className={cn(
              'mt-3 text-[clamp(2rem,6.5vw,3.25rem)] leading-[1.05] font-medium tracking-[-0.048em] text-balance',
              'min-[901px]:mt-4.5 min-[901px]:text-[clamp(2.25rem,3.8vw,4rem)]',
            )}
          >
            Tecnologia sempre fez parte da minha trajetória.
          </p>
        </header>

        <figure
          className={cn(
            'group relative flex min-h-37.5 items-center self-stretch',
            'min-[581px]:min-h-45 min-[901px]:row-span-2 min-[901px]:min-h-[clamp(184px,17vw,280px)]',
          )}
        >
          <div
            data-about-photo
            className={cn(
              'absolute inset-y-0 right-0 my-auto max-h-75 w-[min(42%,176px)] overflow-hidden',
              'min-[581px]:w-[min(50%,215px)] min-[901px]:w-[min(51%,290px)]',
              'mask-intersect mask-[linear-gradient(90deg,transparent,#000_30%_74%,transparent),linear-gradient(180deg,transparent,#000_22%_66%,transparent)]',
            )}
          >
            <img
              src="/wesley.png"
              alt="Retrato de Wesley Saraiva"
              width="1122"
              height="1402"
              loading="lazy"
              decoding="async"
              className={cn(
                'size-full object-cover object-[50%_32%] brightness-[.93] saturate-[.38]',
                'motion-safe:transition-[scale,filter] duration-700 ease-(--signal-ease)',
                'motion-safe:pointer-fine:group-hover:scale-[1.035]',
                'motion-safe:pointer-fine:group-hover:brightness-100 motion-safe:pointer-fine:group-hover:saturate-[.55]',
              )}
            />
          </div>
          <figcaption
            className={cn(
              'relative z-1 grid gap-1.5 text-xs leading-normal text-[#b5becb]',
              'min-[356px]:text-[13px] min-[581px]:gap-2.5 min-[581px]:text-sm',
            )}
          >
            <p
              className={cn(
                'mb-1.5 text-lg leading-[1.1] font-medium tracking-[-0.035em] text-(--signal-ink)',
                'min-[356px]:text-xl min-[581px]:text-[clamp(1.5rem,2.15vw,2.125rem)]',
              )}
            >
              Wesley Saraiva
            </p>
            <span className="inline-flex items-center gap-2.5">
              <MapPin size={16} strokeWidth={1.6} aria-hidden="true" className="text-[#f1bd97]" />
              {contactInfo.location}
            </span>
            <span className="inline-flex items-center gap-2.5 before:size-1.75 before:rounded-full before:bg-[#6bd7a2] before:shadow-[0_0_10px_#6bd7a259]">
              Disponível para projetos
            </span>
          </figcaption>
        </figure>

        <div
          className={cn(
            'text-[clamp(1rem,1.26vw,1.1875rem)] leading-[1.65] text-pretty text-[#b5becb]',
            'min-[901px]:row-span-2 min-[901px]:max-w-[67ch]',
          )}
        >
          <p>
            Desde criança, eu desmontava eletrônicos para entender como funcionavam.
            Essa curiosidade me levou à informática e, mais tarde, ao desenvolvimento web.
          </p>
          <p className="mt-[1em]">
            Trabalhei como professor de informática, técnico e vendedor. O contato com clientes
            e a experiência com sistemas ERP me ajudaram a entender como a tecnologia pode facilitar
            a rotina de uma empresa.
          </p>
          <p className="mt-[1em]">
            Hoje desenvolvo sites e sistemas, presto suporte técnico e faço manutenção de computadores.
            Criei a UniwersoTech para reunir esses serviços e também atuo como freelancer.
          </p>
        </div>

        <section id="trajetoria" aria-labelledby="trajectory-title">
          <h3 id="trajectory-title" className="mb-3 text-sm leading-normal font-medium tracking-normal text-(--signal-muted)">
            Trajetória
          </h3>
          <ol className="border-t border-(--signal-line)">
            {experiences.map(({ period, title }) => (
              <li
                key={period}
                className={cn(
                  'grid grid-cols-[auto_1fr] items-baseline gap-4 border-b border-[#eff2f7]/10 py-3.5 text-sm',
                  'min-[581px]:gap-6 min-[581px]:text-base',
                  'transition-colors duration-260 hover:border-(--signal-blue)/35',
                )}
              >
                <span className="w-[7.5em] text-xs tabular-nums text-(--signal-blue) min-[581px]:text-sm">
                  {period}
                </span>
                <span className="font-medium text-pretty">{title}</span>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </section>
  )
}
