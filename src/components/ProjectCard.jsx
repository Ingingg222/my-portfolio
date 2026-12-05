
import { ExternalLink, Globe } from "lucide-react";

export default function ProjectCard({ project }) {
  const hasDemo = Boolean(project.demo && project.demo !== "#");
  const hasGithub = Boolean(project.github && project.github !== "#");

  return (
    <article className="overflow-hidden rounded-xl border border-slate-800 bg-[#0c1220] transition hover:-translate-y-1 hover:border-blue-500">
      <img
        src={project.image}
        alt={project.title}
        className="h-44 w-full object-cover"
        loading="lazy"
      />

      <div className="p-5">
        <h3 className="text-lg font-semibold">{project.title}</h3>

        <p className="mt-3 text-sm text-slate-400 leading-6">{project.description}</p>

        <div className="flex-wrap mt-4 gap-2 flex">
          {project.tech.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 rounded-full bg-blue-500/10 text-xs text-blue-300"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-5 gap-4 text-sm flex">
          {hasDemo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer"
              className="gap-1 text-blue-400 flex items-center hover:text-blue-300"
            >
              Live Demo <ExternalLink size={14} />
            </a>
          )}

          {hasGithub && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="gap-1 text-slate-300 flex items-center hover:text-white"
            >
              <Globe size={15} /> GitHub
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
