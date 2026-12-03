import { useEffect, useRef, useState } from 'react'
import ProjectCard from '../components/ProjectCard.jsx'
import ProjectModal from '../components/ProjectModal.jsx'
import { portfolioData } from '../data/portfolioData.js'

function Projects() {
  const sectionRef = useRef(null)
  const triggerRef = useRef(null)
  const [isRevealed, setIsRevealed] = useState(
    () => typeof IntersectionObserver === 'undefined',
  )
  const [selectedProject, setSelectedProject] = useState(null)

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

  function openProject(project, trigger) {
    triggerRef.current = trigger
    setSelectedProject(project)
  }

  function closeProject() {
    setSelectedProject(null)
    const trigger = triggerRef.current

    window.requestAnimationFrame(() => {
      if (trigger?.isConnected) {
        trigger.focus()
      }
      triggerRef.current = null
    })
  }

  return (
    <section
      ref={sectionRef}
      id="projects"
      className={`projects-section section-padding${isRevealed ? ' projects-visible' : ''}`}
      aria-labelledby="projects-title"
    >
      <div className="section-container">
        <header className="projects-heading project-reveal-item">
          <p className="projects-kicker">03 / FEATURED PROJECTS</p>
          <h2 id="projects-title" className="projects-title">
            <span>IDEAS INTO</span>
            <span className="projects-title-accent">REALITY.</span>
          </h2>
          <p className="projects-subtitle">From curiosity to creation.</p>
          <p className="projects-description">
            A collection of projects that reflect my learning journey,
            creativity, and growing technical skills.
          </p>
        </header>

        <div className="project-grid">
          {portfolioData.projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onOpenProject={openProject}
            />
          ))}
        </div>
      </div>

      {selectedProject && (
        <ProjectModal
          key={selectedProject.id}
          project={selectedProject}
          onClose={closeProject}
        />
      )}
    </section>
  )
}

export default Projects
