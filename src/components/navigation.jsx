"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useTheme } from "next-themes"
import { Menu, X, Sun, Moon } from "lucide-react"

const navItems = [
  { name: "Home", href: "#hero" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Contact", href: "#contact" },
]

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("hero")
  const [mounted, setMounted] = useState(false)
  const { resolvedTheme, setTheme } = useTheme()

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)

      const sections = navItems.map((item) => item.href.substring(1))
      for (const section of [...sections].reverse()) {
        const el = document.getElementById(section)
        if (el) {
          const rect = el.getBoundingClientRect()
          if (rect.top <= 150) {
            setActiveSection(section)
            break
          }
        }
      }
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (e, href) => {
    if (e) e.preventDefault()
    const id = href.substring(1)
    const element = document.getElementById(id)

    if (element) {
      const offset = 96
      const elementPosition = element.getBoundingClientRect().top + window.scrollY
      const offsetPosition = elementPosition - offset

      if (isMobileMenuOpen) {
        setIsMobileMenuOpen(false)
        setTimeout(() => {
          window.scrollTo({
            top: offsetPosition,
            behavior: "smooth",
          })
        }, 100)
      } else {
        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        })
      }
    }
  }

  const toggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark")
  }

  const isDark = !mounted || resolvedTheme === "dark"

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed top-3 sm:top-5 left-0 right-0 z-50 flex flex-col items-center px-3 sm:px-4 pointer-events-none"
    >
      {/* Floating Rounded Pill Navbar */}
      <div
        className={`pointer-events-auto flex items-center gap-1 sm:gap-2 rounded-full border px-3 sm:px-5 py-2 backdrop-blur-xl transition-all duration-300 ${
          isScrolled
            ? "bg-white/80 dark:bg-[#0b0e1a]/85 border-black/10 dark:border-white/20 shadow-[0_10px_35px_rgba(0,0,0,0.45)]"
            : "bg-white/70 dark:bg-[#0b0e1a]/65 border-black/10 dark:border-white/15 shadow-[0_8px_30px_rgba(0,0,0,0.3)]"
        }`}
      >
        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-1 lg:gap-2">
          {navItems.map((item) => {
            const isActive = activeSection === item.href.substring(1)
            return (
              <a
                key={item.name}
                href={item.href}
                onClick={(e) => scrollToSection(e, item.href)}
                className={`relative px-3 lg:px-4 py-1.5 rounded-full text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? "text-foreground dark:text-white"
                    : "text-foreground/65 dark:text-slate-300/80 hover:text-foreground dark:hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-black/5 dark:bg-white/10 -z-10"
                  />
                )}
                {item.name}
              </a>
            )
          })}
        </div>

        {/* Mobile Label / Active Section */}
        <span className="md:hidden pl-2 pr-1 text-sm font-medium text-foreground/90 dark:text-slate-200 capitalize">
          {navItems.find((item) => item.href.substring(1) === activeSection)?.name || "Menu"}
        </span>

        {/* Divider */}
        <div className="h-5 w-px bg-black/10 dark:bg-white/15 mx-1 sm:mx-2" />

        {/* Theme Toggle Button */}
        <button
          type="button"
          onClick={toggleTheme}
          aria-label="Toggle theme"
          className="flex h-8 w-8 items-center justify-center rounded-full border border-black/10 dark:border-white/15 bg-black/5 dark:bg-white/5 text-foreground/80 dark:text-slate-200 hover:bg-black/10 dark:hover:bg-white/15 transition-colors cursor-pointer"
        >
          {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle navigation menu"
          className="md:hidden flex h-8 w-8 items-center justify-center rounded-full text-foreground/80 dark:text-slate-200 hover:bg-black/10 dark:hover:bg-white/10 transition-colors cursor-pointer"
        >
          {isMobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.96 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="pointer-events-auto md:hidden mt-2.5 w-[min(90vw,16rem)] rounded-2xl border border-black/10 dark:border-white/15 bg-white/95 dark:bg-[#0b0e1a]/95 backdrop-blur-xl p-2 shadow-[0_12px_40px_rgba(0,0,0,0.45)]"
          >
            <div className="flex flex-col gap-1">
              {navItems.map((item) => {
                const isActive = activeSection === item.href.substring(1)
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={(e) => scrollToSection(e, item.href)}
                    className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-black/10 dark:bg-white/10 text-foreground dark:text-white"
                        : "text-foreground/70 dark:text-slate-300 hover:bg-black/5 dark:hover:bg-white/5 hover:text-foreground dark:hover:text-white"
                    }`}
                  >
                    {item.name}
                  </a>
                )
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
