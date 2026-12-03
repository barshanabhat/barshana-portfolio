import { useEffect, useRef, useState } from 'react'
import {
  Asterisk,
  BriefcaseBusiness,
  Code2,
  GraduationCap,
  Sprout,
} from 'lucide-react'
import { portfolioData } from '../data/portfolioData.js'

const informationIcons = {
  graduation: GraduationCap,
  technology: Code2,
  experience: BriefcaseBusiness,
  growth: Sprout,
}

function About() {
  const sectionRef = useRef(null)
  const [isRevealed, setIsRevealed] = useState(
    () => typeof IntersectionObserver === 'undefined',
  )
  const { biography, informationCards } = portfolioData.about

  useEffect(() => {
    const section = sectionRef.current

    if (!section) {
      return undefined
    }

    if (typeof IntersectionObserver === 'undefined') {
      return undefined
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsRevealed(true)
          observer.disconnect()
        }
      },
      { rootMargin: '0px 0px -12% 0px', threshold: 0.12 },
    )

    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="about"
      className={`about-section section-padding${isRevealed ? ' about-visible' : ''}`}
      aria-labelledby="about-title"
    >
      <div className="section-container">
        <div className="about-layout">
          <div className="about-copy about-reveal-item">
            <p className="about-kicker">
              <span className="about-index">01</span>
              <span>/ ABOUT ME</span>
            </p>
            <h2 id="about-title" className="about-title">
              <span>Beyond the</span>
              <span className="about-title-accent">Code.</span>
            </h2>
            <p className="about-signature">
              <Asterisk size={22} strokeWidth={1.6} aria-hidden="true" />
              <span>Curious by nature.</span>
              <span className="about-signature-line" aria-hidden="true" />
            </p>
          </div>

          <div className="about-biography about-reveal-item">
            {biography.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>

        <ul
          className="about-card-grid about-reveal-item"
          aria-label="About Barshana at a glance"
        >
          {informationCards.map((card) => {
            const Icon = informationIcons[card.icon] ?? Code2

            return (
              <li className="about-info-card" key={card.id}>
                <span className="about-card-icon">
                  <Icon size={22} strokeWidth={1.7} aria-hidden="true" />
                </span>
                <div>
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

export default About
