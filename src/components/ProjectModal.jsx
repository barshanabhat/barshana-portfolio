import { useEffect, useRef } from 'react'
import { ArrowUpRight, X } from 'lucide-react'
import ProjectVisual from './ui/ProjectVisual.jsx'

function ProjectDetail({ title, children }) {
  return (
    <section className="project-detail">
      <h3>{title}</h3>
      {children}
    </section>
  )
}

function ProjectLink({ label, linkText, url, unavailableMessage }) {
  return (
    <div className="project-link-item">
      <span className="project-link-label">{label}</span>
      {url ? (
        <a href={url} target="_blank" rel="noopener noreferrer">
          {linkText}
          <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      ) : (
        <span className="project-link-unavailable">{unavailableMessage}</span>
      )}
    </div>
  )
}

function isValidExternalUrl(url) {
  try {
    const parsedUrl = new URL(url)
    return parsedUrl.protocol === 'http:' || parsedUrl.protocol === 'https:'
  } catch {
    return false
  }
}

function ProjectModal({ project, onClose }) {
  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current

    if (!dialog) {
      return undefined
    }

    const previousOverflow = document.body.style.overflow

    if (!dialog.open) {
      dialog.showModal()
    }

    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [])

  const screenshots = project.screenshots.filter(Boolean)
  const hasLiveUrl = isValidExternalUrl(project.liveUrl)

  function closeFromBackdrop(event) {
    if (event.target === dialogRef.current) {
      dialogRef.current.close()
    }
  }

  function closeOnEscape(event) {
    if (event.key === 'Escape') {
      event.preventDefault()
      dialogRef.current?.close()
    }
  }

  return (
    <dialog
      ref={dialogRef}
      className="project-dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      aria-describedby="project-modal-description"
      onClick={closeFromBackdrop}
      onKeyDown={closeOnEscape}
      onClose={onClose}
    >
      <header className="project-modal-header">
        <div>
          <p>PROJECT {project.number}</p>
          <h2 id="project-modal-title">{project.title}</h2>
          {project.subtitle && (
            <p className="project-modal-subtitle">{project.subtitle}</p>
          )}
          {project.status && (
            <span
              className="project-status"
              aria-label={`Project status: ${project.status}`}
            >
              {project.status}
            </span>
          )}
        </div>
        <button
          className="project-modal-close"
          type="button"
          aria-label={`Close ${project.title} details`}
          autoFocus
          onClick={() => dialogRef.current?.close()}
        >
          <X size={21} aria-hidden="true" />
        </button>
      </header>

      <div className="project-modal-scroll">
        <p
          id="project-modal-description"
          className="project-modal-description"
        >
          {project.description}
        </p>

        <div className="project-modal-layout">
          <ProjectVisual
            project={project}
            source={project.coverImage}
            variant="modal"
          />

          <div className="project-modal-details">
            <ProjectDetail title="Overview">
              <p>{project.overview || 'Details coming soon'}</p>
            </ProjectDetail>

            <ProjectDetail title="Implemented features">
              {project.features.length > 0 ? (
                <ul className="project-detail-list">
                  {project.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              ) : (
                <p className="project-details-unavailable">
                  Details coming soon
                </p>
              )}
            </ProjectDetail>

            {project.plannedFeatures.length > 0 && (
              <ProjectDetail title="Planned features">
                <ul className="project-detail-list">
                  {project.plannedFeatures.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              </ProjectDetail>
            )}

            <ProjectDetail title="Technologies used">
              {project.technologies.length > 0 ? (
                <ul className="project-detail-tags">
                  {project.technologies.map((technology) => (
                    <li key={technology}>{technology}</li>
                  ))}
                </ul>
              ) : (
                <p className="project-details-unavailable">
                  Details coming soon
                </p>
              )}
            </ProjectDetail>

            {project.contribution && (
              <ProjectDetail title="My contribution">
                <p>{project.contribution}</p>
              </ProjectDetail>
            )}
          </div>
        </div>

        {screenshots.length > 0 && (
          <section className="project-modal-gallery">
            <h3>Screenshots</h3>
            <div className="project-gallery-grid">
              {screenshots.map((source, index) => (
                <ProjectVisual
                  key={`${source}-${index}`}
                  project={project}
                  source={source}
                  variant="gallery"
                />
              ))}
            </div>
          </section>
        )}

        <section className="project-modal-links" aria-label="Project links">
          <ProjectLink
            label="GitHub source code"
            linkText="View source code"
            url={project.githubUrl}
            unavailableMessage="Repository unavailable"
          />
          {hasLiveUrl && (
            <ProjectLink
              label="Live demo"
              linkText="Visit live demo"
              url={project.liveUrl}
              unavailableMessage="Live project unavailable"
            />
          )}
        </section>
      </div>
    </dialog>
  )
}

export default ProjectModal
