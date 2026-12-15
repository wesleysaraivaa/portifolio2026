import { DecorativeMarquee } from '@/components/shared/DecorativeMarquee'

const technologies = [
  'HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Next.js',
  'Node.js', 'Tailwind CSS', 'PostgreSQL', 'Supabase',
  'Git', 'GitHub',
]

export function TechMarquee() {
  return (
    <section
      aria-label="Tecnologias"
      className="w-full bg-[#0f0f12] py-5 overflow-hidden border-y border-[#27272a]"
    >
      <ul className="sr-only">
        {technologies.map((t) => <li key={t}>{t}</li>)}
      </ul>

      <DecorativeMarquee speed={60}>
        {technologies.map((tech, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-6 mx-6 text-base font-medium uppercase tracking-[0.15em] text-[#71717a]"
          >
            {tech}
            <span className="text-brand-500" aria-hidden="true">·</span>
          </span>
        ))}
      </DecorativeMarquee>
    </section>
  )
}
