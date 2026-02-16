"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import ProjectCard from "./ProjectCard";
import { projects } from "../data/projects";

export default function FeaturedCarousel() {
    const [activeIndex, setActiveIndex] = useState(0);

    const nextProject = () => {
        setActiveIndex((prev) =>
            prev === projects.length - 1 ? 0 : prev + 1
        );
    };

    const prevProject = () => {
        setActiveIndex((prev) =>
            prev === 0 ? projects.length - 1 : prev - 1
        );
    };

    return (
        <section className="relative w-full py-24 overflow-hidden bg-black">
            <div className="max-w-6xl mx-auto relative">

                {/* Title */}
                <h2 className="text-4xl font-bold text-center mb-16 text-blue-400">
                    Featured Projects
                </h2>

                {/* Carousel Stage */}
                <div className="relative flex items-center justify-center h-[520px]">

                    {projects.map((project, index) => {
                        const isActive = index === activeIndex;
                        const isLeft =
                            index ===
                            (activeIndex - 1 + projects.length) % projects.length;
                        const isRight =
                            index ===
                            (activeIndex + 1) % projects.length;

                        return (
                            <motion.div
                                key={project.slug}
                                initial={false}
                                animate={{
                                    scale: isActive ? 1 : 0.8,
                                    opacity: isActive ? 1 : 0.45,
                                    x: isActive
                                        ? 0
                                        : isLeft
                                            ? -450
                                            : isRight
                                                ? 450
                                                : 0,
                                    zIndex: isActive ? 3 : 1,
                                }}
                                transition={{ type: "spring", stiffness: 200, damping: 25 }}
                                className="absolute w-[400px] cursor-pointer group"
                                onClick={() => setActiveIndex(index)}
                            >
                                {/* Ambient Glow Behind Active Card */}
                                {isActive && (
                                    <div className="absolute -inset-6 rounded-3xl bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.15),transparent_70%)] blur-2xl pointer-events-none transition-all duration-500"></div>
                                )}

                                <div className={`relative transition-all duration-300 ${isActive ? "shadow-blue-500/30 shadow-2xl" : ""}`}>
                                    <ProjectCard
                                        slug={project.slug}
                                        title={project.title}
                                        description={project.shortDescription}
                                        badges={project.tech}
                                        github={project.github}
                                        demo={project.demo}
                                    />
                                </div>
                            </motion.div>

                            // <motion.div
                            //     key={project.slug}
                            //     initial={false}
                            //     animate={{
                            //         scale: isActive ? 1 : 0.8,
                            //         opacity: isActive ? 1 : 0.45,
                            //         x: isActive
                            //             ? 0
                            //             : isLeft
                            //                 ? -450
                            //                 : isRight
                            //                     ? 450
                            //                     : 0,
                            //         zIndex: isActive ? 3 : 1,
                            //     }}

                            //     // animate={{
                            //     //   scale: isActive ? 1 : 0.85,
                            //     //   opacity: isActive ? 1 : 0.5,
                            //     //   x: isActive
                            //     //     ? 0
                            //     //     : isLeft
                            //     //     ? -320
                            //     //     : isRight
                            //     //     ? 320
                            //     //     : 0,
                            //     //   zIndex: isActive ? 2 : 1,
                            //     // }}
                            //     transition={{ type: "spring", stiffness: 200, damping: 25 }}
                            //     className="absolute w-[400px] cursor-pointer"
                            //     onClick={() => setActiveIndex(index)}
                            // >
                            //     <ProjectCard
                            //         slug={project.slug}
                            //         title={project.title}
                            //         description={project.shortDescription}
                            //         badges={project.tech}
                            //         github={project.github}
                            //         demo={project.demo}
                            //     />
                            // </motion.div>
                        );
                    })}
                </div>

                {/* Controls */}
                <div className="flex justify-center gap-8 mt-10 text-sm text-gray-400">
                    <button
                        onClick={prevProject}
                        className="hover:text-blue-400 transition"
                    >
                        ← Previous
                    </button>

                    <button
                        onClick={nextProject}
                        className="hover:text-blue-400 transition"
                    >
                        Next →
                    </button>
                </div>
            </div>
        </section>
    );
}
