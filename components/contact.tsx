"use client";

import { contact } from "@/lib/data";
import { useSectionInView } from "@/lib/hooks";
import { LuGithub, LuLinkedin, LuMail } from "react-icons/lu";
import Section from "./section-heading";

const linkClass =
  "inline-flex h-11 items-center gap-2 rounded-lg border border-line bg-card px-4 transition-colors hover:bg-raised";

export default function Contact() {
  const { ref } = useSectionInView("Contact");

  return (
    <Section id="contact" title="Contact" sectionRef={ref}>
      <p className="max-w-[32rem] text-2xl leading-9">
        Hiring a developer, or want to talk about a project? Email me and
        I&apos;ll get back to you.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <a href={`mailto:${contact.email}`} className={linkClass}>
          <LuMail size={16} className="text-fg2" />
          {contact.email}
        </a>
        <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className={linkClass}>
          <LuLinkedin size={16} className="text-fg2" />
          LinkedIn
        </a>
        <a href={contact.github} target="_blank" rel="noopener noreferrer" className={linkClass}>
          <LuGithub size={16} className="text-fg2" />
          GitHub
        </a>
      </div>
    </Section>
  );
}
