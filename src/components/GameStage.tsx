import { useCallback, useEffect, useRef, useState, type PointerEvent } from 'react'
import { CoinIcon, HeartIcon } from './PixelIcons'
import { MarioSprite } from './MarioSprite'

type GameStageProps = {
  coins: number
  onCollect: () => void
}

const stageCoins = [
  { id: 1, className: 'stage-coin--one', label: 'Collect a coin above the pipe' },
  { id: 2, className: 'stage-coin--two', label: 'Collect a coin near the blocks' },
  { id: 3, className: 'stage-coin--three', label: 'Collect a coin near the flag' },
  { id: 4, className: 'stage-coin--four', label: 'Collect a high coin' },
]

function Cloud({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 80 36"
      width="80"
      height="36"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="8" y="12" width="64" height="16" fill="#fff6eb" />
      <rect x="20" y="4" width="24" height="12" fill="#fff6eb" />
      <rect x="44" y="8" width="20" height="8" fill="#fff6eb" />
      <rect x="8" y="28" width="64" height="4" fill="#d7eff8" />
      <rect x="4" y="16" width="8" height="12" fill="#fff6eb" />
      <rect x="68" y="16" width="8" height="12" fill="#fff6eb" />
    </svg>
  )
}

export function GameStage({ coins, onCollect }: GameStageProps) {
  const stageRef = useRef<HTMLDivElement>(null)
  const jumpTimer = useRef<number | null>(null)
  const [jumping, setJumping] = useState(false)
  const [collected, setCollected] = useState<number[]>([])

  useEffect(() => {
    return () => {
      if (jumpTimer.current) window.clearTimeout(jumpTimer.current)
    }
  }, [])

  const jump = useCallback(() => {
    onCollect()
    setJumping(true)
    if (jumpTimer.current) window.clearTimeout(jumpTimer.current)
    jumpTimer.current = window.setTimeout(() => setJumping(false), 680)
  }, [onCollect])

  const collectCoin = (id: number) => {
    onCollect()
    setCollected((current) => [...current, id])
    window.setTimeout(() => {
      setCollected((current) => current.filter((coin) => coin !== id))
    }, 700)
  }

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const node = stageRef.current
    if (!node || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const rect = node.getBoundingClientRect()
    node.style.setProperty('--mx', ((event.clientX - rect.left) / rect.width - 0.5).toFixed(3))
    node.style.setProperty('--my', ((event.clientY - rect.top) / rect.height - 0.5).toFixed(3))
  }

  const resetParallax = () => {
    const node = stageRef.current
    if (!node) return
    node.style.setProperty('--mx', '0')
    node.style.setProperty('--my', '0')
  }

  return (
    <div
      ref={stageRef}
      className="stage"
      role="group"
      aria-label="Interactive pixel-art game scene. Collect coins and make Mario jump."
      onPointerMove={handlePointerMove}
      onPointerLeave={resetParallax}
    >
      <div className="stage__hud">
        <div className="stage__hud-left">
          <span className="stage__world">World 1-1</span>
          <span className="stage__place">Bishkek</span>
        </div>
        <div className="stage__hud-right">
          <span className="stage__hearts" role="img" aria-label="Three lives">
            <HeartIcon />
            <HeartIcon />
            <HeartIcon />
          </span>
          <span className="stage__coin-count">
            <CoinIcon />
            <span aria-hidden="true">{String(coins).padStart(2, '0')}</span>
            <span className="sr-only">{coins} coins collected</span>
          </span>
        </div>
      </div>

      <div className="stage__canvas">
        <div className="stage__sun" aria-hidden="true">
          <span />
        </div>

        <div className="stage__cloud-layer" aria-hidden="true">
          <Cloud className="stage-cloud stage-cloud--one" />
          <Cloud className="stage-cloud stage-cloud--two" />
          <Cloud className="stage-cloud stage-cloud--three" />
        </div>

        <svg
          className="stage__mountains-back"
          viewBox="0 0 640 300"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 300V182h64v-30h56v-28h64V96h64v30h64v26h72v-32h64V94h64v32h64v26h64v30h64v118Z"
            fill="#6c5a9b"
          />
          <path d="M248 96h64v18h-16v16h-16v-16h-16v16h-16Z" fill="#c9bce8" />
          <path d="M472 94h64v18h-16v16h-16v-16h-16v16h-16Z" fill="#c9bce8" />
        </svg>

        <svg
          className="stage__mountains-front"
          viewBox="0 0 640 200"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 200V122h80V96h72v20h64V78h88v34h72v-22h80v26h72v22h64v-18h48v58Z"
            fill="#4b3d6e"
          />
          <path d="M216 78h88v20h-22v18h-18v-18h-18v18h-18V98h-12Z" fill="#8c7bb8" />
        </svg>

        <svg
          className="stage__hills"
          viewBox="0 0 640 170"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 170V118h72V94h88v24h96V82h112v36h80v-24h96v28h96v48Z"
            fill="#33d6a6"
          />
          <path
            d="M0 170V140h640v30Z"
            fill="#1f9f79"
          />
        </svg>

        <div className="stage__bush stage__bush--one" aria-hidden="true" />
        <div className="stage__bush stage__bush--two" aria-hidden="true" />

        <div className="stage__blocks" aria-hidden="true">
          <div className="stage-block stage-block--question">?</div>
          <div className="stage-block stage-block--brick" />
          <div className="stage-block stage-block--brick stage-block--brick-two" />
        </div>

        <div className="stage__pipe" aria-hidden="true">
          <span className="stage__pipe-lip" />
          <span className="stage__pipe-body" />
        </div>

        <div className="stage__flag" aria-hidden="true">
          <span className="stage__flag-cloth">H</span>
          <span className="stage__flag-pole" />
          <span className="stage__flag-base" />
        </div>

        {stageCoins.map((coin) => {
          const isCollected = collected.includes(coin.id)
          return (
            <button
              key={coin.id}
              type="button"
              className={`stage-coin ${coin.className}${isCollected ? ' is-collected' : ''}`}
              aria-label={coin.label}
              onClick={() => collectCoin(coin.id)}
            >
              <CoinIcon className="stage-coin__icon" />
              {isCollected ? (
                <span className="stage-coin__pop" aria-hidden="true">
                  +1
                </span>
              ) : null}
            </button>
          )
        })}

        <div className="stage__ground" aria-hidden="true">
          <span className="stage__grass" />
        </div>

        <button
          type="button"
          className={`mario${jumping ? ' is-jumping' : ''}`}
          onClick={jump}
          aria-label="Make Mario jump and collect a coin"
          title="Make Mario jump!"
        >
          <span className="mario__bubble" aria-hidden="true">
            WAHOO!
          </span>
          <span className="mario__sprite-wrap">
            <MarioSprite className="mario__sprite" />
          </span>
          <span className="mario__shadow" aria-hidden="true" />
          {jumping ? (
            <span className="mario__pop" aria-hidden="true">
              +1
            </span>
          ) : null}
        </button>

        <p className="stage__hint">
          <span className="stage__hint-dot" aria-hidden="true" />
          Tap Mario to jump
        </p>
      </div>

      <div className="stage__footer">
        <span>Player 1</span>
        <span className="stage__footer-status">
          <span className="stage__status-dot" aria-hidden="true" />
          Preparing to open
        </span>
      </div>
    </div>
  )
}