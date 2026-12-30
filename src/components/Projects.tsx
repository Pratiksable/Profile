import { siGithub } from 'simple-icons'
import { useState } from 'react'
import { projects } from '../data'

/** One project on screen at a time, so the page stays short however many there are. */
export default function Projects() {
  const [active, setActive] = useState(0)

  return (
    <div className="showcase">
      <ul className="picker">
        {projects.map((p, i) => (
          <li key={p.name}>
            <button type="button" aria-pressed={i === active} onClick={() => setActive(i)}>
              <small>{String(i + 1).padStart(2, '0')}</small>
              <span>{p.name}</span>
            </button>
          </li>
        ))}
      </ul>

      {/* All panels share one cell, so the height doesn't jump when switching */}
      <div className="panels">
        {projects.map((p, i) => (
          <article key={p.name} className={i === active ? 'project active' : 'project'}>
            <div className="project-visual">
              {p.image ? (
                <img src={import.meta.env.BASE_URL + p.image} alt={`Screenshot of ${p.name}`} loading="lazy" />
              ) : (
                <ol className="flow">{p.flow.map((step) => <li key={step}>{step}</li>)}</ol>
              )}
              {(p.github || p.live) && (
                <div className="project-links">
                  {p.live && (
                    <a href={p.live} target="_blank" rel="noreferrer" title="See it live" aria-label={`See ${p.name} live`}>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                        <path d="M14 4h6v6M20 4l-9 9M18 14v6H4V6h6" />
                      </svg>
                    </a>
                  )}
                  {p.github && (
                    <a href={p.github} target="_blank" rel="noreferrer" title="View on GitHub" aria-label={`${p.name} on GitHub`}>
                      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d={siGithub.path} />
                      </svg>
                    </a>
                  )}
                </div>
              )}
            </div>
            <div>
              <p className="kind">{p.kind}</p>
              <h3>{p.name}</h3>
              <p className="summary">{p.description}</p>
              <ul className="points">{p.points.map((point) => <li key={point}>{point}</li>)}</ul>
              <ul className="tags">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
