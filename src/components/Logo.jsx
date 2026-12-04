function Logo({ variant = 'compact' }) {
  const isFooter = variant === 'footer'

  return (
    <span
      className={`brand-logo brand-logo-${variant}`}
    >
      <svg
        className="brand-logo-emblem"
        viewBox="0 0 100 100"
        fill="none"
        aria-hidden="true"
        focusable="false"
      >
        <g className="brand-logo-botanical">
          <path d="M27 86C14 66 15 38 29 16" />
          <path d="M25 29C15 28 11 22 11 16C19 16 25 20 25 29Z" />
          <path d="M25 29C21 24 17 20 13 18" />
          <path d="M22 43C13 44 8 39 7 33C16 31 22 36 22 43Z" />
          <path d="M22 43C18 39 14 36 9 35" />
          <path d="M20 57C12 58 7 54 6 48C14 46 20 50 20 57Z" />
          <path d="M20 57C17 53 12 50 8 50" />
          <path d="M21 71C13 72 8 68 7 62C15 60 21 64 21 71Z" />
          <path d="M21 71C17 67 13 64 9 64" />
          {isFooter && (
            <>
              <path d="M25 81C18 84 13 81 10 76C17 72 23 75 25 81Z" />
              <path d="M25 81C21 78 17 77 12 77" />
            </>
          )}
        </g>
        <text
          className="brand-logo-letter brand-logo-letter-back"
          x="46"
          y="68"
        >
          B
        </text>
        <text
          className="brand-logo-letter brand-logo-letter-front"
          x="61"
          y="76"
        >
          B
        </text>
        <g className="brand-logo-sparkles" transform="translate(5 0)">
          <path d="M80 20C80.8 24.7 83.3 27.2 88 28C83.3 28.8 80.8 31.3 80 36C79.2 31.3 76.7 28.8 72 28C76.7 27.2 79.2 24.7 80 20Z" />
          <path d="M88 46C88.5 49.1 90.1 50.7 93 51.2C90.1 51.7 88.5 53.3 88 56C87.5 53.3 85.9 51.7 83 51.2C85.9 50.7 87.5 49.1 88 46Z" />
          <circle cx="78" cy="68" r="1.5" />
          <circle cx="91" cy="70" r="1" />
        </g>
      </svg>
      {isFooter && <span className="brand-logo-name">Barshana Bhattarai</span>}
    </span>
  )
}

export default Logo
