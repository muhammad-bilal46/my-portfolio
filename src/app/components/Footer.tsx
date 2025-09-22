"use client";
import React from "react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 dark:bg-gradient-to-r dark:from-purple-900 dark:to-indigo-900 text-gray-300 py-12 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-8">
        {/* Branding */}
        <div className="flex flex-col items-start">
          <h2 className="text-2xl font-bold text-purple-400 mb-2">Muhammad Bilal</h2>
          <p className="text-gray-400 max-w-sm">
            Full-Stack Developer | Crafting beautiful & professional web experiences.
          </p>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col">
          <h3 className="text-lg font-semibold mb-2 text-white">Quick Links</h3>
          <ul className="flex flex-col gap-1">
            <li>
              <a href="#hero" className="hover:text-purple-400 transition">
                Home
              </a>
            </li>
            <li>
              <a href="#about" className="hover:text-purple-400 transition">
                About
              </a>
            </li>
            <li>
              <a href="#skills" className="hover:text-purple-400 transition">
                Skills
              </a>
            </li>
            <li>
              <a href="#projects" className="hover:text-purple-400 transition">
                Projects
              </a>
            </li>
            <li>
              <a href="#contact" className="hover:text-purple-400 transition">
                Contact
              </a>
            </li>
          </ul>
        </div>

        {/* Social / Contact */}
        <div className="flex flex-col">
          <h3 className="text-lg font-semibold mb-2 text-white">Connect</h3>
          <ul className="flex flex-col gap-1">
            <li>
              <a href="mailto:youremail@example.com" className="hover:text-purple-400 transition">
                Email
              </a>
            </li>
            <li>
              <a href="https://github.com/yourusername" target="_blank" className="hover:text-purple-400 transition">
                GitHub
              </a>
            </li>
            <li>
              <a href="https://linkedin.com/in/yourusername" target="_blank" className="hover:text-purple-400 transition">
                LinkedIn
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="mt-12 border-t border-gray-700 pt-6 text-center text-gray-500 text-sm">
        &copy; {new Date().getFullYear()} Muhammad Bilal. All rights reserved.
      </div>
    </footer>
  );
}
