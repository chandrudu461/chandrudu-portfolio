import Section from "@/components/Section";

export default function About() {
  return (
    <Section id="about" label="About" title="Production systems, end to end" tone="grey" align="center">
      <div className="mx-auto max-w-3xl space-y-5 text-center text-[17px] leading-relaxed text-foreground/85">
        <p>
          I am a <strong className="font-semibold text-foreground">Full Stack Developer at Edwisely</strong> in
          Hyderabad, building production systems since December 2023 for a platform serving
          tens of thousands of users. My core stack is Python with Flask and FastAPI, React,
          MySQL, Redis, Firebase, Docker and AWS.
        </p>
        <p>
          The work I enjoy most sits at the hard end of product engineering. I designed a
          high-concurrency system that handles{" "}
          <strong className="font-semibold text-foreground">2,000 to 3,000 simultaneous users</strong> at
          peak load, built the back-end for an LLM-powered conversational system using{" "}
          <strong className="font-semibold text-foreground">OpenAI LLMs</strong>, and rewrote legacy APIs
          that took 2 to 3 minutes so they now respond in 4 to 5 seconds.
        </p>
        <p>
          I lead modules end to end, mentor junior developers, and care about systems that
          stay fast and reliable as they scale. Earlier, I was the main Android developer
          on the team that won{" "}
          <strong className="font-semibold text-foreground">Smart India Hackathon 2022</strong> at the
          national level, and I have solved 500+ problems on LeetCode.
        </p>
      </div>
    </Section>
  );
}
