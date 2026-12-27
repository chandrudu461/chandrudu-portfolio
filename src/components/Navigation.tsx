import { useState } from "react";
import { Menu, X, Download } from "lucide-react";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Selected Work", href: "#selected-work" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-black/[0.08] bg-[rgba(251,251,253,0.8)] backdrop-blur-xl backdrop-saturate-150">
      <div className="mx-auto flex h-14 w-full max-w-[1100px] items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          className="text-[15px] font-semibold tracking-[-0.01em] text-foreground"
          aria-label="Chandrudu Bugude, back to top"
        >
          Chandrudu Bugude
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-3 py-2 text-[13px] text-foreground/80 transition-colors hover:text-primary"
            >
              {item.label}
            </a>
          ))}
          <a
            href="/Chandrudu_Bugude_Resume.pdf"
            download
            className="ml-3 inline-flex h-9 items-center gap-1.5 rounded-full bg-primary px-4 text-[13px] font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Resume
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setIsOpen((v) => !v)}
          aria-expanded={isOpen}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          className="-mr-2 grid h-11 w-11 place-items-center rounded-full text-foreground md:hidden"
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {isOpen && (
        <nav className="border-t border-black/[0.08] bg-[rgba(251,251,253,0.92)] px-5 py-3 backdrop-blur-xl md:hidden" aria-label="Mobile">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="block rounded-xl px-2 py-3 text-[15px] text-foreground"
            >
              {item.label}
            </a>
          ))}
          <a
            href="/Chandrudu_Bugude_Resume.pdf"
            download
            className="mt-2 flex h-11 items-center justify-center gap-2 rounded-full bg-primary px-4 text-[15px] font-medium text-primary-foreground"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Download Resume
          </a>
        </nav>
      )}
    </header>
  );
}
