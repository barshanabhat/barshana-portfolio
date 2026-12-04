import Navbar from './components/Navbar.jsx'
import SectionHeading from './components/ui/SectionHeading.jsx'
import Contact from './sections/Contact.jsx'
import useTheme from './hooks/useTheme.js'
import About from './sections/About.jsx'
import CurrentlyLearning from './sections/CurrentlyLearning.jsx'
import Education from './sections/Education.jsx'
import Experience from './sections/Experience.jsx'
import Hero from './sections/Hero.jsx'
import Projects from './sections/Projects.jsx'
import Skills from './sections/Skills.jsx'
import Footer from './components/Footer.jsx'
import { navLinks } from './data/portfolioData.js'

function App() {
  const { theme, toggleTheme } = useTheme()

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Navbar theme={theme} toggleTheme={toggleTheme} />

      <main id="main-content">
        <Hero />
        {navLinks
          .filter(({ href }) => href !== '#home')
          .map(({ href, label }, index) => {
            if (href === '#about') {
              return <About key={href} />
            }

            if (href === '#skills') {
              return <Skills key={href} />
            }

            if (href === '#projects') {
              return <Projects key={href} />
            }

            if (href === '#experience') {
              return <Experience key={href} />
            }

            if (href === '#education') {
              return [
                <Education key={href} />,
                <CurrentlyLearning key="currently-learning" />,
              ]
            }

            if (href === '#contact') {
              return <Contact key={href} />
            }

            return (
              <section
                key={href}
                id={href.slice(1)}
                className="section-container section-padding section-preview"
                aria-labelledby={`preview-heading-${index}`}
              >
                <SectionHeading
                  id={`preview-heading-${index}`}
                  eyebrow="Temporary section preview"
                  title={label}
                  description={`This temporary ${label.toLowerCase()} section is here to test scrolling and active navigation. It will be replaced with portfolio content in a later step.`}
                  align="left"
                />
              </section>
            )
          })}
      </main>
      <Footer />
    </>
  )
}

export default App
