import { useState } from 'react'
import { faqs, site } from '../data/site'
import { ArrowRight, ExternalLink, MailIcon, PlusIcon } from './PixelIcons'
import { Reveal } from './Reveal'

export function Faq() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="faq" className="section faq" aria-labelledby="faq-title">
      <div className="container">
        <div className="faq__grid">
          <Reveal className="faq__intro">
            <p className="eyebrow">FAQ · Player&apos;s guide</p>
            <h2 id="faq-title" className="section-title">
              Need a <em>hint?</em>
            </h2>
            <p className="section-lead">
              The things people usually ask before they press start. If something is not confirmed
              yet, we say so instead of guessing.
            </p>

            <div className="faq__help">
              <span className="faq__help-icon" aria-hidden="true">
                <MailIcon />
              </span>
              <div>
                <span className="faq__help-label">Still curious?</span>
                <p>
                  Write to the organizers at{' '}
                  <a href={`mailto:${site.email}`}>{site.email}</a>.
                </p>
              </div>
            </div>

            <a className="btn btn--outline" href={`mailto:${site.email}`}>
              Ask us something
              <ArrowRight className="btn__icon" />
            </a>
          </Reveal>

          <div className="faq__list">
            {faqs.map((faq, index) => {
              const isOpen = open === index
              const answer = faq.answer
              const link = 'link' in faq ? faq.link : undefined
              return (
                <Reveal key={faq.question} delay={index * 45}>
                  <div className={`faq-item${isOpen ? ' is-open' : ''}`}>
                    <h3 className="faq-item__heading">
                      <button
                        type="button"
                        className="faq-item__trigger"
                        aria-expanded={isOpen}
                        aria-controls={`faq-answer-${index}`}
                        onClick={() => setOpen(isOpen ? null : index)}
                      >
                        <span className="faq-item__number" aria-hidden="true">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <span className="faq-item__question">{faq.question}</span>
                        <span className="faq-item__icon" aria-hidden="true">
                          <PlusIcon />
                        </span>
                      </button>
                    </h3>
                    {isOpen ? (
                      <div id={`faq-answer-${index}`} className="faq-item__answer">
                        <p>{answer}</p>
                        {link ? (
                          <a
                            className="faq-item__link"
                            href={link.href}
                            {...(link.href.startsWith('http')
                              ? { target: '_blank', rel: 'noreferrer' }
                              : {})}
                          >
                            {link.label}
                            {link.href.startsWith('http') ? (
                              <ExternalLink />
                            ) : (
                              <ArrowRight />
                            )}
                          </a>
                        ) : null}
                      </div>
                    ) : null}
                  </div>
                </Reveal>
              )
            })}
            <p className="faq__note">
              <span aria-hidden="true">▸</span> Opening dates, schedules and other unconfirmed
              details will be announced on Instagram. We do not invent them.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}