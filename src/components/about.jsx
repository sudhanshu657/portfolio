"use client"

import { User, GraduationCap, Briefcase, Code2, Sparkles } from "lucide-react"
import { motion } from "framer-motion"
import Image from "next/image"

const orbitDots = [
  { color: "bg-blue-500", delay: 0, duration: 9 },
  { color: "bg-emerald-400", delay: -3, duration: 9 },
  { color: "bg-purple-500", delay: -6, duration: 9 },
]

const highlights = [
  { icon: Briefcase, value: "4+", label: "Roles & Internships" },
  { icon: Code2, value: "6+", label: "Featured Projects" },
  { icon: GraduationCap, value: "8.0", label: "B.Tech CGPA" },
]

const expertise = [
  "Full-Stack Development",
  "React & Next.js",
  "TypeScript & Python",
  "Node.js & Express",
  "Java, Spring Boot & .NET",
  "PostgreSQL, MySQL & MongoDB",
  "AI & API Integration",
  "DSA & System Design",
]

export function About() {
  return (
    <section id="about" className="relative py-16 sm:py-20 md:py-28 px-4 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center text-center mb-14 md:mb-18"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-11 h-11 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
              <User className="w-5 h-5 text-emerald-400" />
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-work-sans text-foreground dark:text-white">
              About Me
            </h2>
          </div>
          <p className="text-sm md:text-base text-muted-foreground dark:text-slate-400 max-w-xl">
            Software engineer crafting scalable web platforms, backend APIs, and AI-powered products.
          </p>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Side - Profile Image + Quick Stats */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 flex flex-col items-center"
          >
            <div className="relative group mb-8">
              {/* Orbiting Dots */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                {orbitDots.map((dot, i) => (
                  <motion.div
                    key={i}
                    className="absolute"
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: dot.duration,
                      repeat: Infinity,
                      ease: "linear",
                      delay: dot.delay,
                    }}
                    style={{ width: "118%", height: "118%" }}
                  >
                    <div
                      className={`absolute top-0 left-1/2 -translate-x-1/2 w-2.5 h-2.5 ${dot.color} rounded-full shadow-[0_0_12px_rgba(255,255,255,0.45)]`}
                    />
                  </motion.div>
                ))}
              </div>

              {/* Profile Image */}
              <motion.div whileHover={{ scale: 1.03 }} transition={{ duration: 0.3 }} className="relative z-10">
                <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-blue-500/20 via-emerald-400/20 to-purple-500/20 blur-2xl -z-10" />
                <div className="relative w-44 h-44 sm:w-52 sm:h-52 md:w-64 md:h-64 rounded-full overflow-hidden border-2 border-black/10 dark:border-white/15 shadow-2xl ring-4 ring-white/5">
                  <Image
                    src="/about_profile.png"
                    alt="Sudhanshu Singh portrait"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 208px, 256px"
                    priority
                  />
                </div>
              </motion.div>

              {/* Subtle Outer Rings */}
              <div className="absolute inset-0 -m-4 border border-black/5 dark:border-white/5 rounded-full pointer-events-none" />
              <div className="absolute inset-0 -m-8 border border-black/[0.03] dark:border-white/[0.03] rounded-full pointer-events-none" />
            </div>

            {/* Graduation Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-600 dark:text-emerald-300 text-xs sm:text-sm font-medium mb-6">
              <Sparkles className="w-3.5 h-3.5" />
              <span>B.Tech CSE Graduate · MMMUT &apos;26</span>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-2 sm:gap-3 w-full max-w-sm">
              {highlights.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-black/10 dark:border-white/10 bg-white/70 dark:bg-[#0d111f]/70 backdrop-blur-xl px-2 sm:px-3 py-2.5 sm:py-3 text-center hover:border-blue-500/40 transition-colors"
                >
                  <item.icon className="w-4 h-4 mx-auto mb-1.5 text-blue-500 dark:text-blue-400" />
                  <p className="text-lg sm:text-xl font-bold text-foreground dark:text-white leading-none">
                    {item.value}
                  </p>
                  <p className="text-[11px] text-muted-foreground dark:text-slate-400 mt-1 leading-tight">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Side - Bio Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7"
          >
            <div className="rounded-3xl border border-black/10 dark:border-white/10 bg-white/70 dark:bg-[#0d111f]/75 backdrop-blur-xl p-6 sm:p-8 md:p-10 shadow-2xl">
              <h3 className="text-2xl md:text-3xl font-bold text-foreground dark:text-white mb-5 tracking-tight">
                Who Am I?
              </h3>

              <div className="space-y-4 text-sm sm:text-base md:text-[17px] leading-relaxed text-foreground/80 dark:text-slate-300">
                <p>
                  I&apos;m <span className="font-semibold text-foreground dark:text-white">Sudhanshu Singh</span>, a{" "}
                  <span className="font-semibold text-blue-600 dark:text-blue-400">
                    Computer Science graduate
                  </span>{" "}
                  from{" "}
                  <span className="font-semibold text-foreground dark:text-white">
                    MMMUT Gorakhpur
                  </span>{" "}
                  and a Full-Stack Software Developer passionate about turning complex ideas into clean, reliable products.
                </p>

                <p>
                  Over multiple internships and real-world builds, I&apos;ve designed and shipped full-stack web applications, scalable REST APIs, and AI-powered workflows across stacks including{" "}
                  <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                    Next.js, React, Node.js, TypeScript, Python
                  </span>
                  , as well as backend ecosystems like{" "}
                  <span className="font-semibold text-blue-600 dark:text-blue-400">
                    Spring Boot
                  </span>{" "}
                  and{" "}
                  <span className="font-semibold text-blue-600 dark:text-blue-400">
                    .NET (C#)
                  </span>
                  .
                </p>

                <p>
                  Backed by a solid foundation in{" "}
                  <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                    Data Structures &amp; Algorithms
                  </span>
                  , I focus on writing maintainable code, optimizing performance, and continuously learning modern tools to build software that scales in production.
                </p>
              </div>

              {/* Key Expertise Chips */}
              <div className="mt-8 pt-6 border-t border-black/10 dark:border-white/10">
                <h4 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground dark:text-slate-400 mb-4">
                  Core Expertise
                </h4>
                <div className="flex flex-wrap gap-2.5">
                  {expertise.map((skill) => (
                    <span
                      key={skill}
                      className="px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium border border-black/10 dark:border-white/10 bg-black/[0.03] dark:bg-white/[0.04] text-foreground/85 dark:text-slate-200 hover:border-blue-500/40 hover:bg-blue-500/10 hover:text-blue-600 dark:hover:text-blue-300 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
