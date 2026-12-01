"use client";

import profile from "@/app/profile.webp";
import { useActiveSectionContext } from "@/context/active-section-context";
import { contact } from "@/lib/data";
import { useSectionInView } from "@/lib/hooks";
import Image from "next/image";
import Link from "next/link";
import { LuArrowRight, LuDownload, LuGithub, LuLinkedin } from "react-icons/lu";
import Tick from "./tick";

const facts = [
  "Based in Bucharest, Romania",
  "IS auditor since 2022",
  "Computer Science graduate, Middlesex University",
  "Open to full-time developer roles",
];

export default function Intro() {
  const { ref } = useSectionInView("Home", 0.4);
  const { setActiveSection, setTimeOfLastClick } = useActiveSectionContext();

  return (
    <section
      ref={ref}
      id="home"
      className="grid scroll-mt-16 items-center gap-12 py-12 md:min-h-[min(calc(100svh-4rem),760px)] md:py-16 md:grid-cols-[1fr_340px] md:gap-16"
    >
      <div className="rise">
        <h1 className="text-[40px] font-medium leading-[1.08] tracking-[-0.02em] sm:text-[56px] sm:tracking-[-0.03em]">
          IS auditor who builds web apps with React and Next.js
        </h1>
        <p className="mt-6 max-w-[36rem] text-lg leading-[30px] text-fg2">
          I&apos;m Andrei. I review IT systems and security controls for a
          living and build sites and apps in my own time. I&apos;m looking for
          a full-time role as a software developer.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <Link
            href="#contact"
            className="group inline-flex h-12 items-center gap-2 rounded-lg bg-fg px-5 font-medium text-bg transition-[transform,opacity] hover:opacity-90 active:scale-[0.98]"
            onClick={() => {
              setActiveSection("Contact");
              setTimeOfLastClick(Date.now());
            }}
          >
            Get in touch
            <LuArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
          </Link>
          <a
            href="/CV.pdf"
            download
            className="inline-flex h-12 items-center gap-2 rounded-lg border border-line bg-card px-5 font-medium transition-[background-color,transform] hover:bg-raised active:scale-[0.98]"
          >
            Download CV
            <LuDownload size={16} className="text-fg2" />
          </a>
        </div>

        <div className="mt-8 flex gap-6 text-sm text-fg2">
          <a href={contact.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 transition-colors hover:text-fg">
            <LuGithub size={16} /> GitHub
          </a>
          <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 transition-colors hover:text-fg">
            <LuLinkedin size={16} /> LinkedIn
          </a>
        </div>
      </div>

      <figure className="rise rounded-2xl border border-line bg-card p-3 shadow-[0_8px_24px_rgba(0,0,0,0.06)] [animation-delay:60ms]">
        <Image
          src={profile}
          alt="Portrait of Andrei"
          priority
          sizes="340px"
          className="aspect-[4/3] w-full rounded-lg object-cover object-[50%_20%] md:aspect-[6/5]"
        />
        <ul className="space-y-3 px-2 pb-2 pt-5 text-sm">
          {facts.map((fact) => (
            <li key={fact} className="flex items-center gap-3">
              <Tick />
              {fact}
            </li>
          ))}
        </ul>
      </figure>
    </section>
  );
}
