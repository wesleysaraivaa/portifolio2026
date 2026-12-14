export function HeroBoard() {
  return (
    <svg className="signal-board" viewBox="0 0 760 520" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="hero-board-metal" x1="105" y1="80" x2="730" y2="490" gradientUnits="userSpaceOnUse">
          <stop stopColor="#363a39" />
          <stop offset="1" stopColor="#202223" />
        </linearGradient>
        <pattern id="hero-board-pads" width="9" height="9" patternUnits="userSpaceOnUse">
          <rect width="3" height="3" x="3" y="3" fill="#c99066" />
        </pattern>
      </defs>

      <g transform="translate(32 158) skewY(-12) scale(.94 .70)">
        <rect y="12" width="740" height="490" rx="24" fill="#151617" stroke="#4e4740" strokeWidth="3" />
        <rect width="740" height="490" rx="24" fill="url(#hero-board-metal)" stroke="#70655c" strokeWidth="2" />
        <rect x="224" y="109" width="155" height="147" rx="5" fill="#191b1a" stroke="#b5aca1" strokeWidth="4" />
        <rect x="242" y="124" width="119" height="117" rx="3" fill="url(#hero-board-pads)" />
        <g fill="#171919" stroke="#88817a">
          <rect x="410" y="63" width="19" height="222" rx="3" />
          <rect x="446" y="63" width="19" height="222" rx="3" />
          <rect x="498" y="211" width="141" height="36" rx="3" />
          <rect x="319" y="318" width="330" height="16" rx="3" />
        </g>
        <g stroke="#b18b71" opacity=".55">
          {Array.from({ length: 14 }, (_, i) => (
            <path key={i} d={`M${71 + i * 6} 405v-55l87-87h${25 + i * 2}l${30 + i * 2} -30v-22 M${510 + i * 7} 110v48l-35 35v112l-50 50H${270 + i * 4}`} />
          ))}
        </g>
        <path d="M378 173h37l26 26h85l31 31h61v72l-34 34H335l-58 58H114" stroke="#9c6d53" strokeWidth="2" />
        <path className="signal-board-trace" data-board-trace d="M378 173h37l26 26h85l31 31h61v72l-34 34H335l-58 58H114" pathLength="1" stroke="#efb68d" strokeWidth="3" strokeLinecap="round" />
        <g fill="#222423" stroke="#9d8d80" strokeWidth="2">
          <circle cx="37" cy="37" r="10" /><circle cx="701" cy="37" r="10" />
          <circle cx="37" cy="449" r="10" /><circle cx="701" cy="449" r="10" />
        </g>
        <path d="M53 78h88v37H53zM53 128h68v33H53zM57 185h44v46H57z" fill="#45484a" stroke="#858784" />

        <g data-board-processor transform="translate(-6 -48)">
          <rect x="237" y="124" width="129" height="127" rx="8" fill="#464944" stroke="#797a70" />
          <rect x="237" y="118" width="129" height="127" rx="8" fill="#898782" stroke="#d2c7b8" strokeWidth="2" />
          <rect x="246" y="127" width="111" height="109" rx="4" stroke="#b6b0a5" />
          <path d="M255 140h46m-46 6h33" stroke="#d2c7b8" />
        </g>
        <g data-board-part fill="#666761" stroke="#b5aca1">
          <rect x="409" y="65" width="21" height="216" rx="3" />
          <rect x="445" y="65" width="21" height="216" rx="3" />
          <path d="M415 78v190m36-190v190" stroke="#c0b6a8" />
        </g>
        <g data-board-part fill="#777771" stroke="#b5aca1">
          <rect x="494" y="210" width="135" height="31" rx="3" />
          <path d="M505 218h47m-47 4h33" stroke="#b9b0a3" />
        </g>
        <g data-board-part fill="#525451" stroke="#988e83">
          <rect x="317" y="307" width="313" height="21" rx="3" />
          <path d="M332 314h117m-117 5h117" stroke="#b3a898" />
        </g>
      </g>
    </svg>
  )
}
