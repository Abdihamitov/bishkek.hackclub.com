import { useEffect, useRef, useState } from 'react'
import { navItems, site } from '../data/site'
import { CoinIcon, CloseIcon, ExternalLink, MenuIcon } from './PixelIcons'

type HudProps = {
  coins: number
}

export function Hud({ coins }: HudProps) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  const dialogRef = useRef<HTMLDialogElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (open && !dialog.open) {
      dialog.showModal()
      document.body.classList.add('is-locked')
    } else if (!open && dialog.open) {
      dialog.close()
      document.body.classList.remove('is-locked')
    }
  }, [open])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    const handleClose = () => {
      setOpen(false)
      document.body.classList.remove('is-locked')
      toggleRef.current?.focus()
    }

    dialog.addEventListener('close', handleClose)
    return () => {
      dialog.removeEventListener('close', handleClose)
      document.body.classList.remove('is-locked')
    }
  }, [])

  useEffect(() => {
    const media = window.matchMedia('(min-width: 1151px)')
    const handleChange = () => {
      if (media.matches) setOpen(false)
    }
    media.addEventListener('change', handleChange)
    return () => media.removeEventListener('change', handleChange)
  }, [])

  useEffect(() => {
    const ids = navItems.map((item) => item.id)

    const handleScroll = () => {
      const marker = window.scrollY + window.innerHeight * 0.28
      let current = 'home'
      for (const id of ids) {
        const section = document.getElementById(id)
        if (section && section.offsetTop <= marker) current = id
      }
      setActive(current)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll)
    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
    }
  }, [])

  return (
    <>
      <header className="hud">
        <span className="hud__progress" aria-hidden="true" />
        <div className="container hud__inner">
          <a className="hud__logo" href="#home">
            <img
              className="hud__emblem"
              src="/assets/brand/hackclub-bishkek-emblem.webp"
              alt="Hack Club"
              width="271"
              height="189"
              loading="eager"
            />
            <span className="hud__logo-divider" aria-hidden="true" />
            <span className="hud__logo-local">
              Bishkek
              <span className="hud__logo-world">World 1-1</span>
            </span>
            <span className="sr-only">— back to home</span>
          </a>

          <nav className="hud__nav" aria-label="Main navigation">
            {navItems.map((item, index) => (
              <a
                key={item.id}
                className={`hud__nav-link${active === item.id ? ' is-active' : ''}`}
                href={`#${item.id}`}
                aria-current={active === item.id ? 'location' : undefined}
              >
                <span className="hud__nav-number" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hud__actions">
            <span className="hud__coins">
              <CoinIcon className="hud__coin-icon" />
              <span className="hud__coin-value" aria-hidden="true">
                {String(coins).padStart(2, '0')}
              </span>
              <span className="sr-only" aria-live="polite">
                {coins} coins collected
              </span>
            </span>
            <a
              className="btn btn--primary hud__join"
              href={site.joinUrl}
              target="_blank"
              rel="noreferrer"
            >
              Join the club
              <ExternalLink className="btn__icon" />
            </a>
            <button
              ref={toggleRef}
              type="button"
              className="hud__menu-toggle"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-haspopup="dialog"
              onClick={() => setOpen(true)}
            >
              <MenuIcon />
              <span>Menu</span>
            </button>
          </div>
        </div>
      </header>

      <dialog ref={dialogRef} id="mobile-menu" className="mobile-menu" aria-labelledby="mobile-menu-title">
        <div className="mobile-menu__inner">
          <div className="mobile-menu__top">
            <a className="mobile-menu__logo" href="#home" onClick={() => setOpen(false)}>
              <img
                src="/assets/brand/hackclub-bishkek-emblem.webp"
                alt="Hack Club"
                width="271"
                height="189"
              />
              <span>Bishkek</span>
            </a>
            <button
              type="button"
              className="mobile-menu__close"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              autoFocus
            >
              <CloseIcon />
            </button>
          </div>

          <h2 id="mobile-menu-title" className="sr-only">
            Main menu
          </h2>

          <nav className="mobile-menu__nav" aria-label="Mobile navigation">
            {navItems.map((item, index) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`mobile-menu__link${active === item.id ? ' is-active' : ''}`}
                onClick={() => setOpen(false)}
              >
                <span className="mobile-menu__link-number" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span>{item.label}</span>
                <span className="mobile-menu__link-arrow" aria-hidden="true">
                  ↳
                </span>
              </a>
            ))}
          </nav>

          <div className="mobile-menu__footer">
            <div className="mobile-menu__coins">
              <CoinIcon />
              <span>{coins} coins collected</span>
            </div>
            <a
              className="btn btn--primary btn--large"
              href={site.joinUrl}
              target="_blank"
              rel="noreferrer"
              onClick={() => setOpen(false)}
            >
              Join the club
              <ExternalLink className="btn__icon" />
            </a>
            <div className="mobile-menu__contacts">
              <a href={`mailto:${site.email}`}>{site.email}</a>
              <a href={site.instagram} target="_blank" rel="noreferrer">
                {site.instagramHandle}
              </a>
            </div>
          </div>
        </div>
      </dialog>
    </>
  )
}