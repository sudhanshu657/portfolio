"use client";

import { motion } from "framer-motion";
import { Cpu } from "lucide-react";
import { skillCategories } from "@/data/index";

const Skills = () => {
  return (
    <section className="py-16 sm:py-20 px-4 scroll-m-16" id="skills">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-14"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-11 h-11 rounded-full bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
              <Cpu className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-work-sans text-slate-900 dark:text-white">
              Skills
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
            Technologies and tools I use to build full-stack web apps, backend APIs, and AI-powered solutions.
          </p>
        </motion.div>

        {/* Categorized Skill Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {skillCategories.map((group, groupIdx) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: groupIdx * 0.08 }}
              className={`rounded-2xl border border-slate-200 dark:border-white/10 bg-white/80 dark:bg-[#0d111f]/75 backdrop-blur-xl p-5 sm:p-6 shadow-sm dark:shadow-xl hover:border-blue-500/35 transition-colors ${
                groupIdx === skillCategories.length - 1 && skillCategories.length % 3 === 2
                  ? "md:col-span-2 lg:col-span-2"
                  : ""
              }`}
            >
              <h3 className="text-sm font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-4">
                {group.category}
              </h3>

              <div className="flex flex-wrap gap-2.5">
                {group.items.map((skill) => (
                  <motion.div
                    key={skill.name}
                    whileHover={{ y: -2, scale: 1.03 }}
                    transition={{ duration: 0.2 }}
                    className="flex items-center gap-2 px-3 py-2 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50/90 dark:bg-white/[0.04] hover:border-blue-500/40 transition-colors"
                  >
                    {skill.src ? (
                      <img
                        src={skill.src}
                        alt={skill.name}
                        width={22}
                        height={22}
                        className="w-5 h-5 object-contain flex-shrink-0"
                      />
                    ) : (
                      <span
                        className={`inline-flex items-center justify-center min-w-[26px] h-5 px-1.5 rounded-md border text-[10px] font-bold tracking-tight flex-shrink-0 ${skill.color}`}
                      >
                        {skill.badge}
                      </span>
                    )}
                    <span className="text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-200 whitespace-nowrap">
                      {skill.name}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
