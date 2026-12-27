import Section from "@/components/Section";

const groups = [
  { title: "Languages", skills: ["Python", "JavaScript", "C++", "Java", "C"] },
  { title: "Back-End", skills: ["Flask", "FastAPI", "REST APIs", "Redis", "Firebase"] },
  { title: "Front-End", skills: ["React.js", "HTML5", "CSS3", "JavaScript (ES6+)"] },
  { title: "Database", skills: ["MySQL", "SQL", "Firebase"] },
  { title: "Cloud and DevOps", skills: ["AWS (S3, EC2)", "Docker", "Git", "Linux", "Postman", "Agile/Scrum"] },
  { title: "AI/ML", skills: ["OpenAI LLMs", "Prompt Engineering", "YOLOv7", "Machine Learning"] },
  { title: "Currently Learning", skills: ["Kafka", "Kubernetes"] },
];

export default function Skills() {
  return (
    <Section
      id="skills"
      label="Technical skills"
      title="The stack I build with"
      intro="Grouped by area. Everything here is used in production, except the last row, which I am learning now."
      tone="grey"
      align="center"
    >
      <div className="divide-y divide-black/[0.08] rounded-[18px] bg-white px-6 py-2 shadow-[0_4px_24px_rgba(0,0,0,0.04)] sm:px-8">
        {groups.map((g) => (
          <div key={g.title} className="grid gap-3 py-5 sm:grid-cols-[200px_1fr] sm:gap-8">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">{g.title}</h3>
            <ul className="flex flex-wrap gap-2">
              {g.skills.map((s) => (
                <li key={s} className="rounded-full bg-[#f5f5f7] px-3.5 py-1.5 text-sm text-foreground">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
