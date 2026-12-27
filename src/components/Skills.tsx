import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Card } from "@/components/ui/card";
import {
  Code2,
  Server,
  MonitorSmartphone,
  Database,
  CloudCog,
  BrainCircuit,
  BookOpen,
} from "lucide-react";

const skillGroups = [
  {
    title: "Languages",
    icon: Code2,
    color: "text-primary",
    border: "border-primary/20 hover:border-primary",
    skills: ["Python", "JavaScript", "C++", "Java", "C"],
  },
  {
    title: "Back-End",
    icon: Server,
    color: "text-secondary",
    border: "border-secondary/20 hover:border-secondary",
    skills: ["Flask", "FastAPI", "REST APIs", "Redis", "Firebase"],
  },
  {
    title: "Front-End",
    icon: MonitorSmartphone,
    color: "text-accent",
    border: "border-accent/20 hover:border-accent",
    skills: ["React.js", "HTML5", "CSS3", "JavaScript (ES6+)"],
  },
  {
    title: "Database",
    icon: Database,
    color: "text-primary",
    border: "border-primary/20 hover:border-primary",
    skills: ["MySQL", "SQL", "Firebase"],
  },
  {
    title: "Cloud and DevOps",
    icon: CloudCog,
    color: "text-secondary",
    border: "border-secondary/20 hover:border-secondary",
    skills: ["AWS (S3, EC2)", "Docker", "Git", "Linux", "Postman", "Agile/Scrum"],
  },
  {
    title: "AI/ML",
    icon: BrainCircuit,
    color: "text-accent",
    border: "border-accent/20 hover:border-accent",
    skills: ["OpenAI LLMs", "Prompt Engineering", "YOLOv7", "Machine Learning"],
  },
  {
    title: "Currently Learning",
    icon: BookOpen,
    color: "text-primary",
    border: "border-primary/20 hover:border-primary",
    skills: ["Kafka", "Kubernetes"],
  },
];

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.15 });

  return (
    <section id="skills" className="py-20 px-4 bg-card/20">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
            <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Technical Skills
            </span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary via-secondary to-accent mx-auto mb-4" />
          <p className="text-center text-muted-foreground max-w-2xl mx-auto mb-12">
            The stack I use to build and run production systems, grouped by area.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillGroups.map((group, index) => {
              const Icon = group.icon;
              return (
                <motion.div
                  key={group.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  whileHover={{ y: -4 }}
                >
                  <Card
                    className={`p-6 h-full bg-card/50 backdrop-blur-sm ${group.border} transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,217,255,0.25)]`}
                  >
                    <div className="flex items-center gap-3 mb-5">
                      <Icon className={`h-7 w-7 ${group.color}`} />
                      <h3 className="text-xl font-bold text-foreground">{group.title}</h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {group.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-3 py-1.5 text-sm rounded-full bg-muted/40 text-foreground border border-primary/25"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
