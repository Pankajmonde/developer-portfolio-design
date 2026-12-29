"use client"

import { useEffect } from "react"

type Particle = { x: number; y: number; homeX: number; homeY: number; vx: number; vy: number; color: string }

export function ParticleText() {
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)")
    if (motion.matches) return
    let cancelled = false
    const cleanups: Array<() => void> = []

    void document.fonts.ready.then(() => {
      if (cancelled) return
      document.querySelectorAll<HTMLElement>("[data-particle-text]").forEach((heading) => {
        const canvas = document.createElement("canvas")
        const ctx = canvas.getContext("2d", { willReadFrequently: true })
        if (!ctx) return
        canvas.className = "particle-text-canvas"
        canvas.setAttribute("aria-hidden", "true")
        heading.appendChild(canvas)
        let particles: Particle[] = []
        let frame = 0
        let pointer: { x: number; y: number } | null = null
        let lastTime = 0
        let active = false

        const sample = () => {
          heading.classList.remove("particle-text-active")
          canvas.width = Math.ceil(heading.clientWidth)
          canvas.height = Math.ceil(heading.clientHeight)
          if (!canvas.width || !canvas.height) return
          const bounds = heading.getBoundingClientRect()
          const walker = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT)
          const range = document.createRange()
          let node: Node | null
          ctx.clearRect(0, 0, canvas.width, canvas.height)
          ctx.textBaseline = "middle"
          while ((node = walker.nextNode())) {
            const parent = node.parentElement
            if (!parent || parent === canvas) continue
            const style = getComputedStyle(parent)
            ctx.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`
            ctx.fillStyle = style.color
            for (let i = 0; i < (node.textContent?.length || 0); i++) {
              const character = node.textContent?.[i] || ""
              if (!character.trim()) continue
              range.setStart(node, i)
              range.setEnd(node, i + 1)
              const rect = range.getBoundingClientRect()
              ctx.fillText(character, rect.left - bounds.left, rect.top - bounds.top + rect.height / 2)
            }
          }
          const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data
          const next: Particle[] = []
          const step = window.innerWidth < 640 ? 4 : 3
          for (let y = 0; y < canvas.height; y += step) {
            for (let x = 0; x < canvas.width; x += step) {
              const i = (y * canvas.width + x) * 4
              if (pixels[i + 3] > 100) next.push({ x, y, homeX: x, homeY: y, vx: 0, vy: 0, color: `rgb(${pixels[i]}, ${pixels[i + 1]}, ${pixels[i + 2]})` })
            }
          }
          particles = next
          ctx.clearRect(0, 0, canvas.width, canvas.height)
        }

        const tick = (time: number) => {
          const delta = Math.min((time - (lastTime || time)) / 16.67, 2)
          lastTime = time
          ctx.clearRect(0, 0, canvas.width, canvas.height)
          let moving = false
          for (const p of particles) {
            if (pointer) {
              const dx = p.x - pointer.x, dy = p.y - pointer.y
              const distance = Math.hypot(dx, dy) || 1
              if (distance < 65) {
                const force = (1 - distance / 65) * 1.8 * delta
                p.vx += dx / distance * force
                p.vy += dy / distance * force
              }
            }
            p.vx += (p.homeX - p.x) * 0.055 * delta
            p.vy += (p.homeY - p.y) * 0.055 * delta
            p.vx *= Math.pow(0.86, delta)
            p.vy *= Math.pow(0.86, delta)
            p.x += p.vx * delta
            p.y += p.vy * delta
            if (Math.abs(p.x - p.homeX) + Math.abs(p.y - p.homeY) > 0.5 || Math.abs(p.vx) + Math.abs(p.vy) > 0.3) moving = true
            ctx.fillStyle = p.color
            ctx.fillRect(p.x, p.y, 2, 2)
          }
          if (pointer || moving) frame = requestAnimationFrame(tick)
          else { active = false; lastTime = 0; heading.classList.remove("particle-text-active"); ctx.clearRect(0, 0, canvas.width, canvas.height) }
        }
        const move = (event: PointerEvent) => {
          if (event.pointerType === "touch") return
          if (!active) {
            sample()
            if (!particles.length) return
            active = true
            heading.classList.add("particle-text-active")
            frame = requestAnimationFrame(tick)
          }
          const rect = heading.getBoundingClientRect()
          pointer = { x: event.clientX - rect.left, y: event.clientY - rect.top }
        }
        const leave = () => { pointer = null }
        heading.addEventListener("pointermove", move)
        heading.addEventListener("pointerleave", leave)
        cleanups.push(() => { cancelAnimationFrame(frame); heading.removeEventListener("pointermove", move); heading.removeEventListener("pointerleave", leave); heading.classList.remove("particle-text-active"); canvas.remove() })
      })
    })
    return () => { cancelled = true; cleanups.forEach((cleanup) => cleanup()) }
  }, [])
  return null
}
