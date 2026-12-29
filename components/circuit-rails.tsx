"use client"

import { useEffect, useRef } from "react"

const paths = [
  "M 14 0 V 128 L 27 141 V 306 L 15 318 V 500 L 27 512 V 720 L 18 729 V 900",
  "M 34 0 V 72 L 25 81 V 226 L 36 237 V 392 L 25 403 V 602 L 35 612 V 790 L 28 797 V 900",
]

export function CircuitRails() {
  const railsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const rails = railsRef.current
    if (!rails) return
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
    let frame = 0
    const update = () => {
      frame = 0
      const distance = document.documentElement.scrollHeight - window.innerHeight
      const progress = distance > 0 ? Math.min(1, Math.max(0, window.scrollY / distance)) : 0
      rails.style.setProperty("--circuit-offset", String(-progress * 96))
    }
    const onScroll = () => {
      if (!reduced.matches && !frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div ref={railsRef} className="circuit-rails" aria-hidden="true">
      {["left", "right"].map((side) => (
        <svg key={side} className={`circuit-rail circuit-rail-${side}`} viewBox="0 0 44 900" preserveAspectRatio="none" focusable="false">
          <g className="circuit-traces">
            {paths.map((path) => <path key={path} d={path} />)}
            <path d="M 14 128 H 5 M 27 306 H 39 M 15 500 H 6 M 27 720 H 39 M 36 392 H 42 M 25 602 H 6" />
            <circle cx="14" cy="128" r="2" /><circle cx="27" cy="306" r="2" /><circle cx="15" cy="500" r="2" /><circle cx="27" cy="720" r="2" /><circle cx="36" cy="392" r="2" /><circle cx="25" cy="602" r="2" />
          </g>
          <g className="circuit-pulses">
            {paths.map((path, index) => <path key={path} d={path} pathLength="100" className={index === 1 ? "circuit-pulse-cyan" : ""} />)}
          </g>
        </svg>
      ))}
    </div>
  )
}
