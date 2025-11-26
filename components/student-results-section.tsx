"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { ChevronLeft, ChevronRight, TrendingUp } from "lucide-react"
import { Button } from "@/components/ui/button"

const studentResults = [
  {
    name: "Michael O.",
    image: "/professional-young-african-man-portrait.jpg",
    story:
      "Started with zero knowledge, now consistently profitable. Made my first $2,000 in my third month of trading.",
    growth: "+340%",
    duration: "6 months",
  },
  {
    name: "Sarah K.",
    image: "/professional-young-woman-portrait-smiling.jpg",
    story: "The risk management lessons changed everything. I went from losing trades to a 70% win rate.",
    growth: "+215%",
    duration: "4 months",
  },
  {
    name: "David A.",
    image: "/professional-man-portrait-business.png",
    story: "Left my 9-5 job after 8 months. Bryan's strategies gave me the confidence to trade full-time.",
    growth: "+520%",
    duration: "8 months",
  },
  {
    name: "Jennifer M.",
    image: "/professional-woman-portrait-confident.jpg",
    story: "From complete beginner to funded trader. The community support made all the difference.",
    growth: "+180%",
    duration: "5 months",
  },
]

export function StudentResultsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)

  const nextSlide = () => {
    if (isAnimating) return
    setIsAnimating(true)
    setCurrentIndex((prev) => (prev + 1) % studentResults.length)
    setTimeout(() => setIsAnimating(false), 500)
  }

  const prevSlide = () => {
    if (isAnimating) return
    setIsAnimating(true)
    setCurrentIndex((prev) => (prev - 1 + studentResults.length) % studentResults.length)
    setTimeout(() => setIsAnimating(false), 500)
  }

  useEffect(() => {
    const interval = setInterval(nextSlide, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="py-24 bg-gradient-to-b from-muted/30 via-background to-background relative overflow-hidden">
      {/* Neon trade sign decorations */}
      <div className="absolute top-10 left-10 opacity-20">
        <TrendingUp
          className="w-24 h-24 text-green-500"
          style={{ filter: "drop-shadow(0 0 20px rgba(34, 197, 94, 0.8))" }}
        />
      </div>
      <div className="absolute bottom-10 right-10 opacity-20 rotate-180">
        <TrendingUp
          className="w-24 h-24 text-red-500"
          style={{ filter: "drop-shadow(0 0 20px rgba(239, 68, 68, 0.8))" }}
        />
      </div>

      <div className="container px-4 mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Real Results From <span className="text-red-500">Real Students</span>
          </h2>
          <p className="text-muted-foreground text-lg">See how our students transformed their trading journey</p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Navigation buttons */}
          <Button
            variant="ghost"
            size="icon"
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-12 z-20 bg-card/80 border border-red-500/30 hover:border-red-500 hover:bg-card rounded-full"
          >
            <ChevronLeft className="w-6 h-6 text-foreground" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-12 z-20 bg-card/80 border border-red-500/30 hover:border-red-500 hover:bg-card rounded-full"
          >
            <ChevronRight className="w-6 h-6 text-foreground" />
          </Button>

          {/* Cards carousel */}
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {studentResults.map((student, i) => (
                <div key={i} className="w-full flex-shrink-0 px-4">
                  <Card
                    className="bg-card/80 border-red-500/30 hover:border-red-500/60 transition-all duration-300 p-8 md:p-12 relative overflow-hidden group"
                    style={{ boxShadow: "0 0 30px rgba(255, 0, 0, 0.15)" }}
                  >
                    {/* Glowing border effect */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      <div className="absolute inset-0 bg-gradient-to-r from-red-500/10 via-transparent to-red-500/10" />
                    </div>

                    <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
                      {/* Student image */}
                      <div className="relative">
                        <div
                          className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden border-2 border-red-500/50"
                          style={{ boxShadow: "0 0 25px rgba(255, 0, 0, 0.4)" }}
                        >
                          <img
                            src={student.image || "/placeholder.svg"}
                            alt={student.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        {/* Growth badge */}
                        <div
                          className="absolute -bottom-2 -right-2 bg-green-500 text-white text-sm font-bold px-3 py-1 rounded-full"
                          style={{ boxShadow: "0 0 15px rgba(34, 197, 94, 0.6)" }}
                        >
                          {student.growth}
                        </div>
                      </div>

                      {/* Content */}
                      <div className="flex-1 text-center md:text-left">
                        <h3 className="text-2xl font-bold text-foreground mb-2">{student.name}</h3>
                        <p className="text-muted-foreground mb-4 text-lg leading-relaxed">"{student.story}"</p>
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-muted rounded-full">
                          <TrendingUp className="w-4 h-4 text-green-500" />
                          <span className="text-gray-300 text-sm">Results in {student.duration}</span>
                        </div>
                      </div>
                    </div>
                  </Card>
                </div>
              ))}
            </div>
          </div>

          {/* Dots indicator */}
          <div className="flex justify-center gap-2 mt-8">
            {studentResults.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIndex(i)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${i === currentIndex
                    ? "bg-red-500 w-8 shadow-[0_0_10px_rgba(255,0,0,0.8)]"
                    : "bg-zinc-700 hover:bg-zinc-600"
                  }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
