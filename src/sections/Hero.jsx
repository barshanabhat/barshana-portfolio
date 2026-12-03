import {
  Asterisk,
  ArrowUpRight,
  ChevronDown,
  Download,
  Mouse,
} from 'lucide-react'
import SocialLinks from '../components/ui/SocialLinks.jsx'
import { personalInfo } from '../data/portfolioData.js'

function Hero() {
  return (
    <section id="home" className="hero-section" aria-labelledby="hero-name">
      <div className="hero-inner">
        <div className="hero-name-column">
          <p className="hero-greeting">Hello, I&apos;m</p>
          <h1 id="hero-name" className="hero-title">
            <span className="hero-name-first">Barshana</span>
            <span className="hero-name-last">Bhattarai</span>
          </h1>
          <p className="hero-handwritten">
            <span>Create.</span>
            <span>Learn.</span>
            <span>Grow.</span>
          </p>
        </div>

        <img
          className="hero-portrait"
          src={personalInfo.profileImage}
          alt={`Portrait of ${personalInfo.name}`}
          width="1110"
          height="1019"
          fetchPriority="high"
          decoding="async"
        />

        <div className="hero-intro">
          <p className="hero-role">
            <Asterisk size={23} strokeWidth={1.7} aria-hidden="true" />
            <span>{personalInfo.role}</span>
          </p>
          <p className="hero-description">{personalInfo.introduction}</p>

          <div className="hero-actions">
            <a className="btn-primary" href="#projects">
              Explore My Projects
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
            <a className="btn-outline" href="#contact">
              Contact Me
            </a>
          </div>

          <div className="hero-resume">
            {personalInfo.resumeFile ? (
              <a
                className="hero-resume-link"
                href={personalInfo.resumeFile}
                download
              >
                <Download size={17} aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            ) : (
              <button
                className="hero-resume-link"
                type="button"
                disabled
                aria-describedby="resume-unavailable"
              >
                <Download size={17} aria-hidden="true" />
                <span>Download Resume</span>
              </button>
            )}
            {!personalInfo.resumeFile && (
              <span id="resume-unavailable" className="hero-resume-note">
                Resume file not available yet
              </span>
            )}
          </div>
        </div>

        <SocialLinks className="hero-social" />

        <a className="hero-scroll" href="#about">
          <Mouse size={25} strokeWidth={1.45} aria-hidden="true" />
          <span>Scroll to explore</span>
          <ChevronDown size={16} aria-hidden="true" />
        </a>
      </div>
    </section>
  )
}

export default Hero
