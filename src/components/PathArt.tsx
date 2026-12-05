import type { ReactNode } from 'react'
import type { PathArt as PathArtName } from '../data/site'

type PathArtProps = {
  art: PathArtName
  className?: string
}

const ink = '#17171d'
const paper = '#fff6eb'

function Screen({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 120 100"
      shapeRendering="crispEdges"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="3" y="3" width="114" height="94" fill={ink} />
      <rect x="7" y="7" width="106" height="86" fill={paper} />
      {children}
    </svg>
  )
}

export function PathArt({ art, className }: PathArtProps) {
  if (art === 'web') {
    return (
      <Screen className={className}>
        <rect x="13" y="13" width="94" height="74" fill={paper} stroke={ink} strokeWidth="3" />
        <rect x="13" y="13" width="94" height="13" fill={ink} />
        <rect x="18" y="17" width="5" height="5" fill="#ec3750" />
        <rect x="26" y="17" width="5" height="5" fill="#f1c40f" />
        <rect x="34" y="17" width="5" height="5" fill="#33d6a6" />
        <rect x="23" y="34" width="12" height="4" fill="#ec3750" />
        <rect x="23" y="42" width="24" height="4" fill="#338eda" />
        <rect x="23" y="50" width="18" height="4" fill="#a633d6" />
        <rect x="23" y="64" width="38" height="4" fill="#17171d" opacity=".18" />
        <rect x="46" y="57" width="4" height="17" fill={ink} className="path-art__blink" />
        <rect x="14" y="88" width="94" height="3" fill="#f1c40f" />
      </Screen>
    )
  }

  if (art === 'game') {
    return (
      <Screen className={className}>
        <rect x="7" y="55" width="106" height="38" fill="#8ed2f2" />
        <rect x="7" y="73" width="106" height="20" fill="#33d6a6" />
        <rect x="7" y="69" width="106" height="4" fill={ink} />
        <rect x="7" y="55" width="106" height="4" fill={ink} />
        <rect x="20" y="28" width="18" height="18" fill="#f1c40f" stroke={ink} strokeWidth="3" />
        <rect x="26" y="32" width="6" height="2" fill={ink} />
        <rect x="26" y="36" width="6" height="2" fill={ink} />
        <rect x="28" y="40" width="2" height="2" fill={ink} />
        <rect x="74" y="30" width="16" height="16" fill="#ff8c37" stroke={ink} strokeWidth="3" />
        <rect x="79" y="35" width="6" height="6" fill={paper} />
        <g className="path-art__bob">
          <rect x="48" y="52" width="16" height="14" fill="#ec3750" stroke={ink} strokeWidth="3" />
          <rect x="52" y="46" width="8" height="7" fill="#ffc9a3" stroke={ink} strokeWidth="3" />
          <rect x="52" y="56" width="2" height="2" fill={paper} />
          <rect x="58" y="56" width="2" height="2" fill={paper} />
          <rect x="50" y="66" width="5" height="7" fill="#338eda" stroke={ink} strokeWidth="2" />
          <rect x="57" y="66" width="5" height="7" fill="#338eda" stroke={ink} strokeWidth="2" />
        </g>
        <rect x="90" y="49" width="9" height="9" fill="#f1c40f" stroke={ink} strokeWidth="2" className="path-art__float" />
        <rect x="93" y="52" width="3" height="3" fill="#fff1a6" />
      </Screen>
    )
  }

  if (art === 'ai') {
    return (
      <Screen className={className}>
        <rect x="12" y="12" width="96" height="76" fill="#2a2142" />
        <rect x="26" y="30" width="68" height="46" fill="#33d6a6" stroke={ink} strokeWidth="3" />
        <rect x="32" y="38" width="56" height="24" fill={ink} />
        <rect x="38" y="44" width="10" height="11" fill="#f1c40f" className="path-art__blink" />
        <rect x="54" y="44" width="10" height="11" fill="#f1c40f" className="path-art__blink-delay" />
        <rect x="72" y="44" width="10" height="11" fill="#f1c40f" />
        <rect x="36" y="66" width="48" height="5" fill={ink} />
        <rect x="44" y="71" width="32" height="2" fill={paper} />
        <rect x="56" y="18" width="8" height="12" fill={paper} stroke={ink} strokeWidth="3" />
        <rect x="52" y="14" width="16" height="6" fill="#ec3750" stroke={ink} strokeWidth="2" />
        <rect x="14" y="18" width="6" height="6" fill="#a633d6" />
        <rect x="100" y="20" width="4" height="4" fill="#f1c40f" />
        <rect x="98" y="28" width="3" height="3" fill="#ec3750" />
        <rect x="14" y="72" width="4" height="4" fill="#338eda" />
      </Screen>
    )
  }

  if (art === 'hardware') {
    return (
      <Screen className={className}>
        <rect x="7" y="7" width="106" height="86" fill="#1f7a5b" />
        <path
          d="M18 28h18v-8h20v8h10v14h20V30h12M20 66h16v10h18V64h20v12h16V60h16M48 52h24v8H48z"
          fill="none"
          stroke="#9df0d1"
          strokeWidth="3"
        />
        <rect x="44" y="36" width="32" height="28" fill={ink} />
        <rect x="48" y="40" width="24" height="20" fill="#2a2142" />
        <rect x="52" y="44" width="16" height="12" fill="#f1c40f" />
        <rect x="34" y="44" width="7" height="4" fill="#f1c40f" />
        <rect x="34" y="52" width="7" height="4" fill="#f1c40f" />
        <rect x="79" y="44" width="7" height="4" fill="#f1c40f" />
        <rect x="79" y="52" width="7" height="4" fill="#f1c40f" />
        <rect x="52" y="28" width="4" height="8" fill="#f1c40f" />
        <rect x="64" y="28" width="4" height="8" fill="#f1c40f" />
        <rect x="52" y="64" width="4" height="8" fill="#f1c40f" />
        <rect x="64" y="64" width="4" height="8" fill="#f1c40f" />
        <rect x="18" y="20" width="7" height="7" fill="#ec3750" className="path-art__blink" />
        <rect x="97" y="18" width="5" height="5" fill="#f1c40f" />
        <rect x="18" y="76" width="5" height="5" fill="#5bc0de" />
        <rect x="98" y="78" width="6" height="6" fill="#33d6a6" className="path-art__blink-delay" />
      </Screen>
    )
  }

  if (art === 'creative') {
    return (
      <Screen className={className}>
        <rect x="7" y="7" width="106" height="86" fill="#e7f6ff" />
        <rect x="18" y="18" width="38" height="38" fill="#ec3750" />
        <rect x="26" y="26" width="22" height="22" fill="#fff6eb" />
        <rect x="30" y="30" width="14" height="14" fill="#ec3750" />
        <rect x="60" y="20" width="26" height="26" fill="#f1c40f" />
        <circle cx="73" cy="33" r="7" fill={ink} />
        <rect x="30" y="62" width="54" height="20" fill="#33d6a6" stroke={ink} strokeWidth="3" />
        <rect x="36" y="68" width="12" height="8" fill={paper} />
        <rect x="52" y="68" width="12" height="8" fill={paper} />
        <rect x="68" y="68" width="10" height="8" fill={paper} />
        <g className="path-art__bob">
          <rect x="88" y="58" width="5" height="14" fill={ink} />
          <rect x="83" y="63" width="15" height="5" fill={ink} />
        </g>
        <rect x="14" y="84" width="18" height="3" fill="#a633d6" />
        <rect x="36" y="84" width="8" height="3" fill="#ec3750" />
        <rect x="48" y="84" width="14" height="3" fill="#f1c40f" />
      </Screen>
    )
  }

  return (
    <Screen className={className}>
      <rect x="7" y="7" width="106" height="86" fill="#2a2142" />
      <rect x="18" y="16" width="4" height="4" fill="#f1c40f" />
      <rect x="97" y="18" width="5" height="5" fill="#33d6a6" />
      <rect x="14" y="73" width="6" height="6" fill="#5bc0de" />
      <rect x="101" y="76" width="4" height="4" fill="#ec3750" />
      <rect x="39" y="28" width="42" height="42" fill="#ff8c37" stroke={ink} strokeWidth="3" />
      <rect x="45" y="34" width="30" height="30" fill="#f1c40f" />
      <rect x="48" y="38" width="24" height="6" fill={ink} opacity=".12" />
      <text
        x="60"
        y="57"
        textAnchor="middle"
        fontFamily="'Pixelify Sans', monospace"
        fontSize="26"
        fontWeight="700"
        fill={ink}
      >
        ?
      </text>
      <g className="path-art__bob">
        <rect x="90" y="44" width="9" height="9" fill="#fff6eb" />
        <rect x="18" y="40" width="7" height="7" fill="#ec3750" />
      </g>
    </Screen>
  )
}