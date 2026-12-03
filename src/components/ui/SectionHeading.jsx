import { useId } from 'react'

function SectionHeading({ eyebrow, title, description, align = 'center', id }) {
  const generatedId = useId()
  const headingId = id || generatedId
  const alignment = align === 'left' ? 'text-left' : 'text-center'

  return (
    <header
      className={`mx-auto max-w-2xl ${alignment}`}
      aria-labelledby={headingId}
    >
      {eyebrow && (
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-button">
          {eyebrow}
        </p>
      )}
      <h2 id={headingId} className="section-title">
        {title}
      </h2>
      {description && (
        <p className="section-subtitle mx-auto mt-4 max-w-xl">
          {description}
        </p>
      )}
    </header>
  )
}

export default SectionHeading
