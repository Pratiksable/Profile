import { useState } from 'react'
import { profile } from '../data'

export default function Contact() {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  // Show friendly text instead of the raw address or URL
  const links = [
    { label: 'Email', value: 'Send me a message', href: `mailto:${profile.email}` },
    { label: 'LinkedIn', value: 'Connect with me', href: profile.linkedin },
    { label: 'GitHub', value: 'See my code', href: profile.github },
  ].filter((link) => link.href)

  return (
    <section id="contact" className="contact">
      <div className="contact-pitch">
        <p className="kind">Contact</p>
        <h2>Let’s grow <span>something.</span></h2>
        <p>Want to talk about reliability, cloud or backend? Send me a message.</p>
        <button type="button" className="button" onClick={copy}>
          {copied ? 'Copied ✓' : 'Copy my email'}
        </button>
      </div>

      <ul className="channels">
        {links.map((link) => (
          <li key={link.label}>
            <a href={link.href} {...(link.label !== 'Email' && { target: '_blank', rel: 'noreferrer' })}>
              <small>{link.label}</small>
              <span>{link.value}</span>
              <b aria-hidden="true">↗</b>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
