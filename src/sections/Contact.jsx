import { useState } from 'react'
import { ArrowUpRight, MapPin, Phone } from 'lucide-react'
import ContactModal from '../components/ContactModal.jsx'
import SocialLinks from '../components/ui/SocialLinks.jsx'
import { personalInfo } from '../data/portfolioData.js'

function Contact() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const { email, location, phone, showPhone } = personalInfo

  return (
    <section
      id="contact"
      className="contact-section"
      aria-labelledby="contact-title"
    >
      <div className="contact-container">
        <header className="contact-topline">
          <p>07 / CONTACT</p>
          <p>
            {location.toUpperCase()} <span aria-hidden="true">·</span>{' '}
            AVAILABLE FOR OPPORTUNITIES
          </p>
        </header>
        <hr className="contact-divider" />

        <div className="contact-editorial">
          <p className="contact-pretitle">Good things begin with a</p>
          <div className="contact-title-wrap">
            <h2 id="contact-title">Hello.</h2>
            <svg
              className="contact-underline"
              viewBox="0 0 250 22"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M7 15C66 5 178 5 243 14"
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="2"
              />
            </svg>
            <svg
              className="contact-sparkle"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 1C13.1 7.3 16.7 10.9 23 12C16.7 13.1 13.1 16.7 12 23C10.9 16.7 7.3 13.1 1 12C7.3 10.9 10.9 7.3 12 1Z" />
            </svg>
          </div>
          <p className="contact-description">
            I&apos;m always open to new ideas, meaningful collaborations, and
            opportunities to learn.
          </p>
          <button
            className="contact-cta"
            type="button"
            aria-haspopup="dialog"
            aria-expanded={isModalOpen}
            onClick={() => setIsModalOpen(true)}
          >
            <span>Get in touch</span>
            <ArrowUpRight size={18} strokeWidth={1.8} aria-hidden="true" />
          </button>
        </div>

        <hr className="contact-divider contact-divider-lower" />

        <div className="contact-information">
          <div className="contact-information-column">
            <h3>EMAIL</h3>
            <a className="contact-email" href={`mailto:${email}`}>
              {email}
            </a>
            {phone && showPhone && (
              <a className="contact-phone" href={`tel:${phone}`}>
                <Phone size={15} strokeWidth={1.7} aria-hidden="true" />
                <span>{phone}</span>
              </a>
            )}
          </div>

          <div className="contact-information-column">
            <h3>SOCIALS</h3>
            <SocialLinks className="contact-social-links" />
          </div>

          <div className="contact-information-column">
            <h3>LOCATION</h3>
            <p className="contact-location">
              <MapPin size={16} strokeWidth={1.7} aria-hidden="true" />
              <span>{location}</span>
            </p>
          </div>
        </div>
      </div>

      {isModalOpen && (
        <ContactModal onClose={() => setIsModalOpen(false)} />
      )}
    </section>
  )
}

export default Contact
