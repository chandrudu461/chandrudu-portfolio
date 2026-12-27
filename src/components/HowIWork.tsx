import Section from "@/components/Section";

const items = [
  {
    title: "End-to-end ownership",
    text: "I lead modules from design to production and stay responsible for how they behave under real load.",
  },
  {
    title: "Docker-based environments",
    text: "I containerised our back-end workflow, cutting new developer setup from half a day to 10 to 15 minutes.",
  },
  {
    title: "Mentoring",
    text: "I mentor junior developers on the team and earlier taught data structures and algorithms to 500+ students.",
  },
  {
    title: "Agile team delivery",
    text: "I ship in a 10 to 15 member Agile team, building React front-ends alongside the back-end systems behind them.",
  },
];

export default function HowIWork() {
  return (
    <Section id="how-i-work" label="How I work" title="What working with me looks like" align="center">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => (
          <div key={item.title} className="min-w-0 rounded-[18px] bg-[#f5f5f7] p-6">
            <h3 className="font-semibold tracking-[-0.01em] text-foreground">{item.title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{item.text}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
