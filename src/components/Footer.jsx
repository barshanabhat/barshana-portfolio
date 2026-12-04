import { ArrowUp } from 'lucide-react'
import { footerLinks, personalInfo } from '../data/portfolioData.js'
import Logo from './Logo.jsx'
import SocialLinks from './ui/SocialLinks.jsx'

function Footer() {
  function scrollToTop() {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    })
  }

  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-top">
          <a
            className="footer-brand"
            href="#home"
            aria-label={`${personalInfo.name} logo. Go to Home`}
          >
            <Logo variant="footer" />
          </a>
          <div className="footer-identity">
            <span>{personalInfo.footerRole}</span>
          </div>
        </div>

        <hr className="footer-divider" />

        <nav className="footer-navigation" aria-label="Footer navigation">
          {footerLinks.map(({ href, label }) => (
            <a href={href} key={href}>
              {label}
            </a>
          ))}
        </nav>

        <div className="footer-socials">
          <SocialLinks className="footer-social-links" />
        </div>

        <hr className="footer-divider footer-divider-lower" />

        <div className="footer-bottom">
          <div className="footer-copyright">
            <p>
              &copy; {new Date().getFullYear()} {personalInfo.name}
            </p>
            <span>Designed with creativity and a passion for learning.</span>
          </div>
          <button
            className="footer-back-to-top"
            type="button"
            aria-label="Back to top"
            onClick={scrollToTop}
          >
            <ArrowUp size={19} strokeWidth={1.7} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  )
}

export default Footer
