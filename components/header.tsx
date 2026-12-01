"use client";

import { useActiveSectionContext } from "@/context/active-section-context";
import { links } from "@/lib/data";
import clsx from "clsx";
import Link from "next/link";
import { useState } from "react";
import { LuMenu, LuX } from "react-icons/lu";
import ThemeSwitch from "./theme-switch";

const navLinks = links.filter((link) => link.name !== "Home");

export default function Header() {
  const { activeSection, setActiveSection, setTimeOfLastClick } =
    useActiveSectionContext();
  const [open, setOpen] = useState(false);

  const navItems = (className: string) =>
    navLinks.map((link) => (
      <li key={link.hash}>
        <Link
          href={link.hash}
          className={clsx(
            className,
            "transition-colors hover:text-fg",
            activeSection === link.name ? "text-fg" : "text-fg2"
          )}
          aria-current={activeSection === link.name ? "true" : undefined}
          onClick={() => {
            setActiveSection(link.name);
            setTimeOfLastClick(Date.now());
            setOpen(false);
          }}
        >
          {link.name}
        </Link>
      </li>
    ));

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
        <Link href="#home" className="text-[17px] font-medium" onClick={() => setOpen(false)}>
          Andrei
        </Link>

        <nav className="flex items-center gap-2">
          <ul className="hidden items-center gap-6 sm:flex">
            {navItems("text-sm")}
          </ul>
          <ThemeSwitch />
          <button
            type="button"
            className="grid h-9 w-9 place-items-center rounded-lg text-fg2 transition-colors hover:bg-raised hover:text-fg sm:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <LuX size={18} /> : <LuMenu size={18} />}
          </button>
        </nav>
      </div>

      {open && (
        <ul className="border-t border-line px-6 py-2 sm:hidden">
          {navItems("block py-2")}
        </ul>
      )}
    </header>
  );
}
