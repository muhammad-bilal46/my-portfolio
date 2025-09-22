"use client";
import React from "react";
import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative w-full min-h-screen flex items-center justify-center px-6 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-700 overflow-hidden"
    >
      {/* Soft background circles */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-blue-800 opacity-20 rounded-full filter blur-3xl animate-blob"></div>
        <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-indigo-700 opacity-20 rounded-full filter blur-3xl animate-blob animation-delay-2000"></div>
      </div>

      {/* Hero Content */}
      <motion.div
        className="max-w-4xl text-center relative z-10"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 leading-tight">
          Hi, I’m <span className="text-blue-400">Muhammad Bilal</span>
        </h1>

        <h2 className="text-2xl md:text-3xl text-gray-300 mb-8">
          I build{" "}
          <span className="text-white font-semibold">
            <Typewriter
              words={["Web Apps", "Next.js Solutions", "Full-Stack Experiences"]}
              loop={true}
              cursor
              cursorStyle="|"
              typeSpeed={70}
              deleteSpeed={50}
              delaySpeed={1500}
            />
          </span>
        </h2>

        {/* CTA Buttons */}
        <div className="flex flex-col md:flex-row justify-center gap-6">
          <a
            href="/MuhammadBilal_CV.pdf"
            download
            className="px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-500 transition transform hover:-translate-y-1"
          >
            Download CV
          </a>
          <a
            href="#projects"
            className="px-8 py-3 border-2 border-white text-white font-semibold rounded-lg shadow-md hover:bg-white hover:text-gray-900 transition transform hover:-translate-y-1"
          >
            View Projects
          </a>
        </div>
      </motion.div>
    </section>
  );
}
