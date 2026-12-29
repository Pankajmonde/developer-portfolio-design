"use client"

import { capabilities } from "@/lib/skills"
import { useEffect, useRef, useState, type CSSProperties } from "react"

function SkillName({ name }: { name: string }) {
  const [display, setDisplay] = useState(name)
  const timers = useRef<ReturnType<typeof setTimeout>[]>([])
  const clear = () => { timers.current.forEach(clearTimeout); timers.current = [] }
  useEffect(() => () => clear(), [])
  function scramble() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    clear()
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"
    for (let step = 0; step < 4; step++) {
      timers.current.push(setTimeout(() => {
        setDisplay(step === 3 ? name : Array.from(name, (char, i) => char === " " || i < name.length * step / 3 ? char : chars[Math.floor(Math.random() * chars.length)]).join(""))
      }, step * 50))
    }
  }
  return <span className="tech-stack-name" onMouseEnter={scramble} onMouseLeave={() => { clear(); setDisplay(name) }}><span className="sr-only">{name}</span><span aria-hidden="true">{display}</span></span>
}

export function Toolchain() {
  const sectionRef = useRef<HTMLElement>(null)
  useEffect(() => {
    const section = sectionRef.current
    if (!section || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { section.classList.add("toolchain-booted"); observer.disconnect() }
    }, { threshold: 0.1 })
    observer.observe(section)
    return () => observer.disconnect()
  }, [])


  return (
    <section ref={sectionRef} id="skills" className="py-20 sm:py-32 px-4 sm:px-6 lg:px-8 border-b border-border">
      <div className="max-w-5xl mx-auto">
        <div className="space-y-12">
          <div>
            <h2 className="text-3xl font-bold font-mono mb-2">
              <span className="text-muted-foreground">//</span> TOOLCHAIN
            </h2>
            <p className="text-muted-foreground font-mono text-sm">Technologies deployed in real projects</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {capabilities.map((capability, cardIndex) => (
              <div
                key={capability.category}
                className="toolchain-card p-6 bg-card border border-border rounded-md"
                style={{ "--card-index": cardIndex, "--spot-color": ["34,197,94", "6,182,212", "245,158,11"][cardIndex] } as CSSProperties}
                onPointerMove={(event) => {
                  if (event.pointerType === "touch") return
                  const rect = event.currentTarget.getBoundingClientRect()
                  event.currentTarget.style.setProperty("--spot-x", `${event.clientX - rect.left}px`)
                  event.currentTarget.style.setProperty("--spot-y", `${event.clientY - rect.top}px`)
                }}
              >
                <h3 className={`toolchain-header text-base font-mono font-bold mb-6 tracking-wider border-b border-border pb-3 flex items-center gap-2 ${capability.colorClass}`}>
                  <span className="text-xs text-muted-foreground">&gt;</span>
                  <span className="toolchain-header-text">{capability.category.toUpperCase()}</span>
                </h3>
                <ul className="space-y-3">
                  {capability.items.map((item, itemIndex) => (
                    <li key={item} style={{ "--item-index": itemIndex } as CSSProperties} className="toolchain-item flex items-center gap-2.5 text-sm text-muted-foreground">
                      <span aria-hidden="true" className={`${capability.iconColor} toolchain-caret font-bold text-xs`}>▸</span>
                      <SkillName name={item} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
