const sprite = [
  '.....RRRRR......',
  '....RRRRRRRRR...',
  '....HHHSSHSS....',
  '...HSHSSSHKSS...',
  '...HSHHSSSHSSS..',
  '...HHSSSSHHHH...',
  '.....SSSSSSS....',
  '....RRBRRR......',
  '...RRRBRRBRRR...',
  '..RRRRBBBBRRRR..',
  '..SSRBYBBYBRSS..',
  '..SSSBBBBBBSSS..',
  '..SSBBBBBBBBSS..',
  '....BBB..BBB....',
  '...HHH....HHH...',
  '..HHHH....HHHH..',
] as const

const palette: Record<string, string> = {
  R: '#ec3750',
  D: '#bd2038',
  B: '#338eda',
  H: '#6b3a2a',
  S: '#ffc9a3',
  K: '#17171d',
  Y: '#f1c40f',
}

type MarioSpriteProps = {
  className?: string
}

export function MarioSprite({ className }: MarioSpriteProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 16 16"
      width="16"
      height="16"
      shapeRendering="crispEdges"
      aria-hidden="true"
      focusable="false"
    >
      {sprite.flatMap((row, y) =>
        [...row].map((cell, x) =>
          palette[cell] ? (
            <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={palette[cell]} />
          ) : null,
        ),
      )}
    </svg>
  )
}