import { Github } from "lucide-react";
import Section from "@/components/Section";

const projects = [
  {
    title: "Project Tracking System",
    subtitle: "Smart India Hackathon 2022, National Winner (Best Android Application)",
    context: "2022, second year of graduation, team of 6",
    description:
      "Main Android developer on the winning team. Built the entire Android application for monitoring funded higher-education projects, covering both front-end and back-end, with payments through the Razorpay API.",
    technologies: ["Android Studio", "Google Firebase", "Razorpay API"],
  },
  {
    title: "QuizUp",
    subtitle: "Real-time Android quiz platform",
    context: "Final year, led a team of 3",
    description:
      "Led a team of 3 building a real-time quiz platform on Firebase, with live quiz uploads and participation.",
    technologies: ["Java", "Android Studio", "Firebase", "XML"],
  },
  {
    title: "Expense Tracker",
    subtitle: "Personal finance tracking app",
    context: "Final year, built independently",
    description:
      "Independently built a personal-finance tracking application, exploring cross-platform front-end development and UI and UX design.",
    technologies: ["Android", "UI/UX Design"],
  },
  {
    title: "Object Detection System",
    subtitle: "YOLOv7 research implementation",
    context: "Dec 2022 to Jan 2023, ML internship at Invilogic",
    description:
      "Replicated the YOLOv7 object-detection research implementation so it could be integrated into company workflows.",
    technologies: ["Python", "YOLOv7", "Machine Learning", "Computer Vision"],
  },
];

export default function Projects() {
  return (
    <Section
      id="projects"
      label="Projects"
      title="Earlier work"
      intro="Selected projects from hackathons, internships and my final year. My production work at Edwisely is covered in the experience and selected systems sections above."
    >
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p) => (
          <article key={p.title} className="min-w-0 rounded-xl border border-border bg-card p-5 sm:p-6">
            <h3 className="text-xl font-bold tracking-tight text-foreground">{p.title}</h3>
            <p className="mt-1 text-sm font-medium text-primary">{p.subtitle}</p>
            <p className="mt-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">{p.context}</p>
            <p className="mt-4 leading-relaxed text-foreground/85">{p.description}</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {p.technologies.map((t) => (
                <li key={t} className="rounded-full border border-border px-2.5 py-1 text-xs text-muted-foreground">
                  {t}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <p className="mt-8 text-muted-foreground">
        More code on{" "}
        <a
          href="https://github.com/chandrudu461"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-medium text-primary hover:underline"
        >
          <Github className="h-4 w-4" aria-hidden="true" />
          github.com/chandrudu461
        </a>
      </p>
    </Section>
  );
}
