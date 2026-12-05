import { makerFeatures, site } from '../data/site'
import { ArrowRight, MegaphoneIcon, SparkIcon, WrenchIcon } from './PixelIcons'
import { MakerspaceArt } from './MakerspaceArt'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

const featureIcons = {
  meet: SparkIcon,
  make: WrenchIcon,
  share: MegaphoneIcon,
} as const

export function Makerspace() {
  return (
    <section
      id="makerspace"
      className="section makerspace"
      aria-labelledby="makerspace-title"
    >
      <div className="container">
        <SectionHeading
          id="makerspace-title"
          eyebrow="Makerspace · Bishkek"
          title={
            <>
              Our home in <em>Bishkek.</em>
            </>
          }
          lead="A space where ideas, people and technology come together. A physical place for the local community to meet, make and show what they built."
          side="We are preparing to open inside a Makerspace in Bishkek. Opening details and real photos will be shared by the organizers when they are ready."
        />

        <div className="makerspace__grid">
          <Reveal className="makerspace__visual">
            <div className="makerspace__frame">
              <MakerspaceArt className="makerspace__art" />
              <div className="makerspace__label">
                <span className="makerspace__label-dot" aria-hidden="true" />
                Artist&apos;s impression
                <span className="makerspace__label-sub">Real photos coming soon</span>
              </div>
              <span className="makerspace__corner makerspace__corner--tl" aria-hidden="true" />
              <span className="makerspace__corner makerspace__corner--br" aria-hidden="true" />
            </div>
          </Reveal>

          <Reveal className="makerspace__info" delay={120}>
            <div className="location-card">
              <p className="location-card__kicker">
                <span aria-hidden="true">◉</span> Location
              </p>
              <h3 className="location-card__title">Makerspace, Bishkek, Kyrgyzstan.</h3>
              <p className="location-card__text">
                The exact pin is on 2GIS. We are not guessing a street address, floor or room
                number — use the official link below for directions.
              </p>
              <div className="location-card__status">
                <span className="status-dot" aria-hidden="true" />
                Preparing to open
              </div>
              <a
                className="btn btn--primary location-card__btn"
                href={site.twoGis}
                target="_blank"
                rel="noreferrer"
              >
                Find us on 2GIS
                <ArrowRight className="btn__icon" />
              </a>
              <p className="location-card__note">
                Schedule updates will be announced on{' '}
                <a href={site.instagram} target="_blank" rel="noreferrer">
                  Instagram
                </a>
                .
              </p>
            </div>

            <div className="maker-features">
              {makerFeatures.map((feature) => {
                const Icon = featureIcons[feature.icon]
                return (
                  <div key={feature.title} className="maker-feature">
                    <span className="maker-feature__icon" aria-hidden="true">
                      <Icon />
                    </span>
                    <div>
                      <h4>{feature.title}</h4>
                      <p>{feature.description}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}