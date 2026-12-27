import { Download, Github, Linkedin, Code, MapPin } from "lucide-react";
import avatar from "@/assets/avatar.jpg";

const proof = [
  { value: "3 years", label: "Production experience" },
  { value: "70,000+", label: "Platform users" },
  { value: "97% faster", label: "Legacy APIs rewritten" },
  { value: "2,000+", label: "Concurrent users handled" },
];

const links = [
  { label: "GitHub", href: "https://github.com/chandrudu461", icon: Github },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/chandrudu-bugude-509773210", icon: Linkedin },
  { label: "LeetCode", href: "https://leetcode.com/u/chandrudu/", icon: Code },
];

export default function Hero() {
  return (
    <section className="mx-auto w-full max-w-[1100px] px-5 pb-14 pt-24 sm:px-8 sm:pb-20 sm:pt-36">
      <div className="grid items-start gap-8 md:grid-cols-[minmax(0,1fr)_240px] md:gap-14">
        <div>
          <p className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground">
            <MapPin className="h-4 w-4 text-primary" aria-hidden="true" />
            Hyderabad, India
          </p>
          <h1 className="mt-4 text-[2.6rem] font-extrabold leading-[1.05] tracking-tight sm:text-6xl text-foreground">
            Chandrudu Bugude
          </h1>
          <p className="mt-4 text-xl font-semibold text-primary sm:text-2xl">
            Full Stack Software Engineer
          </p>
          <p className="mt-2 text-base text-muted-foreground">
            Python, React and LLM applications
          </p>
          <p className="mt-6 max-w-2xl text-base leading-relaxed sm:text-lg text-foreground/85">
            Three years building production systems at Edwisely for a platform serving
            70,000 to 80,000 users. I design high-concurrency back-ends, integrate OpenAI
            LLMs into real products, and make slow systems fast. National winner of
            Smart India Hackathon 2022.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:items-center">
            <a
              href="/Chandrudu_Bugude_Resume.pdf"
              download
              className="col-span-2 inline-flex h-11 items-center justify-center gap-2 rounded-md bg-primary px-5 sm:col-span-1 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download Resume
            </a>
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-md border border-input bg-card px-4 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <link.icon className="h-4 w-4" aria-hidden="true" />
                {link.label}
              </a>
            ))}
          </div>
        </div>
        <img
          src={avatar}
          alt="Portrait of Chandrudu Bugude"
          width={900}
          height={507}
          className="aspect-[4/5] w-full max-w-[190px] sm:max-w-[240px] md:max-w-[280px] rounded-xl border border-border object-cover md:mt-2"
        />
      </div>

      <dl className="mt-12 grid grid-cols-2 sm:mt-14 border-y border-border lg:grid-cols-4">
        {proof.map((item, i) => (
          <div
            key={item.label}
            className={`px-4 py-5 sm:px-6 sm:py-6 ${i > 0 ? "border-l border-border" : ""} ${i === 2 ? "max-lg:border-l-0 max-lg:border-t" : ""} ${i === 3 ? "max-lg:border-t" : ""}`}
          >
            <dt className="order-2 mt-1 block text-sm text-muted-foreground">{item.label}</dt>
            <dd className="text-2xl font-bold tracking-tight sm:text-3xl text-foreground">{item.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
