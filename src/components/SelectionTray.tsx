import type { Path } from '../data/site'
import { site } from '../data/site'
import { ArrowRight, CloseIcon } from './PixelIcons'

type SelectionTrayProps = {
  path: Path
  onClear: () => void
}

export function SelectionTray({ path, onClear }: SelectionTrayProps) {
  const mailto = `mailto:${site.email}?subject=${encodeURIComponent(
    `Hello Hack Club Bishkek — interested in ${path.title}`,
  )}`

  return (
    <aside className="selection-tray" aria-label="Selected level" aria-live="polite">
      <span className={`selection-tray__level selection-tray__level--${path.accent}`}>
        {path.number}
      </span>
      <span className="selection-tray__copy">
        <span className="selection-tray__label">Level selected</span>
        <strong>{path.title}</strong>
      </span>
      <a className="btn btn--primary selection-tray__cta" href={mailto}>
        Start this quest
        <ArrowRight className="btn__icon" />
      </a>
      <button
        type="button"
        className="selection-tray__close"
        onClick={onClear}
        aria-label="Clear selected level"
      >
        <CloseIcon />
      </button>
    </aside>
  )
}