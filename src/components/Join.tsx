import type { Path } from '../data/site'
import { site } from '../data/site'
import {
  ArrowRight,
  CloseIcon,
  ExternalLink,
  InstagramIcon,
  MailIcon,
  PinIcon,
  SparkIcon,
} from './PixelIcons'
import { Reveal } from './Reveal'

type JoinProps = {
  selectedPath: Path | null
  onClearPath: () => void
}

export function Join({ selectedPath, onClearPath }: JoinProps) {
  const subject = selectedPath
    ? `Hello Hack Club Bishkek — interested in ${selectedPath.title}`
    : 'Hello Hack Club Bishkek'
  const mailto = `mailto:${site.email}?subject=${encodeURIComponent(subject)}`

  return (
    <section id="join" className="section section--red join" aria-labelledby="join-title">
      <div className="join__pattern" aria-hidden="true" />
      <div className="join__sun" aria-hidden="true" />
      <div className="container">
        <div className="join__grid">
          <Reveal className="join__copy">
            <p className="eyebrow join__eyebrow">Join · Press start</p>
            <h2 id="join-title" className="join__title">
              Ready
              <br />
              player one?
            </h2>
            <p className="join__lead">
              Have an idea? Want to try programming? Or just curious about what is happening here?
              Come and say hi to Hack Club Bishkek.
            </p>

            {selectedPath ? (
              <div className="join__pick">
                <span className="join__pick-level">{selectedPath.number}</span>
                <span className="join__pick-copy">
                  <span>Your level</span>
                  <strong>{selectedPath.title}</strong>
                </span>
                <button
                  type="button"
                  className="join__pick-clear"
                  onClick={onClearPath}
                  aria-label={`Clear selected level ${selectedPath.title}`}
                >
                  <CloseIcon />
                </button>
              </div>
            ) : (
              <p className="join__pick-empty">
                <span aria-hidden="true">▸</span> Pick a level above, or come with a completely
                different idea.
              </p>
            )}

            {selectedPath ? <p className="join__pick-detail">{selectedPath.detail}</p> : null}

            <div className="join__actions">
              <a className="btn btn--ink btn--large" href={mailto}>
                Get in touch
                <ArrowRight className="btn__icon" />
              </a>
              <a
                className="btn btn--ghost-red btn--large"
                href={site.instagram}
                target="_blank"
                rel="noreferrer"
              >
                Follow on Instagram
                <ExternalLink className="btn__icon" />
              </a>
            </div>
            <p className="join__note">
              No forms. No spam. Just a direct message to the organizers.
            </p>
          </Reveal>

          <Reveal className="join__contacts" delay={120}>
            <div className="contact-stack">
              <span className="contact-stack__label">Choose a channel</span>
              <a
                className="contact-card contact-card--join"
                href={site.joinUrl}
                target="_blank"
                rel="noreferrer"
              >
                <span className="contact-card__icon" aria-hidden="true">
                  <SparkIcon />
                </span>
                <span className="contact-card__text">
                  <span className="contact-card__label">Club invite</span>
                  <strong>Join Hack Club Bishkek</strong>
                </span>
                <span className="contact-card__arrow" aria-hidden="true">
                  <ExternalLink />
                </span>
              </a>
              <a className="contact-card" href={mailto}>
                <span className="contact-card__icon" aria-hidden="true">
                  <MailIcon />
                </span>
                <span className="contact-card__text">
                  <span className="contact-card__label">Email</span>
                  <strong>{site.email}</strong>
                </span>
                <span className="contact-card__arrow" aria-hidden="true">
                  <ArrowRight />
                </span>
              </a>
              <a
                className="contact-card"
                href={site.instagram}
                target="_blank"
                rel="noreferrer"
              >
                <span className="contact-card__icon" aria-hidden="true">
                  <InstagramIcon />
                </span>
                <span className="contact-card__text">
                  <span className="contact-card__label">Instagram</span>
                  <strong>{site.instagramHandle}</strong>
                </span>
                <span className="contact-card__arrow" aria-hidden="true">
                  <ExternalLink />
                </span>
              </a>
              <a
                className="contact-card"
                href={site.twoGis}
                target="_blank"
                rel="noreferrer"
              >
                <span className="contact-card__icon" aria-hidden="true">
                  <PinIcon />
                </span>
                <span className="contact-card__text">
                  <span className="contact-card__label">Location</span>
                  <strong>Makerspace, Bishkek</strong>
                </span>
                <span className="contact-card__arrow" aria-hidden="true">
                  <ExternalLink />
                </span>
              </a>
              <div className="contact-stack__footer">
                <span className="status-dot status-dot--ink" aria-hidden="true" />
                Preparing to open · details on Instagram
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}