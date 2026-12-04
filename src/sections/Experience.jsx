import { useEffect, useRef, useState } from 'react'
import { BriefcaseBusiness } from 'lucide-react'
import { portfolioData } from '../data/portfolioData.js'

function Experience() {
  const sectionRef = useRef(null)
  const [isRevealed, setIsRevealed] = useState(
    () => typeof IntersectionObserver === 'undefined',
  )
  const { experience, experienceSkills } = portfolioData
  const totalMonths = experience.reduce(
    (total, item) => total + item.durationMonths,
    0,
  )
  const institutionCount = new Set(
    experience.map(({ organization }) => organization),
  ).size
  const summaryStats = [
    { value: experience.length, label: 'Internships' },
    { value: totalMonths, label: 'Months of Experience' },
    { value: institutionCount, label: 'Institutions' },
  ]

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
      id="experience"
      className={`experience-section section-padding${isRevealed ? ' experience-visible' : ''}`}
      aria-labelledby="experience-title"
    >
      <div className="section-container">
        <header className="experience-heading experience-reveal-item">
          <p className="experience-kicker">04 / PROFESSIONAL EXPERIENCE</p>
          <h2 id="experience-title" className="experience-title">
            <span>LEARNING</span>
            <span className="experience-title-accent">THROUGH EXPERIENCE.</span>
          </h2>
          <p className="experience-subtitle">
            Two internships. A foundation for what comes next.
          </p>
        </header>

        <ul className="experience-stats experience-reveal-item" aria-label="Experience summary">
          {summaryStats.map(({ value, label }) => (
            <li className="experience-stat" key={label}>
              <span className="experience-stat-value">
                {String(value).padStart(2, '0')}
              </span>
              <span className="experience-stat-label">{label}</span>
            </li>
          ))}
        </ul>

        <ol className="experience-timeline" aria-label="Internship experience">
          {experience.map((item) => (
            <li className="experience-timeline-item" key={item.id}>
              <span className="experience-timeline-marker" aria-hidden="true" />
              <article className="experience-card experience-reveal-item">
                <div className="experience-card-meta">
                  <span className="experience-role">{item.role}</span>
                  <span className="experience-employment-type">
                    {item.employmentType}
                  </span>
                </div>
                <h3 className="experience-organization">{item.organization}</h3>
                <p className="experience-description">{item.description}</p>
                <div className="experience-duration">
                  <BriefcaseBusiness size={17} strokeWidth={1.8} aria-hidden="true" />
                  <span>{item.duration}</span>
                </div>
              </article>
            </li>
          ))}
        </ol>

        <div className="experience-skills experience-reveal-item">
          <h3 className="experience-skills-title">Professional skills</h3>
          <ul className="experience-skill-list" aria-label="Professional skills gained">
            {experienceSkills.map((skill) => (
              <li className="experience-skill" key={skill}>
                {skill}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default Experience
