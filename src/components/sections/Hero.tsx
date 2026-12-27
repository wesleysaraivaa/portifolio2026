import { useRef, useState } from 'react'
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react'
import { followSection } from '@/lib/navigation'
import { HeroBoard } from './HeroBoard'
import { useHeroMotion, type HeroPhase } from './useHeroMotion'

const stageNames: Record<HeroPhase, string> = {
  hardware: 'Montagem da placa-mãe',
  trace: 'Da infraestrutura à interface',
  interface: 'Presença digital',
}

export function Hero() {
  const section = useRef<HTMLElement>(null)
  const [phase, setPhase] = useState<HeroPhase>('hardware')
  const interfaceVisible = phase === 'interface'

  const showView = useHeroMotion(section, setPhase)

  return (
    <section id="inicio" className="signal-hero" ref={section} aria-labelledby="signal-title" data-phase={phase}>
      <div className="signal-stage">
        <div className="signal-grid" aria-hidden="true" />
        <div className="signal-composition">
          <div className="signal-copy">
            <div className="signal-intro">
              <p className="signal-author">Wesley Saraiva <span>Ubajara, Ceará</span></p>
              <h1 id="signal-title">Crio sites e sistemas para o seu negócio</h1>
              <p className="signal-description">Também faço manutenção de computadores e ofereço suporte em informática.</p>
            </div>
            <div className="signal-actions">
              <a className="signal-main-action" href="#projetos" onClick={(event) => followSection(event)}>
                Ver projetos <ArrowUpRight size={18} strokeWidth={1.5} aria-hidden="true" />
              </a>
              <a className="signal-secondary" href="#contato" onClick={(event) => followSection(event)}>Falar comigo</a>
            </div>
          </div>

          <div className="signal-visual">
            <p className="signal-stage-label">
              <span aria-hidden="true" />{stageNames[phase]}
            </p>
            <div className="signal-hardware" aria-hidden="true">
              <div className="signal-canvas" data-scene />
              <HeroBoard />
            </div>

            <svg className="signal-outline" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">
              <polyline data-hero-outline vectorEffect="non-scaling-stroke" />
            </svg>

            <p className="sr-only" role="status">
              {interfaceVisible ? 'Ilustração da interface disponível' : ''}
            </p>

            <div
              id="signal-interface-preview"
              className="signal-interface"
              role="img"
              aria-label="Uma página digital com navegação e conteúdo ligados por uma trilha de cobre"
              aria-hidden={!interfaceVisible}
            >
              <svg className="signal-window-route" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">
                <path
                  data-interface-route
                  d="M0 680H36Q56 680 56 658V206Q56 180 80 180H920Q950 180 950 208V758Q950 786 922 786H678L646 824H90"
                  pathLength="1"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
              <div className="signal-window-bar">
                <span className="signal-window-mark" />
                <div className="signal-window-menu"><span>Início</span><span>Sobre</span><span>Contato</span></div>
              </div>
              <div className="signal-window-feature">
                <p className="signal-window-headline">Uma ideia<br />na web</p>
                <div className="signal-window-art" />
              </div>
            </div>
          </div>
          <div className="signal-dock">
            <div className="signal-progress" aria-hidden="true"><span>Role para explorar</span><b><i data-hero-progress /></b></div>
            <button
              className="signal-preview-action"
              type="button"
              aria-controls="signal-interface-preview"
              aria-expanded={interfaceVisible}
              onClick={() => showView(interfaceVisible ? 'hardware' : 'interface')}
            >
              {interfaceVisible ? 'Rever montagem' : 'Ver interface'} <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
            </button>
            <a className="signal-next" href="#sobre" onClick={(event) => followSection(event)}>Sobre mim <ArrowDown size={18} strokeWidth={1.5} aria-hidden="true" /></a>
          </div>
        </div>
      </div>
    </section>
  )
}
