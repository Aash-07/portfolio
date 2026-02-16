"use client";

import { motion } from "framer-motion";
import {
    SiReact,
    SiNextdotjs,
    SiTailwindcss,
    SiJavascript,
    SiNodedotjs,
    SiExpress,
    SiMongodb,
    SiScikitlearn,
    SiPandas,
    SiGit,
    SiLinux,
    SiDocker,
} from "react-icons/si";

const skillsData = [
    {
        category: "Frontend",
        skills: [
            { name: "React", icon: SiReact },
            { name: "Next.js", icon: SiNextdotjs },
            { name: "Tailwind CSS", icon: SiTailwindcss },
            { name: "JavaScript", icon: SiJavascript },
        ],
    },
    {
        category: "Backend",
        skills: [
            { name: "Node.js", icon: SiNodedotjs },
            { name: "Express", icon: SiExpress },
            { name: "MongoDB", icon: SiMongodb },
        ],
    },
    {
        category: "AI / ML",
        skills: [
            { name: "Scikit-learn", icon: SiScikitlearn },
            { name: "Pandas", icon: SiPandas },
        ],
    },
    {
        category: "Tools",
        skills: [
            { name: "Git", icon: SiGit },
            { name: "Linux", icon: SiLinux },
            { name: "Docker", icon: SiDocker },
        ],
    },
];

export default function Skills() {
    return (
        <motion.section
            id="skills"
            className="relative py-24 px-6 bg-gradient-to-b from-black via-gray-950 to-black"
            // className="min-h-screen bg-black py-24 px-6"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
        >
            {/* Subtle Top Divider */}
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gray-800 to-transparent" />

            {/* Ambient Radial Glow */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(59,130,246,0.06),transparent_70%)] pointer-events-none" />

            <div className="relative max-w-6xl mx-auto">

                <h2 className="text-4xl font-bold text-center mb-16 text-blue-400">
                    Skills
                </h2>

                <div className="space-y-16">

                    {skillsData.map((group, index) => (
                        <div key={index}>
                            <h3 className="text-2xl font-semibold mb-8 text-white">
                                {group.category}
                            </h3>

                            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-y-8 gap-x-6">
                                {group.skills.map((skill, i) => {
                                    const Icon = skill.icon;
                                    return (
                                        <div
                                            key={i}
                                            className="group relative flex flex-col items-center justify-center py-5 px-4 rounded-xl transition-all duration-300 ease-out hover:-translate-y-2 hover:scale-[1.03]"
                                        >
                                            {/* Glow Background */}
                                            <div className="absolute inset-0 rounded-xl bg-blue-500/0 group-hover:bg-blue-500/10 transition-all duration-300"></div>

                                            {/* Shadow Layer */}
                                            <div className="absolute inset-0 rounded-xl shadow-none group-hover:shadow-blue-500/40 group-hover:shadow-2xl transition-all duration-300"></div>

                                            {/* Content */}
                                            <div className="relative flex flex-col items-center gap-2">
                                                <Icon className="text-2xl text-gray-400 group-hover:text-blue-400 transition-colors duration-300" />
                                                <span className="text-xs text-gray-400 group-hover:text-white transition-colors duration-300">
                                                    {skill.name}
                                                </span>
                                            </div>
                                        </div>





                                    );
                                })}
                            </div>
                        </div>
                    ))}

                </div>
            </div>
        </motion.section >
    );
}
