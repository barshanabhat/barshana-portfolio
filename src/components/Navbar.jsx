import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { navLinks, personalInfo } from '../data/portfolioData.js'
import ThemeToggle from './ui/ThemeToggle.jsx'

const NAVBAR_HEIGHT = 72

function getSectionId(href) {
  return href.slice(1)
}

function Navbar({ theme, toggleTheme }) {
  const [activeSection, setActiveSection] = useState('home')
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const navigationRef = useRef(null)
  const menuButtonRef = useRef(null)
  const visibleSectionsRef = useRef(new Set())

  useEffect(() => {
    const sectionIds = navLinks.map(({ href }) => getSectionId(href))
    const visibleSections = visibleSectionsRef.current
    let observer

    function observeSections() {
      observer?.disconnect()
      visibleSections.clear()

      const navbarHeight =
        navigationRef.current
          ?.querySelector('.navbar-inner')
          ?.getBoundingClientRect().height ?? NAVBAR_HEIGHT
      const viewportHeight = window.innerHeight
      const observationBand = Math.min(
        96,
        Math.max(32, viewportHeight - navbarHeight - 32),
      )
      const bottomMargin = viewportHeight - navbarHeight - observationBand

      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              visibleSections.add(entry.target.id)
            } else {
              visibleSections.delete(entry.target.id)
            }
          })

          const atTop = window.scrollY <= 4
          const atBottom =
            window.innerHeight + window.scrollY >=
            document.documentElement.scrollHeight - 2
          const visibleInNavOrder = sectionIds.filter((id) =>
            visibleSections.has(id),
          )
          const nextActiveSection = atTop
            ? sectionIds[0]
            : atBottom
              ? sectionIds[sectionIds.length - 1]
              : visibleInNavOrder[visibleInNavOrder.length - 1]

          if (nextActiveSection) {
            setActiveSection((current) =>
              current === nextActiveSection ? current : nextActiveSection,
            )
          }
        },
        {
          rootMargin: `-${navbarHeight}px 0px -${bottomMargin}px 0px`,
          threshold: 0,
        },
      )

      sectionIds.forEach((id) => {
        const section = document.getElementById(id)
        if (section) {
          observer.observe(section)
        }
      })
    }

    function handleScroll() {
      const atTop = window.scrollY <= 4
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2
      setIsScrolled((current) => {
        const next = window.scrollY > 4
        return current === next ? current : next
      })

      if (atTop) {
        setActiveSection((current) =>
          current === sectionIds[0] ? current : sectionIds[0],
        )
      } else if (atBottom) {
        const lastSection = sectionIds[sectionIds.length - 1]
        setActiveSection((current) =>
          current === lastSection ? current : lastSection,
        )
      }
    }

    observeSections()
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', observeSections, { passive: true })

    return () => {
      observer?.disconnect()
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', observeSections)
    }
  }, [])

  useEffect(() => {
    if (!isMobileMenuOpen) {
      return undefined
    }

    function handlePointerDown(event) {
      if (!navigationRef.current?.contains(event.target)) {
        setIsMobileMenuOpen(false)
      }
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setIsMobileMenuOpen(false)
        menuButtonRef.current?.focus()
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isMobileMenuOpen])

  useEffect(() => {
    const desktopLayout = window.matchMedia('(min-width: 1024px)')

    function closeMenuOnDesktop(event) {
      if (event.matches) {
        setIsMobileMenuOpen(false)
      }
    }

    desktopLayout.addEventListener('change', closeMenuOnDesktop)
    return () => {
      desktopLayout.removeEventListener('change', closeMenuOnDesktop)
    }
  }, [])

  function handleNavigation(href) {
    setActiveSection(getSectionId(href))
    setIsMobileMenuOpen(false)
  }

  function renderNavigationLinks(isMobile = false) {
    return navLinks.map(({ href, label }) => {
      const isActive = activeSection === getSectionId(href)

      return (
        <a
          key={href}
          className={`nav-link${isActive ? ' nav-link-active' : ''}`}
          href={href}
          aria-current={isActive ? 'location' : undefined}
          onClick={() => handleNavigation(href)}
        >
          {label}
          {isMobile && isActive && (
            <span className="nav-link-indicator" aria-hidden="true" />
          )}
        </a>
      )
    })
  }

  return (
    <header
      ref={navigationRef}
      className={`site-navbar sticky top-0 z-50${isScrolled ? ' is-scrolled' : ''}`}
    >
      <div className="navbar-inner">
        <a
          className="navbar-brand font-display text-lg font-bold tracking-tight text-foreground"
          href="#home"
          aria-label={`${personalInfo.initials}. Go to Home`}
          onClick={() => handleNavigation('#home')}
        >
          {personalInfo.initials}<span className="text-button">.</span>
        </a>

        <nav
          className="desktop-nav hidden items-center gap-1 lg:flex"
          aria-label="Main navigation"
        >
          {renderNavigationLinks()}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
          <button
            ref={menuButtonRef}
            type="button"
            className="menu-toggle lg:hidden"
            aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsMobileMenuOpen((isOpen) => !isOpen)}
          >
            {isMobileMenuOpen ? (
              <X size={21} aria-hidden="true" />
            ) : (
              <Menu size={21} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <nav
        id="mobile-navigation"
        className="mobile-nav-panel section-container lg:hidden"
        aria-label="Mobile navigation"
        hidden={!isMobileMenuOpen}
      >
        {renderNavigationLinks(true)}
      </nav>
    </header>
  )
}

export default Navbar
