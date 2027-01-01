import { useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { useForm, type UseFormRegisterReturn } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowUpRight, Check, ChevronDown, Loader2, Mail, Send } from 'lucide-react'
import { Github, Linkedin, Instagram } from '@/components/ui/icons'
import { socialLinks, contactInfo } from '@/data/socialLinks'
import { contactSchema, type ContactFormData, projectTypes } from '@/lib/validation'
import { cn } from '@/lib/utils'

const iconMap = { Github, Linkedin, Instagram } as const

const inputClass = cn(
  'block min-h-12 w-full min-w-0 rounded-md border border-[#b8d3f5]/20 bg-[#080b11]/60 px-3.5 py-2.5',
  'text-base leading-normal text-(--signal-ink) placeholder:text-[#929dab] shadow-[inset_0_2px_5px_#0003]',
  'hover:border-[#b8d3f5]/40 focus:border-(--signal-blue) focus:outline-none focus:ring-2 focus:ring-[#80baff]/20',
  'aria-invalid:border-[#f2a6a6] motion-safe:transition-[border-color,box-shadow] motion-safe:duration-200',
)

function FormField({
  field,
  label,
  error,
  placeholder,
  type = 'text',
  autoComplete,
}: {
  field: UseFormRegisterReturn<keyof ContactFormData>
  label: string
  error?: string
  placeholder?: string
  type?: 'text' | 'email' | 'tel'
  autoComplete?: string
}) {
  const { name } = field
  const id = 'contact-' + name
  const required = name !== 'whatsapp'
  const control = {
    ...field,
    id,
    required,
    'aria-invalid': !!error,
    'aria-describedby': error ? id + '-error' : undefined,
  }

  return (
    <div className={cn('min-w-0', (name === 'subject' || name === 'message') && 'sm:col-span-2')}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">
        {label}{' '}
        {required ? (
          <span aria-hidden="true" className="text-(--signal-blue)">*</span>
        ) : (
          <span className="font-normal text-(--signal-muted)">(opcional)</span>
        )}
      </label>
      {name === 'projectType' ? (
        <div className="relative">
          <select
            {...control}
            className={cn(inputClass, 'cursor-pointer appearance-none truncate pr-8 invalid:text-[#929dab]')}
          >
            <option value="">Selecione</option>
            {projectTypes.map(({ value, label }) => (
              <option key={value} value={value} className="bg-(--signal-panel) text-(--signal-ink)">
                {label}
              </option>
            ))}
          </select>
          <ChevronDown
            aria-hidden="true"
            size={17}
            className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-(--signal-muted)"
          />
        </div>
      ) : name === 'message' ? (
        <textarea {...control} rows={4} placeholder={placeholder} className={cn(inputClass, 'resize-y')} />
      ) : (
        <input {...control} type={type} autoComplete={autoComplete} placeholder={placeholder} className={inputClass} />
      )}
      {error && (
        <p id={id + '-error'} className="mt-1.5 text-sm text-[#ffb3af]" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}

function ContactForm() {
  const [submitted, setSubmitted] = useState(false)
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactFormData>({ resolver: zodResolver(contactSchema) })

  const field = (name: keyof ContactFormData) => ({ field: register(name), error: errors[name]?.message })

  const onSubmit = async (data: ContactFormData) => {
    // TODO: Integrar o formulário ao serviço de envio definido para produção (ex: EmailJS / Resend).
    await new Promise((r) => setTimeout(r, 1000))
    console.log('[FORMULÁRIO DE CONTATO]', data)
    setSubmitted(true)
    reset()
    setTimeout(() => setSubmitted(false), 6000)
  }

  return (
    <div
      className={cn(
        'relative min-w-0 rounded-xl border border-[#b8d3f5]/20 p-4 min-[380px]:p-5 sm:p-6 xl:p-9',
        'bg-[radial-gradient(ellipse_at_8%_0%,#36475c66,transparent_65%),linear-gradient(145deg,#171e28,#10131b_76%)]',
        'shadow-[0_24px_64px_-18px_#000b,0_6px_16px_#0003,inset_0_1px_0_#ffffff0d]',
        'focus-within:border-[#80baff]/40 motion-safe:transition-colors motion-safe:duration-300',
      )}
    >
      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        aria-label="Formulário de contato"
        className={cn(
          'grid gap-4 sm:grid-cols-[minmax(0,1fr)_minmax(244px,1fr)] xl:gap-x-5',
          submitted && 'invisible',
        )}
      >
        <FormField {...field('name')} label="Nome" placeholder="Seu nome" autoComplete="name" />
        <FormField {...field('email')} label="E-mail" type="email" placeholder="voce@exemplo.com" autoComplete="email" />
        <FormField {...field('whatsapp')} label="WhatsApp" type="tel" placeholder="(00) 00000-0000" autoComplete="tel" />
        <FormField {...field('projectType')} label="Tipo de projeto" />
        <FormField {...field('subject')} label="Assunto" placeholder="Do que se trata?" />
        <FormField {...field('message')} label="Mensagem" placeholder="Conte um pouco sobre o que você precisa..." />
        <button
          type="submit"
          disabled={isSubmitting}
          aria-busy={isSubmitting}
          className={cn(
            'group mt-1 inline-flex min-h-12 cursor-pointer items-center justify-center gap-3 rounded-md bg-(--signal-ink)',
            'text-sm font-semibold text-(--signal-bg) shadow-[0_6px_18px_#0004] sm:col-span-2',
            'hover:bg-white hover:shadow-[0_9px_24px_#0006] focus-visible:outline-(--signal-blue) disabled:cursor-wait disabled:opacity-70',
            'motion-safe:transition-[translate,background-color,box-shadow] motion-safe:duration-250 motion-safe:ease-(--signal-ease)',
            'motion-safe:enabled:hover:-translate-y-0.5 motion-safe:enabled:active:translate-y-0',
          )}
        >
          {isSubmitting ? (
            <>
              Enviando…
              <Loader2 size={18} aria-hidden="true" className="motion-safe:animate-spin" />
            </>
          ) : (
            <>
              Enviar mensagem
              <Send
                size={17}
                aria-hidden="true"
                className="motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
              />
            </>
          )}
        </button>
      </form>
      <div role="status" className="pointer-events-none absolute inset-0 grid place-items-center p-4">
        {submitted && (
          <div className="flex flex-col items-center gap-3 text-center motion-safe:transition-opacity motion-safe:duration-300 motion-safe:starting:opacity-0">
            <Check size={36} strokeWidth={1.5} className="text-[#6bd7a2]" aria-hidden="true" />
            <h3 className="text-2xl font-medium tracking-tight">Mensagem enviada!</h3>
            <p className="text-(--signal-muted)">Vou responder em breve. Obrigado pelo contato.</p>
          </div>
        )}
      </div>
    </div>
  )
}

export function Contact() {
  const section = useRef<HTMLElement>(null)

  useGSAP(() => {
    const media = gsap.matchMedia(section)
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: section.current, start: 'top bottom', end: 'bottom top', scrub: .4 },
      })
        .fromTo('.signal-grid', { yPercent: -3 }, { yPercent: 3 }, 0)
        .fromTo('[data-contact-map]', { y: 14 }, { y: -14 }, 0)
    })
    return () => media.revert()
  }, { scope: section })

  return (
    <section
      id="contato"
      ref={section}
      aria-labelledby="contact-title"
      className={cn(
        'relative isolate overflow-clip font-[Geist_Variable,system-ui,sans-serif] text-(--signal-ink)',
        'bg-[radial-gradient(ellipse_at_18%_46%,#1b2c3e,transparent_55%),radial-gradient(ellipse_at_90%_64%,#60402a47,transparent_48%),linear-gradient(180deg,#09090b,#0e131c_52%,#09090b)]',
      )}
    >
      <div aria-hidden="true" className="signal-grid inset-[-4%_0]! mask-[radial-gradient(ellipse_68%_64%_at_60%_48%,#000,transparent)]!" />
      <div
        className={cn(
          'mx-auto grid max-w-[1720px] px-(--signal-gutter) py-[clamp(48px,8vw,72px)]',
          'min-[901px]:grid-cols-[minmax(0,1fr)_minmax(488px,1.12fr)] min-[901px]:gap-x-[min(4vw,80px)]',
          'min-[901px]:py-[clamp(64px,5.8vw,100px)]',
        )}
      >
        <div className="flex min-w-0 flex-col">
          <div className="relative z-1 grid gap-5 min-[701px]:max-[901px]:grid-cols-2 min-[701px]:max-[901px]:items-center min-[901px]:gap-8">
            <header>
              <p className="flex items-start gap-2.5 text-[13px] font-medium text-[#c5cdd8] sm:text-sm">
                <span aria-hidden="true" className="mt-1.5 size-2 shrink-0 rounded-full bg-[#6bd7a2] shadow-[0_0_12px_#6bd7a280]" />
                <span className="text-balance">{contactInfo.availability}</span>
              </p>
              <h2
                id="contact-title"
                className="mt-4 text-[clamp(2.625rem,6vw,5rem)] leading-[1.04] font-medium tracking-[-0.052em]"
              >
                Contato
              </h2>
              <p className="mt-4 max-w-[36ch] text-[clamp(1rem,1.35vw,1.25rem)] leading-relaxed text-pretty text-[#b5becb]">
                Tem um projeto em mente ou precisa de suporte? Me conte como posso ajudar.
              </p>
            </header>

            <div>
              <a
                href={'mailto:' + contactInfo.email}
                className={cn(
                  'group inline-flex min-h-11 max-w-full items-center gap-2.5 text-[clamp(1rem,1.7vw,1.5rem)] font-medium tracking-[-0.02em]',
                  'hover:text-(--signal-blue) focus-visible:outline-(--signal-blue) motion-safe:transition-colors',
                )}
              >
                <Mail size={20} strokeWidth={1.6} aria-hidden="true" className="shrink-0 text-(--signal-blue)" />
                <span className="wrap-anywhere">{contactInfo.email}</span>
                <ArrowUpRight
                  size={18}
                  strokeWidth={1.6}
                  aria-hidden="true"
                  className="shrink-0 text-(--signal-blue) motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                />
              </a>

              <nav aria-label="Redes sociais" className="mt-2 flex flex-wrap gap-x-4 min-[960px]:gap-x-6">
                {socialLinks.map(({ id, url, label, icon }) => {
                  const Icon = iconMap[icon as keyof typeof iconMap]
                  return (
                    <a
                      key={id}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(
                        'inline-flex min-h-11 items-center gap-2 text-sm font-medium text-[#c5cdd8]',
                        'hover:text-(--signal-blue) focus-visible:outline-(--signal-blue)',
                        'motion-safe:transition-[translate,color] motion-safe:duration-250 motion-safe:ease-(--signal-ease) motion-safe:hover:-translate-y-0.5',
                      )}
                    >
                      <Icon size={17} strokeWidth={1.6} aria-hidden="true" />
                      {label}
                    </a>
                  )
                })}
              </nav>
            </div>
          </div>

          <div className="relative flex min-h-28 flex-1 items-center min-[901px]:min-h-44">
            <div data-contact-map className="relative ml-[clamp(16px,9vw,136px)]">
              {/* Relevo de Ubajara a partir dos dados SRTM do USGS, via Mapzen. */}
              <img
                src="/ubajara.webp"
                alt=""
                width="1800"
                height="1080"
                loading="lazy"
                decoding="async"
                className={cn(
                  'pointer-events-none absolute top-1/2 left-1 -z-1 w-[clamp(580px,68vw,1120px)] max-w-none -translate-x-[30%] -translate-y-1/2',
                  'mask-intersect mask-[radial-gradient(ellipse_65%_38%_at_38%_50%,#000_14%,#0009_55%,transparent_98%),linear-gradient(90deg,transparent,#000_14%)]',
                )}
              />
              <p className="flex items-center gap-4 text-sm font-medium text-[#e2e7ef]">
                <span
                  aria-hidden="true"
                  className={cn(
                    'relative size-2.5 rounded-full bg-[#f3bc94] shadow-[0_0_16px_#efa57299]',
                    'before:absolute before:-inset-1.5 before:rounded-full before:border before:border-[#f3bc94]/60',
                    'after:absolute after:-inset-3 after:rounded-full after:border after:border-[#f3bc94]/20',
                  )}
                />
                {contactInfo.location}
              </p>
            </div>
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  )
}
