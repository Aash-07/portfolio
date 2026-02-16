"use client";

import { useEffect, useState } from "react";
import { Github, Linkedin } from "lucide-react";

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const sections = document.querySelectorAll("section");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        threshold: 0.5,
      }
    );

    sections.forEach((section) => {
      observer.observe(section);
    });

    return () => {
      sections.forEach((section) => {
        observer.unobserve(section);
      });
    };
  }, []);

  const navItems = [
    { name: "Home", id: "home" },
    { name: "Projects", id: "projects" },
    { name: "Skills", id: "skills" },
    { name: "Contact", id: "contact" },
  ];

  return (
    <nav className="fixed top-0 w-full bg-black text-white shadow-md z-50">
      <div className="max-w-6xl mx-auto flex items-center px-6 py-4 flex-wrap">

        {/* 1️⃣ Logo - Left */}
        <h1 className="text-xl font-bold tracking-wide text-blue-500">
          Aashlesh.dev
        </h1>

        {/* 2️⃣ Nav Links - Slightly left of center */}
        <ul className="flex space-x-8 text-sm font-medium ml-16">
          {navItems.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={`relative transition px-1 ${activeSection === item.id
                  ? "text-blue-500"
                  : "hover:text-gray-400"
                  }`}
              >
                {item.name}
                {activeSection === item.id && (
                  <span className="absolute left-0 -bottom-1 w-full h-[2px] bg-blue-500 rounded"></span>
                )}
              </a>
            </li>
          ))}
        </ul>

        {/* 3️⃣ Social Links - Push to right area */}
        <div className="flex items-center space-x-5 ml-auto mr-6">
          <a
            href="https://linkedin.com/in/yourusername"
            target="_blank"
            className="text-gray-400 hover:text-blue-400 transition"
          >
            <Linkedin size={20} />
          </a>

          <a
            href="https://github.com/yourusername"
            target="_blank"
            className="text-gray-400 hover:text-blue-400 transition"
          >
            <Github size={20} />
          </a>
        </div>


        {/* 4️⃣ Resume Button - Extreme Right */}
        <a
          href="/resume.pdf"
          target="_blank"
          className="px-4 py-2 bg-blue-500 hover:bg-blue-600 rounded-lg text-sm font-medium transition"
        >
          Resume
        </a>

      </div>

    </nav>
  );
}
