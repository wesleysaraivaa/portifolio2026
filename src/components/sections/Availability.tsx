import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ArrowUpRight, FileText } from 'lucide-react'
import { Linkedin } from '@/components/ui/icons'
import { socialLinks } from '@/data/socialLinks'
import { followSection } from '@/lib/navigation'
import { cn } from '@/lib/utils'

const linkedin = socialLinks.find((link) => link.id === 'linkedin')

export function Availability() {
  const section = useRef<HTMLElement>(null)

  useGSAP(() => {
    const media = gsap.matchMedia(section)
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: section.current, start: 'top bottom', end: 'bottom top', scrub: .4 },
      })
        .fromTo('.signal-grid', { yPercent: -3 }, { yPercent: 3 }, 0)
        .fromTo('[data-availability-board]', { yPercent: 5 }, { yPercent: -5 }, 0)
    })
    return () => media.revert()
  }, { scope: section })

  return (
    <section
      id="disponibilidade"
      ref={section}
      aria-labelledby="availability-title"
      className={cn(
        'relative isolate overflow-clip font-[Geist_Variable,system-ui,sans-serif] text-(--signal-ink)',
        'bg-[radial-gradient(ellipse_at_82%_50%,#2c3845,transparent_62%),linear-gradient(165deg,#09090b,#101720_60%,#090b10)]',
      )}
    >
      <div
        aria-hidden="true"
        className="signal-grid inset-[-4%_0]! mask-[radial-gradient(ellipse_58%_65%_at_46%_52%,#000,transparent)]!"
      />
      <div
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute inset-y-0 right-0 -z-1 w-full',
          'mask-[linear-gradient(180deg,transparent_8%,#000_78%)]',
          'min-[701px]:w-[66%] min-[701px]:mask-[linear-gradient(90deg,transparent,#000_64%)]',
        )}
      >
        <img
          data-availability-board
          src="/availability-board.webp"
          alt=""
          width="1600"
          height="960"
          loading="lazy"
          decoding="async"
          className="absolute -inset-y-[6%] h-[112%] w-full object-cover object-[65%_50%] saturate-[.65]"
        />
        <div
          className={cn(
            'absolute inset-0 bg-[linear-gradient(160deg,#0a0d12f5,#0a0d12db_65%,#0a0d124d_92%)]',
            'min-[701px]:bg-[linear-gradient(90deg,#0a0d12f5,#0a0d12b3_40%,#0a0d1226_85%)]',
            'after:absolute after:inset-0 after:bg-[radial-gradient(ellipse_at_92%_55%,#c57f481a,transparent_42%),linear-gradient(180deg,#09090b,transparent_35%,transparent_78%,#090b10)]',
          )}
        />
      </div>

      <div className="mx-auto max-w-[1720px] px-(--signal-gutter) py-[clamp(64px,9vw,144px)] max-[701px]:pb-28">
        <p className="flex items-center gap-2.5 text-sm font-medium text-[#c5cdd8]">
          <span aria-hidden="true" className="size-2 rounded-full bg-[#6bd7a2] shadow-[0_0_12px_#6bd7a280]" />
          Disponível para novos projetos
        </p>
        <h2
          id="availability-title"
          className="mt-5 text-[clamp(2.125rem,10vw,2.5rem)] leading-[1.04] font-medium tracking-[-0.052em] text-balance sm:text-[clamp(2.5rem,6vw,5.25rem)]"
        >
          Vamos criar algo?
        </h2>
        <p
          className={cn(
            'mt-5 max-w-[48ch] text-[clamp(1rem,1.3vw,1.1875rem)] leading-relaxed text-pretty text-[#b5becb]',
            'min-[701px]:max-w-[min(48ch,52%)]',
          )}
        >
          Estou aberto a oportunidades profissionais, projetos freelance e parcerias em desenvolvimento web e suporte técnico.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-3 text-sm font-medium min-[360px]:gap-x-6">
          <a
            href="#contato"
            onClick={(event) => followSection(event)}
            className={cn(
              'group inline-flex min-h-12 items-center gap-2 rounded-md bg-(--signal-ink) px-3 text-(--signal-bg) shadow-[0_6px_18px_#0004]',
              'focus-visible:outline-(--signal-blue) hover:bg-white hover:shadow-[0_9px_24px_#0006]',
              'motion-safe:transition-[translate,background-color,box-shadow] motion-safe:duration-250 motion-safe:ease-(--signal-ease)',
              'motion-safe:hover:-translate-y-0.5 motion-safe:focus-visible:-translate-y-0.5 min-[360px]:gap-3 min-[360px]:px-4 min-[640px]:px-5',
            )}
          >
            Entrar em contato
            <ArrowUpRight
              size={18}
              strokeWidth={1.5}
              aria-hidden="true"
              className="motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
            />
          </a>
          {linkedin && (
            <a
              href={linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 text-(--signal-ink) hover:text-(--signal-blue) focus-visible:outline-(--signal-blue) motion-safe:transition-colors"
            >
              <Linkedin size={17} aria-hidden="true" />
              {linkedin.label}
            </a>
          )}
        </div>
        <p className="mt-5 flex items-center gap-2 text-[13px] text-(--signal-muted)">
          <FileText size={15} strokeWidth={1.5} aria-hidden="true" />
          Currículo em PDF em breve.
        </p>
      </div>
    </section>
  )
}
