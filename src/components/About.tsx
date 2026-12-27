import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Card } from "@/components/ui/card";

const highlights = [
  { value: "3 years", label: "Production experience" },
  { value: "70,000 to 80,000", label: "Platform users" },
  { value: "2,000 to 3,000", label: "Simultaneous users handled" },
  { value: "97% faster", label: "Legacy API rewrite" },
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section id="about" className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              About Me
            </span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mb-12" />

          <Card className="p-8 bg-card/50 backdrop-blur-sm border-primary/20 shadow-[0_0_30px_rgba(0,217,255,0.1)]">
            <div className="space-y-6 text-lg text-foreground/90">
              <motion.p
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                I am a <span className="text-primary font-semibold">Full Stack Developer at Edwisely</span> in
                Hyderabad, building production systems since December 2023 for a platform serving
                70,000 to 80,000 users. My core stack is Python with Flask and FastAPI, React,
                MySQL, Redis, Firebase, Docker and AWS.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.45 }}
              >
                The work I enjoy most sits at the hard end of product engineering. I designed a
                high-concurrency system that handles <span className="text-secondary font-semibold">2,000 to 3,000
                simultaneous users</span> at peak load, built the back-end for a chat-based assessment
                system powered by <span className="text-secondary font-semibold">OpenAI LLMs</span>, and rewrote legacy
                APIs that took 2 to 3 minutes so they now respond in 4 to 5 seconds.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.6 }}
              >
                I lead modules end to end, mentor junior developers, and care about systems that
                stay fast and reliable as they scale. Earlier, I was the main Android developer
                on the team that won <span className="text-accent font-semibold">Smart India Hackathon 2022</span> at
                the national level, and I have solved 500+ problems on LeetCode.
              </motion.p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-10">
              {highlights.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
                  className="p-4 text-center rounded-lg bg-muted/10 border border-primary/20"
                >
                  <p className="text-2xl font-bold text-primary mb-1">{item.value}</p>
                  <p className="text-sm text-muted-foreground">{item.label}</p>
                </motion.div>
              ))}
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
