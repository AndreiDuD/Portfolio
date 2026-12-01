"use client";

import { projectsData } from "@/lib/data";
import { useSectionInView } from "@/lib/hooks";
import Project from "./project";
import Section from "./section-heading";

export default function Projects() {
  const { ref } = useSectionInView("Projects", 0.3);

  return (
    <Section id="projects" title="Projects" sectionRef={ref}>
      <div className="grid gap-6 sm:grid-cols-2">
        {projectsData.map((project) => (
          <Project key={project.title} {...project} />
        ))}
      </div>
    </Section>
  );
}
