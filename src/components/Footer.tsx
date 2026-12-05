import { footerLinks, site } from '../data/site'
import { ArrowUp, CoinIcon } from './PixelIcons'

const year = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer__ground" aria-hidden="true" />
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <a
              className="footer__logo-link"
              href="#home"
              aria-label="Hack Club Bishkek — back to top"
            >
              <img
                className="footer__logo"
                src="/assets/brand/hackclub-bishkek-logo.webp"
                alt="Hack Club Bishkek"
                width="322"
                height="281"
                loading="lazy"
              />
            </a>
            <p className="footer__tagline">Made by young makers, for young makers.</p>
            <p className="footer__status">
              <span className="status-dot status-dot--mint" aria-hidden="true" />
              Preparing to open · Bishkek, Kyrgyzstan
            </p>
          </div>

          <nav className="footer__col" aria-label="Footer site links">
            <h3>Explore</h3>
            <ul>
              {footerLinks.site.map((link) => (
                <li key={link.id}>
                  <a href={`#${link.id}`}>{link.label}</a>
                </li>
              ))}
              <li>
                <a href="#quests">Quest log</a>
              </li>
              <li>
                <a href="#faq">FAQ</a>
              </li>
            </ul>
          </nav>

          <nav className="footer__col" aria-label="Footer contact links">
            <h3>Connect</h3>
            <ul>
              {footerLinks.connect.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    {...(link.href.startsWith('http')
                      ? { target: '_blank', rel: 'noreferrer' }
                      : {})}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a href={site.joinUrl} target="_blank" rel="noreferrer">
                  Join the club ↗
                </a>
              </li>
            </ul>
          </nav>

          <nav className="footer__col" aria-label="Hack Club global links">
            <h3>Hack Club</h3>
            <ul>
              {footerLinks.hackClub.map((link) => (
                <li key={link.label}>
                  <a href={link.href} target="_blank" rel="noreferrer">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="footer__end">
          <div className="footer__thanks">
            <p className="footer__thanks-title">Thanks for playing!</p>
            <a className="footer__coin-link" href="#join">
              <CoinIcon className="footer__coin" />
              <span>Insert coin to continue</span>
              <span className="footer__cursor" aria-hidden="true">
                _
              </span>
            </a>
          </div>
          <a className="footer__back" href="#home">
            Back to start
            <ArrowUp />
          </a>
        </div>

        <div className="footer__bottom">
          <p>
            © {year} Hack Club Bishkek. Local community site. Hack Club is a global nonprofit
            network of student-led coding clubs.
          </p>
          <p>
            Mario is a decorative fan-made homage, not part of Hack Club branding, and is not
            affiliated with Nintendo.
          </p>
          <p className="footer__built">
            Built with curiosity. Find a bug?{' '}
            <a href={`mailto:${site.email}`}>Tell us.</a>
          </p>
        </div>
      </div>
    </footer>
  )
}