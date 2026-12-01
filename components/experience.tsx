"use client";

import { experiencesData } from "@/lib/data";
import { useSectionInView } from "@/lib/hooks";
import Section from "./section-heading";

export default function Experience() {
  const { ref } = useSectionInView("Experience", 0.4);

  return (
    <Section id="experience" title="Experience" sectionRef={ref}>
      <ol className="divide-y divide-line [&>*:first-child]:pt-0 [&>*:last-child]:pb-0">
        {experiencesData.map((item) => (
          <li key={item.title} className="grid gap-2 py-6 sm:grid-cols-[160px_1fr] sm:gap-6">
            <p className="font-mono text-sm tabular-nums text-muted">{item.date}</p>
            <div>
              <h3 className="font-medium">{item.title}</h3>
              <p className="text-sm text-muted">{item.location}</p>
              <p className="mt-3 max-w-[38rem] text-fg2">{item.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
