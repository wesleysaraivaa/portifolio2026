import type { MouseEvent } from 'react'

let scrollController: ((target: HTMLElement) => void) | undefined

export function setScrollController(controller: typeof scrollController) {
  scrollController = controller
}

export function scrollToSection(sectionId: string): void {
  const target = document.getElementById(sectionId.replace(/^#/, ''))
  if (!target) return
  if (scrollController) scrollController(target)
  else target.scrollIntoView({ behavior: 'instant', block: 'start' })
}

export function followSection(event: MouseEvent<HTMLAnchorElement>, onNavigate?: () => void) {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  const hash = event.currentTarget.hash
  const target = document.getElementById(hash.slice(1))
  if (!target) return
  event.preventDefault()
  onNavigate?.()
  if (!target.hasAttribute('tabindex')) target.tabIndex = -1
  target.focus({ preventScroll: true })
  if (location.hash !== hash) history.pushState(null, '', hash)
  scrollToSection(hash)
}
