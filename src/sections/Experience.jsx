import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, BriefcaseBusiness, Globe } from 'lucide-react'
import { portfolioData } from '../data/portfolioData.js'

function Experience() {
  const sectionRef = useRef(null)
  const [isRevealed, setIsRevealed] = useState(
    () => typeof IntersectionObserver === 'undefined',
  )
  const { experience, experienceSkills } = portfolioData
  const internshipsWithKnownDuration = experience.filter(
    ({ employmentType, durationMonths }) =>
      employmentType === 'Internship' &&
      Number.isFinite(durationMonths) &&
      durationMonths > 0,
  )
  const totalMonths = internshipsWithKnownDuration.reduce(
    (total, item) => total + item.durationMonths,
    0,
  )
  const institutionCount = new Set(
    internshipsWithKnownDuration.map(({ organization }) => organization),
  ).size
  const summaryStats = [
    { value: internshipsWithKnownDuration.length, label: 'Past Internships' },
    { value: totalMonths, label: 'Past Internship Months' },
    { value: institutionCount, label: 'Past Institutions' },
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
            A current internship, alongside two marketing internships.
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

        <ol className="experience-timeline" aria-label="Professional experience">
          {experience.map((item) => (
            <li
              className={`experience-timeline-item${item.status === 'Currently Working' ? ' experience-timeline-item-current' : ''}`}
              key={item.id}
            >
              <span className="experience-timeline-marker" aria-hidden="true" />
              <article
                className={`experience-card experience-reveal-item${item.status === 'Currently Working' ? ' experience-card-current' : ''}`}
              >
                <div className="experience-card-meta">
                  {item.role && (
                    <span className="experience-role">{item.role}</span>
                  )}
                  {item.employmentType && (
                    <span className="experience-employment-type">
                      {item.employmentType}
                    </span>
                  )}
                  {item.status === 'Currently Working' && (
                    <span className="experience-current-status">
                      {item.status}
                    </span>
                  )}
                  {item.endDate && !item.duration && (
                    <span className="experience-current-date">
                      {item.endDate}
                    </span>
                  )}
                </div>
                <h3 className="experience-organization">{item.organization}</h3>
                {item.description && (
                  <p className="experience-description">{item.description}</p>
                )}
                {item.duration && (
                  <div className="experience-duration">
                    <BriefcaseBusiness size={17} strokeWidth={1.8} aria-hidden="true" />
                    <span>{item.duration}</span>
                  </div>
                )}
                {item.responsibilities?.length > 0 && (
                  <div className="experience-responsibilities">
                    <h4 className="experience-details-title">
                      Key responsibilities
                    </h4>
                    <ul className="experience-responsibilities-list">
                      {item.responsibilities.map((responsibility) => (
                        <li key={responsibility}>{responsibility}</li>
                      ))}
                    </ul>
                  </div>
                )}
                {item.skillsDeveloping?.length > 0 && (
                  <div className="experience-developing-skills">
                    <h4 className="experience-details-title">
                      Skills developing
                    </h4>
                    <ul className="experience-skill-list experience-current-skill-list">
                      {item.skillsDeveloping.map((skill) => (
                        <li className="experience-skill" key={skill}>
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {item.platformUrl && (
                  <div className="experience-platform-row">
                    <Globe
                      className="experience-platform-icon"
                      size={16}
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                    <span className="experience-platform-label">Platform:</span>
                    <a
                      className="experience-platform-link"
                      href={item.platformUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit ${item.platformName} (opens in a new tab)`}
                    >
                      {item.platformName}
                      <ArrowUpRight
                        size={15}
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                )}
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
