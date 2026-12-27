import { useRef, type RefObject } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { jumpToScrollPosition } from '@/lib/navigation'

type HeroView = 'hardware' | 'interface'
export type HeroPhase = HeroView | 'trace'

const assemblyEnd = .51
const traceStart = .65
const interfaceStart = .84
const boardAssembled = .69
const boardSignalSent = .83

// The inner route starts where the outline closes, 68% down the left edge.
const frameContour = [
  [0, .68], [0, .3], [0, 0], [.3, 0], [.66, 0], [1, 0],
  [1, .36], [1, .7], [1, 1], [.55, 1], [0, 1], [0, .68],
] as const

export function useHeroMotion(
  section: RefObject<HTMLElement | null>,
  setPhase: (phase: HeroPhase) => void,
) {
  const activeTrigger = useRef<ScrollTrigger | null>(null)

  useGSAP(() => {
    const root = section.current
    const stage = root?.querySelector<HTMLElement>('.signal-stage')
    const visual = root?.querySelector<HTMLElement>('.signal-visual')
    const host = visual?.querySelector<HTMLElement>('[data-scene]')
    const preview = visual?.querySelector<HTMLElement>('#signal-interface-preview')
    const outline = visual?.querySelector<SVGPolylineElement>('[data-hero-outline]')
    const posterTrace = visual?.querySelector<SVGPathElement>('[data-board-trace]')
    if (!root || !stage || !visual || !host || !preview || !outline || !posterTrace) return

    const startMotion = () => {
      let disposed = false
      let sceneRequested = false
      let scene: ReturnType<typeof import('./systemScene').mountSystemScene>
      let activePhase: HeroPhase = 'hardware'
      let lastBoardProgress = -1
      let resizeFrame = 0
      let framePoints: [number, number][] = []
      let posterPoints: [number, number][] = []
      const playhead = { progress: 0 }
      const easeTrace = gsap.parseEase('sine.inOut')
      root.dataset.motion = 'on'
      setPhase('hardware')

      function drawBoard() {
        if (!scene) return
        const progress = playhead.progress < assemblyEnd
          ? gsap.utils.mapRange(0, assemblyEnd, 0, boardAssembled, playhead.progress)
          : gsap.utils.mapRange(assemblyEnd, traceStart, boardAssembled, boardSignalSent, Math.min(playhead.progress, traceStart))
        if (progress === lastBoardProgress) return
        lastBoardProgress = progress
        scene.draw(progress)
      }

      const measureOutline = () => {
        const { width, height, left, top } = visual.getBoundingClientRect()
        if (!width || !height) return
        const { offsetLeft, offsetTop, offsetWidth, offsetHeight } = preview
        framePoints = frameContour.map(([x, y]) => [
          (offsetLeft + x * offsetWidth) / width,
          (offsetTop + y * offsetHeight) / height,
        ])

        const matrix = posterTrace.getScreenCTM()
        if (!matrix) return
        const length = posterTrace.getTotalLength()
        posterPoints = frameContour.map((_, index) => {
          const point = posterTrace.getPointAtLength(length * index / (frameContour.length - 1)).matrixTransform(matrix)
          return [(point.x - left) / width, (point.y - top) / height]
        })
      }

      const drawOutline = () => {
        if (playhead.progress < traceStart || !framePoints.length) return
        const points = scene?.projectTrace() ?? posterPoints
        const morph = easeTrace(gsap.utils.clamp(0, 1, (playhead.progress - traceStart) / (interfaceStart - traceStart)))
        outline.setAttribute('points', framePoints.map(([x, y], index) => {
          const [startX, startY] = points[index] ?? [x, y]
          return `${(startX + (x - startX) * morph) * 1000},${(startY + (y - startY) * morph) * 1000}`
        }).join(' '))
      }

      const loadSceneOnScroll = () => {
        if (sceneRequested || playhead.progress < .025 || playhead.progress >= assemblyEnd) return
        if (typeof WebGL2RenderingContext === 'undefined') return

        sceneRequested = true
        void import('./systemScene').then(({ mountSystemScene }) => {
          if (disposed || playhead.progress >= assemblyEnd) return
          scene = mountSystemScene(host)
          drawBoard()
        }).catch(() => {
          // The SVG board remains visible if WebGL is unavailable.
        })
      }

      measureOutline()
      const observer = new ResizeObserver(() => {
        cancelAnimationFrame(resizeFrame)
        resizeFrame = requestAnimationFrame(() => {
          measureOutline()
          drawOutline()
        })
      })
      observer.observe(visual)
      observer.observe(preview)

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: 'top top',
          end: () => `+=${root.offsetHeight - stage.offsetHeight}`,
          scrub: .22,
        },
      }).to(playhead, {
        progress: 1,
        duration: 1,
        ease: 'none',
        onUpdate: () => {
          loadSceneOnScroll()
          drawBoard()
          drawOutline()

          const nextPhase = playhead.progress >= interfaceStart ? 'interface' : playhead.progress >= traceStart ? 'trace' : 'hardware'
          if (nextPhase === activePhase) return
          activePhase = nextPhase
          setPhase(nextPhase)
        },
      }, 0)
        .to('.signal-grid', { yPercent: -4, duration: 1, ease: 'none' }, 0)
        .to('[data-board-processor]', { x: 0, y: 0, duration: .195, ease: 'sine.inOut' }, .025)
        .from('[data-board-trace]', { strokeDashoffset: 1, duration: traceStart - assemblyEnd, ease: 'none' }, assemblyEnd)
        .to('.signal-outline', { opacity: 1, duration: .045, ease: 'sine.out' }, traceStart)
        .to('.signal-hardware', { opacity: 0, duration: interfaceStart - traceStart, ease: 'sine.inOut' }, traceStart)
        .to('.signal-outline', { opacity: 0, duration: .08, ease: 'sine.inOut' }, interfaceStart)
        .fromTo('[data-interface-route]', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: .14, ease: 'sine.inOut' }, interfaceStart)
        .from('[data-hero-progress]', { scaleX: 0, ease: 'none', duration: 1 }, 0)

      gsap.utils.toArray<SVGGElement>('[data-board-part]', root).forEach((part, index) => {
        timeline.from(part, { y: -40, opacity: 0, duration: .10, ease: 'sine.out' }, .20 + index * .10)
      })
      timeline.scrollTrigger?.refresh()
      activeTrigger.current = timeline.scrollTrigger ?? null

      return () => {
        activeTrigger.current = null
        disposed = true
        observer.disconnect()
        cancelAnimationFrame(resizeFrame)
        scene?.dispose()
        outline.removeAttribute('points')
        delete root.dataset.motion
        setPhase(activePhase === 'interface' ? 'interface' : 'hardware')
      }
    }

    const media = gsap.matchMedia(root)
    media.add('(prefers-reduced-motion: no-preference)', () => {
      let motionContext: gsap.Context | undefined
      let fitFrame = 0

      const syncMotionToLayout = () => {
        const stageHeight = Math.max(stage.offsetHeight, stage.scrollHeight)
        // The stage's 100svh minimum stays stable as the mobile browser bars move.
        const viewportHeight = Number.parseFloat(getComputedStyle(stage).minHeight)
        const fitsViewport = stageHeight > 0 && stageHeight <= viewportHeight + 1
        if (fitsViewport) {
          motionContext ??= gsap.context(startMotion, root)
        } else if (motionContext) {
          motionContext.revert()
          motionContext = undefined
        }
      }

      const scheduleLayoutCheck = () => {
        cancelAnimationFrame(fitFrame)
        fitFrame = requestAnimationFrame(syncMotionToLayout)
      }

      const observer = new ResizeObserver(scheduleLayoutCheck)
      observer.observe(stage)
      window.addEventListener('resize', scheduleLayoutCheck)
      syncMotionToLayout()

      return () => {
        observer.disconnect()
        window.removeEventListener('resize', scheduleLayoutCheck)
        cancelAnimationFrame(fitFrame)
        motionContext?.revert()
      }
    })

    return () => media.revert()
  }, { scope: section })

  return (view: HeroView) => {
    const trigger = activeTrigger.current
    if (!trigger) {
      setPhase(view)
      return
    }

    jumpToScrollPosition(view === 'interface' ? trigger.end - 1 : trigger.start)
    ScrollTrigger.update()
    trigger.getTween()?.progress(1)
  }
}
