import { Github, Linkedin, Code } from "lucide-react";

const links = [
  { label: "GitHub", href: "https://github.com/chandrudu461", icon: Github },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/chandrudu-bugude-509773210", icon: Linkedin },
  { label: "LeetCode", href: "https://leetcode.com/u/chandrudu/", icon: Code },
];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-black/[0.08] bg-[#f5f5f7]">
      <div className="mx-auto flex w-full max-w-[1100px] flex-col gap-4 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p className="text-[13px] text-muted-foreground">
          © {year} Chandrudu Bugude. Full Stack Software Engineer, Hyderabad, India.
        </p>
        <div className="flex gap-2">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={l.label}
              className="grid h-11 w-11 place-items-center rounded-full bg-white text-muted-foreground shadow-[0_2px_10px_rgba(0,0,0,0.05)] transition-colors hover:text-primary"
            >
              <l.icon className="h-5 w-5" aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
