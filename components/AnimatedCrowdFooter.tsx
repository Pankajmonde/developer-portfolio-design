"use client"

import { useEffect, useRef, useState, type CSSProperties } from "react"
import "./animated-crowd-footer.css"

type Walker = { id: number; layer: string; duration: number; delay: number; direction: "left" | "right"; outfit: number; size: number; tone: string }

const walkers: Walker[] = [
  { id: 1, layer: "back", duration: 42, delay: -4, direction: "right", outfit: 0, size: 118, tone: "#404845" },
  { id: 2, layer: "back", duration: 49, delay: -27, direction: "left", outfit: 1, size: 126, tone: "#505854" },
  { id: 3, layer: "back", duration: 46, delay: -37, direction: "right", outfit: 2, size: 113, tone: "#414945" },
  { id: 4, layer: "middle", duration: 31, delay: -3, direction: "left", outfit: 2, size: 150, tone: "#7a8580" },
  { id: 5, layer: "middle", duration: 36, delay: -14, direction: "right", outfit: 0, size: 160, tone: "#9aa39e" },
  { id: 6, layer: "middle", duration: 34, delay: -26, direction: "left", outfit: 1, size: 145, tone: "#858e89" },
  { id: 7, layer: "middle", duration: 39, delay: -31, direction: "right", outfit: 2, size: 154, tone: "#79847f" },
  { id: 8, layer: "front", duration: 25, delay: -5, direction: "right", outfit: 1, size: 182, tone: "#b3bdb7" },
  { id: 9, layer: "front", duration: 28, delay: -17, direction: "left", outfit: 0, size: 176, tone: "#a3ada7" },
  { id: 10, layer: "front", duration: 29, delay: -24, direction: "right", outfit: 2, size: 190, tone: "#89948e" },
]

function WalkingPerson({ outfit }: { outfit: number }) {
  return (
    <svg className="crowd-person-art" viewBox="0 0 100 220" aria-hidden="true" focusable="false">
      <g className="crowd-body">
        <g className="crowd-leg crowd-leg-back"><path d="M47 119 L56 119 L58 158 L54 195 L43 195 L45 157 Z" fill="currentColor" opacity=".68"/><path d="M43 192 L55 192 L57 204 Q54 208 37 207 L36 203 Z" fill="currentColor" opacity=".7"/></g>
        <g className="crowd-arm crowd-arm-back"><path d="M42 67 Q34 68 33 78 L27 109 Q26 115 31 117 Q35 117 37 111 L46 83 Z" fill="currentColor" opacity=".7"/></g>
        <g className="crowd-leg crowd-leg-front"><path d="M53 118 L65 119 L67 155 L74 193 L63 196 L53 159 L49 135 Z" fill="currentColor"/><path d="M63 191 L74 190 L80 202 Q80 207 61 207 L60 203 Z" fill="currentColor"/></g>
        <path d="M49 55 L61 55 L62 65 L69 68 Q76 72 77 87 L77 115 Q76 123 68 126 L43 126 Q38 122 38 114 L38 85 Q37 71 46 67 L49 64 Z" fill="currentColor"/>
        {outfit === 0 && <><path d="M48 65 L54 77 L60 65 M55 77 L55 122 M45 94 L50 94 M63 94 L69 94" fill="none" stroke="#111815" strokeWidth="1.5" opacity=".75"/><path d="M39 106 Q33 106 31 113 L31 132 L42 132 L44 110 Z" fill="currentColor" opacity=".7"/></>}
        {outfit === 1 && <><path d="M46 67 L52 78 L60 67 M52 78 L49 110 M52 78 L62 109" fill="none" stroke="#111815" strokeWidth="2" opacity=".75"/><path d="M44 112 Q57 115 75 112 L75 124 Q57 128 42 123 Z" fill="#111815" opacity=".23"/></>}
        {outfit === 2 && <><path d="M48 64 Q54 72 62 64 L66 72 Q59 80 50 76 L44 71 Z" fill="#111815" opacity=".35"/><path d="M42 103 Q54 106 76 102 M43 114 Q57 117 76 113" fill="none" stroke="#111815" strokeWidth="1.4" opacity=".55"/></>}
        <g className="crowd-arm crowd-arm-front"><path d="M66 69 Q74 68 77 78 L82 106 L88 117 Q90 122 86 124 Q82 125 79 120 L70 110 L62 85 Q59 75 66 69 Z" fill="currentColor"/><path d="M76 79 L80 105" fill="none" stroke="#111815" strokeWidth="1.2" opacity=".4"/></g>
        <path d="M46 36 Q47 22 58 22 Q70 23 70 36 L69 48 Q67 58 58 61 Q49 59 46 49 Z" fill="currentColor"/>
        <path d="M46 39 Q41 27 49 22 Q55 17 64 21 Q72 23 71 33 Q65 30 61 30 Q55 34 46 33 Z" fill="#111815" opacity=".85"/>
        <path d="M66 39 L72 43 L68 46" fill="currentColor"/><path d="M62 42 L65 42 M63 51 Q66 52 68 50" fill="none" stroke="#111815" strokeWidth="1.2" opacity=".8"/>
      </g>
    </svg>
  )
}

function StillPerson() {
  return (
    <svg viewBox="0 0 100 220" aria-hidden="true" focusable="false">
      <path d="M38 118 L50 119 L49 161 L46 197 L35 197 L36 160 Z M51 119 L63 118 L65 160 L67 197 L56 197 L52 160 Z" fill="#88958c"/>
      <path d="M35 193 L47 193 L48 204 Q47 207 31 207 L29 204 Z M56 193 L68 193 L72 204 Q70 207 54 207 L53 204 Z" fill="#c8d1cb"/>
      <path d="M37 67 Q42 63 46 62 L46 55 L55 55 L56 62 Q62 63 67 67 Q74 73 75 86 L78 117 L69 119 L65 91 L66 127 Q50 132 34 127 L35 91 L31 119 L22 117 L25 86 Q27 73 37 67 Z" fill="#d7ded9"/>
      <path d="M39 66 L44 75 L50 80 L56 75 L61 66 M50 80 L50 126 M36 101 L43 103 M57 103 L65 101" fill="none" stroke="#39483e" strokeWidth="1.5"/>
      <path d="M45 67 L50 74 L55 67 L57 70 L50 80 L43 70 Z" fill="#4bc47d"/>
      <path d="M39 34 Q40 21 50 21 Q61 21 62 34 L61 47 Q59 57 50 59 Q41 57 39 47 Z" fill="#d7ded9"/>
      <path d="M39 38 Q35 28 41 22 Q48 16 57 21 Q65 23 62 36 Q57 32 56 29 Q50 34 39 33 Z" fill="#29342e"/>
      <path d="M44 41 H47 M53 41 H56 M47 50 Q50 52 54 50" fill="none" stroke="#39483e" strokeWidth="1.3" strokeLinecap="round"/>
      <path d="M36 124 Q50 128 65 124" fill="none" stroke="#4bc47d" strokeWidth="1.2" opacity=".7"/>
    </svg>
  )
}

export function AnimatedCrowdFooter() {
  const ref = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const scene = ref.current
    if (!scene) return
    if (!("IntersectionObserver" in window)) { setVisible(true); return }
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.05 })
    observer.observe(scene)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={ref} className={`crowd-footer${visible ? " is-visible" : ""}`} aria-label="A closing message">
      <div className="crowd-message"><p>Everyone&apos;s in a rush.</p><p>Thanks for <span>stopping by.</span></p></div>
      <div className="crowd-scene" aria-hidden="true">
        {walkers.map((walker) => (
          <div key={walker.id} className={`crowd-walker crowd-${walker.layer} crowd-walker-${walker.id} ${walker.direction === "left" ? "crowd-walk-left" : ""}`} style={{ "--travel-duration": `${walker.duration}s`, "--travel-delay": `${walker.delay}s`, "--figure-height": `${walker.size}px`, "--figure-color": walker.tone, "--stride-duration": `${walker.layer === "front" ? 0.9 : walker.layer === "back" ? 1.3 : 1.08}s` } as CSSProperties}>
            <WalkingPerson outfit={walker.outfit} />
          </div>
        ))}
        <div className="crowd-still"><StillPerson /></div>
      </div>
    </section>
  )
}
