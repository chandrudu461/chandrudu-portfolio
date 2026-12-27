import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Card } from "@/components/ui/card";
import { Trophy, Award, Star } from "lucide-react";

const achievements = [
  {
    icon: Trophy,
    title: "Smart India Hackathon, National Winner",
    year: "2022",
    description:
      "Best Android Application at the national level. Main Android developer in a team of 6, building the complete app in my second year of graduation.",
    color: "text-primary",
    border: "border-primary/20 hover:border-primary",
  },
  {
    icon: Award,
    title: "Fusion Hackathon Winner",
    year: "2022",
    description: "Winner of the hackathon conducted by CSI, the Computer Society of India.",
    color: "text-secondary",
    border: "border-secondary/20 hover:border-secondary",
  },
  {
    icon: Star,
    title: "CodeKaze AIR 419",
    year: "2023",
    description: "All India Rank 419 in the CodeKaze contest on the Coding Ninjas platform.",
    color: "text-accent",
    border: "border-accent/20 hover:border-accent",
  },
];

export default function Achievements() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.15 });

  return (
    <section id="achievements" className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
            <span className="bg-gradient-to-r from-accent via-secondary to-primary bg-clip-text text-transparent">
              Achievements
            </span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-accent via-secondary to-primary mx-auto mb-12" />

          <div className="grid md:grid-cols-3 gap-6">
            {achievements.map((achievement, index) => {
              const Icon = achievement.icon;
              return (
                <motion.div
                  key={achievement.title}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -4 }}
                >
                  <Card
                    className={`p-6 h-full bg-card/50 backdrop-blur-sm ${achievement.border} transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,217,255,0.3)]`}
                  >
                    <Icon className={`h-10 w-10 ${achievement.color} mb-4`} />
                    <h3 className="text-xl font-bold text-foreground mb-1">{achievement.title}</h3>
                    <p className={`text-sm ${achievement.color} font-semibold mb-3`}>
                      {achievement.year}
                    </p>
                    <p className="text-foreground/80 text-sm leading-relaxed">
                      {achievement.description}
                    </p>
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
