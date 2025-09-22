"use client";
import React from "react";
import { motion } from "framer-motion";

const projects = [
  {
    name: "Vet Clinic Website",
    description: "A full-stack veterinary store website with admin panel, built using Next.js, TailwindCSS & Supabase.",
    image: "/projects/vet-clinic.png",
    tech: ["Next.js", "TailwindCSS", "Supabase"],
    github: "https://github.com/yourusername/vet-clinic",
    demo: "https://vet-clinic.vercel.app",
  },
  {
    name: "E-commerce Store",
    description: "A modern e-commerce platform with cart, payment integration & responsive design.",
    image: "/projects/ecommerce.png",
    tech: ["React.js", "Node.js", "Stripe", "MongoDB"],
    github: "https://github.com/yourusername/ecommerce-store",
    demo: "https://ecommerce-store.vercel.app",
  },
  // Add more projects here
];

export default function Projects() {
  return (
    <motion.section
      id="projects"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="max-w-7xl mx-auto px-4 py-24"
    >
      <h2 className="text-4xl font-bold text-gray-800 mb-12 text-center">
        My Projects
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
        {projects.map((project) => (
          <motion.div
            key={project.name}
            className="relative bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden cursor-pointer"
            whileHover={{ scale: 1.05 }}
          >
            {/* Project Image */}
            <img
              src={project.image}
              alt={project.name}
              className="w-full h-56 object-cover"
            />
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0 bg-black bg-opacity-60 text-white p-6 flex flex-col justify-center opacity-0"
            >
              <h3 className="text-2xl font-bold mb-2">{project.name}</h3>
              <p className="text-sm mb-4">{project.description}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="bg-purple-600 text-white px-3 py-1 rounded-full text-xs"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="flex gap-4">
                <a
                  href={project.github}
                  target="_blank"
                  className="bg-white text-purple-600 px-4 py-2 rounded-lg font-semibold hover:bg-purple-600 hover:text-white transition"
                >
                  GitHub
                </a>
                <a
                  href={project.demo}
                  target="_blank"
                  className="bg-white text-purple-600 px-4 py-2 rounded-lg font-semibold hover:bg-purple-600 hover:text-white transition"
                >
                  Live Demo
                </a>
              </div>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
