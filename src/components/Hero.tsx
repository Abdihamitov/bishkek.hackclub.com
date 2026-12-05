import { site } from '../data/site'
import { GameStage } from './GameStage'
import { ArrowDown, ExternalLink } from './PixelIcons'

type HeroProps = {
  coins: number
  onCollect: () => void
}

export function Hero({ coins, onCollect }: HeroProps) {
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="stars" aria-hidden="true" />
      <div className="hero__glow" aria-hidden="true" />
      <div className="hero__grid" aria-hidden="true" />

      <div className="container hero__inner">
        <div className="hero__copy">
          <p className="hero__eyebrow">
            <span className="hero__eyebrow-pin" aria-hidden="true" />
            <span>Bishkek, Kyrgyzstan</span>
            <span className="hero__eyebrow-sep" aria-hidden="true">
              /
            </span>
            <span>World 1-1</span>
          </p>

          <h1 id="hero-title" className="hero__title">
            <span className="hero__title-line">Ideas are</span>
            <span className="hero__title-line">made to be</span>
            <span className="hero__title-line hero__title-line--accent">built.</span>
          </h1>

          <p className="hero__lead">
            Hack Club Bishkek is a student-led community where young makers code, build games,
            experiment with AI and hardware — and turn their ideas into real projects.
          </p>

          <div className="hero__actions">
            <a
              className="btn btn--primary btn--large"
              href={site.joinUrl}
              target="_blank"
              rel="noreferrer"
            >
              Join the club
              <ExternalLink className="btn__icon" />
            </a>
            <a className="btn btn--outline btn--large" href="#about">
              Explore our world
              <ArrowDown className="btn__icon" />
            </a>
          </div>

          <ul className="hero__chips" aria-label="Community facts">
            <li>
              <span className="chip-dot chip-dot--mint" aria-hidden="true" />
              Preparing to open
            </li>
            <li>
              <span className="chip-dot chip-dot--yellow" aria-hidden="true" />
              Student-led
            </li>
            <li>
              <span className="chip-dot chip-dot--red" aria-hidden="true" />
              No XP required
            </li>
          </ul>
        </div>

        <div className="hero__visual">
          <div className="hero__visual-top">
            <span className="hero__visual-label">
              <span className="hero__visual-dot" aria-hidden="true" />
              The first level
            </span>
            <span className="hero__visual-code">HC-BISHKEK / 01</span>
          </div>
          <div className="hero__stage-frame">
            <GameStage coins={coins} onCollect={onCollect} />
            <span className="hero__sticker" aria-hidden="true">
              Player 1 ready
            </span>
          </div>
          <p className="hero__caption">
            <span className="hero__caption-key" aria-hidden="true">
              ▸
            </span>
            Tap or click the coins. Make Mario jump. Look around.
          </p>
        </div>
      </div>

      <div className="hero__statusbar">
        <div className="container hero__statusbar-inner">
          <span>
            <i aria-hidden="true" /> Preparing to open
          </span>
          <span>
            <i aria-hidden="true" /> Bishkek, Kyrgyzstan
          </span>
          <span>
            <i aria-hidden="true" /> Young makers welcome
          </span>
          <span>
            <i aria-hidden="true" /> Start small, build real things
          </span>
        </div>
      </div>
    </section>
  )
}