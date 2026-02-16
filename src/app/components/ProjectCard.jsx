import Link from "next/link";

export default function ProjectCard({
  slug,
  title,
  description,
  badges,
  github,
  demo,
}) {
  return (
    <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500/40 hover:shadow-blue-500/20 hover:shadow-lg">

      {/* Title */}
      <h3 className="text-lg md:text-xl font-semibold mb-3 text-blue-400">
        {title}
      </h3>

      {/* Description */}
      <p className="text-gray-400 text-sm leading-relaxed mb-4">
        {description}
      </p>

      {/* Tech Badges */}
      <div className="flex flex-wrap gap-2 mb-4">
        {badges.map((badge, index) => (
          <span
            key={index}
            className="text-xs bg-blue-500/10 text-blue-400 px-2 py-1 rounded-md border border-blue-500/20"
          >
            {badge}
          </span>
        ))}
      </div>

      {/* Actions */}
      <div className="mt-3">

        {/* GitHub + Live Demo */}
        <div className="flex items-center gap-6 text-sm text-gray-400 mb-2">
          <a
            href={github}
            target="_blank"
            className="hover:text-blue-400 transition"
          >
            GitHub
          </a>

          <a
            href={demo}
            target="_blank"
            className="hover:text-blue-400 transition"
          >
            Live Demo
          </a>
        </div>

        {/* View Details */}
        <Link
          href={`/projects/${slug}`}
          className="inline-flex items-center gap-1 text-sm text-blue-400 hover:text-blue-300 transition group"
        >
          View Details
          <span className="transition-transform group-hover:translate-x-1">
            →
          </span>
        </Link>

      </div>
    </div>
  );
}
