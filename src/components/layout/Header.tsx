import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, ChevronDown } from 'lucide-react'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { WesleyMark } from '@/components/ui/icons'
import { followSection } from '@/lib/navigation'
import { navigationItems } from './navigationItems'
import { MobileMenu } from './MobileMenu'

const progressPath = 'M0 2H420l5-1h35l5 1h535'

export function Header() {
  const [active, setActive] = useState('#inicio')
  const [expanded, setExpanded] = useState('')
  const header = useRef<HTMLElement>(null)
  const progress = useRef<SVGPathElement>(null)

  useEffect(() => {
    const closeOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !header.current?.contains(event.target)) setExpanded('')
    }
    document.addEventListener('pointerdown', closeOutside)
    return () => document.removeEventListener('pointerdown', closeOutside)
  }, [])

  useGSAP(() => {
    const main = document.querySelector('main')
    if (!main) return

    const destinations = new Set(navigationItems.flatMap(({ href, children }) => [href, ...(children ?? []).map((child) => child.href)]))
    const sections = Array.from(main.querySelectorAll<HTMLElement>('section[id]'))
      .filter((section) => destinations.has('#' + section.id))
    let positions: number[] = []
    let current = ''
    const update = (trigger: ScrollTrigger) => {
      const y = trigger.scroll() ?? 0
      let index = positions.length - 1
      while (index > 0 && positions[index] > y + 140) index -= 1
      const id = sections[index]?.id ?? 'inicio'
      if (current !== id) {
        current = id
        setActive('#' + id)
      }
      if (header.current) {
        const scrolled = String(y > 24)
        if (header.current.dataset.scrolled !== scrolled) header.current.dataset.scrolled = scrolled
      }
      progress.current?.setAttribute('stroke-dashoffset', String(1 - trigger.progress))
    }
    const trigger = ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: update,
      onRefresh(trigger) {
        const y = trigger.scroll() ?? 0
        positions = sections.map((section) => section.getBoundingClientRect().top + y)
        update(trigger)
      },
    })

    // The hero can change the height of the page after the header has measured the sections.
    const observer = new ResizeObserver(() => trigger.refresh())
    observer.observe(main)
    return () => observer.disconnect()
  }, { scope: header })

  return (
    <header ref={header} className="phase-header">
      <div className="phase-header-inner">
        <a
          className="phase-brand"
          href="#inicio"
          onClick={followSection}
          aria-label="Wesley Saraiva, início"
          aria-current={active === '#inicio' ? 'location' : undefined}
        >
          <WesleyMark />
          <span>Wesley Saraiva</span>
        </a>
        <nav className="phase-desktop-nav" aria-label="Navegação principal">
          <ul>
            {navigationItems.slice(1, -1).map(({ href, label, children }) => (
              <li key={href} data-active={active === href || children?.some((child) => child.href === active)}
                onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget)) setExpanded('')
                }}
                onKeyDown={(event) => {
                  if (event.key !== 'Escape' || expanded !== href) return
                  setExpanded('')
                  event.currentTarget.querySelector('button')?.focus()
                }}>
                <a href={href} aria-current={active === href ? 'location' : undefined}
                  onClick={(event) => followSection(event, () => setExpanded(''))}>{label}</a>
                {children && (
                  <>
                    <button type="button" aria-expanded={expanded === href} aria-controls={`nav-${href.slice(1)}`}
                      aria-label={`Subseções de ${label}`} onClick={() => setExpanded(expanded === href ? '' : href)}>
                      <ChevronDown size={14} aria-hidden="true" />
                    </button>
                    <ul id={`nav-${href.slice(1)}`} className="phase-submenu" hidden={expanded !== href}>
                      {children.map((child) => (
                        <li key={child.href}>
                          <a href={child.href} aria-current={active === child.href ? 'location' : undefined}
                            onClick={(event) => followSection(event, () => setExpanded(''))}>{child.label}</a>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </li>
            ))}
          </ul>
        </nav>
        <a href="#contato" className="phase-contact-link" onClick={followSection}
          aria-current={active === '#contato' ? 'location' : undefined}>
          Contato <ArrowUpRight size={17} strokeWidth={1.75} aria-hidden="true" />
        </a>
        <MobileMenu active={active} />
      </div>
      <svg className="phase-nav-progress" viewBox="0 0 1000 4" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="phase-progress-gradient">
            <stop stopColor="#80baff" />
            <stop offset=".7" stopColor="#a3c9f6" />
            <stop offset="1" stopColor="#e9af87" />
          </linearGradient>
        </defs>
        <path d={progressPath} pathLength="1" />
        <path ref={progress} className="phase-nav-progress-fill" d={progressPath} pathLength="1" strokeDasharray="1" strokeDashoffset="1" />
      </svg>
    </header>
  )
}
