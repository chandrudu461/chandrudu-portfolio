import type { ReactNode } from "react";
import Section from "@/components/Section";

type Role = {
  role: string;
  company: string;
  period: string;
  bullets: ReactNode[];
};

const roles: Role[] = [
  {
    role: "Full Stack Developer",
    company: "Edwisely, Hyderabad",
    period: "Dec 2023 to Present",
    bullets: [
      <>
        <strong>Performance engineering.</strong> Rebuilt legacy APIs that took <strong>2 to 3 minutes</strong>, applying database indexing, query optimization and Python processing optimization, cutting response time to{" "}
        <strong>4 to 5 seconds, about 97% faster</strong>.
      </>,
      <>
        <strong>High-concurrency system design.</strong> Designed and built from scratch a
        system handling <strong>2,000 to 3,000 users simultaneously</strong> at peak load,
        using Firebase for fast reads and writes and Redis for caching and state updates.
      </>,
      <>
        <strong>LLM integration.</strong> Built the back-end for an LLM-powered conversational
        system using <strong>OpenAI LLMs</strong>, including prompt design for guided
        interaction and automated evaluation of user responses.
      </>,
      <>
        <strong>Incremental calculation engine.</strong> Built an incremental computation engine for complex interdependent calculations that recalculates only what changes instead of recomputing everything, keeping API responses{" "}
        <strong>under 2 seconds</strong>.
      </>,
      <>
        <strong>Observability platform integration.</strong> Integrated{" "}
        <strong>Datadog</strong> across internal services, including Real User Monitoring
        (RUM), Application Performance Monitoring (APM), RUM to APM correlation, Database
        Monitoring (DBM) and Product Analytics, enabling faster production issue resolution
        and proactive detection of issues before they impact users.
      </>,
      <>
        <strong>Developer tooling.</strong> Dockerized the entire back-end development
        workflow, reducing environment setup from <strong>half a day</strong> to{" "}
        <strong>10 to 15 minutes</strong> on any operating system.
      </>,
      <>
        <strong>Full-stack delivery and mentoring.</strong> Built React front-ends for
        production features, mentored junior developers, and led modules end to end in a{" "}
        <strong>10 to 15 member</strong> Agile team.
      </>,
    ],
  },
  {
    role: "DSA Teaching Assistant Intern",
    company: "Suntek Corp Pvt. Ltd.",
    period: "May 2023 to Nov 2023",
    bullets: [
      <>
        Mentored <strong>500+ students</strong> in Data Structures and Algorithms,
        explaining concepts, resolving doubts, and improving technical assessment
        content quality.
      </>,
    ],
  },
  {
    role: "ML Intern",
    company: "Invilogic Software Pvt. Ltd., Hyderabad",
    period: "Dec 2022 to Jan 2023",
    bullets: [
      <>
        Replicated the <strong>YOLOv7</strong> object-detection research implementation so
        it could be integrated into company workflows, and researched supervised and
        unsupervised learning, neural networks and computer vision.
      </>,
    ],
  },
];

export default function Experience() {
  return (
    <Section id="experience" label="Experience" title="Where I have worked">
      <div className="space-y-6">
        {roles.map((r) => (
          <article
            key={r.company}
            className="grid gap-3 rounded-[18px] bg-[#f5f5f7] p-6 sm:p-8 md:grid-cols-[220px_1fr] md:gap-10"
          >
            <div>
              <p className="text-sm font-medium text-muted-foreground">{r.period}</p>
              <p className="mt-1 text-sm font-semibold text-primary">{r.company}</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold tracking-[-0.01em] text-foreground">{r.role}</h3>
              <ul className="mt-4 space-y-3">
                {r.bullets.map((b, i) => (
                  <li key={i} className="flex min-w-0 gap-3 leading-relaxed [overflow-wrap:anywhere] text-foreground/85 [&_strong]:font-semibold [&_strong]:text-foreground">
                    <span className="mt-[0.65rem] h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
