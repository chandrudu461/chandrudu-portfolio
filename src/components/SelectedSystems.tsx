import Section from "@/components/Section";

const INK = "#111111";
const MUTED = "#525252";
const LINE = "#d4d4d4";
const ACCENT = "#14532d";
const ACCENT_BG = "#eef4f0";

function Box({
  x, y, w = 160, title, sub, accent = false,
}: {
  x: number; y: number; w?: number; title: string; sub?: string; accent?: boolean;
}) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={56} rx={8}
        fill={accent ? ACCENT_BG : "#ffffff"}
        stroke={accent ? ACCENT : LINE} strokeWidth={accent ? 1.6 : 1.2} />
      <text x={x + w / 2} y={sub ? y + 24 : y + 33} textAnchor="middle"
        fontSize={14} fontWeight={600} fill={INK}>{title}</text>
      {sub && (
        <text x={x + w / 2} y={y + 42} textAnchor="middle" fontSize={11.5} fill={MUTED}>{sub}</text>
      )}
    </g>
  );
}

function Arrow({ x1, y1, x2, y2 }: { x1: number; y1: number; x2: number; y2: number }) {
  return (
    <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={MUTED} strokeWidth={1.4} markerEnd="url(#arrowhead)" />
  );
}

function Defs() {
  return (
    <defs>
      <marker id="arrowhead" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
        <path d="M0,0 L8,3 L0,6 Z" fill={MUTED} />
      </marker>
    </defs>
  );
}

function ConcurrencyDiagram() {
  return (
    <svg viewBox="0 0 680 300" role="img" className="h-auto w-full"
      aria-label="Architecture diagram. Students use a React app that calls a Flask and FastAPI back-end, which uses Redis for cache and state, Firebase for fast reads and writes, and MySQL for records.">
      <Defs />
      <Box x={10} y={24} title="Students" sub="2,000 to 3,000 at peak" />
      <Box x={260} y={24} title="React app" />
      <Box x={510} y={24} title="Flask / FastAPI API" accent />
      <Arrow x1={172} y1={52} x2={256} y2={52} />
      <Arrow x1={422} y1={52} x2={506} y2={52} />
      <Box x={10} y={200} title="Firebase" sub="Fast reads and writes" />
      <Box x={260} y={200} title="Redis" sub="Cache and state updates" />
      <Box x={510} y={200} title="MySQL" sub="System of record" />
      <path d="M590 82 V150 H90 V196" fill="none" stroke={MUTED} strokeWidth={1.4} markerEnd="url(#arrowhead)" />
      <Arrow x1={560} y1={150} x2={400} y2={196} />
      <Arrow x1={590} y1={82} x2={590} y2={196} />
    </svg>
  );
}

function LlmDiagram() {
  return (
    <svg viewBox="0 0 680 300" role="img" className="h-auto w-full"
      aria-label="Architecture diagram. A student chat interface calls an API, which passes through a prompt layer to an OpenAI LLM. Responses are evaluated automatically and stored in MySQL.">
      <Defs />
      <Box x={10} y={24} title="Student chat UI" />
      <Box x={260} y={24} title="API back-end" accent />
      <Box x={510} y={24} title="Prompt layer" sub="Guided interaction" />
      <Arrow x1={172} y1={52} x2={256} y2={52} />
      <Arrow x1={422} y1={52} x2={506} y2={52} />
      <Box x={510} y={200} title="OpenAI LLM" />
      <Box x={260} y={200} title="Evaluation" sub="Automated scoring" />
      <Box x={10} y={200} title="MySQL" sub="Results and history" />
      <Arrow x1={590} y1={82} x2={590} y2={196} />
      <Arrow x1={506} y1={228} x2={424} y2={228} />
      <Arrow x1={256} y1={228} x2={174} y2={228} />
    </svg>
  );
}

const systems = [
  {
    title: "High-concurrency registration system",
    caption:
      "Problem. Thousands of students arrive in the same few minutes when registration opens. Decision. I designed the system from scratch with Firebase for fast reads and writes and Redis for caching and state updates, keeping hot paths off the primary database. Result. It handles 2,000 to 3,000 simultaneous users at peak load.",
    diagram: <ConcurrencyDiagram />,
  },
  {
    title: "LLM chat assessment back-end",
    caption:
      "Problem. Assessing students through open-ended conversation does not scale with manual review. Decision. I built the back-end around OpenAI LLMs, with a prompt layer that guides the interaction and an evaluation step that scores responses automatically. Result. Students chat with the AI and are evaluated from that conversation.",
    diagram: <LlmDiagram />,
  },
];

export default function SelectedSystems() {
  return (
    <Section
      id="selected-work"
      label="Selected systems"
      title="Systems I have designed and built"
      intro="Two production systems from my time at Edwisely, shown the way I would whiteboard them in a design review."
    >
      <div className="grid gap-6 lg:grid-cols-2">
        {systems.map((s) => (
          <article key={s.title} className="rounded-xl border border-border bg-card p-5 sm:p-6">
            <h3 className="text-lg font-bold tracking-tight text-foreground">{s.title}</h3>
            <div className="mt-5 overflow-x-auto">
              <div className="min-w-[520px]">{s.diagram}</div>
            </div>
            <p className="mt-5 leading-relaxed text-foreground/85">{s.caption}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
