
import { ArrowUpRight, Code2, Globe, Mail } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="overflow-hidden relative scroll-mt-24">
      <div className="bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.18),_transparent_40%),radial-gradient(circle_at_bottom_right,_rgba(14,165,233,0.12),_transparent_35%)] absolute inset-0" />

      <div className="grid gap-12 px-5 py-20 mx-auto max-w-6xl relative items-center md:grid-cols-2 md:py-28">
        <div>
          <span className="px-3 py-1 rounded-full border border-blue-500/30 bg-blue-500/10 text-sm font-medium text-blue-300 inline-flex items-center">
            Hello, I&apos;m
          </span>

          <h1 className="mt-6 text-4xl font-black text-white leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Theav
            <span className="text-blue-500">  Lying</span>
          </h1>

          <h2 className="mt-4 text-2xl font-semibold text-slate-300 md:text-3xl">
            Frontend Developer
          </h2>

          <p className="mt-5 max-w-xl text-base text-slate-400 leading-8 md:text-lg">
            I build modern and responsive web applications using React.js, Tailwind CSS,
            and other web technologies. I love turning creative ideas into real projects.
          </p>

          <div className="flex-wrap mt-8 gap-4 flex">
            <a
              href="#projects"
              className="gap-2 px-6 py-3 rounded-full bg-blue-600 font-semibold text-white shadow-lg shadow-blue-600/30 inline-flex items-center transition hover:-translate-y-0.5 hover:bg-blue-500"
            >
              View My Projects <ArrowUpRight size={18} />
            </a>

            <a
              href="#contact"
              className="px-6 py-3 rounded-full border border-white/10 bg-white/5 font-semibold text-slate-100 inline-flex items-center transition hover:border-blue-400 hover:text-blue-300"
            >
              Contact Me
            </a>
          </div>

          <div className="mt-8 gap-4 flex items-center">
            <a
              href="https://github.com/Ingingg222"
              aria-label="GitHub"
              className="h-11 w-11 justify-center rounded-full border border-white/10 bg-slate-900/60 text-slate-300 flex items-center transition hover:-translate-y-1 hover:border-blue-400 hover:text-blue-400"
            >
              <Globe size={18} />
            </a>
            <a
              href="https://linkedin.com/"
              aria-label="LinkedIn"
              className="h-11 w-11 justify-center rounded-full border border-white/10 bg-slate-900/60 text-slate-300 flex items-center transition hover:-translate-y-1 hover:border-blue-400 hover:text-blue-400"
            >
              <Code2 size={18} />
            </a>
            <a
              href="mailto:theavlying999@gmail.com"
              aria-label="Email"
              className="h-11 w-11 justify-center rounded-full border border-white/10 bg-slate-900/60 text-slate-300 flex items-center transition hover:-translate-y-1 hover:border-blue-400 hover:text-blue-400"
            >
              <Mail size={18} />
            </a>
          </div>
        </div>

        <div className="justify-center relative flex">
          <div className="rounded-full bg-blue-500/20 absolute inset-8 blur-3xl" />
          <div className="w-full max-w-[480px] relative">
           
            <img
              src="image.png"
              alt="Theav Lying"
              className="h-150 w-full rounded-[2rem] border border-white/10 object-cover object-top shadow-[0_30px_90px_rgba(59,130,246,0.25)] relative sm:h-[520px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
