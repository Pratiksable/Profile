import { useEffect, useState } from 'react'

/** Types and erases each phrase in turn. */
export default function Typewriter({ phrases }: { phrases: string[] }) {
  const [index, setIndex] = useState(0)
  // Starts with the first phrase in full, matching the pre-built page
  const [length, setLength] = useState(phrases[0].length)
  const [erasing, setErasing] = useState(false)
  const phrase = phrases[index]

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const full = !erasing && length === phrase.length
    const timer = setTimeout(
      () => {
        if (full) setErasing(true)
        else if (erasing && length === 0) {
          setErasing(false)
          setIndex((index + 1) % phrases.length)
        } else setLength(length + (erasing ? -1 : 1))
      },
      full ? 1600 : erasing ? 35 : 75,
    )
    return () => clearTimeout(timer)
  }, [erasing, length, index, phrase, phrases.length])

  return (
    <>
      <span className="typed">{phrase.slice(0, length)}</span>
      <span className="caret" aria-hidden="true" />
    </>
  )
}
