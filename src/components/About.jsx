
import { GraduationCap, MapPin, Heart } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="border-y border-white/10 bg-slate-900/30 scroll-mt-20">
      <div className="grid gap-10 px-5 py-20 mx-auto max-w-6xl items-center md:grid-cols-2">
        <div className="relative">
          <div className="top-6 h-24 w-24 rounded-full bg-blue-500/20 absolute -left-6 blur-2xl" />
          <img
            src="image.png"
            alt="Theav Lying"
            className="mx-auto h-150 w-full max-w-md rounded-[2rem] border border-white/10 object-cover shadow-[0_24px_80px_rgba(15,23,42,0.5)] relative"
          />
        </div>

        <div>
          <p className="text-sm font-semibold text-blue-400 uppercase tracking-[0.2em]">
            About me
          </p>
          <h2 className="mt-4 text-3xl font-bold text-white md:text-4xl">
            Building clean digital experiences.
          </h2>

          <p className="mt-5 text-base text-slate-400 leading-8">
            I&apos;m a passionate frontend developer who enjoys creating beautiful, user-friendly
            websites. I love learning new technologies, solving problems, and building
            projects that make a difference.
          </p>

          <div className="mt-8 text-slate-300 space-y-4">
            <div className="gap-3 p-4 rounded-2xl border border-white/10 bg-slate-900/60 flex items-center">
              <GraduationCap className="text-blue-500" />
              <span>Education: Computer Science</span>
            </div>
            <div className="gap-3 p-4 rounded-2xl border border-white/10 bg-slate-900/60 flex items-center">
              <MapPin className="text-blue-500" />
              <span>Location: Phnom Penh, Cambodia</span>
            </div>
            <div className="gap-3 p-4 rounded-2xl border border-white/10 bg-slate-900/60 flex items-center">
              <Heart className="text-blue-500" />
              <span>Interests: Coding, Design, Learning</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
