import { ChevronDown } from 'lucide-react'
import { educations } from '@/data/education'
import { cn } from '@/lib/utils'

export function Education() {
  return (
    <section id="formacao" aria-labelledby="education-title">
      <h3 id="education-title" className="mb-3 text-sm leading-normal font-medium tracking-normal text-(--signal-muted)">
        Formação
      </h3>
      <ul className="border-t border-(--signal-line)">
        {educations.map(({ id, degree, institution, period, type, description }) => (
          <li key={id} className="border-b border-[#eff2f7]/10 transition-colors hover:border-(--signal-blue)/35">
            <details className="group">
              <summary
                className={cn(
                  'flex cursor-pointer list-none items-center justify-between gap-3 py-3.5',
                  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--signal-blue)',
                  '[&::-webkit-details-marker]:hidden',
                )}
              >
                <span className="grid gap-1.5">
                  <span className="text-sm font-medium text-pretty min-[581px]:text-base">{degree}</span>
                  <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-[13px] text-(--signal-muted)">
                    <span className="tabular-nums text-(--signal-blue)">{period}</span>
                    {institution}
                  </span>
                </span>
                <ChevronDown
                  aria-hidden="true"
                  size={17}
                  strokeWidth={1.5}
                  className="shrink-0 text-(--signal-muted) group-hover:text-(--signal-blue) group-open:rotate-180 motion-safe:transition-transform motion-safe:duration-250"
                />
              </summary>
              <p className="pt-1 pb-4 text-sm leading-relaxed text-pretty text-[#b5becb]">
                <span className="mb-1 block font-medium text-(--signal-ink)">{type}</span>
                {description}
              </p>
            </details>
          </li>
        ))}
      </ul>
    </section>
  )
}
