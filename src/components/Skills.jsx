
import {
  Code2,
  Palette,
  FileCode2,
  Atom,
  Wind,
  GitBranch,
  Globe,
  Computer,
  FileSpreadsheet,
  Braces,
  Layers,
} from "lucide-react";

const skills = [

  { name: "Basic Computer", icon: Computer },
  { name: "Microsoft Office", icon: FileSpreadsheet },
  { name: "C++", icon: Braces },
  { name: "HTML", icon: Code2 },
  { name: "CSS", icon: Palette },
  { name: "JavaScript", icon: FileCode2 },
  { name: "Bootstrap", icon: Layers },
  { name: "React.js", icon: Atom },
  { name: "Tailwind CSS", icon: Wind },
  { name: "Git", icon: GitBranch },
  { name: "GitHub", icon: Globe },
 
];

export default function Skills() {
  return (
    <section id="skills" className="px-5 py-20 scroll-mt-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold">
            My <span className="text-blue-500">Skills</span>
          </h2>
          <p className="mt-3 text-slate-400">
            Technologies, tools, and computer skills I use.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
          {skills.map((skill) => {
            const Icon = skill.icon;

            return (
              <div
                key={skill.name}
                className="gap-3 p-5 rounded-xl border border-slate-800 bg-slate-900/60 flex items-center transition hover:-translate-y-1 hover:border-blue-500"
              >
                <Icon className="text-blue-400 shrink-0" size={26} />
                <span className="font-medium">{skill.name}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
