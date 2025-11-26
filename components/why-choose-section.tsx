import { Check } from "lucide-react"

const reasons = [
  "Clear, step-by-step lessons designed for all skill levels",
  "Beginner-friendly explanations with no jargon",
  "Advanced strategy breakdowns used by professionals",
  "Access to community support and mentorship",
  "Real-time market analysis and trade alerts",
  "Lifetime access to all course materials",
  "Regular updates with new strategies",
  "Money-back guarantee if not satisfied",
]

export function WhyChooseSection() {
  return (
    <section className="py-24 bg-background relative">
      <div className="container px-4 mx-auto">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-center">
            Why Choose <span className="text-red-500">Us</span>
          </h2>

          <p className="text-muted-foreground text-lg text-center mb-12">Everything you need to succeed in forex trading</p>

          <div className="grid md:grid-cols-2 gap-4">
            {reasons.map((reason, i) => (
              <div
                key={i}
                className="flex items-start gap-3 p-4 rounded-lg bg-card/50 border border-border hover:border-red-500/30 transition-all duration-300 animate-fade-in"
                style={{ animationDelay: `${i * 50}ms` }}
              >
                <div className="bg-red-500 rounded-full p-1 mt-0.5 flex-shrink-0">
                  <Check className="w-4 h-4 text-white" strokeWidth={3} />
                </div>
                <span className="text-foreground">{reason}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
