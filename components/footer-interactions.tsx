"use client"

import { useEffect, useRef, useState } from "react"
import { Check, Copy } from "lucide-react"
import { contact } from "@/lib/contact"

const EMAIL = contact.email

export function EmailCopy() {
  const [message, setMessage] = useState("")
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current) }, [])

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setMessage("Email copied")
    } catch {
      setMessage("Copy unavailable — select the email address above.")
    }
    if (timer.current) clearTimeout(timer.current)
    timer.current = setTimeout(() => setMessage(""), 3000)
  }

  return (
    <div>
      <div className="email-copy">
        <span>{EMAIL}</span>
        <button type="button" onClick={copyEmail}>{message === "Email copied" ? <Check size={15} /> : <Copy size={15} />} {message === "Email copied" ? "Copied" : "Copy"}</button>
      </div>
      <p role="status" className="email-copy-status">{message}</p>
    </div>
  )
}

type Spark = { x: number; y: number; vx: number; vy: number; life: number; color: string }

export function PixelSpace() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const launchRef = useRef<(x: number, y: number) => void>(() => {})

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext("2d")
    if (!canvas || !ctx) return
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
    const stars = Array.from({ length: 115 }, (_, i) => ({ x: (i * 47 + i * i * 13) % 240, y: (i * 31 + i * i * 7) % 75, color: i % 6 === 0 ? "#36cbaa" : i % 4 === 0 ? "#6a8a96" : "#41504d" }))
    let sparks: Spark[] = []
    let frame = 0
    const draw = () => {
      ctx.fillStyle = "#090e0e"; ctx.fillRect(0, 0, 240, 90)
      for (const star of stars) { ctx.fillStyle = star.color; ctx.fillRect(star.x, star.y, 1, 1) }
      ctx.fillStyle = "#153a34"; ctx.fillRect(150, 31, 42, 3); ctx.fillRect(144, 34, 54, 2); ctx.fillRect(150, 37, 42, 2)
      ctx.fillStyle = "#1f7560"; ctx.fillRect(158, 23, 22, 20); ctx.fillRect(154, 27, 30, 12)
      ctx.fillStyle = "#2a9b7c"; ctx.fillRect(161, 24, 16, 3); ctx.fillRect(156, 28, 22, 4); ctx.fillRect(159, 34, 19, 3)
      ctx.fillStyle = "#54d9b0"; ctx.fillRect(162, 25, 8, 2); ctx.fillRect(158, 29, 5, 2)
      ctx.fillStyle = "#60d7bd"; ctx.fillRect(144, 36, 12, 2); ctx.fillRect(183, 32, 15, 2)
      ctx.fillStyle = "#d3e9e4"; ctx.fillRect(65, 48, 15, 3); ctx.fillRect(69, 45, 8, 9)
      ctx.fillStyle = "#64d9c8"; ctx.fillRect(71, 46, 4, 2); ctx.fillRect(62, 49, 4, 1)
      ctx.fillStyle = "#d1aa47"; ctx.fillRect(61, 50, 5, 1); ctx.fillRect(59, 51, 4, 1)
      ctx.fillStyle = "#14231f"; ctx.fillRect(0, 83, 240, 7)
      ctx.fillStyle = "#203d32"; ctx.fillRect(0, 86, 240, 1)
      for (const p of sparks) { ctx.fillStyle = p.color; ctx.fillRect(Math.round(p.x), Math.round(p.y), 2, 2); p.x += p.vx; p.y += p.vy; p.vy += 0.025; p.life-- }
      sparks = sparks.filter((p) => p.life > 0)
      if (sparks.length) frame = requestAnimationFrame(draw)
      else frame = 0
    }
    launchRef.current = (x, y) => {
      if (reduced.matches) return
      const colors = ["#52dfae", "#3ec6d1", "#f0bd55", "#d5fff0"]
      for (let i = 0; i < 24; i++) {
        const angle = Math.PI * 2 * i / 24
        const speed = 0.35 + (i % 4) * 0.16
        sparks.push({ x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, life: 30 + i % 15, color: colors[i % colors.length] })
      }
      if (!frame) frame = requestAnimationFrame(draw)
    }
    draw()
    return () => { cancelAnimationFrame(frame); launchRef.current = () => {} }
  }, [])

  return (
    <div className="pixel-space">
      <div className="pixel-space-header"><span><i /> <i /> <i /> <span>~/open_space</span></span><span>STATUS: ONLINE</span></div>
      <button type="button" className="pixel-space-button" aria-label="Launch a burst of pixels in the space scene" onClick={(event) => {
        const rect = event.currentTarget.getBoundingClientRect()
        const keyboard = event.detail === 0
        launchRef.current(keyboard ? 120 : (event.clientX - rect.left) / rect.width * 240, keyboard ? 35 : (event.clientY - rect.top) / rect.height * 90)
      }}>
        <canvas ref={canvasRef} width="240" height="90" aria-hidden="true" />
      </button>
      <p className="pixel-space-caption">CLICK THE SKY TO SEND A SIGNAL <span aria-hidden="true">↗</span></p>
    </div>
  )
}
