import type { Path } from '../data/site'
import { paths } from '../data/site'
import { PathArt } from './PathArt'
import { ArrowRight, CheckIcon } from './PixelIcons'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

type PathsProps = {
  selectedPathId: string | null
  onSelect: (path: Path) => void
}

export function Paths({ selectedPathId, onSelect }: PathsProps) {
  return (
    <section id="explore" className="section section--dark explore" aria-labelledby="explore-title">
      <div className="stars" aria-hidden="true" />
      <div className="explore__grid-bg" aria-hidden="true" />
      <div className="container">
        <SectionHeading
          id="explore-title"
          tone="light"
          eyebrow="Explore · Choose your level"
          title={
            <>
              What do you want
              <br />
              to <em>build?</em>
            </>
          }
          lead="Everyone has a different idea. Everyone has a different path. Pick a direction and see where it takes you."
          side="These are starting points, not fixed courses. If your idea does not fit a level, level 06 exists for a reason."
        />

        <div className="paths">
          {paths.map((path, index) => {
            const selected = selectedPathId === path.id
            return (
              <Reveal key={path.id} className="path-wrap" delay={(index % 3) * 80}>
                <button
                  type="button"
                  className={`path-card path-card--${path.accent}${selected ? ' is-selected' : ''}`}
                  aria-pressed={selected}
                  onClick={() => onSelect(path)}
                >
                  <span className="path-card__top">
                    <span className="path-card__number">{path.number}</span>
                    <span className="path-card__status">
                      {selected ? (
                        <>
                          <CheckIcon /> Selected
                        </>
                      ) : (
                        'Level select'
                      )}
                    </span>
                  </span>

                  <span className="path-card__art">
                    <PathArt art={path.art} className="path-card__art-svg" />
                  </span>

                  <span className="path-card__body">
                    <span className="path-card__title">{path.title}</span>
                    <span className="path-card__description">{path.description}</span>
                    <span className="path-card__tags">
                      {path.tags.map((tag) => (
                        <span key={tag} className="path-card__tag">
                          {tag}
                        </span>
                      ))}
                    </span>
                  </span>

                  <span className="path-card__footer">
                    <span>{selected ? 'Level locked in' : 'Choose this level'}</span>
                    <ArrowRight className="path-card__arrow" />
                  </span>
                </button>
              </Reveal>
            )
          })}
        </div>

        <p className="explore__note">
          <span aria-hidden="true">▸</span> There is no wrong pick. You can change your mind, mix
          levels or start with a completely different idea.
        </p>
      </div>
    </section>
  )
}