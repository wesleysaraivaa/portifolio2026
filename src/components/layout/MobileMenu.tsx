import { useEffect, useRef } from 'react'
import { Menu, X } from 'lucide-react'
import { socialLinks } from '@/data/socialLinks'
import { followSection } from '@/lib/navigation'
import { navigationItems } from './navigationItems'

export function MobileMenu({ active }: { active: string }) {
  const dialog = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const wide = matchMedia('(min-width: 961px)')
    const close = () => {
      if (wide.matches) dialog.current?.close()
    }
    wide.addEventListener('change', close)
    return () => wide.removeEventListener('change', close)
  }, [])

  return (
    <div className="phase-mobile-nav">
      <button type="button" className="phase-menu-button" aria-haspopup="dialog" aria-controls="phase-menu"
        onClick={() => dialog.current?.showModal()}>
        Menu <Menu size={17} aria-hidden="true" />
      </button>
      <dialog ref={dialog} className="phase-menu" id="phase-menu" aria-labelledby="phase-menu-title">
        <div className="phase-menu-heading">
          <p id="phase-menu-title">Navegação</p>
          <button type="button" className="phase-menu-button" onClick={() => dialog.current?.close()}>
            Fechar <X size={17} aria-hidden="true" />
          </button>
        </div>
        <nav aria-label="Navegação principal">
          <ul className="phase-menu-list">
            {navigationItems.map(({ href, label, children }) => (
              <li key={href}>
                <a href={href} aria-current={active === href ? 'location' : undefined}
                  onClick={(event) => followSection(event, () => dialog.current?.close())}>{label}</a>
                {children && (
                  <ul className="phase-mobile-sublinks">
                    {children.map((child) => (
                      <li key={child.href}>
                        <a href={child.href} aria-current={active === child.href ? 'location' : undefined}
                          onClick={(event) => followSection(event, () => dialog.current?.close())}>{child.label}</a>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>
        <ul className="phase-menu-socials">
          {socialLinks.map((link) => <li key={link.id}><a href={link.url} target="_blank" rel="noopener noreferrer">{link.label}</a></li>)}
        </ul>
      </dialog>
    </div>
  )
}
