import Marquee, { type MarqueeProps } from 'react-fast-marquee'

const MarqueeTrack = (Marquee as typeof Marquee & { default?: typeof Marquee }).default ?? Marquee

export function DecorativeMarquee({ children, speed }: Pick<MarqueeProps, 'children' | 'speed'>) {
  return (
    <div aria-hidden="true">
      <MarqueeTrack speed={speed}>{children}</MarqueeTrack>
    </div>
  )
}
