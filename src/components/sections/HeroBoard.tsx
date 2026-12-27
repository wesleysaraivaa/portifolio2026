const trace = 'M378 173h37l26 26h85l31 31h61v72l-34 34H335l-58 58H114'

export function HeroBoard() {
  return (
    <svg className="signal-board" viewBox="0 0 760 520" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="hero-board-metal" x2="1" y2=".8">
          <stop stopColor="#434e5c" />
          <stop offset=".32" stopColor="#222832" />
          <stop offset=".68" stopColor="#171b20" />
          <stop offset="1" stopColor="#333033" />
        </linearGradient>
        <linearGradient id="hero-silver" x2=".8" y2="1">
          <stop stopColor="#87919c" />
          <stop offset=".28" stopColor="#e4e5e2" />
          <stop offset=".5" stopColor="#a7acb1" />
          <stop offset=".72" stopColor="#7a8088" />
          <stop offset="1" stopColor="#c5b6aa" />
        </linearGradient>
        <linearGradient id="hero-copper" x2="1" y2=".35">
          <stop stopColor="#ac704c" />
          <stop offset=".45" stopColor="#ffc795" />
          <stop offset="1" stopColor="#b37650" />
        </linearGradient>
        <pattern id="hero-brush" width="4" height="4" patternUnits="userSpaceOnUse">
          <path d="M0 1h4M0 3h4" stroke="#fff" opacity=".2" strokeWidth=".6" />
        </pattern>
        <pattern id="hero-fins" width="9" height="8" patternUnits="userSpaceOnUse">
          <rect width="9" height="8" fill="#12151a" />
          <path d="M2 0v8" stroke="#59616a" strokeWidth="4" />
          <path d="M.5 0v8" stroke="#a4acb6" />
        </pattern>
        <pattern id="hero-pins" width="6" height="12" patternUnits="userSpaceOnUse">
          <path d="M2 0v12" stroke="#c59264" strokeWidth="2" />
        </pattern>
        <pattern id="hero-board-pads" width="9" height="9" patternUnits="userSpaceOnUse">
          <circle cx="4" cy="4" r="2.2" fill="#e1a574" />
        </pattern>
        <filter id="hero-contact-shadow" x="-40%" y="-40%" width="180%" height="190%">
          <feGaussianBlur stdDeviation="10" />
        </filter>
      </defs>

      <g transform="translate(24 157) skewY(-12) scale(.96 .69)">
        <rect y="17" width="740" height="490" rx="16" fill="#0b0d10" stroke="#42454a" strokeWidth="2" />
        <rect y="9" width="740" height="490" rx="16" fill="#15181d" stroke="#956d50" />
        <rect width="740" height="490" rx="16" fill="url(#hero-board-metal)" stroke="#77808a" strokeWidth="2" />
        <rect x="9" y="9" width="722" height="472" rx="11" stroke="#98a8be" opacity=".32" />
        <g stroke="url(#hero-copper)" opacity=".7">
          {Array.from({ length: 14 }, (_, i) => (
            <path key={i} d={`M${71 + i * 6} 405v-55l87-87h${25 + i * 2}l${30 + i * 2} -30v-22 M${510 + i * 7} 110v48l-35 35v112l-50 50H${270 + i * 4}`} />
          ))}
        </g>
        <g stroke="#94a1b0" opacity=".46">
          {Array.from({ length: 10 }, (_, i) => (
            <path key={i} d={`M${238 + i * 7} 110V${85 - i * 3}l-25-25H${154 - i * 6} M${677 - i * 6} 120v${190 + i * 6}l-66 66H${518 - i * 7}l-40 40H${313 - i * 6} M${208 + i * 8} 274v30l-44 44v60`} />
          ))}
        </g>
        <rect x="217" y="112" width="170" height="160" rx="8" fill="#06080b" filter="url(#hero-contact-shadow)" />
        <rect x="224" y="109" width="155" height="147" rx="5" fill="#101317" stroke="url(#hero-silver)" strokeWidth="5" />
        <rect x="232" y="116" width="139" height="132" rx="4" stroke="#766558" strokeWidth="2" />
        <rect x="242" y="124" width="119" height="117" rx="3" fill="url(#hero-board-pads)" />
        <g fill="#0d1015" stroke="#69717b">
          <rect x="410" y="63" width="19" height="222" rx="3" />
          <rect x="446" y="63" width="19" height="222" rx="3" />
          <rect x="498" y="211" width="141" height="36" rx="3" />
          <rect x="319" y="318" width="330" height="16" rx="3" />
        </g>
        <g fill="url(#hero-pins)">
          <rect x="319" y="321" width="330" height="10" />
          <rect x="498" y="222" width="141" height="14" />
          <rect x="410" y="68" width="19" height="212" />
          <rect x="446" y="68" width="19" height="212" />
        </g>
        <path d={trace} stroke="url(#hero-copper)" strokeWidth="2" />
        <path className="signal-board-trace" data-board-trace d={trace} pathLength="1" stroke="#ffcf9e" strokeWidth="3" strokeLinecap="round" />
        <g fill="#101319" stroke="url(#hero-silver)" strokeWidth="4">
          <circle cx="37" cy="37" r="10" /><circle cx="701" cy="37" r="10" />
          <circle cx="37" cy="449" r="10" /><circle cx="701" cy="449" r="10" />
        </g>
        <g fill="#0b0d11" stroke="#525b64">
          <rect x="49" y="82" width="112" height="172" rx="5" />
          <rect x="492" y="57" width="131" height="87" rx="5" />
          <rect x="186" y="398" width="96" height="57" rx="5" />
        </g>
        <g fill="url(#hero-fins)" stroke="#858e99">
          <rect x="46" y="67" width="112" height="172" rx="5" />
          <rect x="489" y="46" width="131" height="87" rx="5" />
          <rect x="183" y="387" width="96" height="57" rx="5" />
        </g>
        <g fill="#1b1e24" stroke="#9eabb7">
          {Array.from({ length: 9 }, (_, i) => (
            <g key={i} transform={`translate(${193 + i * 22} 46)`}>
              <circle cy="7" r="8" fill="#07090c" />
              <circle r="8" fill="url(#hero-silver)" />
              <path d="M-4 0h8M0-4v8" stroke="#646970" />
            </g>
          ))}
          {[[185, 141], [185, 200], [65, 280], [527, 277], [650, 71], [568, 411], [382, 389]].map(([x, y]) => (
            <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
              <rect x="-4" width="40" height="32" stroke="none" fill="url(#hero-pins)" />
              <rect width="32" height="32" rx="2" stroke="#5c6670" />
              <circle cx="6" cy="6" r="2" fill="#abb3bd" stroke="none" />
            </g>
          ))}
        </g>
        <path d="M64 425h95M334 456h220M373 283h70M535 163h94" stroke="#c7ab91" strokeWidth="5" strokeDasharray="3 6" />
        <rect x="245" y="124" width="120" height="125" rx="7" fill="#050608" opacity=".85" filter="url(#hero-contact-shadow)" />

        <g data-board-processor transform="translate(-6 -48)">
          <rect x="237" y="130" width="129" height="127" rx="8" fill="#15191e" stroke="#ba825d" />
          <rect x="237" y="124" width="129" height="127" rx="8" fill="#505963" stroke="#101418" />
          <rect x="237" y="118" width="129" height="127" rx="8" fill="url(#hero-silver)" stroke="#e0e4e8" strokeWidth="2" />
          <rect x="237" y="118" width="129" height="127" rx="8" fill="url(#hero-brush)" />
          <path d="M255 140h46m-46 6h33M310 225h39" stroke="#5c6269" />
          <path d="M1 4 6 18l5-10 5 10 5-14M19 10l5 3 3-7" transform="translate(274 159) scale(2)" stroke="#333d47" strokeWidth="1.5" strokeLinejoin="round" />
        </g>
        <g data-board-part fill="#343b44" stroke="#a7afb9">
          <rect x="409" y="65" width="21" height="216" rx="3" />
          <rect x="445" y="65" width="21" height="216" rx="3" />
          <path d="M415 78v190m36-190v190" stroke="#c0b6a8" />
        </g>
        <g data-board-part fill="url(#hero-silver)" stroke="#b5aca1">
          <rect x="494" y="210" width="135" height="31" rx="3" />
          <path d="M505 218h47m-47 4h33" stroke="#b9b0a3" />
        </g>
        <g data-board-part fill="#333b42" stroke="#988e83">
          <rect x="317" y="307" width="313" height="21" rx="3" />
          <path d="M332 314h117m-117 5h117" stroke="#b3a898" />
        </g>
      </g>
    </svg>
  )
}
