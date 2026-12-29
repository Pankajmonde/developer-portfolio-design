"use client"

import { useState } from "react"
import Image from "next/image"

const geminiScreenshots = [
  { label: "Workspace", src: "/projects/geministream/workspace.png", alt: "GeminiStream writing workspace with suggested prompts", width: 1847, height: 925 },
  { label: "Conversation", src: "/projects/geministream/conversation.png", alt: "GeminiStream writing assistant responding to a prompt", width: 1841, height: 928 },
  { label: "Welcome", src: "/projects/geministream/welcome.png", alt: "GeminiStream welcome screen asking for a username", width: 937, height: 857 },
  { label: "Setup", src: "/projects/geministream/setup.png", alt: "GeminiStream assistant setup screen", width: 676, height: 637 },
]

export function GeminiStreamGallery() {
  return <ProjectGallery title="GeminiStream" screenshots={geminiScreenshots} />
}

const cardioScreenshots = [
  { label: "Overview", src: "/projects/cardioai/landing.png", alt: "CardioAI cardiovascular disease classification landing page", width: 1888, height: 918 },
  { label: "Normal result", src: "/projects/cardioai/normal.png", alt: "CardioAI example normal heart sound result and analysis", width: 1919, height: 924 },
  { label: "Abnormal result", src: "/projects/cardioai/abnormal.png", alt: "CardioAI example abnormal heart sound result and analysis", width: 1839, height: 924 },
  { label: "Model results", src: "/projects/cardioai/model-results.png", alt: "CardioAI SVM kernel comparison, confusion matrix, and feature contribution charts", width: 4469, height: 3569 },
]

export function CardioAIGallery() {
  return <ProjectGallery title="CardioAI" screenshots={cardioScreenshots} />
}

const shortenerScreenshots = [
  { label: "Shorten a URL", src: "/projects/url-shortener/form.png", alt: "URL Shortener form for entering a long link", width: 1072, height: 735 },
  { label: "Shortened result", src: "/projects/url-shortener/result.png", alt: "URL Shortener showing a successfully shortened link and copy button", width: 977, height: 932 },
]

export function URLShortenerGallery() {
  return <ProjectGallery title="URL Shortener" screenshots={shortenerScreenshots} />
}

function ProjectGallery({ title, screenshots }: { title: string; screenshots: typeof geminiScreenshots }) {
  const [selected, setSelected] = useState(0)
  const screenshot = screenshots[selected]

  return (
    <div className="gemini-gallery mb-8">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
        <span className="text-xs font-mono text-muted-foreground">PROJECT_PREVIEW / {String(selected + 1).padStart(2, "0")}</span>
        <span className="text-xs font-mono text-primary">{screenshot.label}</span>
      </div>
      <div className="gemini-gallery-frame">
        <Image src={screenshot.src} alt={screenshot.alt} width={screenshot.width} height={screenshot.height} sizes="(max-width: 768px) 90vw, 900px" className="gemini-gallery-image" />
      </div>
      <div className="flex flex-wrap gap-2 mt-3" role="group" aria-label={`${title} screenshots`}>
        {screenshots.map((item, index) => (
          <button key={item.label} type="button" aria-pressed={selected === index} onClick={() => setSelected(index)} className="gemini-gallery-tab">
            <span aria-hidden="true">0{index + 1}</span> {item.label}
          </button>
        ))}
      </div>
    </div>
  )
}
