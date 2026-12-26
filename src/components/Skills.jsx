import portfolio from "@/data/portfolio.json";

export default function Skills() {
  return (
    <section id="skills" className="border-t border-border px-6 py-14 md:py-16">
      <div className="mx-auto max-w-3xl">
        <h2 className="font-[family-name:var(--font-display)] text-2xl font-semibold tracking-tight text-foreground">
          My Stack
        </h2>

        <div className="mt-8 space-y-6">
          {Object.entries(portfolio.skills).map(([group, items]) => (
            <div key={group}>
              <h3 className="text-sm font-semibold text-foreground">{group}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">
                {items.join(" · ")}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
