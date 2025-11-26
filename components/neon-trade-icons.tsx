"use client"

import type React from "react"

import { TrendingUp, TrendingDown, BarChart3, CandlestickChart, DollarSign, Percent, ArrowUpRight } from "lucide-react"

interface NeonTradeIconProps {
  className?: string
  style?: React.CSSProperties
}

// Individual neon trade icons with pulsing glow effects
export function NeonTrendUp({ className = "", style }: NeonTradeIconProps) {
  return (
    <div className={`neon-icon-pulse ${className}`} style={style}>
      <TrendingUp className="w-full h-full text-red-500" strokeWidth={1.5} />
    </div>
  )
}

export function NeonTrendDown({ className = "", style }: NeonTradeIconProps) {
  return (
    <div className={`neon-icon-pulse ${className}`} style={style}>
      <TrendingDown className="w-full h-full text-red-500" strokeWidth={1.5} />
    </div>
  )
}

export function NeonBarChart({ className = "", style }: NeonTradeIconProps) {
  return (
    <div className={`neon-icon-pulse ${className}`} style={style}>
      <BarChart3 className="w-full h-full text-red-500" strokeWidth={1.5} />
    </div>
  )
}

export function NeonCandlestick({ className = "", style }: NeonTradeIconProps) {
  return (
    <div className={`neon-icon-pulse ${className}`} style={style}>
      <CandlestickChart className="w-full h-full text-red-500" strokeWidth={1.5} />
    </div>
  )
}

export function NeonDollar({ className = "", style }: NeonTradeIconProps) {
  return (
    <div className={`neon-icon-pulse ${className}`} style={style}>
      <DollarSign className="w-full h-full text-red-500" strokeWidth={1.5} />
    </div>
  )
}

export function NeonPercent({ className = "", style }: NeonTradeIconProps) {
  return (
    <div className={`neon-icon-pulse ${className}`} style={style}>
      <Percent className="w-full h-full text-red-500" strokeWidth={1.5} />
    </div>
  )
}

// Floating neon trade icons scattered across sections
export function FloatingNeonIcons() {
  return (
    <>
      <NeonTrendUp className="absolute w-12 h-12 animate-float opacity-30" style={{ top: "15%", left: "5%" }} />
      <NeonCandlestick
        className="absolute w-16 h-16 animate-float-reverse opacity-25"
        style={{ top: "25%", right: "8%", animationDelay: "1s" }}
      />
      <NeonBarChart
        className="absolute w-10 h-10 animate-float opacity-20"
        style={{ top: "60%", left: "3%", animationDelay: "2s" }}
      />
      <NeonDollar
        className="absolute w-14 h-14 animate-float-slow opacity-25"
        style={{ bottom: "20%", right: "5%", animationDelay: "0.5s" }}
      />
      <NeonPercent
        className="absolute w-8 h-8 animate-float-reverse opacity-30"
        style={{ top: "40%", left: "8%", animationDelay: "1.5s" }}
      />
      <NeonTrendDown
        className="absolute w-10 h-10 animate-float opacity-20"
        style={{ bottom: "35%", left: "6%", animationDelay: "3s" }}
      />
    </>
  )
}

// Rising chart animation component for hero section
export function RisingChartAnimation() {
  return (
    <div className="relative w-full h-full">
      {/* Animated candlestick chart */}
      <svg viewBox="0 0 200 150" className="w-full h-full">
        {/* Grid lines */}
        <g className="opacity-20">
          {[0, 1, 2, 3, 4].map((i) => (
            <line
              key={`h-${i}`}
              x1="0"
              y1={30 * i + 15}
              x2="200"
              y2={30 * i + 15}
              stroke="currentColor"
              strokeWidth="0.5"
              className="text-red-500"
            />
          ))}
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <line
              key={`v-${i}`}
              x1={25 * i + 12}
              y1="0"
              x2={25 * i + 12}
              y2="150"
              stroke="currentColor"
              strokeWidth="0.5"
              className="text-red-500"
            />
          ))}
        </g>

        {/* Candlesticks with animation */}
        <g>
          {/* Candle 1 - red (down) */}
          <rect
            x="15"
            y="100"
            width="8"
            height="30"
            fill="#ff0000"
            className="animate-chart-rise neon-icon"
            style={{ animationDelay: "0.1s" }}
          >
            <animate attributeName="opacity" from="0" to="1" dur="0.5s" begin="0.1s" fill="freeze" />
          </rect>
          <line x1="19" y1="95" x2="19" y2="135" stroke="#ff0000" strokeWidth="2" className="neon-icon" />

          {/* Candle 2 - green (up) */}
          <rect
            x="40"
            y="85"
            width="8"
            height="25"
            fill="#00ff88"
            className="animate-chart-rise"
            style={{ animationDelay: "0.3s" }}
          >
            <animate attributeName="opacity" from="0" to="1" dur="0.5s" begin="0.3s" fill="freeze" />
          </rect>
          <line x1="44" y1="80" x2="44" y2="115" stroke="#00ff88" strokeWidth="2" />

          {/* Candle 3 - green (up) */}
          <rect
            x="65"
            y="70"
            width="8"
            height="20"
            fill="#00ff88"
            className="animate-chart-rise"
            style={{ animationDelay: "0.5s" }}
          >
            <animate attributeName="opacity" from="0" to="1" dur="0.5s" begin="0.5s" fill="freeze" />
          </rect>
          <line x1="69" y1="65" x2="69" y2="95" stroke="#00ff88" strokeWidth="2" />

          {/* Candle 4 - red (down) */}
          <rect
            x="90"
            y="75"
            width="8"
            height="15"
            fill="#ff0000"
            className="animate-chart-rise neon-icon"
            style={{ animationDelay: "0.7s" }}
          >
            <animate attributeName="opacity" from="0" to="1" dur="0.5s" begin="0.7s" fill="freeze" />
          </rect>
          <line x1="94" y1="70" x2="94" y2="95" stroke="#ff0000" strokeWidth="2" className="neon-icon" />

          {/* Candle 5 - green (up) - larger */}
          <rect
            x="115"
            y="50"
            width="8"
            height="35"
            fill="#00ff88"
            className="animate-chart-rise"
            style={{ animationDelay: "0.9s" }}
          >
            <animate attributeName="opacity" from="0" to="1" dur="0.5s" begin="0.9s" fill="freeze" />
          </rect>
          <line x1="119" y1="45" x2="119" y2="90" stroke="#00ff88" strokeWidth="2" />

          {/* Candle 6 - green (up) */}
          <rect
            x="140"
            y="35"
            width="8"
            height="25"
            fill="#00ff88"
            className="animate-chart-rise"
            style={{ animationDelay: "1.1s" }}
          >
            <animate attributeName="opacity" from="0" to="1" dur="0.5s" begin="1.1s" fill="freeze" />
          </rect>
          <line x1="144" y1="30" x2="144" y2="65" stroke="#00ff88" strokeWidth="2" />

          {/* Candle 7 - green (up) - highest */}
          <rect
            x="165"
            y="20"
            width="8"
            height="30"
            fill="#00ff88"
            className="animate-chart-rise"
            style={{ animationDelay: "1.3s" }}
          >
            <animate attributeName="opacity" from="0" to="1" dur="0.5s" begin="1.3s" fill="freeze" />
          </rect>
          <line x1="169" y1="15" x2="169" y2="55" stroke="#00ff88" strokeWidth="2" />
        </g>

        {/* Rising trend line with neon glow */}
        <path
          d="M 19 110 Q 60 90 94 80 T 169 25"
          fill="none"
          stroke="#ff0000"
          strokeWidth="2"
          strokeDasharray="1000"
          strokeDashoffset="1000"
          className="neon-icon"
          style={{ animation: "line-draw 2s ease-out 0.5s forwards" }}
        />

        {/* Arrow at the end */}
        <g style={{ opacity: 0, animation: "fade-in 0.5s ease-out 2s forwards" }}>
          <ArrowUpRight className="text-red-500 neon-icon-pulse" x="175" y="5" width="20" height="20" />
        </g>
      </svg>

      {/* Neon glow overlay */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-20 h-20 bg-red-500/20 rounded-full blur-xl animate-pulse-slow" />
        <div
          className="absolute bottom-1/3 left-1/3 w-16 h-16 bg-green-500/15 rounded-full blur-xl animate-pulse-slow"
          style={{ animationDelay: "1s" }}
        />
      </div>
    </div>
  )
}
