import { useCallback, useState } from 'react'
import { About } from './components/About'
import { Faq } from './components/Faq'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Hud } from './components/Hud'
import { Join } from './components/Join'
import { Makerspace } from './components/Makerspace'
import { Paths } from './components/Paths'
import { QuestLog } from './components/QuestLog'
import { SelectionTray } from './components/SelectionTray'
import { Showcase } from './components/Showcase'
import type { Path } from './data/site'

function App() {
  const [coins, setCoins] = useState(0)
  const [selectedPath, setSelectedPath] = useState<Path | null>(null)

  const collectCoin = useCallback(() => {
    setCoins((current) => (current + 1) % 100)
  }, [])

  const selectPath = useCallback((path: Path) => {
    setSelectedPath(path)
  }, [])

  const clearPath = useCallback(() => {
    setSelectedPath(null)
  }, [])

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Hud coins={coins} />
      <main id="main-content" tabIndex={-1}>
        <Hero coins={coins} onCollect={collectCoin} />
        <About />
        <Paths selectedPathId={selectedPath?.id ?? null} onSelect={selectPath} />
        <QuestLog />
        <Showcase />
        <Makerspace />
        <Join selectedPath={selectedPath} onClearPath={clearPath} />
        <Faq />
      </main>
      <Footer />
      {selectedPath ? <SelectionTray path={selectedPath} onClear={clearPath} /> : null}
    </>
  )
}

export default App
