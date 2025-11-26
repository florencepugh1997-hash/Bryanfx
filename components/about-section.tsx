"use client"

export function AboutSection() {
  return (
    <section id="about" className="py-24 bg-gradient-to-b from-muted/30 via-background to-background relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-red-500 to-transparent shadow-[0_0_20px_rgba(255,0,0,0.8)]" />

      <div className="absolute top-1/2 left-10 w-32 h-32 bg-red-500/10 rounded-full blur-2xl animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-10 w-48 h-48 bg-red-600/10 rounded-full blur-3xl animate-float" />

      <div className="container px-4 mx-auto relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-8">
            About <span className="text-red-500 neon-text">Bryan Forex Academy</span>
          </h2>

          <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed text-balance">
            Bryan Forex Academy empowers beginners and intermediate traders with actionable knowledge, real-market
            insights, and practical trading systems.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-12">
            {[
              { number: "50+", label: "Students" },
              { number: "95%", label: "Success Rate" },
              { number: "24/7", label: "Support" },
              { number: "100+", label: "Lessons" },
            ].map((stat, i) => (
              <div key={i} className="space-y-2 animate-fade-in group" style={{ animationDelay: `${i * 100}ms` }}>
                <div className="text-4xl md:text-5xl font-bold text-red-500 neon-text group-hover:animate-neon-text transition-all">
                  {stat.number}
                </div>
                <div className="text-sm text-muted-foreground uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
