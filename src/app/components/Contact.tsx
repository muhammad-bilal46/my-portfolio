"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log(formData);
    setSubmitted(true);
    setFormData({ name: "", email: "", message: "" });
    setTimeout(() => setSubmitted(false), 4000); // auto-hide success message
  };

  return (
    <motion.section
      id="contact"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="max-w-7xl mx-auto px-4 py-24"
    >
      <h2 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-12 text-center">
        Contact Me
      </h2>

      <div className="flex flex-col md:flex-row gap-12">
        {/* Contact Form */}
        <motion.form
          onSubmit={handleSubmit}
          className="flex-1 bg-white dark:bg-gray-800 p-10 rounded-2xl shadow-2xl flex flex-col gap-6 border border-gray-200 dark:border-gray-700"
          whileHover={{ scale: 1.02 }}
        >
          {submitted && (
            <p className="text-green-500 font-semibold text-center animate-pulse">
              ✅ Message sent successfully!
            </p>
          )}

          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Your Name"
            required
            className="p-4 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500 dark:focus:ring-purple-400 transition shadow-sm"
          />
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Your Email"
            required
            className="p-4 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500 dark:focus:ring-purple-400 transition shadow-sm"
          />
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Your Message"
            rows={6}
            required
            className="p-4 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500 dark:focus:ring-purple-400 transition shadow-sm resize-none"
          />
          <button
            type="submit"
            className="bg-gradient-to-r from-purple-500 to-indigo-500 text-white px-6 py-3 rounded-xl font-semibold hover:scale-105 transition shadow-lg"
          >
            Send Message
          </button>
        </motion.form>

        {/* Social & Contact Info */}
        <motion.div
          className="flex-1 flex flex-col justify-center items-start gap-6 bg-gray-50 dark:bg-gray-900 p-10 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            Reach Out
          </h3>
          <p className="text-gray-700 dark:text-gray-300">
            I’m always open to discussing new projects or opportunities.
          </p>
          <div className="flex flex-col gap-4 mt-4">
            <a
              href="mailto:bilalworkspace46@gmail.com"
              className="flex items-center gap-2 text-purple-600 dark:text-purple-400 hover:underline font-medium"
            >
              ✉ bilalworkspace46@gmail.com
            </a>
            <a
              href="https://github.com/yourusername"
              target="_blank"
              className="flex items-center gap-2 text-purple-600 dark:text-purple-400 hover:underline font-medium"
            >
              🐙 GitHub
            </a>
            <a
              href="https://linkedin.com/in/yourprofile"
              target="_blank"
              className="flex items-center gap-2 text-purple-600 dark:text-purple-400 hover:underline font-medium"
            >
              💼 LinkedIn
            </a>
          </div>

          {/* Optional quick contact cards */}
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
            <div className="p-4 bg-purple-50 dark:bg-purple-900 rounded-xl shadow hover:scale-105 transition">
              <h4 className="font-semibold text-gray-800 dark:text-gray-100">Email</h4>
              <p className="text-gray-600 dark:text-gray-300">bilalworkspace46@gmail.com</p>
            </div>
            <div className="p-4 bg-indigo-50 dark:bg-indigo-900 rounded-xl shadow hover:scale-105 transition">
              <h4 className="font-semibold text-gray-800 dark:text-gray-100">LinkedIn</h4>
              <p className="text-gray-600 dark:text-gray-300">linkedin.com/in/yourprofile</p>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}
