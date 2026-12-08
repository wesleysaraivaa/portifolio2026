import { useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { setScrollController } from './navigation'

gsap.registerPlugin(ScrollTrigger, useGSAP)

export function usePageScroll() {
  useEffect(() => {
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)', () => {
      const lenis = new Lenis({ autoRaf: false, smoothWheel: true, syncTouch: false })
      const tick = (seconds: number) => lenis.raf(seconds * 1000)
      const unsubscribe = lenis.on('scroll', ScrollTrigger.update)
      gsap.ticker.add(tick)
      gsap.ticker.lagSmoothing(0)
      setScrollController((target, immediate) => lenis.scrollTo(target, { immediate }))
      return () => {
        setScrollController(undefined)
        gsap.ticker.remove(tick)
        unsubscribe()
        lenis.destroy()
        gsap.ticker.lagSmoothing(500, 33)
      }
    })
    return () => media.revert()
  }, [])
}
