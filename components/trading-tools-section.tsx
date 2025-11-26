"use client"

import { Card } from "@/components/ui/card"
import { LineChart, Calculator, FileSpreadsheet, Layers, CheckSquare, TrendingUp } from "lucide-react"

const tools = [
  {
    icon: LineChart,
    title: "TradingView-Style Charts",
    description: "Professional charting tools with real-time data and technical indicators",
    color: "from-blue-500/20 to-blue-600/10",
  },
  {
    icon: Calculator,
    title: "Risk Calculator",
    description: "Calculate position sizes and risk-reward ratios instantly",
    color: "from-green-500/20 to-green-600/10",
  },
  {
    icon: FileSpreadsheet,
    title: "Market Structure Cheat Sheet",
    description: "Quick reference guide for identifying market patterns",
    color: "from-purple-500/20 to-purple-600/10",
  },
  {
    icon: Layers,
    title: "Strategy Templates",
    description: "Proven trading strategies ready to implement",
    color: "from-orange-500/20 to-orange-600/10",
  },
  {
    icon: CheckSquare,
    title: "Progress Tracking",
    description: "Monitor your learning journey and trading performance",
    color: "from-cyan-500/20 to-cyan-600/10",
  },
]

export function TradingToolsSection() {
  return (
    <section className="py-24 bg-gradient-to-b from-muted/30 via-background to-background relative overflow-hidden">
      {/* Decorative neon elements */}
      <div className="absolute top-20 right-20 opacity-30">
        <svg width="120" height="80" viewBox="0 0 120 80" className="animate-float">
          <path
            d="M10 60 L30 40 L50 50 L70 20 L90 35 L110 10"
            fill="none"
            stroke="#ef4444"
            strokeWidth="3"
            style={{ filter: "drop-shadow(0 0 10px rgba(239, 68, 68, 0.8))" }}
          />
          <circle
            cx="110"
            cy="10"
            r="4"
            fill="#22c55e"
            style={{ filter: "drop-shadow(0 0 8px rgba(34, 197, 94, 0.8))" }}
          />
        </svg>
      </div>
      <div className="absolute bottom-20 left-20 opacity-30">
        <svg width="100" height="60" viewBox="0 0 100 60" className="animate-float" style={{ animationDelay: "1s" }}>
          {/* Candlestick */}
          <rect
            x="20"
            y="15"
            width="8"
            height="30"
            fill="#22c55e"
            style={{ filter: "drop-shadow(0 0 8px rgba(34, 197, 94, 0.6))" }}
          />
          <rect
            x="50"
            y="25"
            width="8"
            height="20"
            fill="#ef4444"
            style={{ filter: "drop-shadow(0 0 8px rgba(239, 68, 68, 0.6))" }}
          />
          <rect
            x="80"
            y="10"
            width="8"
            height="35"
            fill="#22c55e"
            style={{ filter: "drop-shadow(0 0 8px rgba(34, 197, 94, 0.6))" }}
          />
        </svg>
      </div>

      <div className="container px-4 mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Professional Tools <span className="text-red-500">You'll Use</span>
          </h2>
          <p className="text-muted-foreground text-lg">Industry-standard resources to accelerate your trading success</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tools.map((tool, i) => (
            <Card
              key={i}
              className="group bg-card/70 border-border hover:border-red-500/50 p-8 transition-all duration-500 relative overflow-hidden"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              {/* Background gradient on hover */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${tool.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
              />

              {/* Glowing border on hover */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                style={{ boxShadow: "inset 0 0 30px rgba(255, 0, 0, 0.1)" }}
              />

              <div className="relative z-10">
                {/* Icon container */}
                <div className="mb-6 relative inline-block">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-red-500/20 to-red-600/10 flex items-center justify-center border border-red-500/20 group-hover:border-red-500/50 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3">
                    <tool.icon className="w-8 h-8 text-red-500 group-hover:drop-shadow-[0_0_15px_rgba(255,0,0,0.8)] transition-all duration-300" />
                  </div>
                  {/* Pulse ring */}
                  <div className="absolute inset-0 rounded-2xl border border-red-500/30 scale-100 opacity-0 group-hover:scale-150 group-hover:opacity-0 transition-all duration-1000 group-hover:animate-ping" />
                </div>

                <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-red-400 transition-colors">
                  {tool.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">{tool.description}</p>
              </div>

              {/* Slide-in accent */}
              <div
                className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-red-500 to-red-600 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500"
                style={{ boxShadow: "0 0 15px rgba(255, 0, 0, 0.6)" }}
              />
            </Card>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-zinc-900/80 border border-red-500/30 rounded-full">
            <TrendingUp
              className="w-5 h-5 text-green-500"
              style={{ filter: "drop-shadow(0 0 8px rgba(34, 197, 94, 0.6))" }}
            />
            <span className="text-foreground">All tools included with academy access</span>
          </div>
        </div>
      </div>
    </section>
  )
}
