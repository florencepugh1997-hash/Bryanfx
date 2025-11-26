"use client"

import { Card } from "@/components/ui/card"
import { PlayCircle, Video, FileText, Users, BarChart3, ClipboardList, Map } from "lucide-react"

const academyItems = [

  {
    icon: Video,
    title: "Weekly Live Sessions",
    description: "Real-time market analysis and Q&A with Bryan",
  },
  {
    icon: FileText,
    title: "PDF Trading Guides",
    description: "Downloadable resources for offline study",
  },
  {
    icon: Users,
    title: "Private Student Community",
    description: "Connect with fellow traders 24/7",
  },
  {
    icon: BarChart3,
    title: "Market Breakdowns",
    description: "Daily analysis of major currency pairs",
  },
  {
    icon: ClipboardList,
    title: "Practical Tasks & Assignments",
    description: "Hands-on exercises to reinforce learning",
  },
  {
    icon: Map,
    title: "Beginner-Friendly Roadmap",
    description: "Step-by-step path from zero to profitable",
  },
]

export function InsideAcademySection() {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-red-500/5 rounded-full blur-3xl" />

      <div className="container px-4 mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            What You Get <span className="text-red-500">Inside the Academy</span>
          </h2>
          <p className="text-muted-foreground text-lg">Everything you need to become a successful trader</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {academyItems.map((item, i) => (
            <Card
              key={i}
              className="group bg-card/50 border-border hover:border-red-500/50 p-6 transition-all duration-300 hover:scale-105 cursor-pointer relative overflow-hidden"
              style={{
                animationDelay: `${i * 100}ms`,
                boxShadow: "none",
              }}
              onMouseEnter={(e) => {
                ; (e.currentTarget as HTMLElement).style.boxShadow = "0 0 30px rgba(255, 0, 0, 0.2)"
              }}
              onMouseLeave={(e) => {
                ; (e.currentTarget as HTMLElement).style.boxShadow = "none"
              }}
            >
              {/* Icon with neon glow on hover */}
              <div className="mb-4 relative">
                <div className="w-14 h-14 rounded-xl bg-red-500/10 flex items-center justify-center group-hover:bg-red-500/20 transition-all duration-300 group-hover:scale-110">
                  <item.icon className="w-7 h-7 text-red-500 group-hover:drop-shadow-[0_0_10px_rgba(255,0,0,0.8)] transition-all duration-300" />
                </div>
              </div>

              <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-red-400 transition-colors">
                {item.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>

              {/* Hover shine effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
