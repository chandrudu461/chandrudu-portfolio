import type { ReactNode } from "react";

export default function Section({
  id,
  label,
  title,
  intro,
  tone = "white",
  align = "left",
  children,
}: {
  id: string;
  label: string;
  title: string;
  intro?: string;
  tone?: "white" | "grey";
  align?: "left" | "center";
  children: ReactNode;
}) {
  const centered = align === "center";
  return (
    <section id={id} className={tone === "grey" ? "bg-[#f5f5f7]" : "bg-[#fbfbfd]"}>
      <div className="mx-auto w-full max-w-[1100px] px-5 py-16 sm:px-8 sm:py-24">
        <div className={centered ? "text-center" : ""}>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">{label}</p>
          <h2 className="mt-3 text-[2rem] font-semibold leading-[1.1] tracking-[-0.02em] text-foreground sm:text-[2.5rem]">
            {title}
          </h2>
          {intro && (
            <p
              className={`mt-4 max-w-2xl text-[17px] leading-relaxed text-muted-foreground ${
                centered ? "mx-auto" : ""
              }`}
            >
              {intro}
            </p>
          )}
        </div>
        <div className="mt-10 sm:mt-12">{children}</div>
      </div>
    </section>
  );
}
