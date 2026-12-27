import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Code2, TrendingUp, Target, Zap } from "lucide-react";

function AnimatedCounter({ value, isInView, delay, suffix = "" }: { value: number, isInView: boolean, delay: number, suffix?: string }) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) => Math.round(v) + suffix);
  
  useEffect(() => {
    if (isInView) {
      const controls = animate(count, value, {
        duration: 2,
        delay: delay,
        ease: "easeOut",
      });
      return controls.stop;
    }
  }, [isInView, value, delay, count]);

  return <motion.span>{rounded}</motion.span>;
}

const stats = [
  {
    platform: "LeetCode",
    username: "chandrudu",
    rating: "1479",
    problems: "500+",
    icon: Code2,
    color: "primary",
    link: "https://leetcode.com/u/chandrudu/",
  },
  {
    platform: "GeeksforGeeks",
    username: "chandrut92n",
    codingScore: "651",
    problems: "200+",
    icon: Target,
    color: "secondary",
    link: "https://www.geeksforgeeks.org/profile/chandrut92n",
  },
];

export default function DSAStats() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section id="dsa-stats" className="py-14 px-4 bg-card/20">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
            <span className="bg-gradient-to-r from-secondary via-accent to-primary bg-clip-text text-transparent">
              DSA Practice
            </span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-secondary via-accent to-primary mx-auto mb-12" />

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.a
                  key={index}
                  href={stat.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="block"
                >
                  <Card className={`p-6 bg-card/50 backdrop-blur-sm border-${stat.color}/30 hover:border-${stat.color} transition-all duration-300 hover:shadow-[0_0_40px_rgba(0,217,255,0.4)] relative overflow-hidden group`}>
                    {/* Background gradient */}
                    <div className={`absolute inset-0 bg-gradient-to-br from-${stat.color}/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

                    <div className="relative z-10">
                      <div className="flex items-center justify-between mb-6">
                        <Icon className={`h-12 w-12 text-${stat.color}`} />
                        <TrendingUp className={`h-6 w-6 text-${stat.color} opacity-50`} />
                      </div>

                      <h3 className="text-2xl font-bold text-foreground mb-2">
                        {stat.platform}
                      </h3>
                      <p className="text-muted-foreground mb-6">@{stat.username}</p>

                      <div className="space-y-4">
                        {stat.rating && (
                          <div className="flex items-center justify-between p-3 bg-muted/10 rounded-lg">
                            <span className="text-foreground/80">Rating</span>
                            <span className={`text-2xl font-bold text-${stat.color}`}>
                              <AnimatedCounter value={parseInt(stat.rating)} isInView={isInView} delay={0.5 + index * 0.2} />
                            </span>
                          </div>
                        )}
                        
                        {stat.codingScore && (
                          <div className="flex items-center justify-between p-3 bg-muted/10 rounded-lg">
                            <span className="text-foreground/80">Coding Score</span>
                            <span className={`text-2xl font-bold text-${stat.color}`}>
                              <AnimatedCounter value={parseInt(stat.codingScore)} isInView={isInView} delay={0.6 + index * 0.2} />
                            </span>
                          </div>
                        )}

                        <div className="flex items-center justify-between p-3 bg-muted/10 rounded-lg">
                          <span className="text-foreground/80">Problems Solved</span>
                          <span className={`text-2xl font-bold text-${stat.color} flex items-center`}>
                            <Zap className={`h-5 w-5 mr-1 text-${stat.color}`} />
                            {stat.problems}
                          </span>
                        </div>
                      </div>
                    </div>
                  </Card>
                </motion.a>
              );
            })}
          </div>

        </motion.div>
      </div>
    </section>
  );
}
