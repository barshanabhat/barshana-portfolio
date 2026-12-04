import { ArrowUpRight } from 'lucide-react'
import ProjectVisual from './ui/ProjectVisual.jsx'

function ProjectCard({ project, onOpenProject }) {
  return (
    <article className="project-card project-reveal-item">
      <ProjectVisual project={project} source={project.coverImage} />
      <div className="project-card-content">
        <p className="project-card-number">PROJECT {project.number}</p>
        {project.status && (
          <span
            className="project-status"
            aria-label={`Project status: ${project.status}`}
          >
            {project.status}
          </span>
        )}
        <h3>{project.title}</h3>
        {project.subtitle && (
          <p className="project-card-subtitle">{project.subtitle}</p>
        )}
        <p className="project-card-description">{project.description}</p>

        {project.technologies.length > 0 && (
          <ul className="project-card-tags" aria-label="Technologies used">
            {project.technologies.map((technology) => (
              <li key={technology}>{technology}</li>
            ))}
          </ul>
        )}

        <button
          className="project-view-button"
          type="button"
          aria-haspopup="dialog"
          aria-label={`View ${project.title} project details`}
          onClick={(event) => onOpenProject(project, event.currentTarget)}
        >
          View Project
          <ArrowUpRight size={17} strokeWidth={1.8} aria-hidden="true" />
        </button>
      </div>
    </article>
  )
}

export default ProjectCard
