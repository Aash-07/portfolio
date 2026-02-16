import { projects } from "../../data/projects";
import Link from "next/link";

export default async function ProjectDetail({ params }) {
    const { slug } = await params;

    const project = projects.find((p) => p.slug === slug);

    if (!project) {
        return (
            <div className="min-h-screen flex items-center justify-center text-white">
                <h1 className="text-3xl">Project not found</h1>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-black text-white px-6 py-24">
            <div className="max-w-4xl mx-auto">

                {/* Title Section */}
                <div className="mb-16">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4 text-blue-400">
                        {project.title}
                    </h1>

                    <p className="text-lg text-gray-400 leading-relaxed">
                        {project.shortDescription}
                    </p>
                </div>

                {/* Tech Stack */}
                <div className="mb-14">
                    <SectionTitle>Tech Stack</SectionTitle>

                    <div className="flex flex-wrap gap-3 mt-4">
                        {project.tech.map((tech, index) => (
                            <span
                                key={index}
                                className="px-3 py-1 text-sm bg-gray-800 border border-gray-700 rounded-md text-gray-300"
                            >
                                {tech}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Content Sections */}
                <ContentBlock title="Problem">
                    {project.problem}
                </ContentBlock>

                <ContentBlock title="Approach">
                    {project.approach}
                </ContentBlock>

                <ContentBlock title="Challenges">
                    {project.challenges}
                </ContentBlock>

                <ContentBlock title="Future Improvements">
                    {project.improvements}
                </ContentBlock>

                {/* Bottom Navigation Row */}
                <div className="mt-16 flex items-center justify-between text-sm">

                    {/* Left Side - External Links */}
                    <div className="flex gap-8">
                        <a
                            href={project.github}
                            target="_blank"
                            className="text-blue-400 hover:text-blue-300 transition"
                        >
                            GitHub →
                        </a>

                        <a
                            href={project.demo}
                            target="_blank"
                            className="text-blue-400 hover:text-blue-300 transition"
                        >
                            Live Demo →
                        </a>
                    </div>

                    {/* Right Side - Back */}
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 text-gray-500 hover:text-blue-400 transition group"
                    >
                        <span className="transition-transform group-hover:-translate-x-1">
                            ←
                        </span>
                        Back to Home
                    </Link>

                </div>



            </div>
        </div>
    );
}

/* ========================= */
/* Reusable Section Title */
/* ========================= */

function SectionTitle({ children }) {
    return (
        <h2 className="text-2xl font-semibold relative pl-4 before:absolute before:left-0 before:top-1 before:h-6 before:w-1 before:bg-blue-500">
            {children}
        </h2>
    );
}

/* ========================= */
/* Reusable Content Block */
/* ========================= */

function ContentBlock({ title, children }) {
    return (
        <div className="mb-14">
            <SectionTitle>{title}</SectionTitle>
            <p className="mt-4 text-gray-400 leading-relaxed text-base">
                {children}
            </p>
        </div>
    );
}
