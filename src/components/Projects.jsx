import { Trophy } from "lucide-react";
import ProjectImage from "./ProjectImage";
import RichText from "./RichText";
import portfolio from "@/data/portfolio.json";

export default function Projects() {
  return (
    <section id="projects" className="border-t border-border px-6 py-14 md:py-16">
      <div className="mx-auto max-w-3xl">
        <h2 className="font-[family-name:var(--font-display)] text-2xl font-semibold tracking-tight text-foreground">
          Projects
        </h2>

        <div className="mt-8 space-y-12">
          {portfolio.projects.map((project) => (
            <article key={project.name}>
              <ProjectImage filename={project.image} alt={project.name} />

              <h3 className="mt-4 text-lg font-semibold text-foreground">{project.name}</h3>

              {project.awards && (
                <p className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-accent">
                  <Trophy className="h-4 w-4" strokeWidth={1.75} />
                  {project.awards}
                </p>
              )}

              {project.note && (
                <p className="mt-1 text-sm text-muted">{project.note}</p>
              )}

              <p className="mt-2 text-sm text-accent">{project.technologies.join(" · ")}</p>

              <ul className="mt-3 list-disc space-y-2 pl-5">
                {project.points.map((point) => (
                  <li key={point.slice(0, 48)} className="text-[15px] leading-relaxed text-muted">
                    <RichText text={point} />
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
