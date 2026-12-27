import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Card } from "@/components/ui/card";
import { Briefcase, Calendar, MapPin } from "lucide-react";

const experiences = [
  {
    company: "Edwisely",
    location: "Hyderabad",
    role: "Full Stack Developer",
    period: "Dec 2023 to Present",
    color: "text-primary",
    border: "border-primary/20 hover:border-primary/50",
    bullets: [
      "Performance engineering. Rebuilt 4 to 5 year old legacy report APIs that took 2 to 3 minutes via Lambda polling. Removed the polling architecture and applied database indexing, query optimization and Python processing optimization, cutting response time to 4 to 5 seconds, about 97% faster.",
      "High-concurrency system design. Designed and built from scratch a system handling 2,000 to 3,000 users simultaneously at peak load, using Firebase for fast reads and writes and Redis for caching and state updates.",
      "LLM integration. Built the back-end for a chat-based assessment system powered by OpenAI LLMs, including prompt design for guided interaction and automated evaluation of user responses.",
      "Incremental calculation engine. For complex, interdependent academic calculations, built an engine that recalculates only what changes instead of recomputing everything, keeping API responses under 2 seconds for 1,000+ daily users across about 10 institutions.",
      "Developer tooling. Dockerized the entire back-end development workflow, reducing environment setup from half a day to 10 to 15 minutes on any operating system.",
      "Full-stack delivery and mentoring. Built React front-ends for production features, mentored junior developers, and led modules end to end in a 10 to 15 member Agile team.",
    ],
  },
  {
    company: "Suntek Corp Pvt. Ltd.",
    location: "",
    role: "DSA Teaching Assistant Intern",
    period: "May 2023 to Nov 2023",
    color: "text-secondary",
    border: "border-secondary/20 hover:border-secondary/50",
    bullets: [
      "Mentored 500+ students in Data Structures and Algorithms, explaining concepts, resolving doubts, and improving technical assessment content quality.",
    ],
  },
  {
    company: "Invilogic Software Pvt. Ltd.",
    location: "Hyderabad",
    role: "ML Intern",
    period: "Dec 2022 to Jan 2023",
    color: "text-accent",
    border: "border-accent/20 hover:border-accent/50",
    bullets: [
      "Replicated the YOLOv7 object-detection research implementation so it could be integrated into company workflows, and researched supervised and unsupervised learning, neural networks and computer vision.",
    ],
  },
];

export default function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section id="experience" className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
            <span className="bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
              Professional Experience
            </span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-accent to-primary mx-auto mb-12" />

          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, x: -50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.15 }}
              >
                <Card className={`p-6 bg-card/50 backdrop-blur-sm ${exp.border} transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,217,255,0.2)]`}>
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                    <div className="flex items-center gap-2 mb-2 md:mb-0">
                      <Briefcase className={`h-5 w-5 ${exp.color}`} />
                      <h3 className="text-xl font-bold text-foreground">{exp.role}</h3>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      <span className="text-sm">{exp.period}</span>
                    </div>
                  </div>
                  <h4 className={`text-lg font-semibold ${exp.color} mb-4 flex items-center gap-2`}>
                    {exp.company}
                    {exp.location && (
                      <span className="text-sm font-normal text-muted-foreground flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5" />
                        {exp.location}
                      </span>
                    )}
                  </h4>
                  <ul className="space-y-2.5">
                    {exp.bullets.map((bullet) => (
                      <li key={bullet.slice(0, 40)} className="flex gap-3 text-foreground/85 leading-relaxed">
                        <span className={`mt-2.5 h-1.5 w-1.5 rounded-full shrink-0 bg-current ${exp.color}`} />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
