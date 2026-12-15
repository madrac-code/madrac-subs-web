'use client'

import { useEffect, useRef, useState } from 'react'

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789#$%&@!?*'
const SCRAMBLE_MS = 450
const FRAME_MS = 35

type RotatingWordProps = {
  words: string[]
  /** Tiempo entre cambios, en ms. */
  interval?: number
}

function scramble(target: string, progress: number): string {
  const revealed = Math.floor(target.length * progress)
  return target
    .split('')
    .map((char, i) => {
      if (i < revealed || char === ' ') return char
      return CHARS[Math.floor(Math.random() * CHARS.length)]
    })
    .join('')
}

export function RotatingWord({ words, interval = 3000 }: RotatingWordProps) {
  const [display, setDisplay] = useState(words[0] ?? '')
  const [scrambling, setScrambling] = useState(false)
  const indexRef = useRef(0)
  const frameRef = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => {
    if (words.length < 2) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const intervalId = setInterval(() => {
      indexRef.current = (indexRef.current + 1) % words.length
      const target = words[indexRef.current]

      if (reducedMotion) {
        setDisplay(target)
        return
      }

      setScrambling(true)
      const start = performance.now()

      if (frameRef.current) clearInterval(frameRef.current)
      frameRef.current = setInterval(() => {
        const progress = (performance.now() - start) / SCRAMBLE_MS

        if (progress >= 1) {
          if (frameRef.current) clearInterval(frameRef.current)
          frameRef.current = null
          setDisplay(target)
          setScrambling(false)
          return
        }

        setDisplay(scramble(target, progress))
      }, FRAME_MS)
    }, interval)

    return () => {
      clearInterval(intervalId)
      if (frameRef.current) clearInterval(frameRef.current)
      frameRef.current = null
    }
  }, [words, interval])

  return (
    <span className="relative inline-grid align-baseline">
      {/* Palabras invisibles: fijan el ancho del hueco a la más larga. */}
      {words.map((word) => (
        <span key={word} aria-hidden="true" className="invisible col-start-1 row-start-1">
          {word}
        </span>
      ))}
      <span
        aria-hidden="true"
        className={`absolute inset-0 whitespace-nowrap text-center ${scrambling ? 'scrambling' : ''}`}
      >
        {display}
      </span>
    </span>
  )
}
