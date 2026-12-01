"use client";

import { useSectionInView } from "@/lib/hooks";
import Section from "./section-heading";

export default function About() {
  const { ref } = useSectionInView("About");

  return (
    <Section id="about" title="About" sectionRef={ref}>
      <div className="max-w-[38rem] space-y-4 text-base leading-7 text-fg2">
        <p>
          After my <span className="text-fg">Computer Science</span> degree I
          took several courses in full-stack web development, and building
          things has been my favourite way to spend free time ever since. The
          part I enjoy most is problem-solving, the moment a stubborn problem
          finally gives. My core stack is{" "}
          <span className="text-fg">React, Next.js, Node.js and MongoDB</span>,
          and I also work with TypeScript and Prisma.
        </p>
        <p>
          Outside of code I work out, play volleyball and read about psychology
          and history.
        </p>
      </div>
    </Section>
  );
}
