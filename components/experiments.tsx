import { ExternalLink, Github, GitBranch, ChevronDown } from "lucide-react"
import Image from "next/image"
import { CardioAIGallery, GeminiStreamGallery, URLShortenerGallery } from "@/components/geministream-gallery"

import { projects } from "@/lib/projects"

export function Experiments() {
  return (
    <section id="projects" className="py-20 sm:py-32 px-4 sm:px-6 lg:px-8 border-b border-border">
      <div className="max-w-5xl mx-auto">
        <div className="space-y-12">
          <div>
            <h2 className="text-3xl font-bold font-mono mb-2">
              <span className="text-muted-foreground">//</span> SYSTEMS_BUILT
            </h2>
            <p className="text-muted-foreground font-mono text-sm">experiments/</p>
          </div>

          <div className="project-grid">
            {projects.map((project) => (
              <details
                key={project.id}
                className="project-card bg-card border border-border hover:border-primary/50 transition-colors duration-300 group"
              >
                <summary className="project-summary">
                  <div className="project-thumbnail">
                    {project.preview ? <Image src={project.preview.src} alt="" width={project.preview.width} height={project.preview.height} sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 33vw" /> : <div className="project-thumbnail-placeholder"><GitBranch aria-hidden="true" /><span>PROJECT / {project.id}</span></div>}
                  </div>
                  <div className="project-summary-content">
                    <div className="flex items-center justify-between gap-3"><span className="text-xs font-mono text-accent">{project.id}</span><ChevronDown className="project-chevron w-5 h-5 text-primary" aria-hidden="true" /></div>
                    <h3 className="project-title">{project.title}</h3>
                    <p className="project-summary-description">{project.summary}</p>
                    <div className="project-summary-tags">{project.tags.slice(0, 3).map((tag) => <span key={tag}>{tag}</span>)}</div>
                    <span className="project-expand-label" aria-hidden="true"><span className="project-open-label">EXPLORE_PROJECT ↗</span><span className="project-close-label">CLOSE_PROJECT ↑</span></span>
                  </div>
                </summary>
                <div className="project-details">
                <p className="text-muted-foreground mb-6 leading-relaxed text-base">{project.description}</p>

                {project.id === "EXP_001" && <GeminiStreamGallery />}
                {project.id === "EXP_002" && <URLShortenerGallery />}
                {project.id === "EXP_003" && <CardioAIGallery />}

                <div className="space-y-2 mb-6">
                  <div className="text-xs font-mono text-muted-foreground/80 mb-3">ARCHITECTURE_DECISIONS:</div>
                  <ul className="space-y-2">
                    {project.highlights.map((highlight, index) => (
                      <li key={index} className="flex gap-3 text-sm leading-relaxed">
                        <span className="text-secondary mt-1">▸</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-2.5 mb-6">
                  {project.tags.map((tag, tagIndex) => {
                    const colorSchemes = [
                      "bg-primary/5 text-primary border-primary/25 hover:bg-primary/10 hover:border-primary/45",
                      "bg-secondary/5 text-secondary border-secondary/25 hover:bg-secondary/10 hover:border-secondary/45",
                      "bg-accent/5 text-accent border-accent/25 hover:bg-accent/10 hover:border-accent/45",
                    ]
                    const scheme = colorSchemes[tagIndex % colorSchemes.length]
                    return (
                      <span
                        key={tag}
                        className={`px-3 py-1.5 text-xs font-mono border rounded transition-all duration-200 ${scheme}`}
                      >
                        {tag}
                      </span>
                    )
                  })}
                </div>

                {(project.demoUrl || project.githubUrl) && (
                  <div className="flex flex-wrap gap-3 pt-4 border-t border-border">
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground font-mono text-sm hover:bg-primary/90 transition-colors"
                      >
                        <ExternalLink className="w-4 h-4" />
                        VIEW_PROJECT
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 border border-border font-mono text-sm hover:bg-muted hover:border-primary/50 transition-all"
                      >
                        <Github className="w-4 h-4" />
                        GITHUB
                      </a>
                    )}
                  </div>
                )}
              </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
