import { useState } from 'react'
import { Sparkles } from 'lucide-react'

function ProjectVisual({ project, source, variant = 'card' }) {
  const [imageUnavailable, setImageUnavailable] = useState(!source)
  const imageFit = project.imageFit || 'cover'

  return (
    <div
      className={`project-visual project-visual-${variant} project-visual-fit-${imageFit}`}
    >
      {source && !imageUnavailable ? (
        <img
          src={source}
          alt={`${project.title} project screenshot`}
          loading={variant === 'card' ? 'lazy' : 'eager'}
          decoding="async"
          onError={() => setImageUnavailable(true)}
        />
      ) : (
        <div
          className="project-visual-placeholder"
          role="img"
          aria-label={`${project.title} project preview unavailable`}
        >
          <span className="project-placeholder-number">
            PROJECT {project.number}
          </span>
          <Sparkles size={30} strokeWidth={1.4} aria-hidden="true" />
          <span className="project-placeholder-title">{project.title}</span>
          <span className="project-placeholder-note">Preview unavailable</span>
        </div>
      )}
    </div>
  )
}

export default ProjectVisual
