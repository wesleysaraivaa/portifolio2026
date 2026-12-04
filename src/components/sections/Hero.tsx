import { useRef } from 'react'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { followSection } from '@/lib/navigation'
import { socialLinks } from '@/data/socialLinks'
import { useHeroMotion } from './useHeroMotion'

export function Hero() {
  const section = useRef<HTMLElement>(null)
  useHeroMotion(section)

  return (
    <section id="inicio" className="signal-hero" ref={section} aria-labelledby="signal-title">
      <div className="signal-stage">
        <div className="signal-world" aria-hidden="true">
          <svg className="signal-poster" viewBox="0 0 900 650" fill="none">
            <defs>
              <linearGradient id="signal-board-metal" x1="105" y1="80" x2="790" y2="574" gradientUnits="userSpaceOnUse">
                <stop stopColor="#363635" /><stop offset="1" stopColor="#1a1a1a" />
              </linearGradient>
              <pattern id="signal-board-pads" width="9" height="9" patternUnits="userSpaceOnUse">
                <rect width="3" height="3" x="3" y="3" fill="#c99066" />
              </pattern>
            </defs>
            <g id="signal-board-poster" transform="translate(65 142) skewY(-13) scale(.99 .82)">
              <rect width="740" height="490" rx="24" fill="#151515" stroke="#46413d" strokeWidth="3" />
              <rect x="5" y="4" width="730" height="476" rx="20" fill="url(#signal-board-metal)" stroke="#635a52" />
              <rect x="224" y="109" width="155" height="147" rx="5" fill="#181817" stroke="#b5aca1" strokeWidth="4" />
              <rect x="242" y="124" width="119" height="117" rx="3" fill="url(#signal-board-pads)" />
              {[410, 446].map((x) => <rect key={x} x={x} y="63" width="19" height="222" rx="3" fill="#151515" stroke="#73706a" />)}
              <rect x="498" y="211" width="141" height="36" rx="3" fill="#232322" stroke="#7b7268" />
              <rect x="319" y="318" width="330" height="16" rx="3" fill="#141414" stroke="#8d7869" />
              <g stroke="#b18b71" opacity=".55">
                {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M${71 + i * 6} 405v-55l87-87h${25 + i * 2}l${30 + i * 2} -30v-22 M${510 + i * 7} 110v48l-35 35v112l-50 50H${270 + i * 4}`} />)}
              </g>
              <path d="M378 173h37l26 26h85l31 31h61v72l-34 34H335l-58 58H114" stroke="#e9aa7e" strokeWidth="3" />
              <g fill="#1c1c1b" stroke="#9d8d80">{[[37, 37], [701, 37], [701, 449], [37, 449]].map(([x, y]) => <circle key={x + y} cx={x} cy={y} r="10" />)}</g>
            </g>
          </svg>
          <div className="signal-canvas" data-scene />
          <div className="signal-digital" data-digital>
            <div className="signal-digital-head"><span>Wesley Saraiva</span><span>Portfólio</span></div>
            <div className="signal-digital-content">
              <p>Software e sistemas</p>
              <div className="signal-digital-row"><span>Interfaces</span><span>01</span></div>
              <div className="signal-digital-row"><span>APIs e dados</span><span>02</span></div>
              <div className="signal-digital-row"><span>Infraestrutura</span><span>03</span></div>
            </div>
            <div className="signal-digital-foot">Projetos <ArrowUpRight size={16} strokeWidth={1.5} /></div>
          </div>
          <svg className="signal-interface-trace" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">
            <polyline data-interface-trace fill="none" vectorEffect="non-scaling-stroke" />
            <path className="signal-interface-exit" data-interface-exit d="M506 673v131l-46 46v149" pathLength="1" fill="none" vectorEffect="non-scaling-stroke" />
            <path className="signal-interface-exit-mobile" data-interface-exit d="M895 445v40l70 22v492" pathLength="1" fill="none" vectorEffect="non-scaling-stroke" />
          </svg>
        </div>
        <div className="signal-composition">
          <div className="signal-copy">
            <p className="signal-author">Wesley Saraiva <span>Ubajara, Ceará</span></p>
            <div className="signal-title-stack">
              <h1 id="signal-title" data-chapter>Da infraestrutura<br />à interface</h1>
              <p data-chapter aria-hidden="true">A lógica<br />ganha forma</p>
              <p data-chapter aria-hidden="true">Os dados<br />encontram caminho</p>
              <p data-chapter aria-hidden="true">A interface<br />dá forma à lógica</p>
            </div>
            <p className="signal-description">Desenvolvimento fullstack, integração de APIs e dados, infraestrutura e suporte em TI.</p>
            <div className="signal-actions">
              <a className="signal-main-action" href="#projetos" onClick={(event) => followSection(event)}>
                Ver projetos <ArrowUpRight size={18} strokeWidth={1.5} aria-hidden="true" />
              </a>
              <a className="signal-secondary" href="#contato" onClick={(event) => followSection(event)}>Falar comigo</a>
            </div>
          </div>
          <div className="signal-dock">
            <ul className="signal-socials" aria-label="Redes sociais">
              {socialLinks.map(({ id, url, label }) => (
                <li key={id}><a href={url} target="_blank" rel="noopener noreferrer">{label}</a></li>
              ))}
            </ul>
            <div className="signal-progress" aria-hidden="true"><span>Scroll</span><b><i /></b></div>
            <a className="signal-next" href="#sobre" onClick={(event) => followSection(event)}>Sobre mim <ArrowDown size={18} strokeWidth={1.5} aria-hidden="true" /></a>
          </div>
        </div>
      </div>
      <div className="signal-static-sequence" aria-label="Da montagem à interface">
        <figure>
          <svg viewBox="45 32 810 540" aria-hidden="true">
            <use href="#signal-board-poster" />
            <g transform="translate(65 142) skewY(-13) scale(.99 .82)" stroke="#b5aca1" fill="#76736d">
              <rect x="237" y="118" width="129" height="127" rx="8" />
              <rect x="409" y="65" width="21" height="216" rx="3" />
              <rect x="445" y="65" width="21" height="216" rx="3" />
              <rect x="494" y="210" width="135" height="31" rx="3" />
              <rect x="317" y="307" width="313" height="18" rx="3" />
            </g>
          </svg>
          <figcaption>Processamento, memória e dados</figcaption>
        </figure>
        <figure>
          <svg viewBox="0 0 810 540" aria-hidden="true" fill="none">
            <path d="M14 410h97l76-72V92h473v318H187" stroke="#ebad85" strokeWidth="3" />
            <g stroke="#918278" strokeWidth="3">
              <path d="M188 149h470M188 362h470M232 248h380M232 284h380M232 320h380" />
              <path d="M232 121h81m231 0h68M232 205h185M232 386h108" />
            </g>
          </svg>
          <figcaption>A trilha vira interface</figcaption>
        </figure>
      </div>
    </section>
  )
}
