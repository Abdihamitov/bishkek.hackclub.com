import type { CSSProperties } from 'react'
import { projects, site, workshops, type Project, type Workshop } from '../data/site'
import { ArrowRight, ExternalLink, SparkIcon } from './PixelIcons'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="real-project">
      {project.image ? (
        <img
          className="real-project__image"
          src={project.image}
          alt={`${project.name} project preview`}
          loading="lazy"
        />
      ) : null}
      <div className="real-project__body">
        <span className="real-project__status">Shipped by a Bishkek maker</span>
        <h3>{project.name}</h3>
        <p>{project.description}</p>
        <ul className="real-project__tech" aria-label="Technologies used">
          {project.technologies.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>
        {(project.githubUrl || project.demoUrl) && (
          <div className="real-project__links">
            {project.githubUrl ? (
              <a href={project.githubUrl} target="_blank" rel="noreferrer">
                GitHub <ExternalLink />
              </a>
            ) : null}
            {project.demoUrl ? (
              <a href={project.demoUrl} target="_blank" rel="noreferrer">
                Live demo <ExternalLink />
              </a>
            ) : null}
          </div>
        )}
      </div>
    </article>
  )
}

function EmptyChest() {
  return (
    <svg
      className="empty-chest"
      viewBox="0 0 180 150"
      shapeRendering="crispEdges"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="54" y="16" width="72" height="8" fill="#17171d" opacity=".25" />
      <rect x="46" y="24" width="88" height="10" fill="#17171d" />
      <rect x="38" y="34" width="104" height="12" fill="#ec3750" />
      <rect x="32" y="46" width="116" height="14" fill="#bd2038" />
      <rect x="32" y="60" width="116" height="10" fill="#17171d" />
      <rect x="26" y="70" width="128" height="54" fill="#ec3750" />
      <rect x="26" y="70" width="128" height="6" fill="#ff8c37" />
      <rect x="26" y="118" width="128" height="12" fill="#bd2038" />
      <rect x="32" y="76" width="10" height="42" fill="#a81f35" />
      <rect x="138" y="76" width="10" height="42" fill="#a81f35" />
      <rect x="78" y="60" width="24" height="28" fill="#f1c40f" />
      <rect x="84" y="66" width="12" height="10" fill="#17171d" />
      <rect x="86" y="68" width="8" height="4" fill="#f1c40f" />
      <rect x="84" y="80" width="12" height="4" fill="#c99a09" />
      <rect x="46" y="86" width="8" height="8" fill="#fff6eb" opacity=".2" />
      <rect x="106" y="86" width="8" height="8" fill="#fff6eb" opacity=".2" />
      <rect x="58" y="34" width="18" height="5" fill="#ff8c37" />
      <rect x="58" y="28" width="9" height="6" fill="#ff8c37" />
      <rect x="104" y="30" width="12" height="4" fill="#ff8c37" />
      <rect x="14" y="46" width="6" height="6" fill="#f1c40f" />
      <rect x="160" y="54" width="4" height="4" fill="#33d6a6" />
      <rect x="150" y="26" width="3" height="3" fill="#fff6eb" opacity=".5" />
    </svg>
  )
}

function WorkshopCard({ workshop, index }: { workshop: Workshop; index: number }) {
  const style = {
    '--ws-bg': workshop.backgroundColor,
    '--ws-accent': workshop.accentColor,
  } as CSSProperties

  return (
    <Reveal delay={index * 65}>
      <a
        className={`workshop-card workshop-card--${workshop.art}`}
        href={workshop.website}
        target="_blank"
        rel="noreferrer"
        style={style}
      >
        <span className="workshop-card__art">
          <span className="workshop-card__badges">
            <span>{workshop.type}</span>
            {workshop.level ? <span>{workshop.level}</span> : null}
          </span>
          <img
            className="workshop-card__logo"
            src={workshop.logo}
            alt=""
            loading="lazy"
            decoding="async"
          />
          {workshop.art === 'swirl' ? (
            <img
              className="workshop-card__extra workshop-card__extra--swirl"
              src="/workshops/swirl-icon.webp"
              alt=""
              loading="lazy"
              decoding="async"
              aria-hidden="true"
            />
          ) : null}
          {workshop.art === 'snek' ? (
            <img
              className="workshop-card__extra workshop-card__extra--snek"
              src="/workshops/snek-icon.webp"
              alt=""
              loading="lazy"
              decoding="async"
              aria-hidden="true"
            />
          ) : null}
          <span className="workshop-card__duration">{workshop.duration}</span>
        </span>
        <span className="workshop-card__body">
          <span className="workshop-card__title">{workshop.title}</span>
          <span className="workshop-card__pitch">{workshop.pitch}</span>
          <span className="workshop-card__footer">
            <span>Visit workshop</span>
            <ExternalLink className="workshop-card__arrow" />
          </span>
        </span>
      </a>
    </Reveal>
  )
}

export function Showcase() {
  return (
    <section
      id="showcase"
      className="section section--plum showcase"
      aria-labelledby="showcase-title"
    >
      <div className="stars" aria-hidden="true" />
      <div className="container">
        <SectionHeading
          id="showcase-title"
          tone="light"
          eyebrow="Inventory · Project showcase"
          title={
            <>
              Made by <em>makers.</em>
            </>
          }
          lead="Real projects from real people in Bishkek. The inventory is empty on purpose: we will not invent work that does not exist yet."
          side="When our first makers ship something, it lands here — with the build, the story and the links."
        />

        {projects.length > 0 ? (
          <div className="real-projects">
            {projects.map((project) => (
              <ProjectCard key={project.name} project={project} />
            ))}
          </div>
        ) : (
          <Reveal>
            <div className="inventory">
              <div className="inventory__copy">
                <span className="inventory__badge">
                  <SparkIcon className="inventory__badge-icon" /> Inventory empty
                </span>
                <h3 className="inventory__title">Our first projects are coming soon.</h3>
                <p className="inventory__text">
                  Hack Club Bishkek is preparing to open. No fake members, no invented awards, no
                  pretend screenshots. The first real thing built here will get the first slot.
                </p>
                <a
                  className="btn btn--yellow"
                  href={`mailto:${site.email}?subject=${encodeURIComponent('Project idea for Hack Club Bishkek')}`}
                >
                  Pitch the first project
                  <ArrowRight className="btn__icon" />
                </a>
              </div>
              <div className="inventory__right">
                <EmptyChest />
                <div className="inventory__slots" aria-hidden="true">
                  {Array.from({ length: 6 }, (_, index) => (
                    <span key={index} className="inventory-slot">
                      <span>{String(index + 1).padStart(2, '0')}</span>
                      <b>?</b>
                    </span>
                  ))}
                </div>
                <p className="inventory__slots-label">Empty slots · waiting for makers</p>
              </div>
            </div>
          </Reveal>
        )}

        <div className="workshops" id="workshops">
          <div className="workshops__header">
            <div>
              <p className="eyebrow eyebrow--yellow">Workshop lineup</p>
              <h3 className="workshops__title">Four workshops we want to run.</h3>
            </div>
            <div className="workshops__aside">
              <p>
                Hand-picked from Hack Club&apos;s official club workshop catalog. Real programs,
                ready to bring to Bishkek when we open.
              </p>
              <a
                className="workshops__browse"
                href={site.workshops}
                target="_blank"
                rel="noreferrer"
              >
                Browse all workshops
                <ExternalLink />
              </a>
            </div>
          </div>

          <div className="workshops__grid">
            {workshops.map((workshop, index) => (
              <WorkshopCard key={workshop.id} workshop={workshop} index={index} />
            ))}
          </div>

          <p className="workshops__note">
            <span aria-hidden="true">▸</span> Official Hack Club workshop programs and artwork.
            Local dates, sign-ups and availability will be announced when the club opens.
          </p>
        </div>
      </div>
    </section>
  )
}