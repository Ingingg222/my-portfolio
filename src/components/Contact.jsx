
import { Mail, MapPin, Send } from "lucide-react";

export default function Contact() {
  function handleSubmit(event) {
    event.preventDefault();

    const form = event.currentTarget;
    const data = new FormData(form);

    const subject = encodeURIComponent(
      `Portfolio message from ${data.get("name")}`
    );
    const body = encodeURIComponent(
      `From: ${data.get("name")}\nEmail: ${data.get("email")}\n\n${data.get("message")}`
    );

    window.location.href =
      `mailto:theavlying999@gmail.com?subject=${subject}&body=${body}`;
  }

  return (
    <section id="contact" className="px-5 py-20 scroll-mt-20">
      <div className="grid gap-10 mx-auto max-w-6xl md:grid-cols-2">
        <div className="flex-col justify-center flex">
          <p className="text-sm font-semibold text-blue-400 uppercase tracking-[0.2em]">
            Contact
          </p>
          <h2 className="mt-4 text-3xl font-bold text-white md:text-4xl">
            Let&apos;s build something great together.
          </h2>

          <p className="mt-4 max-w-lg text-base text-slate-400 leading-8">
            Have a project in mind or want to work together? Feel free to contact me and
            let&apos;s talk about your next idea.
          </p>

          <div className="mt-8 text-slate-300 space-y-5">
            <div className="gap-3 p-4 rounded-2xl border border-white/10 bg-slate-900/60 flex items-center">
              <Mail className="text-blue-500" />
              <span>theavlying999@gmail.com</span>
            </div>
            <div className="gap-3 p-4 rounded-2xl border border-white/10 bg-slate-900/60 flex items-center">
              <MapPin className="text-blue-500" />
              <span>Phnom Penh, Cambodia</span>
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="p-6 rounded-[2rem] border border-white/10 bg-slate-900/60 shadow-[0_30px_90px_rgba(15,23,42,0.4)] space-y-4"
        >
          <input
            name="name"
            required
            placeholder="Your name"
            className="px-4 py-3 w-full rounded-xl border border-slate-700 bg-slate-950/80 text-white outline-none transition placeholder:text-slate-500 focus:border-blue-500"
          />

          <input
            name="email"
            type="email"
            required
            placeholder="Your email"
            className="px-4 py-3 w-full rounded-xl border border-slate-700 bg-slate-950/80 text-white outline-none transition placeholder:text-slate-500 focus:border-blue-500"
          />

          <textarea
            name="message"
            required
            rows="5"
            placeholder="Your message"
            className="px-4 py-3 w-full rounded-xl border border-slate-700 bg-slate-950/80 text-white resize-y outline-none transition placeholder:text-slate-500 focus:border-blue-500"
          />

          <button
            type="submit"
            className="gap-2 px-5 py-3 w-full justify-center rounded-full bg-blue-600 font-semibold text-white flex items-center transition hover:bg-blue-500"
          >
            Send Message <Send size={17} />
          </button>
        </form>
      </div>
    </section>
  );
}
