import type { RefObject } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'

export function useHeroMotion(section: RefObject<HTMLElement | null>) {
  useGSAP(() => {
    const root = section.current
    const host = root?.querySelector<HTMLElement>('[data-scene]')
    if (!root || !host) return

    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference) and (min-width: 360px) and (min-height: 620px)', () => {
      let disposed = false
      let scene: { draw: (progress: number) => void; dispose: () => void } | undefined
      let timeline: gsap.core.Timeline | undefined
      const context = gsap.context(() => {}, root)
      void import('./systemScene').then(({ mountSystemScene }) => {
        if (disposed) return
        scene = mountSystemScene(host)
        if (!scene) return
        root.dataset.motion = 'on'
        context.add(() => {
          const playhead = { progress: 0 }
          const chapters = gsap.utils.selector(root)('[data-chapter]')
          const digital = gsap.utils.selector(root)('[data-digital]')
          const open = 'inset(0% 0% 0% 0%)'
          const closed = 'inset(100% 0% 0% 0%)'
          const exit = 'inset(0% 0% 100% 0%)'
          timeline = gsap.timeline({
            defaults: { ease: 'none' },
            scrollTrigger: { trigger: root, start: 'top top', end: 'bottom bottom', scrub: true },
          }).to(playhead, {
            progress: 1,
            duration: 1,
            onUpdate: () => {
              scene?.draw(playhead.progress)
              root.style.setProperty('--system-progress', String(playhead.progress))
            },
          }, 0)
          const cuts = [.15, .40, .82]
          cuts.forEach((at, index) => {
            timeline?.fromTo(chapters[index], { clipPath: open }, { clipPath: exit, yPercent: -10, duration: .065, immediateRender: false }, at)
              .fromTo(chapters[index + 1], { clipPath: closed, yPercent: 10 }, { clipPath: open, yPercent: 0, duration: .08 }, at + .035)
          })
          timeline
            .fromTo('[data-interface-trace]', { opacity: 0 }, { opacity: 1, duration: .07 }, .82)
            .fromTo(digital, { clipPath: 'inset(0 100% 0 0)', opacity: 0 }, { clipPath: open, opacity: 1, duration: .11 }, .865)
            .fromTo('[data-interface-exit]', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: .065 }, .935)
          timeline.scrollTrigger?.refresh()
        })
      }).catch(() => {
        scene?.dispose()
        context.revert()
        delete root.dataset.motion
      })

      return () => {
        disposed = true
        context.revert()
        scene?.dispose()
        root.style.removeProperty('--system-progress')
        delete root.dataset.motion
      }
    })
    return () => media.revert()
  }, { scope: section })
}
