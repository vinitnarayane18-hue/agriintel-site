import { useState } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";

const LINKS = [
  { href: "#services", label: "Services" },
  { href: "#how", label: "How it works" },
  { href: "#architecture", label: "Under the hood" },
  { href: "#developers", label: "Developers" },
  { href: "#privacy", label: "Privacy" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-soil/90 backdrop-blur-md border-b border-ivory/10">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2.5 text-ivory font-display font-semibold text-xl">
          <span className="w-7 h-7 rounded-lg bg-gradient-to-br from-wheat to-neem-bright inline-block" />
          AgriIntel
        </a>

        <nav className="hidden md:flex items-center gap-7 text-sm text-ivory-soft">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-wheat-bright transition-colors">
              {l.label}
            </a>
          ))}
          <a
            href="https://wa.me/+91 8275003280"
            target="_blank"
            rel="noopener"
            className="px-5 py-2.5 rounded-full bg-wheat text-soil font-semibold text-sm hover:shadow-lg hover:shadow-wheat/30 hover:-translate-y-0.5 transition-all"
          >
            Chat on WhatsApp
          </a>
        </nav>

        <button className="md:hidden text-ivory" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <motion.nav
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          className="md:hidden flex flex-col gap-4 px-6 pb-6 text-ivory-soft border-t border-ivory/10"
        >
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
          <a href="https://wa.me/91XXXXXXXXXX" target="_blank" rel="noopener" className="text-wheat-bright font-semibold">
            Chat on WhatsApp →
          </a>
        </motion.nav>
      )}
    </header>
  );
}
