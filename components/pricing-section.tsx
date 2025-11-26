import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Check, Sparkles } from "lucide-react"

export function PricingSection() {
  return (
    <section id="pricing" className="py-24 bg-gradient-to-b from-black via-zinc-950 to-black relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-red-500/10 rounded-full blur-3xl animate-pulse-slow" />
      <div className="absolute top-1/3 left-1/4 w-[300px] h-[300px] bg-red-600/5 rounded-full blur-3xl animate-float" />

      <div className="container px-4 mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Start Learning <span className="text-red-500 neon-text">Today</span>
          </h2>
          <p className="text-gray-400 text-lg">Invest in your trading future with lifetime access</p>
        </div>

        <Card className="max-w-lg mx-auto bg-zinc-900/90 border-red-500/50 shadow-[0_0_50px_rgba(255,0,0,0.3)] hover:shadow-[0_0_80px_rgba(255,0,0,0.4)] p-8 md:p-12 animate-fade-in transition-all duration-500 backdrop-blur-sm relative group">
          {/* Animated border glow */}
          <div className="absolute -inset-px bg-gradient-to-r from-red-500/50 via-red-600/50 to-red-500/50 rounded-xl opacity-50 group-hover:opacity-100 transition-opacity blur-sm" />

          <div className="relative z-10 bg-zinc-900 rounded-lg p-6 md:p-8">
            <div className="text-center mb-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/20 text-red-400 text-sm font-medium mb-4 shadow-[0_0_15px_rgba(255,0,0,0.3)]">
                <Sparkles className="w-4 h-4 animate-pulse" />
                Most Popular
              </div>

              <h3 className="text-3xl font-bold text-white mb-2">Complete Academy Access</h3>
              <p className="text-gray-400">Everything you need to master forex</p>
            </div>

            <div className="text-center mb-8">
              <div className="flex items-baseline justify-center gap-2">
                <span className="text-5xl md:text-6xl font-bold text-white neon-text">$497</span>
                <span className="text-gray-400">one-time</span>
              </div>
              <p className="text-sm text-gray-500 mt-2">Lifetime access • No recurring fees</p>
            </div>

            <div className="space-y-4 mb-8">
              {[
                "Complete video course library",
                "Live trading sessions & replays",
                "Private community access",
                "Weekly market analysis",
                "1-on-1 mentorship sessions",
                "Trading tools & indicators",
                "Certificate of completion",
                "Lifetime updates",
              ].map((feature, i) => (
                <div key={i} className="flex items-center gap-3 group/item">
                  <div className="bg-red-500 rounded-full p-1 flex-shrink-0 shadow-[0_0_10px_rgba(255,0,0,0.5)] group-hover/item:shadow-[0_0_15px_rgba(255,0,0,0.8)] transition-all">
                    <Check className="w-4 h-4 text-white" strokeWidth={3} />
                  </div>
                  <span className="text-gray-300 group-hover/item:text-white transition-colors">{feature}</span>
                </div>
              ))}
            </div>

            <Button className="w-full bg-red-600 hover:bg-red-700 text-white py-6 text-lg font-semibold rounded-lg transition-all duration-300 hover:scale-105 shadow-[0_0_30px_rgba(255,0,0,0.5)] hover:shadow-[0_0_50px_rgba(255,0,0,0.7)]">
              Enroll Now
            </Button>

            <p className="text-center text-sm text-gray-500 mt-4">30-day money-back guarantee • Secure payment</p>
          </div>
        </Card>
      </div>
    </section>
  )
}
