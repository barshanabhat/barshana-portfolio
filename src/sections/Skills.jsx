import { useEffect, useRef, useState } from 'react'
import { CodeXml, Palette, Users } from 'lucide-react'
import { portfolioData } from '../data/portfolioData.js'

const categoryIcons = {
  code: CodeXml,
  palette: Palette,
  users: Users,
}

function SkillCategory({ category }) {
  const Icon = categoryIcons[category.icon] ?? CodeXml
  const hasLearningLevels = category.skills.some((skill) => skill.level)

  return (
    <article className="skill-panel skill-reveal-item">
      <header className="skill-panel-header">
        <span className="skill-category-icon">
          <Icon size={24} strokeWidth={1.7} aria-hidden="true" />
        </span>
        <div>
          <h3>{category.title}</h3>
          <p>{category.description}</p>
        </div>
      </header>

      <ul
        className={`skill-list${hasLearningLevels ? '' : ' skill-list-tags'}`}
      >
        {category.skills.map((skill) => (
          <li className="skill-item" key={skill.name}>
            <span className="skill-name">{skill.name}</span>
            {skill.level && (
              <span className="skill-level">{skill.level}</span>
            )}
          </li>
        ))}
      </ul>
    </article>
  )
}

function Skills() {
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
      id="skills"
      className={`skills-section section-padding${isRevealed ? ' skills-visible' : ''}`}
      aria-labelledby="skills-title"
    >
      <div className="section-container">
        <header className="skills-heading skill-reveal-item">
          <p className="skills-kicker">02 / MY SKILLS</p>
          <h2 id="skills-title" className="skills-title">
            <span>BUILDING MY</span>
            <span className="skills-title-accent">SKILLSET.</span>
          </h2>
          <p className="skills-subtitle">
            Learning today, creating tomorrow.
          </p>
        </header>

        <div className="skill-panel-grid">
          {portfolioData.skills.map((category) => (
            <SkillCategory
              category={category}
              key={category.id}
            />
          ))}
        </div>

        <p className="skills-footer skill-reveal-item">
          <span>Every skill is a step towards something greater.</span>
        </p>
      </div>
    </section>
  )
}

export default Skills
