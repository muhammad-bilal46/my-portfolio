"use client";
import React from "react";
import { motion } from "framer-motion";

const skills = [
  { name: "JavaScript", level: 90 },
  { name: "React.js", level: 85 },
  { name: "Next.js", level: 80 },
  { name: "TailwindCSS", level: 80 },
  { name: "Node.js", level: 70 },
  { name: "Python", level: 75 },
  { name: "Git/GitHub", level: 85 },
];

export default function Skills() {
  return (
    <motion.section
      id="skills"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="max-w-7xl mx-auto px-4 py-24"
    >
      <h2 className="text-4xl font-bold text-gray-800 mb-12 text-center">
        My Skills
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
        {skills.map((skill) => (
          <motion.div
            key={skill.name}
            className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 flex flex-col items-center"
            whileHover={{ scale: 1.05 }}
          >
            <div className="relative flex justify-center items-center w-32 h-32 mb-4">
              {/* Circular background */}
              <div className="absolute w-32 h-32 rounded-full bg-gray-200 dark:bg-gray-700"></div>
              {/* Animated circle */}
              <motion.div
                className="absolute w-32 h-32 rounded-full border-8 border-purple-600 border-t-transparent"
                initial={{ rotate: 0 }}
                whileInView={{ rotate: 360 }}
                viewport={{ once: true }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              />
              <span className="absolute text-xl font-bold">{skill.level}%</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-100">
              {skill.name}
            </h3>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
