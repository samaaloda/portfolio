import RichText from "./RichText";
import portfolio from "@/data/portfolio.json";

export default function Experience() {
  return (
    <section id="experience" className="px-6 py-14 md:py-16">
      <div className="mx-auto max-w-3xl">
        <h2 className="font-[family-name:var(--font-display)] text-2xl font-semibold tracking-tight text-foreground">
          Experience
        </h2>

        <div className="mt-8 divide-y divide-border">
          {portfolio.experience.map((job) => (
            <article key={`${job.company}-${job.dates}`} className="py-8 first:pt-0">
              <div className="flex items-start gap-4">
                <div className="flex shrink-0 gap-2">
                  {job.logos.map((logo) => (
                    <div
                      key={logo.src}
                      className="flex h-14 w-14 items-center justify-center overflow-hidden rounded-lg border border-border bg-white p-1.5"
                    >
                      <img
                        src={logo.src}
                        alt={logo.alt}
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>
                  ))}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="text-lg font-semibold text-foreground">{job.title}</h3>
                    <time className="text-sm text-muted">{job.dates}</time>
                  </div>
                  <p className="mt-1 text-sm text-muted">
                    <span className="font-semibold text-foreground">{job.company}</span>
                    {" · "}
                    {job.location}
                  </p>
                  {job.technologies.length > 0 && (
                    <p className="mt-2 text-sm text-accent">{job.technologies.join(" · ")}</p>
                  )}
                </div>
              </div>

              {job.bullets.length > 0 && (
                <ul className="mt-4 list-disc space-y-2 pl-5">
                  {job.bullets.map((bullet) => (
                    <li key={bullet.slice(0, 48)} className="text-[15px] leading-relaxed text-muted">
                      <RichText text={bullet} />
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
