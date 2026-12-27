import Section from "@/components/Section";

const INK = "#1d1d1f";
const MUTED = "#6e6e73";
const LINE = "#d2d2d7";
const ACCENT = "#14532d";
const ACCENT_BG = "#e8f2e9";

function Defs({ id }: { id: string }) {
  return (
    <defs>
      <marker id={id} markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
        <path d="M0,0 L8,3 L0,6 Z" fill={MUTED} />
      </marker>
    </defs>
  );
}

function Arrow({
  x1, y1, x2, y2, marker,
}: {
  x1: number; y1: number; x2: number; y2: number; marker: string;
}) {
  return (
    <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={MUTED} strokeWidth={1.4} markerEnd={`url(#${marker})`} />
  );
}

function Box({
  x, y, w = 180, h = 56, title, sub, accent = false, titleSize = 15, subSize = 12,
}: {
  x: number; y: number; w?: number; h?: number; title: string; sub?: string;
  accent?: boolean; titleSize?: number; subSize?: number;
}) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={12}
        fill={accent ? ACCENT_BG : "#f5f5f7"}
        stroke={accent ? ACCENT : LINE} strokeWidth={accent ? 1.6 : 1.2} />
      <text x={x + w / 2} y={sub ? y + h / 2 - 4 : y + h / 2 + 5} textAnchor="middle"
        fontSize={titleSize} fontWeight={600} fill={INK}>{title}</text>
      {sub && (
        <text x={x + w / 2} y={y + h / 2 + 15} textAnchor="middle" fontSize={subSize} fill={MUTED}>{sub}</text>
      )}
    </g>
  );
}

/* Wide diagrams for md screens and up. viewBox 700 wide, scaled to card width. */

function ConcurrencyWide() {
  const m = "arrow-concurrency-wide";
  return (
    <svg viewBox="0 0 700 280" role="img" className="block h-auto w-full max-w-full"
      aria-label="Architecture diagram. Students use a React app that calls a Flask and FastAPI back-end, which uses Redis for cache and state, Firebase for fast reads and writes, and MySQL for records.">
      <Defs id={m} />
      <Box x={10} y={16} title="Students" sub="2,000 to 3,000 at peak" />
      <Box x={260} y={16} title="React app" />
      <Box x={510} y={16} title="Flask / FastAPI API" accent />
      <Arrow x1={194} y1={44} x2={256} y2={44} marker={m} />
      <Arrow x1={444} y1={44} x2={506} y2={44} marker={m} />
      <Box x={10} y={200} title="Firebase" sub="Fast reads and writes" />
      <Box x={260} y={200} title="Redis" sub="Cache and state updates" />
      <Box x={510} y={200} title="MySQL" sub="System of record" />
      <path d="M600 74 V140 H100 V196" fill="none" stroke={MUTED} strokeWidth={1.4} markerEnd={`url(#${m})`} />
      <Arrow x1={565} y1={140} x2={395} y2={196} marker={m} />
      <Arrow x1={600} y1={74} x2={600} y2={196} marker={m} />
    </svg>
  );
}

function LlmWide() {
  const m = "arrow-llm-wide";
  return (
    <svg viewBox="0 0 700 280" role="img" className="block h-auto w-full max-w-full"
      aria-label="Architecture diagram. A student chat interface calls an API, which passes through a prompt layer to an OpenAI LLM. Responses are evaluated automatically and stored in MySQL.">
      <Defs id={m} />
      <Box x={10} y={16} title="Student chat UI" />
      <Box x={260} y={16} title="API back-end" accent />
      <Box x={510} y={16} title="Prompt layer" sub="Guided interaction" />
      <Arrow x1={194} y1={44} x2={256} y2={44} marker={m} />
      <Arrow x1={444} y1={44} x2={506} y2={44} marker={m} />
      <Box x={510} y={200} title="OpenAI LLM" />
      <Box x={260} y={200} title="Evaluation" sub="Automated scoring" />
      <Box x={10} y={200} title="MySQL" sub="Results and history" />
      <Arrow x1={600} y1={74} x2={600} y2={196} marker={m} />
      <Arrow x1={506} y1={228} x2={444} y2={228} marker={m} />
      <Arrow x1={256} y1={228} x2={194} y2={228} marker={m} />
    </svg>
  );
}

/* Vertical diagrams for small screens. viewBox 340 wide so text stays legible
   at phone widths without any horizontal scrolling. */

function MobileBox({
  y, title, sub, accent = false,
}: {
  y: number; title: string; sub?: string; accent?: boolean;
}) {
  return <Box x={20} y={y} w={300} h={54} title={title} sub={sub} accent={accent} titleSize={15} subSize={12} />;
}

function DataRow({ y, title, sub }: { y: number; title: string; sub: string }) {
  return (
    <g>
      <rect x={36} y={y} width={268} height={46} rx={12} fill="#f5f5f7" stroke={LINE} strokeWidth={1.2} />
      <text x={52} y={y + 20} fontSize={14} fontWeight={600} fill={INK}>{title}</text>
      <text x={52} y={y + 37} fontSize={11.5} fill={MUTED}>{sub}</text>
    </g>
  );
}

function ConcurrencyMobile() {
  const m = "arrow-concurrency-mobile";
  return (
    <svg viewBox="0 0 340 478" role="img" className="block h-auto w-full max-w-full"
      aria-label="Architecture diagram. Students use a React app that calls a Flask and FastAPI back-end, which uses Redis for cache and state, Firebase for fast reads and writes, and MySQL for records.">
      <Defs id={m} />
      <MobileBox y={4} title="Students" sub="2,000 to 3,000 at peak" />
      <Arrow x1={170} y1={60} x2={170} y2={82} marker={m} />
      <MobileBox y={86} title="React app" />
      <Arrow x1={170} y1={142} x2={170} y2={164} marker={m} />
      <MobileBox y={168} title="Flask / FastAPI API" accent />
      <Arrow x1={170} y1={224} x2={170} y2={246} marker={m} />
      <rect x={20} y={250} width={300} height={224} rx={14} fill="#fbfbfd" stroke={LINE} strokeWidth={1.2} />
      <text x={36} y={276} fontSize={12} fontWeight={600} letterSpacing={1.5} fill={MUTED}>DATA LAYER</text>
      <DataRow y={288} title="Redis" sub="Cache and state updates" />
      <DataRow y={344} title="Firebase" sub="Fast reads and writes" />
      <DataRow y={400} title="MySQL" sub="System of record" />
    </svg>
  );
}

function LlmMobile() {
  const m = "arrow-llm-mobile";
  const steps = [
    { title: "Student chat UI" },
    { title: "API back-end", accent: true },
    { title: "Prompt layer", sub: "Guided interaction" },
    { title: "OpenAI LLM" },
    { title: "Evaluation", sub: "Automated scoring" },
    { title: "MySQL", sub: "Results and history" },
  ];
  return (
    <svg viewBox="0 0 340 476" role="img" className="block h-auto w-full max-w-full"
      aria-label="Architecture diagram. A student chat interface calls an API, which passes through a prompt layer to an OpenAI LLM. Responses are evaluated automatically and stored in MySQL.">
      <Defs id={m} />
      {steps.map((s, i) => {
        const y = 4 + i * 82;
        return (
          <g key={s.title}>
            <MobileBox y={y} title={s.title} sub={s.sub} accent={s.accent} />
            {i < steps.length - 1 && (
              <Arrow x1={170} y1={y + 56} x2={170} y2={y + 78} marker={m} />
            )}
          </g>
        );
      })}
    </svg>
  );
}

const systems = [
  {
    title: "High-concurrency registration system",
    caption:
      "Problem. Thousands of students arrive in the same few minutes when registration opens. Decision. I designed the system from scratch with Firebase for fast reads and writes and Redis for caching and state updates, keeping hot paths off the primary database. Result. It handles 2,000 to 3,000 simultaneous users at peak load.",
    wide: <ConcurrencyWide />,
    mobile: <ConcurrencyMobile />,
  },
  {
    title: "LLM chat assessment back-end",
    caption:
      "Problem. Assessing students through open-ended conversation does not scale with manual review. Decision. I built the back-end around OpenAI LLMs, with a prompt layer that guides the interaction and an evaluation step that scores responses automatically. Result. Students chat with the AI and are evaluated from that conversation.",
    wide: <LlmWide />,
    mobile: <LlmMobile />,
  },
];

export default function SelectedSystems() {
  return (
    <Section
      id="selected-work"
      label="Selected systems"
      title="Systems I have designed and built"
      intro="Two production systems from my time at Edwisely, shown the way I would whiteboard them in a design review."
      tone="grey"
    >
      <div className="grid gap-6">
        {systems.map((s) => (
          <article key={s.title} className="min-w-0 rounded-[18px] bg-white p-5 shadow-[0_4px_24px_rgba(0,0,0,0.04)] sm:p-8">
            <h3 className="text-lg font-semibold tracking-[-0.01em] text-foreground sm:text-xl">{s.title}</h3>
            <div className="mt-6 grid items-center gap-6 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-10">
              <div className="min-w-0">
                <div className="hidden md:block">{s.wide}</div>
                <div className="md:hidden">{s.mobile}</div>
              </div>
              <p className="leading-relaxed text-foreground/85">{s.caption}</p>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
