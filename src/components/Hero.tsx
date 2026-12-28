import { Download, ChevronRight } from "lucide-react";
import avatar from "@/assets/avatar.jpg";

const proof = [
  { value: "3 years", label: "Production experience" },
  { value: "10,000s", label: "Platform users" },
  { value: "97% faster", label: "Legacy APIs rewritten" },
  { value: "2,000+", label: "Concurrent users handled" },
];

const links = [
  { label: "GitHub", href: "https://github.com/chandrudu461" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/chandrudu-bugude-509773210" },
  { label: "LeetCode", href: "https://leetcode.com/u/chandrudu/" },
];

export default function Hero() {
  return (
    <section className="bg-[#fbfbfd]">
      <div className="mx-auto w-full max-w-[1100px] px-5 pb-16 pt-28 text-center sm:px-8 sm:pb-20 sm:pt-36">
        <img
          src={avatar}
          alt="Portrait of Chandrudu Bugude"
          width={900}
          height={507}
          className="mx-auto aspect-square w-28 rounded-[28px] object-cover shadow-[0_8px_30px_rgba(0,0,0,0.12)] sm:w-32"
        />
        <p className="mt-8 text-sm font-semibold text-primary">Hyderabad, India</p>
        <h1 className="mt-2 text-5xl font-semibold leading-[1.05] tracking-[-0.02em] text-foreground sm:text-7xl">
          Chandrudu Bugude
        </h1>
        <p className="mt-3 text-2xl font-semibold tracking-[-0.01em] text-foreground sm:text-[2rem]">
          Full Stack Software Engineer.
        </p>
        <p className="mt-2 text-lg text-muted-foreground">
          Python, React and LLM applications
        </p>
        <p className="mx-auto mt-6 max-w-[640px] text-[17px] leading-relaxed text-foreground/80">
          Three years building production systems at Edwisely for a platform serving
          tens of thousands of users. I design high-concurrency back-ends, integrate OpenAI
          LLMs into real products, and make slow systems fast. National winner of
          Smart India Hackathon 2022.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-2 gap-y-3">
          <a
            href="/Chandrudu_Bugude_Resume.pdf"
            download
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-primary px-6 text-[15px] font-medium text-primary-foreground transition-colors hover:bg-primary/90"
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
              className="inline-flex h-11 items-center justify-center gap-0.5 px-3 text-[15px] font-medium text-primary hover:underline"
            >
              {link.label}
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </a>
          ))}
        </div>

        <dl className="mt-14 grid grid-cols-2 gap-3 text-center lg:grid-cols-4">
          {proof.map((item) => (
            <div key={item.label} className="flex flex-col rounded-[18px] bg-[#f5f5f7] px-4 py-6">
              <dd className="order-1 text-[1.75rem] font-semibold tracking-[-0.02em] text-foreground sm:text-[2rem]">
                {item.value}
              </dd>
              <dt className="order-2 mt-1 text-[13px] text-muted-foreground">{item.label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
