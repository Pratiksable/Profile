import { useEffect, useState } from 'react'

/** Types and erases each phrase in turn. */
export default function Typewriter({ phrases }: { phrases: string[] }) {
  // No window while the page is pre-built, so it shows the first phrase in full
  const still = typeof window === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const [index, setIndex] = useState(0)
  const [length, setLength] = useState(0)
  const [erasing, setErasing] = useState(false)
  const phrase = phrases[index]

  useEffect(() => {
    if (still) return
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
  }, [still, erasing, length, index, phrase, phrases.length])

  return (
    <>
      <span className="typed">{still ? phrase : phrase.slice(0, length)}</span>
      <span className="caret" aria-hidden="true" />
    </>
  )
}
