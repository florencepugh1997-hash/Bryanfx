import { Card } from "@/components/ui/card"
import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Michael Chen",
    role: "New Trader",
    text: "Went from zero knowledge to consistent profits in 3 months. The lessons are clear, practical, and actually work.",
    avatar: "/professional-trader-headshot.jpg",
  },
  {
    name: "Sarah Williams",
    role: "Intermediate Trader",
    text: "Bryan's approach to risk management saved my account. Finally trading with confidence instead of fear.",
    avatar: "/female-professional-trader-headshot.jpg",
  },
  {
    name: "David Rodriguez",
    role: "Part-Time Trader",
    text: "The live sessions are game-changers. Seeing trades unfold in real-time accelerated my learning exponentially.",
    avatar: "/male-trader-headshot-smiling.jpg",
  },
]

export function TestimonialsSection() {
  return (
    <section className="py-24 bg-gradient-to-b from-muted/30 via-background to-background relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-red-500/5 rounded-full blur-3xl" />

      <div className="container px-4 mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Proven Results. <span className="text-red-500">Real Growth.</span>
          </h2>
          <p className="text-muted-foreground text-lg">Join thousands of traders who transformed their trading journey</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, i) => (
            <Card
              key={i}
              className="bg-card/50 border-border p-8 backdrop-blur-sm hover:border-red-500/50 transition-all duration-300 animate-fade-in"
              style={{ animationDelay: `${i * 150}ms` }}
            >
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-red-500 text-red-500" />
                ))}
              </div>

              <p className="text-muted-foreground mb-6 leading-relaxed">"{testimonial.text}"</p>

              <div className="flex items-center gap-3">
                <img
                  src={testimonial.avatar || "/placeholder.svg"}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full border-2 border-red-500/30"
                />
                <div>
                  <div className="font-semibold text-foreground">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
