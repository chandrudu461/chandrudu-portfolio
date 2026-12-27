import Section from "@/components/Section";

const achievements = [
  {
    title: "Smart India Hackathon, National Winner",
    year: "2022",
    description:
      "Best Android Application at the national level. Main Android developer in a team of 6, building the complete app in my second year of graduation.",
  },
  {
    title: "Fusion Hackathon Winner",
    year: "2022",
    description: "Winner of the hackathon conducted by CSI, the Computer Society of India.",
  },
  {
    title: "CodeKaze AIR 419",
    year: "2023",
    description: "All India Rank 419 in the CodeKaze contest on the Coding Ninjas platform.",
  },
];

export default function Achievements() {
  return (
    <Section id="achievements" label="Achievements" title="Recognition">
      <ul className="divide-y divide-border border-y border-border">
        {achievements.map((a) => (
          <li key={a.title} className="grid gap-1 py-5 sm:grid-cols-[80px_1fr] sm:gap-8">
            <span className="text-sm font-semibold text-primary">{a.year}</span>
            <div>
              <h3 className="font-bold tracking-tight text-foreground">{a.title}</h3>
              <p className="mt-1 leading-relaxed text-muted-foreground">{a.description}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
