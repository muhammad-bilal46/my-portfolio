"use client";
import React from "react";
import { motion } from "framer-motion";

export default function About() {
  return (
    <motion.section
      id="about"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="max-w-7xl mx-auto px-4 py-24 flex flex-col md:flex-row items-center gap-12"
    >
      <div className="flex-shrink-0">
        <img
          src="/profile.jpg"
          alt="Muhammad Bilal"
          className="rounded-xl shadow-lg w-72 md:w-80 hover:scale-105 transform transition duration-500"
        />
      </div>
      <div className="flex-1">
        <h2 className="text-4xl font-bold text-gray-800 mb-6">About Me</h2>
        <p className="text-gray-700 mb-4">
          I am Muhammad Bilal, a Computer Science graduate passionate about building
          innovative software solutions.
        </p>
        <p className="text-gray-700 mb-6">
          I have hands-on experience with React, Next.js, TailwindCSS, and other
          modern technologies, focusing on creating interactive and professional web applications.
        </p>
        <a
          href="/MuhammadBilal_CV.pdf"
          download
          className="bg-purple-600 text-white px-6 py-3 rounded-lg shadow-lg hover:bg-purple-700 transition"
        >
          Download CV
        </a>
      </div>
    </motion.section>
  );
}
