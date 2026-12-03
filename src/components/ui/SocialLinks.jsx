import { CodeXml, Network } from 'lucide-react'
import { personalInfo } from '../../data/portfolioData.js'

const socialProfiles = [
  { label: 'GitHub', Icon: CodeXml, url: personalInfo.socialLinks.github },
  { label: 'LinkedIn', Icon: Network, url: personalInfo.socialLinks.linkedin },
]

function SocialLinks({ className = '' }) {
  return (
    <ul className={`social-links ${className}`.trim()} aria-label="Social profiles">
      {socialProfiles.map(({ label, Icon, url }) => (
        <li key={label}>
          {url ? (
            <a
              className="social-icon-link"
              href={url}
              target="_blank"
              rel="noreferrer"
              aria-label={`${label} profile`}
            >
              <Icon size={22} strokeWidth={1.7} aria-hidden="true" />
            </a>
          ) : (
            <span
              className="social-icon-link social-icon-placeholder"
              role="img"
              aria-label={`${label} profile link is not available yet`}
            >
              <Icon size={22} strokeWidth={1.7} aria-hidden="true" />
            </span>
          )}
        </li>
      ))}
    </ul>
  )
}

export default SocialLinks
