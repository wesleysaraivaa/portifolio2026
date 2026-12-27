import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import {
  ClipboardCheck,
  MessagesSquare,
  MonitorSmartphone,
  SlidersHorizontal,
} from "lucide-react";
import { cn } from "@/lib/utils";

const differentials = [
  {
    title: "Atendimento próximo",
    icon: MessagesSquare,
    description:
      "Escuto o que você precisa e explico cada decisão e os próximos passos em linguagem simples.",
  },
  {
    title: "Soluções sob medida",
    icon: SlidersHorizontal,
    description:
      "No cardápio da UniwersoTech, o cliente escolhe as sobremesas e envia o pedido pelo WhatsApp.",
  },
  {
    title: "Experiência de uso",
    icon: MonitorSmartphone,
    description:
      "Testo no celular e no computador se é fácil encontrar um serviço e concluir um pedido.",
  },
  {
    title: "Compromisso com a entrega",
    icon: ClipboardCheck,
    description:
      "Estudo novas ferramentas e reservo tempo para revisar e testar o projeto antes do prazo combinado.",
  },
];

export function Differentials() {
  const section = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia(section);
      media.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(".signal-grid", { yPercent: 3 }, {
          yPercent: -3,
          ease: "none",
          scrollTrigger: {
            trigger: section.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.4,
          },
        });
      });
      return () => media.revert();
    },
    { scope: section },
  );

  return (
    <section
      id="diferenciais"
      ref={section}
      aria-labelledby="differentials-title"
      className={cn(
        "relative isolate overflow-clip font-[Geist_Variable,system-ui,sans-serif] text-(--signal-ink)",
        "bg-[radial-gradient(ellipse_at_15%_38%,#1a2a3b,transparent_58%),radial-gradient(ellipse_at_90%_42%,#67422b4d,transparent_47%),linear-gradient(180deg,#090b10,#10151d_52%,#09090b)]",
      )}
    >
      <div
        aria-hidden="true"
        className="signal-grid inset-[-4%_0]! mask-[radial-gradient(ellipse_65%_62%_at_42%_45%,#000,transparent)]!"
      />
      <div
        className={cn(
          "mx-auto max-w-[1720px] px-(--signal-gutter) py-[clamp(48px,9vw,72px)]",
          "min-[901px]:py-[clamp(64px,6vw,110px)]",
        )}
      >
        <header className="grid items-center gap-5 md:grid-cols-[1.2fr_1fr] md:gap-[5vw]">
          <h2
            id="differentials-title"
            className={cn(
              "text-[clamp(2rem,9vw,3.25rem)] leading-[1.05] font-medium tracking-[-0.048em] text-balance",
              "md:text-[clamp(2.5rem,5.2vw,5.25rem)]",
            )}
          >
            Mais do que <span className="text-[#afcef1]">código</span>
          </h2>
          <p className="max-w-[44ch] text-base leading-relaxed text-balance text-[#c4cdd9] md:text-[clamp(1rem,1.45vw,1.375rem)]">
            Trabalhar com suporte técnico me ensinou a começar pela rotina de
            quem vai usar o site.
          </p>
        </header>

        <ul className="mt-8 grid gap-x-8 sm:mt-12 sm:grid-cols-2 lg:mt-[clamp(56px,5.5vw,96px)] lg:grid-cols-4 lg:gap-x-[2.4vw]">
          {differentials.map(({ title, description, icon: Icon }) => (
            <li
              key={title}
              className={cn(
                "group relative isolate grid grid-cols-[auto_1fr] items-start gap-x-4 border-t border-(--signal-line) py-5 sm:block sm:py-7",
                "before:absolute before:inset-x-0 before:-top-px before:h-px before:origin-left before:scale-x-0 before:bg-linear-to-r before:from-[#edaf84] before:to-transparent",
                "hover:before:scale-x-100 motion-safe:before:transition-transform motion-safe:before:duration-500 motion-safe:before:ease-(--signal-ease)",
                "after:absolute after:inset-0 after:-z-1 after:bg-[radial-gradient(ellipse_at_0%_0%,#ebac7914,transparent_70%)] after:opacity-0 hover:after:opacity-100",
                "motion-safe:after:transition-opacity motion-safe:after:duration-300",
              )}
            >
              <Icon
                aria-hidden="true"
                strokeWidth={1.5}
                className={cn(
                  "mt-0.5 size-5 text-(--signal-blue) sm:mb-4 sm:size-6",
                  "motion-safe:transition-[translate,color] motion-safe:duration-300 motion-safe:ease-(--signal-ease)",
                  "motion-safe:group-hover:-translate-y-0.5 group-hover:text-[#e9af87]",
                )}
              />
              <div>
                <h3 className="text-lg leading-tight font-medium tracking-tight sm:text-xl lg:text-base xl:text-xl">
                  {title}
                </h3>
                <p className="mt-2 max-w-[65ch] text-sm leading-relaxed text-pretty text-(--signal-muted) sm:text-base lg:text-sm xl:text-base">
                  {description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
