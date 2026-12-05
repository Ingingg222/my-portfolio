
import ProjectCard from "./ProjectCard";
import projects from "../data/projects";

export default function Projects() {
  return (
    <section
      id="projects"
      className="px-5 py-20 border-y border-slate-800 bg-slate-900/30 scroll-mt-20"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold">
            My <span className="text-blue-500">Projects</span>
          </h2>
          <p className="mt-3 text-slate-400">
            Some projects I have worked on.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
