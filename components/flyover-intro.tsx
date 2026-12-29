"use client"

import { useEffect, useRef, useState } from "react"

export function FlyoverIntro() {
  const stageRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(false)

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || window.location.hash) return
    const original = document.querySelector("main")
    const stage = stageRef.current
    if (!original || !stage) return

    const copy = original.cloneNode(true) as HTMLElement
    copy.querySelectorAll(".particle-text-canvas").forEach((element) => element.remove())
    copy.querySelectorAll(".particle-text-active").forEach((element) => element.classList.remove("particle-text-active"))
    copy.querySelectorAll("[id]").forEach((element) => element.removeAttribute("id"))
    copy.querySelectorAll<HTMLElement>("[data-tw-text]").forEach((element) => {
      element.textContent = element.dataset.twText || ""
    })
    copy.setAttribute("inert", "")
    copy.setAttribute("aria-hidden", "true")
    stage.appendChild(copy)
    stage.style.setProperty("--flyover-distance", `${Math.max(0, original.offsetHeight - window.innerHeight)}px`)
    stage.style.setProperty("--flyover-overview", String(Math.min(0.32, window.innerHeight * 0.8 / original.offsetHeight)))
    setActive(true)

    const timer = window.setTimeout(() => setActive(false), 9500)
    return () => {
      window.clearTimeout(timer)
      copy.remove()
    }
  }, [])

  return (
    <div className={`flyover-intro${active ? " is-active" : ""}`} aria-hidden={!active}>
      <div className="flyover-intro-stage" ref={stageRef} />
      {active && <button className="flyover-skip" onClick={() => setActive(false)}>Skip intro <span aria-hidden="true">→</span></button>}
    </div>
  )
}
