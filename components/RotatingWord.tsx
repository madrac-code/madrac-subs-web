'use client'

import { useEffect, useRef, useState } from 'react'

type RotatingWordProps = {
  words: string[]
  /** Tiempo entre cambios, en ms. */
  interval?: number
}

const GLITCH_MS = 450

export function RotatingWord({ words, interval = 3000 }: RotatingWordProps) {
  const [index, setIndex] = useState(0)
  const [glitching, setGlitching] = useState(false)
  const timeouts = useRef<Array<ReturnType<typeof setTimeout>>>([])

  useEffect(() => {
    if (words.length < 2) return

    const intervalId = setInterval(() => {
      setIndex((current) => (current + 1) % words.length)
      setGlitching(true)
      const timeoutId = setTimeout(() => setGlitching(false), GLITCH_MS)
      timeouts.current.push(timeoutId)
    }, interval)

    return () => {
      clearInterval(intervalId)
      timeouts.current.forEach(clearTimeout)
      timeouts.current = []
    }
  }, [words, interval])

  return (
    <span className="inline-grid align-baseline">
      {words.map((word, i) => (
        <span
          key={word}
          aria-hidden="true"
          className={`col-start-1 row-start-1 ${i === index ? 'visible' : 'invisible'} ${
            i === index && glitching ? 'glitch-word' : ''
          }`}
        >
          {word}
        </span>
      ))}
    </span>
  )
}
