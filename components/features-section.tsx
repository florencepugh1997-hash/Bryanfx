import { BarChart3, Brain, Shield, Video } from "lucide-react"
import { Card } from "@/components/ui/card"

const features = [
  {
    icon: BarChart3,
    title: "Market Structure Mastery",
    description: "Understand price action, support & resistance, and how institutional traders move the market.",
  },
  {
    icon: Brain,
    title: "Smart Money Concepts Explained",
    description: "Learn to identify liquidity zones, order blocks, and follow the money like professional traders.",
  },
  {
    icon: Shield,
    title: "Risk Management & Psychology",
    description:
      "Protect your capital with proven risk management strategies and develop an unshakeable trading mindset.",
  },
  {
    icon: Video,
    title: "Live Trading Sessions",
    description: "Watch real trades in real-time. Learn from live market analysis and decision-making processes.",
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="py-24 bg-background relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-red-500/5 rounded-full blur-3xl" />

      <div className="container px-4 mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            What You'll <span className="text-red-500 neon-text">Learn</span>
          </h2>
          <p className="text-muted-foreground text-lg">Comprehensive training from basics to advanced strategies</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {features.map((feature, i) => (
            <Card
              key={i}
              className="bg-card/80 border-border hover:border-red-500/50 transition-all duration-300 p-6 group hover:scale-105 animate-fade-in hover:shadow-[0_0_30px_rgba(255,0,0,0.2)] backdrop-blur-sm"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className="bg-red-500/10 w-14 h-14 rounded-lg flex items-center justify-center mb-4 group-hover:bg-red-500/20 group-hover:shadow-[0_0_20px_rgba(255,0,0,0.4)] transition-all duration-300">
                <feature.icon className="w-7 h-7 text-red-500 group-hover:drop-shadow-[0_0_10px_rgba(255,0,0,0.8)]" />
              </div>

              <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-red-400 transition-colors">
                {feature.title}
              </h3>

              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
