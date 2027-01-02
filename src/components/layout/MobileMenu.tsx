import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { Github, Instagram, Linkedin, WesleyMark } from '@/components/ui/icons'
import { socialLinks } from '@/data/socialLinks'
import { followSection } from '@/lib/navigation'
import { navigationItems } from './navigationItems'

const iconMap = { Github, Linkedin, Instagram } as const

export function MobileMenu({ active }: { active: string }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const compact = matchMedia('(max-width: 960px)')
    const onResize = () => {
      const panel = dialog.current
      if (compact.matches || !panel?.open) return
      panel.close()
      panel.closest('header')?.querySelector<HTMLAnchorElement>('a[aria-current]')?.focus({ preventScroll: true })
    }
    compact.addEventListener('change', onResize)
    return () => compact.removeEventListener('change', onResize)
  }, [])

  const closeMenu = () => dialog.current?.close()

  return (
    <div className="phase-mobile-nav">
      <button
        type="button"
        className="phase-menu-button"
        aria-label="Menu"
        aria-haspopup="dialog"
        aria-controls="phase-menu"
        aria-expanded={open}
        onClick={() => {
          dialog.current?.showModal()
          setOpen(true)
        }}
      >
        <span>Menu</span>
        <Menu size={19} strokeWidth={1.75} aria-hidden="true" />
      </button>
      <dialog
        ref={dialog}
        className="phase-menu"
        id="phase-menu"
        aria-labelledby="phase-menu-title"
        data-lenis-prevent
        onClose={() => setOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeMenu()
        }}
      >
        <div className="phase-menu-panel">
          <div aria-hidden="true" className="signal-grid" />
          <div className="phase-menu-heading">
            <p id="phase-menu-title"><WesleyMark /> Navegação</p>
            <button type="button" className="phase-menu-button" onClick={closeMenu}>
              Fechar <X size={17} aria-hidden="true" />
            </button>
          </div>
          <nav aria-label="Navegação principal">
            <ul className="phase-menu-list">
              {navigationItems.map(({ href, label, children }) => (
                <li key={href}>
                  <a
                    href={href}
                    aria-current={active === href ? 'location' : undefined}
                    onClick={(event) => followSection(event, closeMenu)}
                  >
                    {label}
                    {href === '#contato' && <ArrowUpRight size={20} strokeWidth={1.6} aria-hidden="true" />}
                  </a>
                  {children && (
                    <ul className="phase-mobile-sublinks">
                      {children.map((child) => (
                        <li key={child.href}>
                          <a href={child.href} aria-current={active === child.href ? 'location' : undefined}
                            onClick={(event) => followSection(event, closeMenu)}>{child.label}</a>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </nav>
          <ul className="phase-menu-socials" aria-label="Redes sociais">
            {socialLinks.map(({ id, label, url, icon }) => {
              const Icon = iconMap[icon as keyof typeof iconMap]
              return (
                <li key={id}>
                  <a href={url} target="_blank" rel="noopener noreferrer">
                    {Icon && <Icon size={17} strokeWidth={1.6} aria-hidden="true" />}
                    {label}
                  </a>
                </li>
              )
            })}
          </ul>
        </div>
      </dialog>
    </div>
  )
}
