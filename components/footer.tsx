import { Github, Linkedin, Mail, Download, ArrowUpRight } from "lucide-react"
import { EmailCopy } from "@/components/footer-interactions"
import { AnimatedCrowdFooter } from "@/components/AnimatedCrowdFooter"
import { contact } from "@/lib/contact"

export function Footer() {
  return (
    <footer id="contact" className="space-footer pt-20 sm:pt-28 bg-black/40">
      <div className="max-w-5xl mx-auto space-y-12 px-4 sm:px-6 lg:px-8 pb-10">
        <div className="space-y-7">
          <div className="inline-flex items-center gap-2 px-3 py-1 border border-primary/20 bg-primary/5 text-xs font-mono text-primary">
            <span className="w-1.5 h-1.5 rounded-full bg-primary" /> AVAILABILITY: OPEN_FOR_COLLABORATION
          </div>
          <div className="space-y-4">
            <p className="text-xs font-mono tracking-widest text-primary">// OPEN_A_CHANNEL</p>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight">Let&apos;s build <span className="text-primary">something.</span></h2>
            <p className="text-muted-foreground max-w-2xl leading-relaxed font-mono text-sm sm:text-base">Have a project in mind, a role to discuss, or an idea worth exploring? I&apos;d love to hear from you.</p>
          </div>
          <EmailCopy />
          <div className="flex flex-wrap gap-3 font-mono text-sm">
            <a className="footer-link" href={`mailto:${contact.email}`}><Mail size={16} /> Email <ArrowUpRight size={14} /></a>
            <a className="footer-link" href={contact.github} target="_blank" rel="noopener noreferrer"><Github size={16} /> GitHub <ArrowUpRight size={14} /></a>
            <a className="footer-link" href={contact.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={16} /> LinkedIn <ArrowUpRight size={14} /></a>
            <a className="footer-link" href={contact.resume} target="_blank" rel="noopener noreferrer"><Download size={16} /> Résumé <ArrowUpRight size={14} /></a>
          </div>
        </div>

        <div className="pt-6 border-t border-border flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-muted-foreground">
          <span>© {new Date().getFullYear()} Pankaj Monde · STATUS: ACTIVE</span>
          <a href="#about" className="hover:text-primary transition-colors">BACK_TO_TOP ↑</a>
        </div>
      </div>
      <AnimatedCrowdFooter />
    </footer>
  )
}
