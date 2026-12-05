import { pillars, type PillarIcon } from '../data/site'
import { Reveal } from './Reveal'
import { BookIcon, HammerIcon, PlayersIcon, StarIcon } from './PixelIcons'

const iconMap: Record<PillarIcon, typeof HammerIcon> = {
  hammer: HammerIcon,
  book: BookIcon,
  players: PlayersIcon,
  star: StarIcon,
}

export function About() {
  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="container">
        <div className="about__top">
          <Reveal className="about__intro">
            <p className="eyebrow">About · Level 01</p>
            <h2 id="about-title" className="section-title">
              So, what is <em>Hack Club?</em>
            </h2>
            <p className="about__lead">
              Hack Club is a worldwide community of teenagers who learn to build technology through
              real projects. Instead of endless lectures, it is experiments, own ideas,
              collaboration and work you can show to other people.
            </p>
            <p className="about__body">
              At Hack Club Bishkek, you don&apos;t need to know everything before you start. Bring a
              small idea, a question or just curiosity — we will figure out the rest together.
            </p>
            <p className="about__quote">
              <span aria-hidden="true">“</span>A place where ideas become real projects.
              <span aria-hidden="true">”</span>
            </p>
          </Reveal>

          <Reveal className="about__art" delay={120}>
            <div className="question-card">
              <span className="question-card__label">Bonus block</span>
              <span className="question-card__question" aria-hidden="true">
                ?
              </span>
              <p className="question-card__text">
                No lectures.
                <br />
                No gatekeeping.
                <br />
                <strong>Just making.</strong>
              </p>
              <span className="question-card__spark question-card__spark--one" aria-hidden="true" />
              <span className="question-card__spark question-card__spark--two" aria-hidden="true" />
            </div>
            <span className="about__art-note">↑ hit it and see what happens</span>
          </Reveal>
        </div>

        <div className="pillars">
          {pillars.map((pillar, index) => {
            const Icon = iconMap[pillar.icon]
            return (
              <Reveal key={pillar.number} className="pillar-wrap" delay={index * 80}>
                <article className={`pillar pillar--${pillar.accent}`}>
                  <div className="pillar__top">
                    <span className="pillar__number">{pillar.number}</span>
                    <span className="pillar__tag">Power-up</span>
                  </div>
                  <div className="pillar__icon" aria-hidden="true">
                    <Icon />
                  </div>
                  <h3 className="pillar__title">{pillar.title}</h3>
                  <p className="pillar__body">{pillar.description}</p>
                  <span className="pillar__corner" aria-hidden="true" />
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}