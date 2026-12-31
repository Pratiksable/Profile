import { Component, lazy, Suspense, useEffect, useState, type ReactNode } from 'react'
import { logos } from './logos'
import Contact from './components/Contact'
import Projects from './components/Projects'
import Typewriter from './components/Typewriter'
import { education, experience, highlights, phrases, profile, skillGroups } from './data'

// Loaded separately so the text appears before the 3D library arrives
const Scene = lazy(() => import('./components/Scene'))

/** Keeps the page usable if WebGL is unavailable. */
class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    return this.state.failed ? null : this.props.children
  }
}

function SkillIcon({ name }: { name: string }) {
  const logo = logos[name === 'CI/CD Pipelines' ? 'CI/CD' : name]
  if (!logo) return null
  return (
    <svg viewBox={`0 0 ${logo.box} ${logo.box}`} fill="currentColor" aria-hidden="true">
      <path d={logo.path} />
    </svg>
  )
}

/** True shortly after the page has loaded, so the 3D code never delays the text. */
function useAfterLoad() {
  const [ready, setReady] = useState(false)
  useEffect(() => {
    let timer = 0
    const start = () => { timer = window.setTimeout(() => setReady(true), 200) }
    if (document.readyState === 'complete') start()
    else window.addEventListener('load', start, { once: true })
    return () => {
      window.removeEventListener('load', start)
      clearTimeout(timer)
    }
  }, [])
  return ready
}

export default function App() {
  const showScene = useAfterLoad()

  return (
    <>
      <nav>
        <a href="#top" className="logo">PS</a>
        <div>
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <header id="top" className="hero">
        <div className="scene">
          <SceneBoundary>
            {showScene && (
              <Suspense fallback={null}>
                <Scene />
              </Suspense>
            )}
          </SceneBoundary>
        </div>

        <div className="hero-content">
          <p className="pill"><i /> {profile.role} · {profile.location}</p>
          <h1>Pratik <span>Sable</span></h1>
          <p className="headline">Heading into <Typewriter phrases={phrases} /></p>
          <p className="tagline">{profile.tagline}</p>
          <a className="button" href="#projects">View my work</a>
          <a className="button ghost" href="#contact">Get in touch</a>
        </div>

        <ul className="stats">
          {highlights.map((h) => (
            <li key={h.label}><strong>{h.value}</strong><span>{h.label}</span></li>
          ))}
          <li><strong>SDE-1</strong><span>Digantara, since Nov 2025</span></li>
        </ul>
      </header>

      <main>
        <section id="about">
          <h2>About</h2>

          <div className="about-intro">
            <div>
              <p className="lead">{profile.about}</p>
              <p className="story">{profile.story}</p>
            </div>
            <dl className="facts">
              <dt>Role</dt><dd>{profile.role}</dd>
              <dt>Based in</dt><dd>{profile.location}</dd>
              <dt>Growing towards</dt><dd>Site Reliability Engineering</dd>
            </dl>
          </div>

          <div className="skills">
            {skillGroups.map((g) => (
              <div key={g.title}>
                <h3>{g.title}</h3>
                <ul>
                  {g.skills.map((s) => <li key={s}><SkillIcon name={s} />{s}</li>)}
                </ul>
              </div>
            ))}
          </div>

          <div className="education">
            <span>Education · {education.period}</span>
            <h3>{education.degree}</h3>
            <p>{education.school}</p>
          </div>
        </section>

        <section id="experience">
          <h2>Experience</h2>
          <ol className="career">
            {experience.flatMap((job) =>
              job.roles.map((role, i) => (
                <li key={job.company + role.title} className={job.current && i === 0 ? 'current' : ''}>
                  <p className="when">{role.period}</p>
                  <div className="what">
                    <h3>{role.title}</h3>
                    <p>{job.company}</p>
                  </div>
                  <ul>{role.points.map((point) => <li key={point}>{point}</li>)}</ul>
                </li>
              )),
            )}
          </ol>
        </section>

        <section id="projects">
          <h2>Projects</h2>
          <Projects />
        </section>

        <Contact />
      </main>

      <footer>
        {/* the pre-built page may carry last year */}
        <span suppressHydrationWarning>© {new Date().getFullYear()} {profile.name}</span>
        <a href="#top">Back to top ↑</a>
      </footer>
    </>
  )
}
