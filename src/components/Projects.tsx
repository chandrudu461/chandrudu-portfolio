import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Card } from "@/components/ui/card";
import { Award, Github } from "lucide-react";

const projects = [
  {
    title: "Project Tracking System",
    subtitle: "Smart India Hackathon 2022, National Winner (Best Android Application)",
    context: "2022, second year of graduation, team of 6",
    description:
      "Main Android developer on the winning team. Built the entire Android application for monitoring funded higher-education projects, covering both front-end and back-end, with payments through the Razorpay API.",
    technologies: ["Android Studio", "Google Firebase", "Razorpay API"],
    award: true,
    color: "text-primary",
    border: "border-primary/20 hover:border-primary",
  },
  {
    title: "QuizUp",
    subtitle: "Real-time Android quiz platform",
    context: "Final year, led a team of 3",
    description:
      "Led a team of 3 building a real-time quiz platform on Firebase, with live quiz uploads and participation.",
    technologies: ["Java", "Android Studio", "Firebase", "XML"],
    award: false,
    color: "text-secondary",
    border: "border-secondary/20 hover:border-secondary",
  },
  {
    title: "Expense Tracker",
    subtitle: "Personal finance tracking app",
    context: "Final year, built independently",
    description:
      "Independently built a personal-finance tracking application, exploring cross-platform front-end development and UI and UX design.",
    technologies: ["Android", "UI/UX Design"],
    award: false,
    color: "text-accent",
    border: "border-accent/20 hover:border-accent",
  },
  {
    title: "Object Detection System",
    subtitle: "YOLOv7 research implementation",
    context: "Dec 2022 to Jan 2023, ML internship at Invilogic",
    description:
      "Replicated the YOLOv7 object-detection research implementation so it could be integrated into company workflows.",
    technologies: ["Python", "YOLOv7", "Machine Learning", "Computer Vision"],
    award: false,
    color: "text-primary",
    border: "border-primary/20 hover:border-primary",
  },
];

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section id="projects" className="py-20 px-4 bg-card/20">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
            <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Projects
            </span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary via-secondary to-accent mx-auto mb-4" />
          <p className="text-center text-muted-foreground max-w-2xl mx-auto mb-12">
            Selected projects from hackathons, internships and my final year. My production
            work at Edwisely is covered in the experience section above.
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -4 }}
              >
                <Card
                  className={`p-6 h-full bg-card/50 backdrop-blur-sm ${project.border} transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,217,255,0.3)] relative`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <h3 className={`text-2xl font-bold ${project.color}`}>{project.title}</h3>
                    {project.award && (
                      <Award className="h-6 w-6 shrink-0 text-accent drop-shadow-[0_0_8px_rgba(0,217,255,0.8)]" />
                    )}
                  </div>
                  <p className="text-sm font-medium text-foreground/90 mt-1">{project.subtitle}</p>
                  <p className="text-xs uppercase tracking-wide text-muted-foreground mt-1 mb-4">
                    {project.context}
                  </p>
                  <p className="text-foreground/80 leading-relaxed mb-5">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 text-xs rounded-full bg-muted/50 text-foreground border border-primary/30"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          <p className="text-center text-muted-foreground mt-10">
            More code on{" "}
            <a
              href="https://github.com/chandrudu461"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline inline-flex items-center gap-1.5 font-medium"
            >
              <Github className="h-4 w-4" />
              github.com/chandrudu461
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
