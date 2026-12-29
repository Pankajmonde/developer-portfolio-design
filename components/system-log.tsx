export function SystemLog() {
  const logs = [
    {
      label: "BACKGROUND",
      content: "Computer engineering student with a diploma foundation.",
    },
    {
      label: "WHAT_I_BUILD",
      content: "Full-stack apps, backend services, and AI-powered tools.",
    },
    {
      label: "HOW_I_WORK",
      content: "I learn by building and focus on practical, usable results.",
    },
    {
      label: "CURRENT_GOAL",
      content: "Open to software development opportunities.",
    },
  ]

  return (
    <section className="system-log py-20 sm:py-32 px-4 sm:px-6 lg:px-8 border-b border-border">
      <div className="max-w-5xl mx-auto">
        <div className="space-y-12">
          <div>
            <h2 className="text-3xl font-bold font-mono mb-2">
              <span className="text-muted-foreground">//</span> SYSTEM_LOG
            </h2>
            <div className="flex items-center gap-3 text-muted-foreground font-mono text-sm">
              <span>developer_profile.txt</span>
              <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-primary" />
              <span className="text-xs text-primary">PROFILE_LOADED</span>
            </div>
          </div>

          <div className="space-y-3 font-mono text-sm sm:text-base">
            {logs.map((log, index) => (
              <div
                key={log.label}
                data-reveal-index={index}
                className="grid grid-cols-1 sm:grid-cols-[200px_1fr] gap-2 sm:gap-8 p-4 sm:px-6 bg-card border border-border hover:border-primary/50 transition-colors"
              >
                <div className="text-primary font-bold tracking-wider"><span aria-hidden="true" className="text-muted-foreground mr-3 text-xs">{String(index + 1).padStart(2, "0")}</span>{log.label}:</div>
                <div className="text-foreground">{log.content}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
