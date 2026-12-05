
import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  ["Home", "#home"],
  ["About", "#about"],
  ["Skills", "#skills"],
  ["Projects", "#projects"],
  ["Contact", "#contact"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="top-0 z-50 border-b border-white/10 bg-slate-950/80 sticky backdrop-blur-xl">
      <nav className="px-5 py-4 mx-auto max-w-6xl justify-between flex items-center">
        <a href="#home" className="text-2xl font-black text-white tracking-tight">
          Theav <span className="text-blue-400">- Lying</span>
        </a>

        <div className="gap-7 hidden items-center md:flex">
          {links.map(([label, href]) => (
            <a
              key={label}
              href={href}
              className="text-sm font-medium text-slate-300 transition hover:text-blue-400"
            >
              {label}
            </a>
          ))}
        </div>

       

        <button
          onClick={() => setOpen(!open)}
          className="p-2 rounded-lg border border-white/10 text-slate-200 md:hidden"
          aria-label="Toggle navigation"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {open && (
        <div className="flex-col gap-4 px-6 py-5 border-t border-white/10 flex md:hidden">
          {links.map(([label, href]) => (
            <a
              key={label}
              href={href}
              onClick={() => setOpen(false)}
              className="text-slate-300 transition hover:text-blue-400"
            >
              {label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
