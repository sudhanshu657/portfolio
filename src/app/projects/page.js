"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { useTheme } from "next-themes"
import { ArrowLeft, Code, Sun, Moon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ProjectCard } from "@/components/project"
import { projects } from "@/data/index"

export default function AllProjectsPage() {
  const [mounted, setMounted] = useState(false)
  const { resolvedTheme, setTheme } = useTheme()

  useEffect(() => {
    setMounted(true)
  }, [])

  const isDark = !mounted || resolvedTheme === "dark"

  return (
    <div className="relative min-h-screen overflow-x-hidden py-8 sm:py-16">
      {/* Subtle Background Glows */}
      <div className="fixed inset-0 -z-10 pointer-events-none opacity-20">
        <div className="absolute top-20 left-10 w-40 h-40 bg-blue-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-48 h-48 bg-indigo-500/20 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 max-w-7xl">
        {/* Top Bar */}
        <div className="flex items-center justify-between gap-3 mb-8 sm:mb-14">
          <Link href="/#projects">
            <Button
              size="sm"
              variant="outline"
              className="rounded-full px-4 py-2 min-h-[40px] text-xs sm:text-sm border-slate-300 dark:border-white/20 bg-white/70 dark:bg-white/5 hover:bg-slate-100 dark:hover:bg-white/10 backdrop-blur-sm"
            >
              <ArrowLeft className="w-4 h-4 mr-1.5 shrink-0" />
              Back to Home
            </Button>
          </Link>

          <Button
            size="icon"
            variant="outline"
            onClick={() => setTheme(isDark ? "light" : "dark")}
            aria-label="Toggle theme"
            className="h-10 w-10 shrink-0 rounded-full border-slate-300 dark:border-white/20 bg-white/70 dark:bg-white/5 hover:bg-slate-100 dark:hover:bg-white/10 backdrop-blur-sm"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </Button>
        </div>

        {/* Page Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 sm:mb-16 px-2"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-10 h-10 md:w-12 md:h-12 bg-blue-500/10 dark:bg-white/10 border border-blue-500/20 dark:border-transparent rounded-full flex items-center justify-center">
              <Code className="w-5 h-5 md:w-6 md:h-6 text-blue-600 dark:text-blue-400" />
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 dark:text-white font-work-sans">
              All Projects
            </h1>
          </div>
          <p className="text-base sm:text-lg text-slate-600 dark:text-gray-300 max-w-2xl mx-auto">
            Complete archive of{" "}
            <span className="font-semibold text-blue-600 dark:text-blue-400">
              {projects.length} projects
            </span>{" "}
            built across full-stack web, AI, and healthcare platforms.
          </p>
        </motion.div>

        {/* Full Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-8 sm:px-4">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={index}
              isInView={true}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
