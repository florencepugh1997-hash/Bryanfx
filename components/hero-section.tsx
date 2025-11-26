"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, MessageCircle } from "lucide-react"
import { FloatingNeonIcons } from "./neon-trade-icons"

function Premium3DCandlesticks() {
  const candlesticks = [
    { height: 60, wickTop: 15, wickBottom: 20, bullish: true, delay: 0 },
    { height: 45, wickTop: 10, wickBottom: 25, bullish: false, delay: 0.1 },
    { height: 70, wickTop: 20, wickBottom: 15, bullish: true, delay: 0.2 },
    { height: 35, wickTop: 25, wickBottom: 10, bullish: false, delay: 0.3 },
    { height: 80, wickTop: 15, wickBottom: 20, bullish: true, delay: 0.4 },
    { height: 55, wickTop: 20, wickBottom: 15, bullish: true, delay: 0.5 },
    { height: 40, wickTop: 10, wickBottom: 30, bullish: false, delay: 0.6 },
    { height: 90, wickTop: 25, wickBottom: 10, bullish: true, delay: 0.7 },
    { height: 65, wickTop: 15, wickBottom: 20, bullish: true, delay: 0.8 },
    { height: 75, wickTop: 20, wickBottom: 15, bullish: true, delay: 0.9 },
  ]

  const basePositions = [20, 45, 80, 55, 120, 150, 135, 180, 200, 230]

  return (
    <div className="relative w-full h-full">
      {/* Glowing background effect */}
      <div className="absolute inset-0 bg-gradient-to-t from-red-500/10 via-transparent to-transparent rounded-2xl" />

      {/* Animated trend line */}
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 300" preserveAspectRatio="none">
        <defs>
          <linearGradient id="trendGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ef4444" stopOpacity="0.2" />
            <stop offset="50%" stopColor="#ef4444" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#22c55e" stopOpacity="0.8" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <path
          d="M 20 250 Q 80 220 120 200 T 180 160 T 240 140 T 300 80 T 380 40"
          fill="none"
          stroke="url(#trendGradient)"
          strokeWidth="3"
          filter="url(#glow)"
          className="animate-draw-line"
          strokeDasharray="600"
          strokeDashoffset="600"
          style={{ animation: "drawLine 2s ease-out forwards" }}
        />
      </svg>

      {/* 3D Candlesticks */}
      <div className="absolute inset-0 flex items-end justify-around px-4 pb-8">
        {candlesticks.map((candle, i) => (
          <div
            key={i}
            className="relative flex flex-col items-center animate-rise-up opacity-0"
            style={{
              animationDelay: `${candle.delay}s`,
              animationFillMode: "forwards",
              bottom: `${basePositions[i]}px`,
            }}
          >
            {/* Top wick */}
            <div
              className={`w-0.5 ${candle.bullish ? "bg-green-500" : "bg-red-500"}`}
              style={{
                height: `${candle.wickTop}px`,
                boxShadow: candle.bullish ? "0 0 8px rgba(34, 197, 94, 0.8)" : "0 0 8px rgba(239, 68, 68, 0.8)",
              }}
            />
            {/* Candle body with 3D effect */}
            <div
              className={`w-4 md:w-6 rounded-sm relative ${
                candle.bullish
                  ? "bg-gradient-to-r from-green-600 via-green-500 to-green-400"
                  : "bg-gradient-to-r from-red-700 via-red-500 to-red-400"
              }`}
              style={{
                height: `${candle.height}px`,
                boxShadow: candle.bullish
                  ? "0 0 15px rgba(34, 197, 94, 0.6), inset 0 0 10px rgba(255,255,255,0.1)"
                  : "0 0 15px rgba(239, 68, 68, 0.6), inset 0 0 10px rgba(255,255,255,0.1)",
                transform: "perspective(100px) rotateY(-5deg)",
              }}
            >
              {/* Shine effect */}
              <div className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-white/20 to-transparent rounded-l-sm" />
            </div>
            {/* Bottom wick */}
            <div
              className={`w-0.5 ${candle.bullish ? "bg-green-500" : "bg-red-500"}`}
              style={{
                height: `${candle.wickBottom}px`,
                boxShadow: candle.bullish ? "0 0 8px rgba(34, 197, 94, 0.8)" : "0 0 8px rgba(239, 68, 68, 0.8)",
              }}
            />
          </div>
        ))}
      </div>

      {/* Floating price indicators */}
      <div className="absolute top-4 right-4 space-y-2">
        <div className="flex items-center gap-2 px-3 py-1 bg-green-500/20 border border-green-500/50 rounded-lg animate-pulse-slow">
          <div className="w-2 h-2 bg-green-500 rounded-full shadow-[0_0_10px_rgba(34,197,94,0.8)]" />
          <span className="text-green-400 text-sm font-mono">+2.45%</span>
        </div>
        <div className="flex items-center gap-2 px-3 py-1 bg-zinc-800/80 border border-zinc-700 rounded-lg">
          <span className="text-gray-400 text-xs">EUR/USD</span>
          <span className="text-white text-sm font-mono">1.0892</span>
        </div>
      </div>

      {/* Moving particles */}
      {[...Array(8)].map((_, i) => (
        <div
          key={i}
          className="absolute w-1 h-1 bg-red-500 rounded-full opacity-60 animate-float-particle"
          style={{
            left: `${10 + i * 12}%`,
            top: `${20 + (i % 3) * 25}%`,
            animationDelay: `${i * 0.3}s`,
            boxShadow: "0 0 6px rgba(239, 68, 68, 0.8)",
          }}
        />
      ))}
    </div>
  )
}

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background pt-20">
      {/* Background gradient effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-red-950/20 via-background to-background dark:from-red-950/30" />

      {/* Animated grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,0,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,0,0,0.03)_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]" />

      {/* Glowing orbs */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-red-500/10 dark:bg-red-500/20 rounded-full blur-3xl animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-red-600/5 dark:bg-red-600/10 rounded-full blur-3xl animate-float" />

      {/* Floating neon trade icons */}
      <FloatingNeonIcons />

      <div className="container relative z-10 px-4 mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text content */}
          <div className="space-y-8 animate-fade-in text-center lg:text-left">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-red-500/50 bg-red-500/10 text-red-500 dark:text-red-400 text-sm font-medium neon-border-hover transition-all duration-300">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500 shadow-[0_0_10px_rgba(255,0,0,0.8)]"></span>
              </span>
              Live Trading Academy
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-balance text-foreground">
              Master Forex Trading <span className="text-red-500">With Proven Strategies That Actually Work.</span>
            </h1>

            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl text-balance leading-relaxed">
              Join Bryan Forex Academy and learn techniques behind consistent profits, smart risk management, and real
              market mastery.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center pt-4">
              <Button
                size="lg"
                className="bg-red-600 hover:bg-red-700 text-white px-8 py-6 text-lg font-semibold rounded-lg transition-all duration-300 hover:scale-105 shadow-[0_0_20px_rgba(255,0,0,0.4)] hover:shadow-[0_0_40px_rgba(255,0,0,0.6)] group"
              >
                Start Learning Now
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="border-2 border-foreground/80 text-foreground hover:bg-foreground hover:text-background px-8 py-6 text-lg font-semibold rounded-lg transition-all duration-300 hover:scale-105 bg-transparent group"
              >
                <MessageCircle className="mr-2 h-5 w-5" />
                Join Free WhatsApp Group
              </Button>
            </div>
          </div>

          <div
            className="relative h-[300px] md:h-[400px] lg:h-[450px] animate-fade-in"
            style={{ animationDelay: "0.3s" }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-red-500/5 to-transparent rounded-2xl" />
            <div className="absolute -inset-1 bg-gradient-to-r from-red-500/20 via-red-600/10 to-red-500/20 rounded-2xl blur-xl opacity-50 animate-pulse-slow" />
            <div className="relative h-full p-4 border border-red-500/20 rounded-2xl bg-card/50 backdrop-blur-sm neon-border-hover transition-all duration-500 overflow-hidden">
              <Premium3DCandlesticks />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  )
}
