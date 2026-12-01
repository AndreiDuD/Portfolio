"use client";

import { skillsData } from "@/lib/data";
import { useSectionInView } from "@/lib/hooks";
import Section from "./section-heading";
import Tick from "./tick";

export default function Skills() {
  const { ref } = useSectionInView("Skills", 0.5);

  return (
    <Section id="skills" title="Skills" sectionRef={ref}>
      <dl className="divide-y divide-line [&>*:first-child]:pt-0 [&>*:last-child]:pb-0">
        {skillsData.map(({ group, items }) => (
          <div key={group} className="grid gap-3 py-5 sm:grid-cols-[160px_1fr]">
            <dt className="text-sm text-muted">{group}</dt>
            <dd>
              <ul className="flex flex-wrap gap-x-6 gap-y-3">
                {items.map((skill) => (
                  <li key={skill} className="flex items-center gap-2">
                    <Tick />
                    {skill}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
