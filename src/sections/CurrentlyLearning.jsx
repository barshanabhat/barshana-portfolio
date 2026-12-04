import { useEffect, useRef, useState } from 'react'
import { Code2, Compass, Layers, PenTool, Rocket } from 'lucide-react'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import { portfolioData } from '../data/portfolioData.js'

const learningIcons = {
  code2: Code2,
  layers: Layers,
  figma: PenTool,
  rocket: Rocket,
  compass: Compass,
}

function LearningCard({ item }) {
  const Icon = learningIcons[item.icon]
  const isWide = item.id === 'exploring-new-technologies'

  return (
    <article
      className={`learning-card learning-reveal-item${isWide ? ' learning-card-wide' : ''}`}
    >
      <span className="learning-card-icon">
        <Icon size={22} strokeWidth={1.7} aria-hidden="true" />
      </span>
      <div>
        <h3>{item.title}</h3>
        <p>{item.description}</p>
      </div>
    </article>
  )
}

function CurrentlyLearning() {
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
      id="currently-learning"
      className={`currently-learning-section section-padding${isRevealed ? ' currently-learning-visible' : ''}`}
      aria-labelledby="currently-learning-title"
    >
      <div className="section-container">
        <div className="currently-learning-heading learning-reveal-item">
          <SectionHeading
            id="currently-learning-title"
            eyebrow="06 / CURRENTLY LEARNING"
            title={
              <>
                <span>ALWAYS LEARNING.</span>
                <span className="learning-heading-accent">
                  ALWAYS GROWING.
                </span>
              </>
            }
            description="I believe learning is a continuous journey. Here's what I'm currently exploring as I grow my technical and creative abilities."
            align="left"
          />
          <p className="currently-learning-subtitle">
            A little better than yesterday.
          </p>
        </div>

        <div className="learning-grid" aria-label="Current learning topics">
          {portfolioData.currentlyLearning.map((item) => (
            <LearningCard item={item} key={item.id} />
          ))}
        </div>

        <div className="learning-closing learning-reveal-item">
          <p className="learning-closing-main">Progress, not perfection.</p>
          <p className="learning-closing-note">
            One idea, one project, one lesson at a time.
          </p>
        </div>
      </div>
    </section>
  )
}

export default CurrentlyLearning
