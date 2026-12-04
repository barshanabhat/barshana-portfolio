import { useEffect, useRef, useState } from 'react'
import { GraduationCap, School } from 'lucide-react'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import { portfolioData } from '../data/portfolioData.js'

const educationIcons = {
  graduation: GraduationCap,
  school: School,
}

function EducationCard({ item, index }) {
  const Icon = educationIcons[item.icon]
  const yearRange = [item.startYear, item.endYear].filter(Boolean).join(' – ')
  const details = [item.academicLevel, yearRange, item.location].filter(Boolean)

  return (
    <li className="education-item">
      <article
        className={`education-card${item.status === 'Currently Pursuing' ? ' education-card-current' : ''}`}
      >
        <div className="education-card-top">
          <span className="education-card-icon">
            <Icon size={25} strokeWidth={1.6} aria-hidden="true" />
          </span>
          <span className="education-card-number" aria-hidden="true">
            0{index + 1}
          </span>
          <span
            className={`education-status${item.status === 'Currently Pursuing' ? ' education-status-current' : ''}`}
          >
            {item.status === 'Currently Pursuing' && (
              <span className="education-status-indicator" aria-hidden="true" />
            )}
            {item.status}
          </span>
        </div>

        <h3 className="education-institution">{item.institution}</h3>
        <p className="education-degree">{item.degree}</p>
        <p className="education-description">{item.description}</p>

        {details.length > 0 && (
          <ul className="education-details" aria-label="Education details">
            {details.map((detail) => (
              <li className="education-detail" key={detail}>
                {detail}
              </li>
            ))}
          </ul>
        )}

        {item.achievements.length > 0 && (
          <ul className="education-achievements" aria-label="Achievements">
            {item.achievements.map((achievement) => (
              <li key={achievement}>{achievement}</li>
            ))}
          </ul>
        )}
      </article>
    </li>
  )
}

function Education() {
  const sectionRef = useRef(null)
  const [isRevealed, setIsRevealed] = useState(
    () => typeof IntersectionObserver === 'undefined',
  )

  useEffect(() => {
    const section = sectionRef.current

    if (!section || typeof IntersectionObserver === 'undefined') {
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
      id="education"
      className={`education-section section-padding${isRevealed ? ' education-visible' : ''}`}
      aria-labelledby="education-title"
    >
      <div className="section-container">
        <div className="education-heading education-reveal-item">
          <SectionHeading
            id="education-title"
            eyebrow="05 / EDUCATION"
            title={
              <>
                ROOTED IN
                <br />
                <span className="education-title-accent">LEARNING.</span>
              </>
            }
            description="My academic journey and the foundations behind my passion for technology."
            align="left"
          />
          <p className="education-subtitle">
            Knowledge is where the journey begins.
          </p>
        </div>

        <ol className="education-grid" aria-label="Academic journey">
          {portfolioData.education.map((item, index) => (
            <EducationCard item={item} index={index} key={item.id} />
          ))}
        </ol>

        <p className="education-closing education-reveal-item">
          The journey of learning never ends.
        </p>
      </div>
    </section>
  )
}

export default Education
