
import { ArrowUp } from "lucide-react";

export default function Footer() {
  return (
    <footer className="px-5 py-6 border-t border-white/10">
      <div className="flex-col gap-4 mx-auto max-w-6xl justify-between text-sm text-slate-400 flex items-center sm:flex-row">
        <p>
          © {new Date().getFullYear()} Theav Lying. All rights reserved.
        </p>

        <a
          href="#home"
          aria-label="Back to top"
          className="h-11 w-11 justify-center rounded-full bg-slate-800 text-slate-200 flex items-center transition hover:bg-blue-600 hover:text-white"
        >
          <ArrowUp size={18} />
        </a>
      </div>
    </footer>
  );
}
