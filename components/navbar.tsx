"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Moon, Sun, Menu, X } from "lucide-react"
import { useTheme } from "next-themes"
import Image from "next/image"

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const { theme, setTheme, resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Features", href: "#features" },
    { name: "Testimonials", href: "#testimonials" },
  ]

  const isDark = resolvedTheme === "dark"

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
        ? "bg-background/80 backdrop-blur-xl border-b border-red-500/20 shadow-[0_0_20px_rgba(255,0,0,0.1)]"
        : "bg-transparent"
        }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-full overflow-hidden relative">
              <Image
                src="/logo-icon.jpg"
                alt="Bryan Forex Logo"
                fill
                className="object-cover"
              />
            </div>
            <span className="text-xl font-bold text-foreground hidden sm:block">
              Bryan<span className="text-red-500">Forex</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-muted-foreground hover:text-foreground transition-colors relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-red-500 shadow-[0_0_10px_rgba(255,0,0,0.8)] group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </div>

          {/* Right side buttons */}
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTheme(isDark ? "light" : "dark")}
              className="relative text-muted-foreground hover:text-foreground hover:bg-accent rounded-full overflow-hidden group"
            >
              <div className="absolute inset-0 bg-red-500/0 group-hover:bg-red-500/10 transition-colors rounded-full" />
              {mounted && (
                <>
                  {/* Show Moon in dark mode (to switch to light), Sun in light mode (to switch to dark) */}
                  {isDark ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
                </>
              )}
              <span className="sr-only">Toggle theme</span>
            </Button>

            {/* Register Button */}
            <Button className="hidden sm:flex bg-red-600 hover:bg-red-700 text-white font-semibold px-6 rounded-lg transition-all duration-300 hover:scale-105 shadow-[0_0_20px_rgba(255,0,0,0.4)] hover:shadow-[0_0_30px_rgba(255,0,0,0.6)] relative overflow-hidden group">
              <span className="relative z-10">Register Now</span>
              <div className="absolute inset-0 bg-gradient-to-r from-red-600 to-red-500 opacity-0 group-hover:opacity-100 transition-opacity" />
            </Button>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden text-muted-foreground hover:text-foreground hover:bg-accent"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-red-500/20 animate-in slide-in-from-top-2">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-muted-foreground hover:text-foreground transition-colors py-2"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <Button className="bg-red-600 hover:bg-red-700 text-white font-semibold py-3 rounded-lg shadow-[0_0_20px_rgba(255,0,0,0.4)] w-full mt-2">
                Register Now
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
