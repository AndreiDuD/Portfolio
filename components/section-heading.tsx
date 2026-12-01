import React from "react";

type SectionProps = {
  id: string;
  title: string;
  sectionRef: (node?: Element | null) => void;
  children: React.ReactNode;
};

// Ledger layout shared by every section: title in a left column, content on the right.
export default function Section({ id, title, sectionRef, children }: SectionProps) {
  return (
    <section
      id={id}
      ref={sectionRef}
      className="grid scroll-mt-16 gap-6 border-t border-line py-20 md:grid-cols-[200px_1fr] md:gap-12 md:py-24"
    >
      <h2 className="text-xl font-medium">{title}</h2>
      <div>{children}</div>
    </section>
  );
}
