"use client";
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

// Move navItems outside the component to prevent ESLint warning
const navItems = ["Home", "About", "Skills", "Projects", "Contact"];

export default function Header() {
  const [darkMode, setDarkMode] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [menuOpen, setMenuOpen] = useState(false);

  // Smooth scroll
  const handleNavClick = (id: string) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
      setMenuOpen(false); // close mobile menu
    }
  };

  // Track scroll for active link
  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 150; // offset for fixed header
      let currentSection = "hero";
      for (const item of navItems) {
        const section = document.getElementById(item.toLowerCase());
        if (section && scrollPos >= section.offsetTop) {
          currentSection = item.toLowerCase();
        }
      }
      setActiveSection(currentSection);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []); // navItems moved outside, no need to add as dependency

  // Toggle dark mode
  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle("dark");
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed w-full z-50 top-0 px-6 py-4 flex justify-between items-center bg-white dark:bg-gradient-to-r dark:from-purple-900 dark:to-indigo-900 shadow-lg backdrop-blur-md"
    >
      {/* Logo / Name */}
      <div
        className="text-2xl md:text-3xl font-bold text-purple-600 dark:text-purple-400 cursor-pointer hover:scale-105 transform transition"
        onClick={() => handleNavClick("hero")}
      >
        Muhammad Bilal
      </div>

      {/* Desktop Nav */}
      <nav className="hidden md:flex gap-6 items-center font-medium text-gray-700 dark:text-gray-200">
        {navItems.map((item) => {
          const id = item.toLowerCase();
          const isActive = activeSection === id;
          return (
            <button
              key={item}
              onClick={() => handleNavClick(id)}
              className={`relative group transition ${
                isActive
                  ? "text-purple-500 dark:text-purple-300 font-semibold"
                  : ""
              }`}
            >
              {item}
              <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-purple-500 dark:bg-purple-300 group-hover:w-full transition-all"></span>
            </button>
          );
        })}

        {/* Desktop Dark Mode Toggle */}
        <button
          onClick={toggleDarkMode}
          aria-label="Toggle Dark Mode"
          className="ml-4 p-2 rounded-full bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white shadow hover:scale-110 transition"
        >
          🌓
        </button>
      </nav>

      {/* Mobile Hamburger & Dark Mode */}
      <div className="md:hidden flex items-center gap-2 z-50 relative">
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle Menu"
          className="p-2 rounded-md bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white shadow hover:scale-110 transition"
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <button
          onClick={toggleDarkMode}
          aria-label="Toggle Dark Mode"
          className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white shadow hover:scale-110 transition"
        >
          🌓
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 w-full bg-white dark:bg-gray-900 shadow-md flex flex-col items-center py-4 md:hidden"
        >
          {navItems.map((item) => {
            const id = item.toLowerCase();
            const isActive = activeSection === id;
            return (
              <button
                key={item}
                onClick={() => handleNavClick(id)}
                className={`w-full py-2 text-center text-lg font-medium transition ${
                  isActive
                    ? "text-purple-500 dark:text-purple-300"
                    : "text-gray-700 dark:text-gray-200"
                } hover:text-purple-500 dark:hover:text-purple-300`}
              >
                {item}
              </button>
            );
          })}
        </motion.div>
      )}
    </motion.header>
  );
}
