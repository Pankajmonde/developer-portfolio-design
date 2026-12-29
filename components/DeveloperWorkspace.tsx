"use client"

import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react"
import { projects } from "@/lib/projects"
import { capabilities } from "@/lib/skills"
import { events } from "@/lib/experience"
import { contact } from "@/lib/contact"
import "./developer-workspace.css"

type Tab = "portfolio.js" | "projects.json" | "skills.ts" | "terminal"
type Entry = { id: number; command: string }
const tabs: Tab[] = ["portfolio.js", "projects.json", "skills.ts", "terminal"]
const source = [
  'const dev = {',
  '  name: "Pankaj Monde",',
  '  role: "Software Developer",',
  '  focus: "Full-Stack Development",',
  '  stack: ["MERN", "Java", "Spring Boot", "Python"],',
  '  education: "B.E. Computer Engineering, 2026",',
  '  location: "Navi Mumbai, India",',
  '  status: "open_to_work",',
  '};',
  '',
  '// Ready for the next challenge.',
  'init(dev);',
]
const commands = ["help", "whoami", "projects", "skills", "experience", "education", "resume", "contact", "github", "linkedin", "clear"]
const skillGroups = {
  Languages: capabilities[0].items,
  Frontend: capabilities[1].items.slice(0, 2).concat(capabilities[1].items.slice(4, 5)),
  Backend: capabilities[1].items.slice(2, 4).concat(capabilities[1].items.slice(5)),
  Databases: capabilities[2].items.slice(0, 2),
  "Developer tools": capabilities[2].items.slice(2),
}
const validLink = (url?: string) => url && !url.includes("yourusername") ? url : undefined
const openLink = (url: string) => window.open(url, "_blank", "noopener,noreferrer")

function Link({ href, children }: { href: string; children: ReactNode }) {
  return <a href={href} target="_blank" rel="noopener noreferrer">{children} ↗</a>
}

function Highlight({ text }: { text: string }) {
  return <>{text.split(/("[^"]*"|\/\/.*|\bconst\b|\binit\b)/g).map((part, i) => <span key={i} className={part.startsWith('"') ? "ws-string" : part.startsWith("//") ? "ws-comment" : part === "const" ? "ws-keyword" : part === "init" ? "ws-function" : undefined}>{part}</span>)}</>
}

function Projects({ json = false }: { json?: boolean }) {
  return <div className={json ? "ws-json" : "ws-result-list"}>
    {json && <div className="ws-comment">[</div>}
    {projects.map((p, i) => <div className="ws-project" key={p.id}>
      {json ? <><div>{"  {"}</div><div>{'    "name": '}<span className="ws-string">{JSON.stringify(p.title)}</span>,</div><div>{'    "description": '}<span className="ws-string">{JSON.stringify(p.summary)}</span>,</div><div>{'    "stack": '}<span className="ws-string">{JSON.stringify(p.tags)}</span>,</div><div>{'    "links": '}{validLink(p.githubUrl) ? <Link href={p.githubUrl!}>GitHub</Link> : <span className="ws-comment">GitHub unavailable</span>}{p.demoUrl && <> · <Link href={p.demoUrl}>Live</Link></>}</div><div>{`  }${i < projects.length - 1 ? "," : ""}`}</div></> : <><strong>{p.title}</strong><div>{p.summary}</div><div>{p.tags.join(" · ")}</div><div>{validLink(p.githubUrl) ? <Link href={p.githubUrl!}>GitHub</Link> : <span className="ws-comment">Repository unavailable</span>}{p.demoUrl && <> · <Link href={p.demoUrl}>Live project</Link></>}</div></>}
    </div>)}
    {json && <div className="ws-comment">]</div>}
  </div>
}

function Skills({ typescript = false }: { typescript?: boolean }) {
  return <div>{typescript && <div><span className="ws-keyword">const</span> <span className="ws-function">skills</span> = {"{"}</div>}{Object.entries(skillGroups).map(([name, items]) => <div className="ws-skill" key={name}>{typescript ? <>  {JSON.stringify(name)}: <span className="ws-string">{JSON.stringify(items)}</span>,</> : <><strong>{name}:</strong> {items.join(", ")}</>}</div>)}{typescript && <div>{"};"}</div>}</div>
}

function Response({ command }: { command: string }) {
  switch (command) {
    case "help": return <div>Available commands:<br />{commands.join(" · ")}</div>
    case "whoami": return <div>Pankaj Monde — software developer building full-stack apps, backend services, and AI-powered tools.</div>
    case "projects": return <Projects />
    case "skills": return <Skills />
    case "experience": return <div className="ws-result-list">{events.map((event) => <div key={event.role}><strong>{event.role}</strong><br />{event.organization} · {event.period.trim()}</div>)}</div>
    case "education": return <div>B.E. Computer Engineering, 2026<br />Diploma foundation in computer engineering.</div>
    case "resume": return <div>Opening the résumé in Google Drive. <Link href={contact.resume}>Open résumé</Link></div>
    case "contact": return <div><a href={`mailto:${contact.email}`}>{contact.email}</a><br /><Link href={contact.linkedin}>LinkedIn</Link> · <Link href={contact.github}>GitHub</Link></div>
    case "github": return <div>Opening <Link href={contact.github}>GitHub</Link>.</div>
    case "linkedin": return <div>Opening <Link href={contact.linkedin}>LinkedIn</Link>.</div>
    case "sudo hire pankaj": return <div>✓ Permission granted.<br />✓ Developer available.<br />Waiting for HR approval...</div>
    default: return <div>Command not found. Type &quot;help&quot; to explore.</div>
  }
}

export function DeveloperWorkspace() {
  const [active, setActive] = useState<Tab>("portfolio.js")
  const [visibleLines, setVisibleLines] = useState(source.length)
  const [ready, setReady] = useState(false)
  const [input, setInput] = useState("")
  const [history, setHistory] = useState<string[]>([])
  const [historyIndex, setHistoryIndex] = useState(0)
  const [draft, setDraft] = useState("")
  const [entries, setEntries] = useState<Entry[]>([])
  const outputRef = useRef<HTMLDivElement>(null)
  const nextId = useRef(0)

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setReady(true); return }
    setVisibleLines(0)
    const timers = source.map((_, i) => window.setTimeout(() => setVisibleLines(i + 1), i * 125))
    timers.push(window.setTimeout(() => setReady(true), source.length * 125))
    return () => timers.forEach(window.clearTimeout)
  }, [])

  useEffect(() => { if (active === "terminal" && outputRef.current) outputRef.current.scrollTop = outputRef.current.scrollHeight }, [active, entries])

  function run(raw: string) {
    const text = raw.trim()
    if (!text || !ready) return
    const command = text.toLowerCase().replace(/\s+/g, " ")
    setHistory((old) => [...old, text]); setHistoryIndex(history.length + 1); setDraft(""); setInput(""); setActive("terminal")
    if (command === "clear") setEntries([])
    else setEntries((old) => [...old, { id: nextId.current++, command }])
    if (command === "github") openLink(contact.github)
    if (command === "linkedin") openLink(contact.linkedin)
    if (command === "resume") openLink(contact.resume)
  }

  function handleKeys(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowUp" && historyIndex > 0) {
      event.preventDefault(); if (historyIndex === history.length) setDraft(input)
      const index = historyIndex - 1; setHistoryIndex(index); setInput(history[index])
    } else if (event.key === "ArrowDown" && historyIndex < history.length) {
      event.preventDefault(); const index = historyIndex + 1; setHistoryIndex(index); setInput(index === history.length ? draft : history[index])
    }
  }

  return <div className="developer-workspace" data-no-trail aria-label="Interactive developer workspace">
    <div className="ws-titlebar"><div className="ws-window-buttons" aria-hidden="true"><i /><i /><i /></div><span>pankaj@workspace</span></div>
    <div className="ws-tabs" role="tablist" aria-label="Workspace files">{tabs.map((tab) => <button key={tab} type="button" role="tab" aria-selected={active === tab} aria-controls="workspace-panel" tabIndex={active === tab ? 0 : -1} onClick={() => setActive(tab)} onKeyDown={(event) => { if (event.key === "ArrowRight" || event.key === "ArrowLeft") { event.preventDefault(); const index = (tabs.indexOf(tab) + (event.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length; setActive(tabs[index]); (event.currentTarget.parentElement?.children[index] as HTMLElement)?.focus() } }}>{tab}</button>)}</div>
    <div id="workspace-panel" role="tabpanel" aria-label={active} className="ws-body" ref={outputRef} tabIndex={0}>
      {active === "portfolio.js" && <div className="ws-code">{source.map((line, i) => <div key={i} className="ws-line" style={{ visibility: i < visibleLines ? "visible" : "hidden" }}><span className="ws-line-number" aria-hidden="true">{i + 1}</span><span><Highlight text={line || " "} /></span></div>)}</div>}
      {active === "projects.json" && <Projects json />}
      {active === "skills.ts" && <Skills typescript />}
      {active === "terminal" && <div className="ws-terminal"><div className="ws-welcome">✓ Workspace initialized.<br />Type &quot;help&quot; to explore.</div>{entries.map((entry) => <div className="ws-entry" key={entry.id}><div className="ws-command">$ {entry.command}</div><Response command={entry.command} /></div>)}</div>}
    </div>
    <form className="ws-input-row" onSubmit={(event) => { event.preventDefault(); run(input) }}><label htmlFor="workspace-command" className="ws-prompt">$</label><input id="workspace-command" aria-label="Workspace command" autoComplete="off" spellCheck={false} value={input} onChange={(event) => setInput(event.target.value)} onKeyDown={handleKeys} placeholder={'Type "help"...'} disabled={!ready} /><button type="submit" disabled={!ready || !input.trim()} aria-label="Run command">↵</button></form>
    <div className="ws-chips" aria-label="Quick commands">{["projects", "skills", "resume", "contact"].map((command) => <button type="button" key={command} disabled={!ready} onClick={() => run(command)}>{command}</button>)}</div>
    <div className="ws-status"><span><i /> OPEN_TO_WORK</span><span>workspace ready</span></div>
  </div>
}
