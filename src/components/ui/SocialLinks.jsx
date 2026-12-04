import { Camera, CodeXml, Network, UsersRound } from 'lucide-react'
import { personalInfo } from '../../data/portfolioData.js'

const socialProfiles = [
  { key: 'instagram', label: 'Instagram', Icon: Camera },
  { key: 'linkedin', label: 'LinkedIn', Icon: Network },
  { key: 'facebook', label: 'Facebook', Icon: UsersRound },
  { key: 'github', label: 'GitHub', Icon: CodeXml },
]

function SocialLinks({ className = '' }) {
  return (
    <ul className={`social-links ${className}`.trim()} aria-label="Social profiles">
      {socialProfiles.map(({ key, label, Icon }) => {
        const url = personalInfo.socialLinks[key]

        return (
          <li key={key}>
            {url ? (
              <a
                className="social-icon-link"
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${label} profile (opens in a new tab)`}
                title={`${label} profile`}
              >
                <Icon size={22} strokeWidth={1.7} aria-hidden="true" />
              </a>
            ) : (
              <span
                className="social-icon-link social-icon-placeholder"
                role="img"
                aria-label={`${label} profile link is not available yet`}
                aria-disabled="true"
                title={`${label} profile link is not available yet`}
              >
                <Icon size={22} strokeWidth={1.7} aria-hidden="true" />
              </span>
            )}
          </li>
        )
      })}
    </ul>
  )
}

export default SocialLinks
