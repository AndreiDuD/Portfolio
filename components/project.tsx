import { projectsData } from "@/lib/data";
import Image from "next/image";
import { LuArrowUpRight } from "react-icons/lu";

type ProjectProps = (typeof projectsData)[number];

export default function Project({ title, description, tags, imageUrl, projectLink }: ProjectProps) {
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-card transition-colors hover:bg-raised">
      {/* Browser frame around the real screenshot */}
      <div className="m-3 mb-0 overflow-hidden rounded-t-lg border border-b-0 border-line bg-bg">
        <div className="flex h-7 items-center gap-1.5 border-b border-line px-3">
          <span className="h-2 w-2 rounded-full bg-line" />
          <span className="h-2 w-2 rounded-full bg-line" />
          <span className="h-2 w-2 rounded-full bg-line" />
        </div>
        <Image
          src={imageUrl}
          alt={`Screenshot of ${title}`}
          sizes="(min-width: 640px) 380px, 100vw"
          className="aspect-[16/10] w-full object-cover object-top"
        />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="flex items-center justify-between text-lg font-medium">
          {projectLink ? (
            // Stretched link: the whole card is clickable
            <a href={projectLink} target="_blank" rel="noopener noreferrer" className="after:absolute after:inset-0">
              {title}
            </a>
          ) : (
            title
          )}
          {projectLink && (
            <LuArrowUpRight size={18} className="text-muted transition-[color,transform] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg" />
          )}
        </h3>
        <p className="mt-2 text-fg2">{description}</p>
        <ul className="mt-auto flex flex-wrap gap-x-3 gap-y-1 pt-5 font-mono text-xs text-muted">
          {tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}
