"use client";

import { motion } from "framer-motion";

export default function About() {
    return (
        <motion.section
            id="about"
            className="relative min-h-screen py-20 px-6 bg-black"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.2 }}
        >
            <div className="max-w-4xl mx-auto text-center">

                <h2 className="text-4xl md:text-5xl font-bold mb-12 text-blue-400">
                    About Me
                </h2>

                <p className="text-gray-300 text-lg leading-relaxed mb-6">
                    I’m a Computer Science student driven by curiosity and a strong
                    interest in how systems work under the hood. I enjoy building
                    modern web applications that are not only visually clean but
                    structurally sound and scalable.
                </p>

                <p className="text-gray-400 text-lg leading-relaxed mb-6">
                    My work spans full-stack development and applied machine learning.
                    I’m particularly interested in the intersection of user experience,
                    backend architecture, and intelligent systems — where thoughtful
                    design meets efficient engineering.
                </p>

                <p className="text-gray-400 text-lg leading-relaxed">
                    Beyond writing code, I focus on improving problem-solving depth,
                    understanding core concepts, and building projects that reflect
                    real-world thinking rather than just completing assignments.
                    My goal is to grow into an engineer who builds with clarity,
                    purpose, and long-term vision.
                </p>

            </div>
            {/* Bottom Glow Divider */}
            <div className="absolute bottom-0 left-0 w-full">

                {/* Gradient Line */}
                <div className="h-px w-full bg-gradient-to-r from-transparent via-gray-700 to-transparent"></div>

                {/* Soft Glow */}
                <div className="h-20 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.08),transparent_70%)] pointer-events-none"></div>

            </div>

        </motion.section>
    );
}
