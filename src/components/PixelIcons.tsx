type IconProps = {
  className?: string
}

const base = {
  width: 20,
  height: 20,
  viewBox: '0 0 20 20',
  'aria-hidden': true,
  focusable: false,
} as const

export function ArrowRight({ className }: IconProps) {
  return (
    <svg {...base} className={className} fill="none">
      <path d="M3 10h11M9 4l6 6-6 6" stroke="currentColor" strokeWidth="2.4" />
    </svg>
  )
}

export function ArrowDown({ className }: IconProps) {
  return (
    <svg {...base} className={className} fill="none">
      <path d="M10 3v11M4 9l6 6 6-6" stroke="currentColor" strokeWidth="2.4" />
    </svg>
  )
}

export function ArrowUp({ className }: IconProps) {
  return (
    <svg {...base} className={className} fill="none">
      <path d="M10 17V6M4 11l6-6 6 6" stroke="currentColor" strokeWidth="2.4" />
    </svg>
  )
}

export function ExternalLink({ className }: IconProps) {
  return (
    <svg {...base} className={className} fill="none">
      <path d="M9 4H4v12h12v-5" stroke="currentColor" strokeWidth="2.2" />
      <path d="M11 3h6v6M17 3l-7 7" stroke="currentColor" strokeWidth="2.2" />
    </svg>
  )
}

export function CoinIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      width="20"
      height="20"
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="4" y="1" width="8" height="1" fill="#fff6eb" />
      <rect x="2" y="2" width="12" height="2" fill="#f1c40f" />
      <rect x="1" y="4" width="14" height="8" fill="#f1c40f" />
      <rect x="2" y="12" width="12" height="2" fill="#c99a09" />
      <rect x="4" y="14" width="8" height="1" fill="#c99a09" />
      <rect x="3" y="3" width="2" height="2" fill="#fff1a6" />
      <rect x="5" y="5" width="2" height="6" fill="#ff8c37" />
      <rect x="7" y="4" width="2" height="2" fill="#ff8c37" />
      <rect x="7" y="10" width="3" height="2" fill="#ff8c37" />
      <rect x="9" y="5" width="2" height="5" fill="#ff8c37" />
      <rect x="11" y="6" width="1" height="3" fill="#ff8c37" />
    </svg>
  )
}

export function HeartIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      width="18"
      height="18"
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="2" y="3" width="4" height="2" fill="#ec3750" />
      <rect x="10" y="3" width="4" height="2" fill="#ec3750" />
      <rect x="1" y="5" width="14" height="4" fill="#ec3750" />
      <rect x="3" y="9" width="10" height="2" fill="#ec3750" />
      <rect x="5" y="11" width="6" height="2" fill="#ec3750" />
      <rect x="7" y="13" width="2" height="1" fill="#ec3750" />
      <rect x="3" y="4" width="2" height="1" fill="#ff8b9b" />
    </svg>
  )
}

export function MenuIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      width="24"
      height="24"
      viewBox="0 0 24 24"
      shapeRendering="crispEdges"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="3" y="5" width="18" height="3" fill="currentColor" />
      <rect x="3" y="11" width="18" height="3" fill="currentColor" />
      <rect x="3" y="17" width="18" height="3" fill="currentColor" />
    </svg>
  )
}

export function CloseIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      width="24"
      height="24"
      viewBox="0 0 24 24"
      shapeRendering="crispEdges"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="4" y="4" width="4" height="4" fill="currentColor" />
      <rect x="8" y="8" width="4" height="4" fill="currentColor" />
      <rect x="12" y="12" width="4" height="4" fill="currentColor" />
      <rect x="16" y="16" width="4" height="4" fill="currentColor" />
      <rect x="16" y="4" width="4" height="4" fill="currentColor" />
      <rect x="12" y="8" width="4" height="4" fill="currentColor" />
      <rect x="8" y="12" width="4" height="4" fill="currentColor" />
      <rect x="4" y="16" width="4" height="4" fill="currentColor" />
    </svg>
  )
}

export function CheckIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      width="20"
      height="20"
      viewBox="0 0 20 20"
      shapeRendering="crispEdges"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="3" y="10" width="3" height="3" fill="currentColor" />
      <rect x="6" y="13" width="3" height="3" fill="currentColor" />
      <rect x="9" y="10" width="3" height="3" fill="currentColor" />
      <rect x="12" y="7" width="3" height="3" fill="currentColor" />
      <rect x="15" y="4" width="3" height="3" fill="currentColor" />
    </svg>
  )
}

export function PlusIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      width="20"
      height="20"
      viewBox="0 0 20 20"
      shapeRendering="crispEdges"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="8" y="2" width="4" height="16" fill="currentColor" />
      <rect x="2" y="8" width="16" height="4" fill="currentColor" />
    </svg>
  )
}

export function MailIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      width="22"
      height="22"
      viewBox="0 0 22 22"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="2" y="4" width="18" height="14" stroke="currentColor" strokeWidth="2.4" />
      <path d="M2.5 5.5 11 12l8.5-6.5" stroke="currentColor" strokeWidth="2.4" />
    </svg>
  )
}

export function InstagramIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      width="22"
      height="22"
      viewBox="0 0 22 22"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="2.5" y="2.5" width="17" height="17" rx="4" stroke="currentColor" strokeWidth="2.2" />
      <circle cx="11" cy="11" r="4" stroke="currentColor" strokeWidth="2.2" />
      <circle cx="16" cy="6" r="1.3" fill="currentColor" />
    </svg>
  )
}

export function PinIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      width="22"
      height="22"
      viewBox="0 0 22 22"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M11 20s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11Z"
        stroke="currentColor"
        strokeWidth="2.2"
      />
      <circle cx="11" cy="9" r="2.6" fill="currentColor" />
    </svg>
  )
}

export function HammerIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      width="42"
      height="42"
      viewBox="0 0 24 24"
      shapeRendering="crispEdges"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="11" y="10" width="3" height="3" fill="currentColor" opacity=".45" />
      <rect x="13" y="12" width="3" height="3" fill="currentColor" opacity=".45" />
      <rect x="15" y="14" width="3" height="3" fill="currentColor" opacity=".45" />
      <rect x="17" y="16" width="3" height="3" fill="currentColor" opacity=".45" />
      <rect x="5" y="4" width="12" height="3" fill="currentColor" />
      <rect x="8" y="7" width="9" height="3" fill="currentColor" />
      <rect x="8" y="10" width="3" height="3" fill="currentColor" />
      <rect x="10" y="10" width="2" height="3" fill="currentColor" opacity=".35" />
    </svg>
  )
}

export function BookIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      width="42"
      height="42"
      viewBox="0 0 24 24"
      shapeRendering="crispEdges"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="3" y="5" width="8" height="14" fill="currentColor" opacity=".35" />
      <rect x="13" y="5" width="8" height="14" fill="currentColor" opacity=".35" />
      <rect x="3" y="5" width="3" height="14" fill="currentColor" />
      <rect x="13" y="5" width="8" height="3" fill="currentColor" />
      <rect x="13" y="16" width="8" height="3" fill="currentColor" />
      <rect x="11" y="7" width="2" height="12" fill="currentColor" />
      <rect x="6" y="9" width="3" height="2" fill="currentColor" />
      <rect x="6" y="12" width="4" height="2" fill="currentColor" opacity=".5" />
      <rect x="15" y="9" width="4" height="2" fill="currentColor" opacity=".5" />
      <rect x="15" y="12" width="3" height="2" fill="currentColor" />
    </svg>
  )
}

export function PlayersIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      width="42"
      height="42"
      viewBox="0 0 24 24"
      shapeRendering="crispEdges"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="3" y="4" width="5" height="5" fill="currentColor" />
      <rect x="14" y="4" width="5" height="5" fill="currentColor" opacity=".55" />
      <rect x="2" y="10" width="7" height="7" fill="currentColor" />
      <rect x="13" y="10" width="7" height="7" fill="currentColor" opacity=".55" />
      <rect x="4" y="17" width="4" height="3" fill="currentColor" />
      <rect x="14" y="17" width="4" height="3" fill="currentColor" opacity=".55" />
      <rect x="9" y="7" width="1" height="1" fill="currentColor" />
      <rect x="20" y="7" width="1" height="1" fill="currentColor" opacity=".55" />
    </svg>
  )
}

export function StarIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      width="42"
      height="42"
      viewBox="0 0 24 24"
      shapeRendering="crispEdges"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="9" y="2" width="6" height="3" fill="currentColor" />
      <rect x="8" y="5" width="8" height="3" fill="currentColor" />
      <rect x="2" y="8" width="20" height="3" fill="currentColor" />
      <rect x="4" y="11" width="16" height="3" fill="currentColor" opacity=".75" />
      <rect x="6" y="14" width="5" height="4" fill="currentColor" />
      <rect x="13" y="14" width="5" height="4" fill="currentColor" />
      <rect x="4" y="18" width="3" height="3" fill="currentColor" opacity=".5" />
      <rect x="17" y="18" width="3" height="3" fill="currentColor" opacity=".5" />
      <rect x="9" y="7" width="2" height="2" fill="#fff6eb" opacity=".8" />
    </svg>
  )
}

export function SparkIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      width="32"
      height="32"
      viewBox="0 0 24 24"
      shapeRendering="crispEdges"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="10" y="2" width="4" height="8" fill="currentColor" />
      <rect x="10" y="14" width="4" height="8" fill="currentColor" />
      <rect x="2" y="10" width="8" height="4" fill="currentColor" />
      <rect x="14" y="10" width="8" height="4" fill="currentColor" />
      <rect x="6" y="6" width="3" height="3" fill="currentColor" />
      <rect x="15" y="15" width="3" height="3" fill="currentColor" />
      <rect x="15" y="6" width="3" height="3" fill="currentColor" />
      <rect x="6" y="15" width="3" height="3" fill="currentColor" />
    </svg>
  )
}

export function WrenchIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      width="32"
      height="32"
      viewBox="0 0 24 24"
      shapeRendering="crispEdges"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="14" y="3" width="7" height="3" fill="currentColor" />
      <rect x="12" y="6" width="6" height="3" fill="currentColor" />
      <rect x="10" y="8" width="5" height="3" fill="currentColor" />
      <rect x="13" y="11" width="3" height="3" fill="currentColor" />
      <rect x="10" y="13" width="3" height="3" fill="currentColor" />
      <rect x="7" y="15" width="3" height="3" fill="currentColor" />
      <rect x="5" y="17" width="2" height="3" fill="currentColor" />
    </svg>
  )
}

export function MegaphoneIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      width="32"
      height="32"
      viewBox="0 0 24 24"
      shapeRendering="crispEdges"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="3" y="9" width="7" height="7" fill="currentColor" />
      <rect x="10" y="7" width="4" height="11" fill="currentColor" />
      <rect x="14" y="5" width="4" height="15" fill="currentColor" />
      <rect x="18" y="3" width="3" height="19" fill="currentColor" opacity=".55" />
      <rect x="6" y="16" width="3" height="4" fill="currentColor" opacity=".55" />
    </svg>
  )
}