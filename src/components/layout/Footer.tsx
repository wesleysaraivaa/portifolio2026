import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ArrowUp, ArrowUpRight, MapPin } from 'lucide-react'
import { Github, Instagram, Linkedin, WesleyMark } from '@/components/ui/icons'
import { contactInfo, socialLinks } from '@/data/socialLinks'
import { followSection } from '@/lib/navigation'
import { cn } from '@/lib/utils'
import { navigationItems } from './navigationItems'

const iconMap = { Github, Linkedin, Instagram } as const
const footerLinks = navigationItems.filter(({ href }) => href !== '#inicio')

export function Footer() {
  const footer = useRef<HTMLElement>(null)

  useGSAP(() => {
    const media = gsap.matchMedia(footer)
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: footer.current, start: 'top bottom', end: 'bottom bottom', scrub: .4 },
      })
        .fromTo('.signal-grid', { yPercent: 4 }, { yPercent: -4 }, 0)
        .fromTo('[data-footer-line]', { scaleX: 0 }, { scaleX: 1 }, 0)
    })
    return () => media.revert()
  }, { scope: footer })

  return (
    <footer
      id="rodape"
      ref={footer}
      className={cn(
        'relative isolate overflow-clip font-[Geist_Variable,system-ui,sans-serif] text-(--signal-ink)',
        'bg-[radial-gradient(ellipse_at_12%_30%,#1c2d40,transparent_52%),radial-gradient(ellipse_at_92%_80%,#70442640,transparent_46%),linear-gradient(180deg,#09090b,#10151d_48%,#090b10)]',
        'shadow-[inset_0_1px_0_#cde2ff1a,inset_0_18px_48px_-24px_#000b]',
      )}
    >
      <div
        aria-hidden="true"
        className="signal-grid inset-[-5%_0]! mask-[radial-gradient(ellipse_68%_75%_at_16%_42%,#000,transparent)]!"
      />
      <div className="mx-auto max-w-[1720px] px-(--signal-gutter)">
        <div
          className={cn(
            'grid gap-y-5 py-9 min-[640px]:grid-cols-[minmax(0,1fr)_auto] min-[640px]:gap-x-8',
            'min-[640px]:py-[clamp(20px,6svh,48px)] min-[901px]:py-[min(clamp(48px,4vw,72px),7svh)]',
            'min-[901px]:grid-cols-[auto_auto_auto] min-[901px]:items-center min-[901px]:justify-between',
          )}
        >
          <div>
            <h2 className="flex items-center gap-3 text-[clamp(1.625rem,2.4vw,2.375rem)] leading-tight font-medium tracking-[-0.045em]">
              <WesleyMark className="h-auto w-[1.3em] shrink-0 text-(--signal-blue) drop-shadow-[0_3px_8px_#80baff40]" />
              Wesley Saraiva
            </h2>
            <p className="mt-2 text-sm text-[#c5cdd8] lg:text-base">
              Desenvolvedor web <span className="mx-1 text-(--signal-muted)">·</span> UniwersoTech
            </p>
            <p className="mt-3 flex items-center gap-2 text-sm text-(--signal-muted)">
              <MapPin size={16} strokeWidth={1.6} aria-hidden="true" className="text-[#f1bd97]" />
              {contactInfo.location}
            </p>
          </div>

          <nav aria-label="Links do rodapé" className="min-[640px]:max-[901px]:row-span-2">
            <ul className="grid grid-flow-col grid-cols-[1fr_1.25fr] grid-rows-3 gap-x-4 sm:grid-cols-[auto_auto] sm:gap-x-[clamp(36px,5vw,88px)]">
              {footerLinks.map(({ href, label }) => (
                <li key={href}>
                  <a
                    href={href}
                    onClick={followSection}
                    className={cn(
                      'relative inline-flex min-h-11 min-w-11 items-center text-sm font-medium text-[#c5cdd8] lg:text-[15px]',
                      'hover:text-(--signal-ink) focus-visible:outline-(--signal-blue)',
                      'after:absolute after:inset-x-0 after:bottom-1.5 after:h-px after:origin-left after:scale-x-0 after:bg-(--signal-blue)',
                      'hover:after:scale-x-100 focus-visible:after:scale-x-100',
                      'motion-safe:transition-colors motion-safe:after:transition-transform motion-safe:after:duration-300 motion-safe:after:ease-(--signal-ease)',
                    )}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <ul aria-label="Redes sociais" className="flex flex-wrap gap-x-4 min-[901px]:grid min-[901px]:min-w-34">
            {socialLinks.map(({ id, label, url, icon }) => {
              const Icon = iconMap[icon as keyof typeof iconMap]
              return (
                <li key={id}>
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      'group flex min-h-11 items-center gap-2 text-sm text-[#c5cdd8] min-[901px]:gap-2.5 lg:text-[15px]',
                      'hover:text-(--signal-blue) focus-visible:outline-(--signal-blue) motion-safe:transition-colors',
                    )}
                  >
                    {Icon && <Icon size={17} strokeWidth={1.6} aria-hidden="true" />}
                    {label}
                    <ArrowUpRight
                      aria-hidden="true"
                      size={15}
                      strokeWidth={1.6}
                      className={cn(
                        'ml-auto hidden text-(--signal-muted) group-hover:text-(--signal-blue) min-[901px]:block',
                        'motion-safe:transition-[translate,color] motion-safe:duration-250 motion-safe:ease-(--signal-ease)',
                        'motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5',
                      )}
                    />
                  </a>
                </li>
              )
            })}
          </ul>
        </div>

        <div aria-hidden="true" className="h-px bg-(--signal-line)">
          <div data-footer-line className="h-full origin-left bg-linear-to-r from-[#80baff99] via-[#80baff12] to-[#e9af8780]" />
        </div>

        <div className="flex items-center justify-between gap-2 py-5 text-xs min-[360px]:text-[13px] sm:py-[clamp(12px,3svh,24px)] sm:text-sm">
          <p className="leading-relaxed text-(--signal-muted)">
            © {new Date().getFullYear()} Wesley Saraiva. <span className="block sm:inline">Todos os direitos reservados.</span>
          </p>
          <a
            href="#inicio"
            onClick={followSection}
            className={cn(
              'group inline-flex shrink-0 items-center gap-2 font-medium sm:gap-3',
              'hover:text-[#f1bd97] focus-visible:outline-(--signal-blue) motion-safe:transition-colors',
            )}
          >
            <span className="text-right leading-tight max-[360px]:w-12">Voltar ao topo</span>
            <span
              className={cn(
                'grid size-11 place-items-center rounded-full border border-[#c9d7e8]/25 bg-[#171d26]',
                'shadow-[0_6px_18px_#0005,inset_0_1px_0_#ffffff0d] group-hover:border-[#f1bd97]/60',
                'motion-safe:transition-[background-color,border-color,box-shadow] motion-safe:duration-250',
                'group-hover:bg-[#241e1b] group-hover:shadow-[0_8px_20px_#0008,inset_0_1px_0_#ffffff0d]',
              )}
            >
              <ArrowUp
                size={20}
                strokeWidth={1.6}
                aria-hidden="true"
                className="motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-(--signal-ease) motion-safe:group-hover:-translate-y-0.5"
              />
            </span>
          </a>
        </div>
      </div>
    </footer>
  )
}
