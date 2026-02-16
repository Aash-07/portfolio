"use client";

import { TypeAnimation } from "react-type-animation";

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex flex-col justify-center items-center text-center px-6"
    >
      <h1 className="text-5xl md:text-6xl font-bold mb-6">
        Hi, I’m <span className="text-blue-500">Aashlesh Panda</span>
      </h1>

      <TypeAnimation
        sequence={[
          "Full Stack Developer",
          2000,
          "AI & ML Enthusiast",
          2000,
          "Problem Solver",
          2000,
          "Open Source Learner",
          2000,
        ]}
        wrapper="span"
        speed={50}
        repeat={Infinity}
        className="text-lg md:text-xl text-gray-400 mb-8"
      />

      <div className="flex gap-4 mt-8">
        <a
          href="#projects"
          className="bg-blue-500 hover:bg-blue-600 px-6 py-3 rounded-lg font-medium transition"
        >
          View Projects
        </a>

        <a
          href="#contact"
          className="border border-gray-500 hover:border-blue-500 px-6 py-3 rounded-lg font-medium transition"
        >
          Contact Me
        </a>
      </div>
    </section>
  );
}
