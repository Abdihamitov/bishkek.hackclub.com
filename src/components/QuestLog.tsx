import { useState } from 'react'
import { quests } from '../data/site'
import { ArrowDown, CoinIcon, PlusIcon } from './PixelIcons'
import { Reveal } from './Reveal'

export function QuestLog() {
  const [openQuest, setOpenQuest] = useState<string | null>(null)

  const toggle = (number: string) => {
    setOpenQuest((current) => (current === number ? null : number))
  }

  return (
    <section id="quests" className="section quests" aria-labelledby="quests-title">
      <div className="container">
        <div className="quests__layout">
          <Reveal className="quests__intro">
            <p className="eyebrow">Quest log · 05 quests</p>
            <h2 id="quests-title" className="section-title">
              Your journey
              <br />
              <em>starts here.</em>
            </h2>
            <p className="section-lead">
              From a first idea to a working project. This is the Hack Club loop — follow it at your
              own pace, in your own order.
            </p>

            <div className="quests__map-card">
              <span className="quests__map-label">Quest map</span>
              <div className="quests__map-path" aria-hidden="true">
                {quests.map((quest) => (
                  <span key={quest.number} className={`quests__map-node quests__map-node--${quest.color}`}>
                    {quest.number}
                  </span>
                ))}
                <span className="quests__map-flag" aria-hidden="true">
                  ⚑
                </span>
              </div>
              <p className="quests__map-note">
                <CoinIcon className="quests__map-coin" /> XP is just for fun. No points, no
                rankings, no prizes — only things you have learned.
              </p>
            </div>

            <p className="quests__aside">
              <ArrowDown className="quests__aside-icon" aria-hidden="true" />
              Not a syllabus. Open each quest to see what it actually feels like.
            </p>
          </Reveal>

          <div className="quest-list-wrap">
            <ol className="quest-list">
              {quests.map((quest, index) => {
                const isOpen = openQuest === quest.number
                return (
                  <li key={quest.number} className="quest-wrap">
                    <Reveal delay={index * 55}>
                      <div className={`quest quest--${quest.color}${isOpen ? ' is-open' : ''}`}>
                        <span className="quest__node" aria-hidden="true">
                          {quest.number}
                        </span>
                        <div className="quest__card">
                          <button
                            type="button"
                            className="quest__toggle"
                            aria-expanded={isOpen}
                            aria-controls={`quest-detail-${quest.number}`}
                            onClick={() => toggle(quest.number)}
                          >
                            <span className="quest__heading">
                              <span className="quest__kicker">Quest {quest.number}</span>
                              <span className="quest__title">{quest.title}</span>
                            </span>
                            <span className="quest__meta">
                              <span className="quest__xp">+{quest.xp} XP</span>
                              <span className="quest__plus" aria-hidden="true">
                                <PlusIcon />
                              </span>
                            </span>
                          </button>
                          <p className="quest__description">{quest.description}</p>
                          <div
                            id={`quest-detail-${quest.number}`}
                            className="quest__detail"
                            hidden={!isOpen}
                          >
                            <span className="quest__detail-label">What it looks like</span>
                            <p>{quest.detail}</p>
                          </div>
                        </div>
                      </div>
                    </Reveal>
                  </li>
                )
              })}
            </ol>
            <p className="quests__end">
              <span aria-hidden="true">▸</span> Then start the next thing. That is the whole game.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}