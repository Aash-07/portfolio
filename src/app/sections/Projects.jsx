"use client";
import { projects } from "../data/projects.js";
import ProjectCard from "../components/ProjectCard";
import FeaturedCarousel from "../components/FeaturedCarousel";

import { motion } from "framer-motion";

export default function Projects() {
  return <FeaturedCarousel />;
}


// export default function Projects() {
//     return (
//         <motion.section
//             id="projects"
//             className="min-h-screen bg-gray-900 py-20 px-6"
//             initial={{ opacity: 0, y: 40 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.6, ease: "easeOut" }}
//             viewport={{ once: true, amount: 0.2 }}
//         >


//             <div className="max-w-6xl mx-auto">

//                 <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
//                     My Projects
//                 </h2>

//                 <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

//                     {projects.map((project) => (
//                         <ProjectCard
//                             key={project.slug}
//                             slug={project.slug}
//                             title={project.title}
//                             description={project.shortDescription}
//                             badges={project.tech}
//                             github={project.github}
//                             demo={project.demo}
//                         />
//                     ))}

//                 </div>

//             </div>
//         </motion.section>
//     );
// }
