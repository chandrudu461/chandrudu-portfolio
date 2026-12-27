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
      align="center"
    >
      <div className="mx-auto grid max-w-3xl gap-4 sm:grid-cols-2">
        {stats.map((s) => (
          <a
            key={s.platform}
            href={s.link}
            target="_blank"
            rel="noopener noreferrer"
            className="group min-w-0 rounded-[18px] bg-[#f5f5f7] p-6 text-left transition-shadow hover:shadow-[0_4px_24px_rgba(0,0,0,0.06)]"
          >
            <span className="flex items-center justify-between">
              <span className="text-lg font-semibold tracking-[-0.01em] text-foreground">{s.platform}</span>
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
