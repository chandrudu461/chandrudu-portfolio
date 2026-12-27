import { ArrowUpRight } from "lucide-react";
import Section from "@/components/Section";

const stats = [
  {
    platform: "LeetCode",
    username: "chandrudu",
    detail: "500+ problems solved, rating 1479",
    link: "https://leetcode.com/u/chandrudu/",
  },
  {
    platform: "GeeksforGeeks",
    username: "chandrut92n",
    detail: "200+ problems solved, coding score 651",
    link: "https://www.geeksforgeeks.org/profile/chandrut92n",
  },
];

export default function DSAStats() {
  return (
    <Section
      id="dsa-stats"
      label="DSA practice"
      title="Problem solving"
      intro="700+ problems across both platforms, and I previously taught data structures and algorithms to 500+ students."
    >
      <div className="grid gap-6 sm:grid-cols-2">
        {stats.map((s) => (
          <a
            key={s.platform}
            href={s.link}
            target="_blank"
            rel="noopener noreferrer"
            className="group min-w-0 rounded-xl border border-border bg-card p-5 sm:p-6 transition-colors hover:border-primary"
          >
            <span className="flex items-center justify-between">
              <span className="text-lg font-bold tracking-tight text-foreground">{s.platform}</span>
              <ArrowUpRight className="h-5 w-5 text-muted-foreground transition-colors group-hover:text-primary" aria-hidden="true" />
            </span>
            <span className="mt-1 block text-sm text-muted-foreground">@{s.username}</span>
            <span className="mt-4 block font-medium text-foreground">{s.detail}</span>
          </a>
        ))}
      </div>
    </Section>
  );
}
